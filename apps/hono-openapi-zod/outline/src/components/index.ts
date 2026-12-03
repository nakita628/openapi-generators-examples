import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PermissionSchema = z.enum(['read', 'read_write']).meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const TextEditModeSchema = z
  .enum(['append', 'prepend', 'replace', 'patch'])
  .meta({
    description:
      'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  })
  .meta({ ref: 'TextEditMode' })

export type TextEditMode = z.infer<typeof TextEditModeSchema>

export const UserRoleSchema = z
  .enum(['admin', 'member', 'viewer', 'guest'])
  .meta({ ref: 'UserRole' })

export type UserRole = z.infer<typeof UserRoleSchema>

type UserType = {
  id?: string
  name?: string
  avatarUrl?: string
  color?: string
  email?: string
  role?: z.infer<typeof UserRoleSchema>
  isSuspended?: boolean
  lastActiveAt?: string | null
  timezone?: string | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
  invitedBy?: UserType
}

export const UserSchema: z.ZodType<UserType> = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
    avatarUrl: z
      .url()
      .meta({
        description:
          'The URL for the image associated with this user, it will be displayed in the application UI and email notifications.',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description: 'A color representing the user, used in the UI for avatars without an image.',
        readOnly: true,
      })
      .exactOptional(),
    email: z
      .email()
      .meta({
        description:
          'The email associated with this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
        readOnly: true,
      })
      .exactOptional(),
    role: UserRoleSchema.exactOptional(),
    isSuspended: z
      .boolean()
      .meta({ description: 'Whether this user has been suspended.', readOnly: true })
      .exactOptional(),
    lastActiveAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The last time this user made an API request, this value is updated at most every 5 minutes.',
        readOnly: true,
      })
      .exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({ description: 'The timezone this user has registered.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that this user first signed in or was invited as a guest.',
        readOnly: true,
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this user was last updated.', readOnly: true })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time that this user was deleted, if applicable.',
        readOnly: true,
      })
      .exactOptional(),
    invitedBy: z
      .lazy(() => UserSchema)
      .nullable()
      .meta({
        description:
          'The user that invited this user, if they were invited. Only included in responses to admin users.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const AccessRequestSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the document this request is for.' })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the user that made the request.' })
      .exactOptional(),
    user: UserSchema.exactOptional(),
    teamId: z
      .uuid()
      .meta({ description: 'Identifier for the workspace the request belongs to.' })
      .exactOptional(),
    status: z
      .enum(['pending', 'approved', 'dismissed'])
      .meta({ description: 'The current status of the access request.' })
      .exactOptional(),
    responderId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the user that responded to the request, if any.' })
      .exactOptional(),
    responder: UserSchema.exactOptional(),
    respondedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the request was responded to, if any.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'AccessRequest' })

export type AccessRequest = z.infer<typeof AccessRequestSchema>

export const AttachmentSchema = z
  .object({
    contentType: z
      .string()
      .meta({ examples: ['image/png'] })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description:
          'The size of the attachment in bytes. Returned as a string as the value may exceed the safe integer range.',
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    url: z.url().exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated document, if any.' })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the user that created the attachment.' })
      .exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const PaginationSchema = z
  .object({
    offset: z
      .number()
      .meta({ examples: [0] })
      .exactOptional(),
    limit: z
      .number()
      .meta({ examples: [25] })
      .exactOptional(),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const SortingSchema = z
  .object({
    sort: z
      .string()
      .meta({ examples: ['updatedAt'] })
      .exactOptional(),
    direction: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['DESC'] })
      .exactOptional(),
  })
  .meta({ ref: 'Sorting' })

export type Sorting = z.infer<typeof SortingSchema>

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
  | { operator: 'AND' | 'OR'; filters: DocumentFilterType[] }

export const DocumentFilterSchema: z.ZodType<DocumentFilterType> = z
  .xor([
    z
      .object({
        field: z
          .enum([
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
          ])
          .meta({ description: 'Name of the document field to filter on.' }),
        operator: z
          .enum([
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
          ])
          .meta({
            description:
              'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `createdById`, `userId`, `ownerIds` and `documentId` only support `eq` and `in`.',
          }),
        value: z
          .any()
          .meta({
            description:
              'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). Omit for `isNull` and `isNotNull`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A condition that compares a document field against a value.' }),
    z
      .object({
        operator: z.enum(['AND', 'OR']),
        filters: z.array(z.lazy(() => DocumentFilterSchema)),
      })
      .meta({
        description:
          'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      }),
  ])
  .meta({
    description:
      'A single filter node, either a leaf condition matching a document field or a group combining nested filters with a logical operator.',
  })
  .meta({ ref: 'DocumentFilter' })

export type DocumentFilter = z.infer<typeof DocumentFilterSchema>

type DocumentsDeletedFilterType =
  | {
      field: 'deletedAt' | 'deletedById'
      operator: 'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'notIn' | 'isNull' | 'isNotNull'
      value?: { [key: string]: unknown }
    }
  | { operator: 'AND' | 'OR'; filters: DocumentsDeletedFilterType[] }

export const DocumentsDeletedFilterSchema: z.ZodType<DocumentsDeletedFilterType> = z
  .xor([
    z
      .object({
        field: z
          .enum(['deletedAt', 'deletedById'])
          .meta({ description: 'Name of the field to filter on.' }),
        operator: z
          .enum(['eq', 'neq', 'lt', 'lte', 'gt', 'gte', 'in', 'notIn', 'isNull', 'isNotNull'])
          .meta({
            description: 'Comparison operator to apply. `deletedById` only supports `eq` and `in`.',
          }),
        value: z
          .any()
          .meta({
            description:
              'Value to compare against. `deletedAt` accepts an ISO 8601 date or an ISO 8601 duration (relative to now); `deletedById` accepts a user UUID (or an array of UUIDs with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A condition that compares a deleted-document field against a value.' }),
    z
      .object({
        operator: z.enum(['AND', 'OR']),
        filters: z.array(z.lazy(() => DocumentsDeletedFilterSchema)),
      })
      .meta({
        description:
          'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      }),
  ])
  .meta({
    description:
      'A single filter node for `/documents.deleted`, either a leaf condition matching a supported field or a group combining nested filters with a logical operator.',
  })
  .meta({ ref: 'DocumentsDeletedFilter' })

export type DocumentsDeletedFilter = z.infer<typeof DocumentsDeletedFilterSchema>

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
  | { operator: 'AND' | 'OR'; filters: CollectionFilterType[] }

export const CollectionFilterSchema: z.ZodType<CollectionFilterType> = z
  .xor([
    z
      .object({
        field: z
          .enum(['name', 'createdAt', 'updatedAt', 'archivedAt', 'createdById', 'permission'])
          .meta({ description: 'Name of the collection field to filter on.' }),
        operator: z
          .enum([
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
          ])
          .meta({
            description:
              'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `permission` only supports `eq`, `neq`, `in`, `notIn`, `isNull` and `isNotNull`.',
          }),
        value: z
          .any()
          .meta({
            description:
              'Value to compare against. May be a string, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `permission` accepts a `Permission` enum value (or an array with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A condition that compares a collection field against a value.' }),
    z
      .object({
        operator: z.enum(['AND', 'OR']),
        filters: z.array(z.lazy(() => CollectionFilterSchema)),
      })
      .meta({
        description:
          'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      }),
  ])
  .meta({
    description:
      'A single filter node for `/collections.list`, either a leaf condition matching a collection field or a group combining nested filters with a logical operator.',
  })
  .meta({ ref: 'CollectionFilter' })

export type CollectionFilter = z.infer<typeof CollectionFilterSchema>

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
  | { operator: 'AND' | 'OR'; filters: UserFilterType[] }

export const UserFilterSchema: z.ZodType<UserFilterType> = z
  .xor([
    z
      .object({
        field: z
          .enum([
            'id',
            'name',
            'email',
            'role',
            'createdAt',
            'updatedAt',
            'lastActiveAt',
            'suspendedAt',
          ])
          .meta({ description: 'Name of the user field to filter on.' }),
        operator: z
          .enum([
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
          ])
          .meta({
            description:
              'Comparison operator to apply. Note that some fields only accept a subset of operators – `id` and `role` only support `eq`, `neq`, `in` and `notIn`.',
          }),
        value: z
          .any()
          .meta({
            description:
              'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `role` accepts one of the values in `UserRole`. Omit for `isNull` and `isNotNull`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A condition that compares a user field against a value.' }),
    z
      .object({ operator: z.enum(['AND', 'OR']), filters: z.array(z.lazy(() => UserFilterSchema)) })
      .meta({
        description:
          'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      }),
  ])
  .meta({
    description:
      'A single filter node for `/users.list`, either a leaf condition matching a user field or a group combining nested filters with a logical operator.',
  })
  .meta({ ref: 'UserFilter' })

export type UserFilter = z.infer<typeof UserFilterSchema>

type NavigationNodeType = {
  id?: string
  title?: string
  url?: string
  children?: NavigationNodeType[]
}

export const NavigationNodeSchema: z.ZodType<NavigationNodeType> = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the document.' }).exactOptional(),
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
    children: z.array(z.lazy(() => NavigationNodeSchema)).exactOptional(),
  })
  .meta({ ref: 'NavigationNode' })

export type NavigationNode = z.infer<typeof NavigationNodeSchema>

export const PlanSchema = z
  .enum(['community', 'standard', 'business', 'enterprise', 'legacy'])
  .meta({ description: 'The subscription plan that a workspace is on.' })
  .meta({ ref: 'Plan' })

export type Plan = z.infer<typeof PlanSchema>

export const PlanFeatureSchema = z
  .enum([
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
  .meta({ description: 'A feature that may be entitled to a workspace based on its plan.' })
  .meta({ ref: 'PlanFeature' })

export type PlanFeature = z.infer<typeof PlanFeatureSchema>

export const TeamSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this workspace, it is usually auto-generated when the first SSO connection is made but can be changed if necessary.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'A short description of this workspace.' })
      .exactOptional(),
    avatarUrl: z
      .url()
      .meta({
        description:
          'The URL for the image associated with this workspace, it will be displayed in the workspace switcher and in the top left of the knowledge base along with the name.',
      })
      .exactOptional(),
    sharing: z
      .boolean()
      .meta({
        description:
          'Whether this workspace has share links globally enabled. If this value is false then all sharing UI and APIs are disabled.',
      })
      .exactOptional(),
    defaultCollectionId: z
      .uuid()
      .meta({
        description:
          'If set then the referenced collection is where users will be redirected to after signing in instead of the Home screen',
      })
      .exactOptional(),
    defaultUserRole: UserRoleSchema.exactOptional(),
    memberCollectionCreate: z
      .boolean()
      .meta({
        description:
          'Whether members are allowed to create new collections. If false then only admins can create collections.',
      })
      .exactOptional(),
    memberTeamCreate: z
      .boolean()
      .meta({
        description:
          'Whether members are allowed to create new groups. If false then only admins can create groups.',
      })
      .exactOptional(),
    documentEmbeds: z
      .boolean()
      .meta({
        description:
          'Whether this workspace has embeds in documents globally enabled. It can be disabled to reduce potential data leakage to third parties.',
      })
      .exactOptional(),
    inviteRequired: z
      .boolean()
      .meta({
        description:
          'Whether an invite is required to join this workspace, if false users may join with a linked SSO provider.',
      })
      .exactOptional(),
    allowedDomains: z
      .array(z.string().meta({ description: 'A hostname that user emails are restricted to' }))
      .exactOptional(),
    guestSignin: z
      .boolean()
      .meta({
        description:
          'Whether this workspace has guest signin enabled. Guests can signin with an email address and are not required to have a Google Workspace/Slack SSO account once invited.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          "Represents the subdomain at which this workspace's knowledge base can be accessed.",
      })
      .exactOptional(),
    domain: z
      .string()
      .nullable()
      .meta({ description: 'The custom domain configured for this workspace, if any.' })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description:
          "The fully qualified URL at which this workspace's knowledge base can be accessed.",
        readOnly: true,
      })
      .exactOptional(),
    passkeysEnabled: z
      .boolean()
      .meta({ description: 'Whether passkey authentication is enabled for this workspace.' })
      .exactOptional(),
    preferences: z
      .object({})
      .nullable()
      .meta({ description: 'Workspace-level preference flags.' })
      .exactOptional(),
    guidanceMCP: z
      .string()
      .nullable()
      .meta({ description: 'Guidance text provided to MCP integrations.' })
      .exactOptional(),
    plan: PlanSchema.meta({
      description: 'The plan that this workspace is currently on.',
      readOnly: true,
    }).exactOptional(),
    entitlements: z
      .array(PlanFeatureSchema)
      .meta({
        description:
          'The set of plan-based features that this workspace is entitled to use, derived from its current plan.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Team' })

export type Team = z.infer<typeof TeamSchema>

export const AuthSchema = z
  .object({ user: UserSchema.exactOptional(), team: TeamSchema.exactOptional() })
  .meta({ ref: 'Auth' })

export type Auth = z.infer<typeof AuthSchema>

export const CollectionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The relative URL path at which the collection can be accessed.',
        readOnly: true,
      })
      .exactOptional(),
    urlId: z
      .string()
      .meta({
        description:
          'A short unique identifier that can be used to identify the collection instead of the UUID.',
        examples: ['hDYep1TPAM'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the collection.', examples: ['Human Resources'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the collection, may contain markdown formatting',
        examples: [''],
      })
      .exactOptional(),
    data: z
      .object({})
      .nullable()
      .meta({ description: 'The collection description as rich-text JSON, when available.' })
      .exactOptional(),
    sort: z
      .object({
        field: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
      })
      .meta({
        description:
          'The sort of documents in the collection. Note that not all API responses respect this and it is left as a frontend concern to implement.',
      })
      .exactOptional(),
    index: z
      .string()
      .nullable()
      .meta({ description: 'The position of the collection in the sidebar', examples: ['P'] })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({
        description:
          'A color representing the collection, this is used to help make collections more identifiable in the UI. It should be in HEX format including the #',
        examples: ['#123123'],
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({
        description: 'A string that represents an icon in the outline-icons package or an emoji',
      })
      .exactOptional(),
    ownerId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The identifier of the user who owns this collection when it is a personal collection. This is `null` for regular shared collections.',
        readOnly: true,
      })
      .exactOptional(),
    ownerIds: z
      .array(z.uuid())
      .meta({
        description:
          'Identifiers of the users who own the collection. Owners are responsible for the collection and can manage its access. Collection owners also own every document in the collection. A collection can have at most 5 owners.',
      })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
    templateManagement: PermissionSchema.exactOptional(),
    sharing: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether public document sharing is enabled in this collection' })
      .exactOptional(),
    commenting: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether commenting is enabled in this collection' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that this object was deleted', readOnly: true })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that this object was archived', readOnly: true })
      .exactOptional(),
    archivedBy: UserSchema.exactOptional(),
    deprecatedReason: z
      .string()
      .nullable()
      .meta({
        description: 'The reason the collection was archived or deleted, if one was provided.',
        readOnly: true,
      })
      .exactOptional(),
    sourceMetadata: z
      .object({
        externalId: z.string().exactOptional(),
        externalName: z.string().exactOptional(),
        createdByName: z.string().exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Metadata about the external source this collection was imported from, if any.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CommentSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    data: z
      .object({})
      .meta({ description: 'The editor data representing this comment.' })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the document this is related to.' })
      .exactOptional(),
    parentCommentId: z
      .uuid()
      .meta({ description: 'Identifier for the comment this is a child of, if any.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.exactOptional(),
    createdById: z
      .uuid()
      .meta({ description: 'Identifier for the user who created this comment.', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
    resolvedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time that this comment was resolved, if it has been.',
        readOnly: true,
      })
      .exactOptional(),
    resolvedBy: UserSchema.nullable().exactOptional(),
    resolvedById: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier for the user who resolved this comment, if any.',
        readOnly: true,
      })
      .exactOptional(),
    reactions: z
      .array(z.object({}))
      .meta({ description: 'List of emoji reactions on this comment.', readOnly: true })
      .exactOptional(),
    anchorText: z
      .string()
      .meta({
        description:
          'The document text that the comment is anchored to, only included if includeAnchorText=true.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const DataAttributeDataTypeSchema = z
  .enum(['string', 'number', 'boolean', 'list'])
  .meta({ description: 'The data type of the attribute value.' })
  .meta({ ref: 'DataAttributeDataType' })

export type DataAttributeDataType = z.infer<typeof DataAttributeDataTypeSchema>

export const DataAttributeOptionsSchema = z
  .object({
    icon: z
      .string()
      .meta({
        description: 'An icon representing the data attribute from the outline-icons package.',
      })
      .exactOptional(),
    options: z
      .array(
        z.object({
          value: z.string().meta({ description: 'The label/value of the option.' }).exactOptional(),
          color: z.string().meta({ description: 'Optional color for the option.' }).exactOptional(),
        }),
      )
      .meta({ description: 'Valid options for list data type.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional options for certain data attribute types.' })
  .meta({ ref: 'DataAttributeOptions' })

export type DataAttributeOptions = z.infer<typeof DataAttributeOptionsSchema>

export const DataAttributeSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this data attribute.', examples: ['Status'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description of the data attribute.',
        examples: ['The current status of the document.'],
      })
      .exactOptional(),
    dataType: DataAttributeDataTypeSchema.exactOptional(),
    options: DataAttributeOptionsSchema.exactOptional(),
    pinned: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether this data attribute is pinned to the top of documents.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that this object was deleted', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'DataAttribute' })

export type DataAttribute = z.infer<typeof DataAttributeSchema>

export const DocumentDataAttributeSchema = z
  .object({
    dataAttributeId: z
      .uuid()
      .meta({ description: 'Unique identifier for the associated data attribute.' })
      .exactOptional(),
    value: z
      .xor([z.string(), z.boolean(), z.number()])
      .meta({
        description: 'The value of the data attribute for this document.',
        examples: ['In Progress'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that this object attribute was last changed',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentDataAttribute' })

export type DocumentDataAttribute = z.infer<typeof DocumentDataAttributeSchema>

export const DocumentSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated collection.' })
      .exactOptional(),
    parentDocumentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the document this is a child of, if any.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the document.', examples: ['Welcome to Acme Inc'] })
      .exactOptional(),
    fullWidth: z
      .boolean()
      .meta({ description: 'Whether this document should be displayed in a full-width view.' })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'An emoji or icon associated with the document.', examples: ['🎉'] })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({ description: 'The color of the document icon in hex format.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'The text content of the document, contains markdown formatting',
        examples: ['…'],
      })
      .exactOptional(),
    data: z
      .object({})
      .nullable()
      .meta({
        description:
          'The body of the document as a Prosemirror document, returned in place of text when requested.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A URL path to access the document. Deprecated – prefer the `path` field.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'A URL path to access the document.', readOnly: true })
      .exactOptional(),
    urlId: z
      .string()
      .meta({
        description:
          'A short unique ID that can be used to identify the document as an alternative to the UUID',
        examples: ['hDYep1TPAM'],
      })
      .exactOptional(),
    collaboratorIds: z
      .array(z.uuid())
      .meta({ description: 'Identifiers of users who have edited the document.' })
      .exactOptional(),
    ownerIds: z
      .array(z.uuid())
      .meta({
        description:
          'Identifiers of the users who own the document. Owners are responsible for the document and can manage its access. A document can have at most 5 owners.',
      })
      .exactOptional(),
    tasks: z
      .object({ completed: z.number().exactOptional(), total: z.number().exactOptional() })
      .meta({ description: 'Task completion counts for the document.' })
      .exactOptional(),
    templateId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the template this document was created from, if any',
      })
      .exactOptional(),
    revision: z
      .number()
      .meta({
        description:
          'A number that is auto incrementing with every revision of the document that is saved',
        readOnly: true,
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
    updatedBy: UserSchema.exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that this object was published', readOnly: true })
      .exactOptional(),
    dataAttributes: z.array(DocumentDataAttributeSchema).nullable().exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that this object was archived', readOnly: true })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that this object was deleted', readOnly: true })
      .exactOptional(),
    deletedBy: UserSchema.nullable()
      .meta({
        description:
          'The user who deleted this document, if any. Only present on deleted documents.',
      })
      .exactOptional(),
    deprecatedReason: z
      .string()
      .nullable()
      .meta({
        description: 'The reason the document was archived or deleted, if one was provided.',
        readOnly: true,
      })
      .exactOptional(),
    preferences: z
      .object({
        headingPrefix: z
          .enum(['none', 'numeric', 'alphanumeric', 'outline'])
          .meta({
            description: "Numbering style applied to the document's headings when rendered.",
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Document-level display preferences.' })
      .exactOptional(),
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentInsightSchema = z
  .object({
    date: z.iso
      .date()
      .meta({
        description:
          'The UTC day the rollup represents. For weekly rollups this is the first day (Monday) of the week.',
      })
      .exactOptional(),
    period: z
      .enum(['day', 'week'])
      .meta({
        description:
          'The length of time the rollup covers. Daily rollups are stored for recent activity, older rollups are aggregated into weekly buckets.',
      })
      .exactOptional(),
    viewCount: z
      .int()
      .meta({ description: 'Total number of document views on this day.' })
      .exactOptional(),
    viewerCount: z
      .int()
      .meta({ description: 'Number of unique viewers on this day.' })
      .exactOptional(),
    commentCount: z.int().meta({ description: 'Total comments made on this day.' }).exactOptional(),
    reactionCount: z
      .int()
      .meta({ description: 'Total reactions added on this day.' })
      .exactOptional(),
    revisionCount: z
      .int()
      .meta({ description: 'Number of document revisions on this day.' })
      .exactOptional(),
    editorCount: z
      .int()
      .meta({ description: 'Number of unique editors on this day.' })
      .exactOptional(),
  })
  .meta({
    description: 'A rollup of activity counts for a document over a daily or weekly period.',
  })
  .meta({ ref: 'DocumentInsight' })

export type DocumentInsight = z.infer<typeof DocumentInsightSchema>

export const EventSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['documents.create'], readOnly: true })
      .exactOptional(),
    modelId: z
      .uuid()
      .meta({
        description:
          'Identifier for the object this event is associated with when it is not one of document, collection, or user.',
        readOnly: true,
      })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({
        description: 'Identifier for the user associated with the event, if any.',
        readOnly: true,
      })
      .exactOptional(),
    actorId: z
      .uuid()
      .meta({ description: 'The user that performed the action.', readOnly: true })
      .exactOptional(),
    authType: z
      .enum(['api', 'app', 'mcp', 'oauth'])
      .nullable()
      .meta({
        description: 'The authentication method used to perform the action.',
        readOnly: true,
      })
      .exactOptional(),
    actorIpAddress: z
      .string()
      .meta({
        description:
          'The ip address the action was performed from. This field is only returned when the `auditLog` boolean is true.',
        examples: ['60.169.88.100'],
        readOnly: true,
      })
      .exactOptional(),
    collectionId: z
      .uuid()
      .meta({ description: 'Identifier for the associated collection, if any', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the associated document, if any', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this event was created', readOnly: true })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description: 'Additional unstructured data associated with the event',
        examples: [{ name: 'Equipment list' }],
        readOnly: true,
      })
      .exactOptional(),
    changes: z
      .object({})
      .nullable()
      .meta({
        description:
          'The set of changes made by this event. This field is only returned when the `auditLog` boolean is true.',
        readOnly: true,
      })
      .exactOptional(),
    actor: UserSchema.exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const ErrorSchema = z
  .object({
    ok: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z.string().exactOptional(),
    message: z.string().exactOptional(),
    status: z.number().exactOptional(),
    data: z.object({}).exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const FileOperationSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['import', 'export'])
      .meta({ description: 'The type of file operation.', examples: ['export'], readOnly: true })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description: 'The file format of the resulting file.',
        examples: ['outline-markdown'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the file operation, derived from the collection name, document title, or file name.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['creating', 'uploading', 'complete', 'error', 'expired'])
      .meta({
        description: 'The state of the file operation.',
        examples: ['complete'],
        readOnly: true,
      })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'An error message if the file operation failed.', readOnly: true })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description:
          'The size of the resulting file in bytes. Returned as a string as the value may exceed the safe integer range.',
        examples: ['2048'],
        readOnly: true,
      })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Identifier for the associated collection, if the file operation is scoped to a single collection.',
        readOnly: true,
      })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Identifier for the associated document, if the file operation is scoped to a single document.',
        readOnly: true,
      })
      .exactOptional(),
    user: UserSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'FileOperation' })

export type FileOperation = z.infer<typeof FileOperationSchema>

export const GroupSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this group.', examples: ['Engineering'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'A short description of this group.' })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'An icon or emoji to use as the group icon.' })
      .exactOptional(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .meta({ description: 'The color of the group icon in hex format.' })
      .exactOptional(),
    externalId: z
      .string()
      .nullable()
      .meta({ description: 'An identifier for this group in an external system, if linked.' })
      .exactOptional(),
    disableMentions: z
      .boolean()
      .meta({ description: 'Whether mentioning this group is disabled.' })
      .exactOptional(),
    externalGroup: z
      .object({})
      .nullable()
      .meta({ description: 'Details of the linked external group, if any.' })
      .exactOptional(),
    memberCount: z
      .number()
      .meta({
        description: 'The number of users that are members of the group',
        examples: [11],
        readOnly: true,
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was last changed', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const OAuthClientSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this OAuth client.', examples: ['Acme Inc'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A short description of this OAuth client.',
        examples: ["Integrate Acme Inc's services into Outline."],
      })
      .exactOptional(),
    developerName: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the developer who created this OAuth client.',
        examples: ['Acme Inc'],
      })
      .exactOptional(),
    developerUrl: z
      .string()
      .nullable()
      .meta({
        description: 'The URL of the developer who created this OAuth client.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    avatarUrl: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to an image representing the OAuth client.' })
      .exactOptional(),
    clientId: z
      .string()
      .meta({
        description: 'The client ID for the OAuth client.',
        examples: ['2bquf8avrpdv31par42a'],
        readOnly: true,
      })
      .exactOptional(),
    clientSecret: z
      .string()
      .meta({
        description:
          'The client secret for the OAuth client. Only returned when the request is authenticated with a credential whose scope permits managing OAuth clients.',
        examples: ['ol_sk_rapdv31...'],
        readOnly: true,
      })
      .exactOptional(),
    clientType: z
      .enum(['public', 'confidential'])
      .meta({ description: 'The type of the OAuth client.', readOnly: true })
      .exactOptional(),
    redirectUris: z
      .array(z.string())
      .meta({
        description: 'The redirect URIs for the OAuth client.',
        examples: [['https://example.com/callback']],
      })
      .exactOptional(),
    published: z
      .boolean()
      .meta({
        description: 'Whether the OAuth client is available to other workspaces.',
        examples: [true],
      })
      .exactOptional(),
    lastActiveAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date and time when this OAuth client was last used.', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this OAuth client was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this OAuth client was updated', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'OAuthClient' })

export type OAuthClient = z.infer<typeof OAuthClientSchema>

export const OAuthAuthenticationSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    oauthClientId: z
      .uuid()
      .meta({ description: 'Identifier for the associated OAuthClient.', readOnly: true })
      .exactOptional(),
    oauthClient: z
      .object({
        name: z.string().exactOptional(),
        description: z.string().nullable().exactOptional(),
        developerName: z.string().nullable().exactOptional(),
        developerUrl: z.string().nullable().exactOptional(),
        avatarUrl: z.string().nullable().exactOptional(),
        clientId: z.string().exactOptional(),
        published: z.boolean().exactOptional(),
      })
      .meta({
        description: 'A reduced, public representation of the associated OAuth client.',
        readOnly: true,
      })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the associated User.', readOnly: true })
      .exactOptional(),
    scope: z.array(z.string()).exactOptional(),
    lastActiveAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this authentication was last used', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this authentication was created', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'OAuthAuthentication' })

export type OAuthAuthentication = z.infer<typeof OAuthAuthenticationSchema>

export const RevisionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the associated document.', readOnly: true })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of the document.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the revision, if any.', readOnly: true })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'An emoji or icon associated with the revision.', readOnly: true })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({ description: 'The color of the revision icon in hex format.', readOnly: true })
      .exactOptional(),
    collaborators: z.array(UserSchema).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this revision was created', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.exactOptional(),
    createdById: z
      .uuid()
      .meta({ description: 'Identifier for the user who created this revision.', readOnly: true })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Date and time when this revision was deleted, if applicable.',
        readOnly: true,
      })
      .exactOptional(),
    sourceMetadata: z
      .object({
        authType: z
          .enum(['api', 'app', 'mcp', 'oauth'])
          .nullable()
          .meta({
            description: 'The authentication method used to create the revision.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Metadata about how the revision was created, if any.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Revision' })

export type Revision = z.infer<typeof RevisionSchema>

export const RevisionDetailSchema = z
  .intersection(
    RevisionSchema,
    z.object({
      data: z
        .object({})
        .meta({
          description: 'The body of the revision as a Prosemirror document.',
          readOnly: true,
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description: 'Body of the document, may contain markdown formatting',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'RevisionDetail' })

export type RevisionDetail = z.infer<typeof RevisionDetailSchema>

export const ShareSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    documentTitle: z
      .string()
      .meta({
        description: 'Title of the shared document.',
        examples: ['React best practices'],
        readOnly: true,
      })
      .exactOptional(),
    documentUrl: z
      .url()
      .meta({ description: 'URL of the original document.', readOnly: true })
      .exactOptional(),
    sourceTitle: z
      .string()
      .meta({ description: 'Title of the shared document or collection.', readOnly: true })
      .exactOptional(),
    sourcePath: z
      .string()
      .meta({ description: 'Path of the shared document or collection.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier of the shared document, if any.', readOnly: true })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier of the shared collection, if any.', readOnly: true })
      .exactOptional(),
    urlId: z
      .string()
      .nullable()
      .meta({ description: 'Short URL identifier for the share, if set.', readOnly: true })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL of the publicly shared document.', readOnly: true })
      .exactOptional(),
    domain: z
      .string()
      .nullable()
      .meta({ description: 'Custom domain the share is served on, if any.' })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description:
          'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
      })
      .exactOptional(),
    iconUrl: z
      .url()
      .max(4096)
      .nullable()
      .meta({
        description:
          'URL of an icon displayed on the publicly shared page, overriding the workspace branding.',
      })
      .exactOptional(),
    published: z
      .boolean()
      .meta({
        description: 'If true the share can be loaded without a user account.',
        examples: [false],
      })
      .exactOptional(),
    includeChildDocuments: z
      .boolean()
      .meta({
        description: 'If to also give permission to view documents nested beneath this one.',
        examples: [true],
      })
      .exactOptional(),
    allowSubscriptions: z
      .boolean()
      .meta({
        description:
          'Whether visitors to the public share can subscribe to receive email notifications when the document is updated. Requires SMTP to be configured on the workspace.',
        examples: [true],
      })
      .exactOptional(),
    allowIndexing: z
      .boolean()
      .meta({ description: 'Whether the shared page may be indexed by search engines.' })
      .exactOptional(),
    showLastUpdated: z
      .boolean()
      .meta({ description: 'Whether to show the last-updated time on the shared page.' })
      .exactOptional(),
    showTOC: z
      .boolean()
      .meta({ description: 'Whether to show a table of contents on the shared page.' })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time when the share link expires and can no longer be used to access the document. When `null` the share does not expire.',
      })
      .exactOptional(),
    views: z
      .number()
      .meta({ description: 'The number of times the shared page has been viewed.', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this share was created', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.nullable()
      .meta({
        description:
          'The user that created the share. Only returned to viewers with access to read the share; omitted from responses to unauthenticated viewers of a published share, and when the creating user has been deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this share was edited', readOnly: true })
      .exactOptional(),
    lastAccessedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time when this share was last viewed. Only returned to workspace admins.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Share' })

export type Share = z.infer<typeof ShareSchema>

export const StarSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    index: z
      .string()
      .meta({ description: 'Index of the star in the list of stars.' })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Unique identifier for the starred document.', readOnly: true })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Unique identifier for the starred collection.', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this star was created', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this star was last changed', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Star' })

export type Star = z.infer<typeof StarSchema>

export const InviteSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The full name of the user being invited' })
      .exactOptional(),
    email: z.string().meta({ description: 'The email address to invite' }).exactOptional(),
    role: UserRoleSchema.exactOptional(),
  })
  .meta({ ref: 'Invite' })

export type Invite = z.infer<typeof InviteSchema>

export const CollectionStatusSchema = z.literal('archived').meta({ ref: 'CollectionStatus' })

export type CollectionStatus = z.infer<typeof CollectionStatusSchema>

export const MembershipSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the associated user.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated document, if any.', readOnly: true })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated collection, if any.', readOnly: true })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
    createdById: z
      .uuid()
      .meta({ description: 'Identifier for the user who created this membership.', readOnly: true })
      .exactOptional(),
    sourceId: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier for the membership this one was inherited from, if any.',
        readOnly: true,
      })
      .exactOptional(),
    index: z
      .string()
      .nullable()
      .meta({ description: "The position of the collection in the user's sidebar." })
      .exactOptional(),
  })
  .meta({ ref: 'Membership' })

export type Membership = z.infer<typeof MembershipSchema>

export const SearchResultSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    query: z
      .string()
      .meta({
        description: 'The user-provided search query',
        examples: ['What is our hiring policy?'],
        readOnly: true,
      })
      .exactOptional(),
    answer: z
      .string()
      .meta({
        description: 'An answer to the query, if possible',
        examples: ['Our hiring policy can be summarized as…'],
        readOnly: true,
      })
      .exactOptional(),
    source: z
      .enum(['api', 'app', 'mcp'])
      .meta({ description: 'The source of the query', examples: ['app'], readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this object was created', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SearchResult' })

export type SearchResult = z.infer<typeof SearchResultSchema>

export const AbilitySchema = z
  .xor([z.array(z.string()), z.boolean()])
  .meta({ description: 'A single permission granted by a policy', examples: [true] })
  .meta({ ref: 'Ability' })

export type Ability = z.infer<typeof AbilitySchema>

export const PolicySchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'Unique identifier for the object this policy references.',
        readOnly: true,
      })
      .exactOptional(),
    abilities: z
      .record(z.string(), AbilitySchema)
      .meta({
        description:
          "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
        examples: [{ read: true, update: true, delete: false }],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const GroupMembershipSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    groupId: z
      .uuid()
      .meta({ description: 'Identifier for the associated group.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated document, if any.', readOnly: true })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated collection, if any.', readOnly: true })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
    createdById: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the user who created this membership.', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this membership was created.', readOnly: true })
      .exactOptional(),
    sourceId: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier for the membership this one was inherited from, if any.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'GroupMembership' })

export type GroupMembership = z.infer<typeof GroupMembershipSchema>

export const CollectionGroupMembershipSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    groupId: z
      .uuid()
      .meta({ description: 'Identifier for the associated group.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated document, if any.', readOnly: true })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated collection, if any.', readOnly: true })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
    sourceId: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier for the membership this one was inherited from, if any.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CollectionGroupMembership' })

export type CollectionGroupMembership = z.infer<typeof CollectionGroupMembershipSchema>

export const TemplateSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A URL path to access the template. Deprecated – prefer the `path` field.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'A URL path to access the template.', readOnly: true })
      .exactOptional(),
    urlId: z
      .string()
      .meta({
        description: 'A short unique identifier for the template used in URLs.',
        readOnly: true,
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the template.' }).exactOptional(),
    data: z
      .object({})
      .meta({ description: 'The body of the template as a Prosemirror document.' })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'An emoji to use as the template icon.' })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({ description: 'The color of the template icon in hex format.' })
      .exactOptional(),
    fullWidth: z
      .boolean()
      .meta({ description: 'Whether the template should be displayed full width.' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated collection, if any.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the template was created.', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that the template was last changed.',
        readOnly: true,
      })
      .exactOptional(),
    updatedBy: UserSchema.exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that the template was deleted.', readOnly: true })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time that the template was published.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const WebhookSubscriptionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the webhook subscription.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The descriptive name of the webhook subscription.',
        examples: ['Production webhook'],
      })
      .exactOptional(),
    url: z
      .url()
      .max(1024)
      .meta({
        description: 'The URL that receives webhook requests.',
        examples: ['https://example.com/webhooks/outline'],
      })
      .exactOptional(),
    secret: z
      .string()
      .nullable()
      .meta({
        description: 'The optional secret used to sign webhook requests.',
        examples: ['ol_whs_1234567890abcdef'],
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description:
          'Event names or namespaces that trigger the webhook. `*` subscribes to all events.',
        examples: [['documents.create', 'documents.update']],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether the webhook subscription is enabled.', readOnly: true })
      .exactOptional(),
    createdBy: UserSchema.meta({
      description: 'The user who created the webhook subscription, if available.',
      readOnly: true,
    }).exactOptional(),
    createdById: z
      .uuid()
      .meta({
        description: 'Identifier for the user who created the webhook subscription.',
        readOnly: true,
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that the webhook subscription was created.',
        readOnly: true,
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that the webhook subscription was last changed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookSubscription' })

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const ViewSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the associated document.', readOnly: true })
      .exactOptional(),
    firstViewedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the document was first viewed by the user', readOnly: true })
      .exactOptional(),
    lastViewedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the document was last viewed by the user', readOnly: true })
      .exactOptional(),
    count: z
      .number()
      .meta({
        description: 'The number of times the user has viewed the document.',
        examples: [22],
        readOnly: true,
      })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier of the user who viewed the document.', readOnly: true })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ ref: 'View' })

export type View = z.infer<typeof ViewSchema>

export const ApiKeySchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'A user provided name for the API key.' }).exactOptional(),
    scope: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'An optional list of scopes that restrict which endpoints the key can access. When `null` the key has access to all endpoints available to the user.',
      })
      .exactOptional(),
    last4: z
      .string()
      .meta({
        description: 'The last four characters of the key, used to help identify it.',
        readOnly: true,
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The full secret value of the key. Only returned once, in the response to `apiKeys.create`.',
        readOnly: true,
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date and time when this key expires, if ever.' })
      .exactOptional(),
    lastActiveAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date and time when this key was last used.', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this key was created.', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this key was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'ApiKey' })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const PinSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the pinned document.' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Identifier for the collection the document is pinned to. When `null` the document is pinned to the home screen.',
      })
      .exactOptional(),
    index: z
      .string()
      .meta({ description: 'The position of the pin, used for ordering.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this pin was created.', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this pin was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Pin' })

export type Pin = z.infer<typeof PinSchema>

export const SubscriptionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the subscribed user.', readOnly: true })
      .exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the subscribed document, if any.' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the subscribed collection, if any.' })
      .exactOptional(),
    event: z
      .string()
      .meta({ description: 'The type of event that is subscribed to.', examples: ['documents'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this subscription was created.', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date and time when this subscription was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const NotificationSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    event: z
      .string()
      .meta({ description: 'The type of event that triggered the notification.' })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the user the notification belongs to.', readOnly: true })
      .exactOptional(),
    actorId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the user that triggered the notification, if any.' })
      .exactOptional(),
    actor: UserSchema.exactOptional(),
    documentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated document, if any.' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated collection, if any.' })
      .exactOptional(),
    commentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated comment, if any.' })
      .exactOptional(),
    revisionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the associated revision, if any.' })
      .exactOptional(),
    fileOperationId: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier for the associated file operation, such as an export, if any.',
      })
      .exactOptional(),
    fileOperation: FileOperationSchema.exactOptional(),
    viewedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date and time the notification was marked as viewed, if it has been.' })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date and time the notification was archived, if it has been.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this notification was created.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const ReactionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the object.', readOnly: true })
      .exactOptional(),
    emoji: z
      .string()
      .meta({ description: 'The native emoji that was reacted with.' })
      .exactOptional(),
    commentId: z
      .uuid()
      .meta({ description: 'Identifier for the comment this reaction belongs to.', readOnly: true })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the user that added the reaction.', readOnly: true })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this reaction was created.', readOnly: true })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when this reaction was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Reaction' })

export type Reaction = z.infer<typeof ReactionSchema>

export const RetryAfterHeaderSchema = resolver(z.int())
export const RateLimitLimitHeaderSchema = resolver(z.int())
export const RateLimitRemainingHeaderSchema = resolver(z.int())
export const RateLimitResetHeaderSchema = resolver(z.string())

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
        z.object({
          ok: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          error: z
            .string()
            .meta({ examples: ['rate_limit_exceeded'] })
            .exactOptional(),
          status: z
            .number()
            .meta({ examples: [429] })
            .exactOptional(),
        }),
      ),
    },
  },
}
