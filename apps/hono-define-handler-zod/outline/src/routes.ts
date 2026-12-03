import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PermissionSchema = z.enum(['read', 'read_write'])

export type Permission = z.infer<typeof PermissionSchema>

export const TextEditModeSchema = z
  .enum(['append', 'prepend', 'replace', 'patch'])
  .meta({
    description:
      'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  })

export type TextEditMode = z.infer<typeof TextEditModeSchema>

export const UserRoleSchema = z.enum(['admin', 'member', 'viewer', 'guest'])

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

export const UserSchema: z.ZodType<UserType> = z.object({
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

export type User = z.infer<typeof UserSchema>

export const AccessRequestSchema = z.object({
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

export type AccessRequest = z.infer<typeof AccessRequestSchema>

export const AttachmentSchema = z.object({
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

export type Attachment = z.infer<typeof AttachmentSchema>

export const PaginationSchema = z.object({
  offset: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  limit: z
    .number()
    .meta({ examples: [25] })
    .exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const SortingSchema = z.object({
  sort: z
    .string()
    .meta({ examples: ['updatedAt'] })
    .exactOptional(),
  direction: z
    .enum(['ASC', 'DESC'])
    .meta({ examples: ['DESC'] })
    .exactOptional(),
})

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

export type UserFilter = z.infer<typeof UserFilterSchema>

type NavigationNodeType = {
  id?: string
  title?: string
  url?: string
  children?: NavigationNodeType[]
}

export const NavigationNodeSchema: z.ZodType<NavigationNodeType> = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the document.' }).exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
  children: z.array(z.lazy(() => NavigationNodeSchema)).exactOptional(),
})

export type NavigationNode = z.infer<typeof NavigationNodeSchema>

export const PlanSchema = z
  .enum(['community', 'standard', 'business', 'enterprise', 'legacy'])
  .meta({ description: 'The subscription plan that a workspace is on.' })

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

export type PlanFeature = z.infer<typeof PlanFeatureSchema>

export const TeamSchema = z.object({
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

export type Team = z.infer<typeof TeamSchema>

export const AuthSchema = z.object({
  user: UserSchema.exactOptional(),
  team: TeamSchema.exactOptional(),
})

export type Auth = z.infer<typeof AuthSchema>

export const CollectionSchema = z.object({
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
      description: 'Metadata about the external source this collection was imported from, if any.',
    })
    .exactOptional(),
})

export type Collection = z.infer<typeof CollectionSchema>

export const CommentSchema = z.object({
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

export type Comment = z.infer<typeof CommentSchema>

export const DataAttributeDataTypeSchema = z
  .enum(['string', 'number', 'boolean', 'list'])
  .meta({ description: 'The data type of the attribute value.' })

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

export type DataAttributeOptions = z.infer<typeof DataAttributeOptionsSchema>

export const DataAttributeSchema = z.object({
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

export type DataAttribute = z.infer<typeof DataAttributeSchema>

export const DocumentDataAttributeSchema = z.object({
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

export type DocumentDataAttribute = z.infer<typeof DocumentDataAttributeSchema>

export const DocumentSchema = z.object({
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
      description: 'The user who deleted this document, if any. Only present on deleted documents.',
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
        .meta({ description: "Numbering style applied to the document's headings when rendered." })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Document-level display preferences.' })
    .exactOptional(),
})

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

export type DocumentInsight = z.infer<typeof DocumentInsightSchema>

export const EventSchema = z.object({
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
    .meta({ description: 'The authentication method used to perform the action.', readOnly: true })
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

export type Event = z.infer<typeof EventSchema>

export const ErrorSchema = z.object({
  ok: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  error: z.string().exactOptional(),
  message: z.string().exactOptional(),
  status: z.number().exactOptional(),
  data: z.object({}).exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const FileOperationSchema = z.object({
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

export type FileOperation = z.infer<typeof FileOperationSchema>

export const GroupSchema = z.object({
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

export type Group = z.infer<typeof GroupSchema>

export const OAuthClientSchema = z.object({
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

export type OAuthClient = z.infer<typeof OAuthClientSchema>

export const OAuthAuthenticationSchema = z.object({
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

export type OAuthAuthentication = z.infer<typeof OAuthAuthenticationSchema>

export const RevisionSchema = z.object({
  id: z
    .uuid()
    .meta({ description: 'Unique identifier for the object.', readOnly: true })
    .exactOptional(),
  documentId: z
    .uuid()
    .meta({ description: 'Identifier for the associated document.', readOnly: true })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the document.', readOnly: true }).exactOptional(),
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

export type Revision = z.infer<typeof RevisionSchema>

export const RevisionDetailSchema = z.intersection(
  RevisionSchema,
  z.object({
    data: z
      .object({})
      .meta({ description: 'The body of the revision as a Prosemirror document.', readOnly: true })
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

export type RevisionDetail = z.infer<typeof RevisionDetailSchema>

export const ShareSchema = z.object({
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

export type Share = z.infer<typeof ShareSchema>

export const StarSchema = z.object({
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

export type Star = z.infer<typeof StarSchema>

export const InviteSchema = z.object({
  name: z.string().meta({ description: 'The full name of the user being invited' }).exactOptional(),
  email: z.string().meta({ description: 'The email address to invite' }).exactOptional(),
  role: UserRoleSchema.exactOptional(),
})

export type Invite = z.infer<typeof InviteSchema>

export const CollectionStatusSchema = z.literal('archived')

export type CollectionStatus = z.infer<typeof CollectionStatusSchema>

export const MembershipSchema = z.object({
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

export type Membership = z.infer<typeof MembershipSchema>

export const SearchResultSchema = z.object({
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

export type SearchResult = z.infer<typeof SearchResultSchema>

export const AbilitySchema = z
  .xor([z.array(z.string()), z.boolean()])
  .meta({ description: 'A single permission granted by a policy', examples: [true] })

export type Ability = z.infer<typeof AbilitySchema>

export const PolicySchema = z.object({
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

export type Policy = z.infer<typeof PolicySchema>

export const GroupMembershipSchema = z.object({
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

export type GroupMembership = z.infer<typeof GroupMembershipSchema>

export const CollectionGroupMembershipSchema = z.object({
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

export type CollectionGroupMembership = z.infer<typeof CollectionGroupMembershipSchema>

export const TemplateSchema = z.object({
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
    .meta({ description: 'The date and time that the template was last changed.', readOnly: true })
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

export type Template = z.infer<typeof TemplateSchema>

export const WebhookSubscriptionSchema = z.object({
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

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const ViewSchema = z.object({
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

export type View = z.infer<typeof ViewSchema>

export const ApiKeySchema = z.object({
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

export type ApiKey = z.infer<typeof ApiKeySchema>

export const PinSchema = z.object({
  id: z
    .uuid()
    .meta({ description: 'Unique identifier for the object.', readOnly: true })
    .exactOptional(),
  documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }).exactOptional(),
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

export type Pin = z.infer<typeof PinSchema>

export const SubscriptionSchema = z.object({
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
    .meta({ description: 'Date and time when this subscription was last updated.', readOnly: true })
    .exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const NotificationSchema = z.object({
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

export type Notification = z.infer<typeof NotificationSchema>

export const ReactionSchema = z.object({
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

export type Reaction = z.infer<typeof ReactionSchema>

export const RetryAfterHeaderSchema = z.int()
export const RateLimitLimitHeaderSchema = z.int()
export const RateLimitRemainingHeaderSchema = z.int()
export const RateLimitResetHeaderSchema = z.string()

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
      schema: z.object({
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
    },
  },
}

export const postAccessRequestsCreateHandler = defineHandler({
  json: z.object({
    documentId: z.uuid().meta({ description: 'Identifier for the document to request access to.' }),
  }),
  response: z.object({
    data: AccessRequestSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postAccessRequestsInfoHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the access request.' }).exactOptional(),
    documentId: z
      .uuid()
      .meta({
        description: 'Identifier for the document to find a pending request for the current user.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: AccessRequestSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postAccessRequestsApproveHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
    permission: z
      .enum(['read', 'read_write', 'admin'])
      .default('read')
      .meta({ description: 'The permission to grant the requesting user.' })
      .exactOptional(),
  }),
  response: z.object({
    data: AccessRequestSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postAccessRequestsDismissHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
  }),
  response: z.object({
    data: AccessRequestSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postApiKeysCreateHandler = defineHandler({
  json: z.object({
    name: z.string().max(255).meta({ description: 'A name to identify the API key.' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'An optional date and time when the key should expire.' })
      .exactOptional(),
    scope: z
      .array(z.string())
      .meta({
        description: 'An optional list of scopes to restrict which endpoints the key can access.',
      })
      .exactOptional(),
  }),
  response: z.object({ data: ApiKeySchema.exactOptional() }),
})

export const postApiKeysListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      userId: z
        .uuid()
        .meta({ description: 'Filter to keys belonging to this user (admin only).' })
        .exactOptional(),
      query: z
        .string()
        .meta({ description: 'Filter to keys whose name matches this search term.' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(ApiKeySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postApiKeysDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the API key.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postAttachmentsCreateHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'Name of the file attachment.', examples: ['image.png'] }),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the associated document, if any.' })
      .exactOptional(),
    contentType: z
      .string()
      .meta({ description: 'MIME type of the file attachment.', examples: ['image/png'] }),
    size: z.int().min(0).meta({ description: 'Size of the file attachment in bytes.' }),
  }),
  response: z.object({
    data: z
      .object({
        maxUploadSize: z.number().exactOptional(),
        mode: z
          .enum(['post', 'put'])
          .meta({
            description:
              'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
          })
          .exactOptional(),
        uploadUrl: z
          .url()
          .meta({
            description:
              'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
          })
          .exactOptional(),
        form: z
          .object({})
          .meta({
            description:
              'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
          })
          .exactOptional(),
        url: z
          .url()
          .meta({
            description:
              'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
          })
          .exactOptional(),
        headers: z
          .object({})
          .meta({
            description:
              'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
          })
          .exactOptional(),
        attachment: AttachmentSchema.exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postAttachmentsRedirectHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
})

export const postAttachmentsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postAttachmentsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      documentId: z
        .uuid()
        .meta({ description: 'Filter to attachments associated with this document.' })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({ description: 'Filter to attachments uploaded by this user.' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(AttachmentSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postAttachmentsCreateFromUrlHandler = defineHandler({
  json: z.object({
    url: z.url().meta({ description: 'The remote URL to fetch the file from.' }),
    documentId: z
      .uuid()
      .meta({ description: 'Identifier for the associated document, if any.' })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'An optional client-generated identifier for the attachment.' })
      .exactOptional(),
  }),
  response: z.object({ data: AttachmentSchema.exactOptional() }),
})

export const postAuthInfoHandler = defineHandler({
  response: z.object({ data: AuthSchema.exactOptional() }),
})

export const postAuthConfigHandler = defineHandler({
  response: z.object({
    data: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Acme Inc'] })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ examples: ['acme-inc.getoutline.com'] })
          .exactOptional(),
        services: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['slack'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Slack'] })
                .exactOptional(),
              authUrl: z
                .string()
                .meta({ examples: ['https://acme-inc.getoutline.com/auth/slack'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postAuthDeleteHandler = defineHandler({
  json: z.object({}),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postCollectionsInfoHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
  response: z.object({
    data: CollectionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsDocumentsHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
  response: z.object({
    data: z
      .array(NavigationNodeSchema)
      .meta({ examples: [[]] })
      .exactOptional(),
  }),
})

export const postCollectionsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      filters: z
        .array(CollectionFilterSchema)
        .meta({
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
        })
        .exactOptional(),
      query: z
        .string()
        .meta({
          description:
            'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      statusFilter: z
        .array(CollectionStatusSchema)
        .meta({
          description:
            'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(CollectionSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsCreateHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .max(100)
      .meta({ examples: ['Human Resources'] }),
    description: z
      .string()
      .max(100000)
      .meta({
        description:
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        examples: ['HR documentation is confidential and should be handled with care.'],
      })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
      })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
    icon: z
      .string()
      .meta({
        description: 'A string that represents an icon in the outline-icons package or an emoji',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'A hex color code for the collection icon', examples: ['#123123'] })
      .exactOptional(),
    sharing: z
      .boolean()
      .meta({ description: 'Whether public sharing of documents is allowed', examples: [false] })
      .exactOptional(),
    ownerIds: z
      .array(z.uuid())
      .max(5)
      .meta({
        description:
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: CollectionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsDuplicateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the collection to duplicate.' }),
    name: z
      .string()
      .max(100)
      .meta({
        description:
          "An optional name for the new collection. If omitted, the original collection's name is reused.",
      })
      .exactOptional(),
  }),
  response: z.object({
    data: CollectionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    name: z
      .string()
      .max(100)
      .meta({ examples: ['Human Resources'] })
      .exactOptional(),
    description: z
      .string()
      .max(100000)
      .meta({
        description:
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        examples: ['HR documentation is confidential and should be handled with care.'],
      })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
      })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
    icon: z
      .string()
      .meta({
        description: 'A string that represents an icon in the outline-icons package or an emoji',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'A hex color code for the collection icon', examples: ['#123123'] })
      .exactOptional(),
    sharing: z
      .boolean()
      .meta({ description: 'Whether public sharing of documents is allowed', examples: [false] })
      .exactOptional(),
    deprecatedReason: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'The reason the collection was archived. Can only be updated on an archived collection.',
      })
      .exactOptional(),
    ownerIds: z
      .array(z.uuid())
      .max(5)
      .meta({
        description:
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: CollectionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsAddUserHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Identifier for the collection' }),
    userId: z.uuid().meta({ description: 'Identifier for the user to add to the collection' }),
    permission: PermissionSchema.exactOptional(),
    owner: z
      .boolean()
      .meta({
        description:
          'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        memberships: z.array(MembershipSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postCollectionsRemoveUserHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Identifier for the collection' }),
    userId: z.uuid().meta({ description: 'Identifier for the user to remove from the collection' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postCollectionsMembershipsHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      query: z
        .string()
        .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        memberships: z.array(MembershipSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postCollectionsAddGroupHandler = defineHandler({
  json: z.object({ id: z.uuid(), groupId: z.uuid(), permission: PermissionSchema.exactOptional() }),
  response: z.object({
    data: z
      .object({
        collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postCollectionsRemoveGroupHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Identifier for the collection' }),
    groupId: z.uuid(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postCollectionsGroupMembershipsHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      query: z
        .string()
        .meta({ description: 'Filter memberships by group names', examples: ['developers'] })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .object({
        groups: z.array(GroupSchema).exactOptional(),
        collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postCollectionsDeleteHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    reason: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
      })
      .exactOptional(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postCollectionsExportHandler = defineHandler({
  json: z.object({
    format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
    id: z.uuid(),
  }),
  response: z.object({
    data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
  }),
})

export const postCollectionsExportAllHandler = defineHandler({
  json: z.object({
    format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
    includeAttachments: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to include attachments in the export.' })
      .exactOptional(),
    includePrivate: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to include private collections in the export.' })
      .exactOptional(),
  }),
  response: z.object({
    data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
  }),
})

export const postCollectionsArchiveHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
    reason: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: CollectionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsRestoreHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
  response: z.object({
    data: CollectionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCollectionsMoveHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
    index: z
      .string()
      .meta({
        description:
          'The fractional index to move the collection to, used for ordering in the sidebar.',
      }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        index: z
          .string()
          .meta({ description: 'The fractional index the collection was moved to.' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postCollectionsImportHandler = defineHandler({
  json: z.object({
    attachmentId: z
      .uuid()
      .meta({ description: 'Identifier for the attachment that contains the file to import.' }),
    format: z
      .enum(['outline-markdown', 'json'])
      .default('outline-markdown')
      .meta({ description: 'The format of the file being imported.' })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
  }),
  response: z.object({
    data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
  }),
})

export const postCommentsCreateHandler = defineHandler({
  json: z.object({
    id: z.uuid().exactOptional(),
    documentId: z.uuid(),
    parentCommentId: z.uuid().exactOptional(),
    data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
    text: z
      .string()
      .max(10000)
      .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
      .exactOptional(),
    anchorText: z
      .string()
      .meta({
        description:
          "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
      })
      .exactOptional(),
    anchorPrefix: z
      .string()
      .meta({
        description:
          'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      })
      .exactOptional(),
    anchorSuffix: z
      .string()
      .meta({
        description:
          'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      })
      .exactOptional(),
  }),
  response: z.object({ data: CommentSchema.exactOptional() }),
})

export const postCommentsInfoHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    includeAnchorText: z
      .boolean()
      .meta({
        description:
          'Include the document text that the comment is anchored to, if any, in the response.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: CommentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCommentsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
    text: z
      .string()
      .max(10000)
      .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
      .exactOptional(),
  }),
  response: z.object({
    data: CommentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCommentsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postCommentsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      documentId: z.uuid().meta({ description: 'Filter to a specific document' }).exactOptional(),
      collectionId: z
        .uuid()
        .meta({ description: 'Filter to a specific collection' })
        .exactOptional(),
      includeAnchorText: z
        .boolean()
        .meta({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(CommentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postCommentsResolveHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }),
  response: z.object({
    data: CommentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCommentsUnresolveHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }),
  response: z.object({
    data: CommentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postCommentsAddReactionHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
    emoji: z.string().meta({ description: 'A native emoji to react with, for example `😄`.' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postCommentsRemoveReactionHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
    emoji: z
      .string()
      .meta({ description: 'The native emoji reaction to remove, for example `😄`.' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postDataAttributesInfoHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
  }),
  response: z.object({ data: DataAttributeSchema.exactOptional() }),
})

export const postDataAttributesListHandler = defineHandler({
  json: z.intersection(PaginationSchema, SortingSchema),
  response: z.object({
    data: z.array(DataAttributeSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDataAttributesCreateHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
    description: z
      .string()
      .meta({
        description: 'Description of the data attribute.',
        examples: ['The current status of the document.'],
      })
      .exactOptional(),
    dataType: DataAttributeDataTypeSchema,
    options: DataAttributeOptionsSchema.exactOptional(),
    pinned: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
      .exactOptional(),
  }),
  response: z.object({
    data: DataAttributeSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDataAttributesUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
    name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
    description: z
      .string()
      .meta({ description: 'Description of the data attribute.' })
      .exactOptional(),
    options: DataAttributeOptionsSchema.exactOptional(),
    pinned: z
      .boolean()
      .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
      .exactOptional(),
  }),
  response: z.object({
    data: DataAttributeSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDataAttributesDeleteHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postDocumentsInfoHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      })
      .exactOptional(),
    shareId: z
      .uuid()
      .meta({
        description:
          'Unique identifier for a document share, a shareId may be used in place of a document UUID',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsInsightsHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the document.' }),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start of the insights window (inclusive). Defaults to 30 days ago.' })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End of the insights window (inclusive). Defaults to today.' })
      .exactOptional(),
  }),
  response: z.object({ data: z.array(DocumentInsightSchema).exactOptional() }),
})

export const postDocumentsImportHandler = defineHandler({
  form: z.object({
    file: z
      .object({})
      .meta({
        description:
          'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
      }),
    collectionId: z
      .string()
      .nullable()
      .meta({
        description:
          "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
      })
      .exactOptional(),
    parentDocumentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
      })
      .exactOptional(),
    publish: z
      .stringbool()
      .meta({ description: 'Whether to publish the imported document' })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsExportHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    paperSize: z
      .string()
      .meta({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' })
      .exactOptional(),
    signedUrls: z
      .number()
      .meta({
        description: 'How long signed URLs should remain valid for attachment links (in seconds)',
      })
      .exactOptional(),
    includeChildDocuments: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to include child documents in the export. Using this option will always return a zip file.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .string()
      .meta({ description: 'The document content in Markdown formatting' })
      .exactOptional(),
  }),
})

export const postDocumentsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      filters: z
        .array(DocumentFilterSchema)
        .meta({
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({
          description:
            'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      backlinkDocumentId: z.uuid().exactOptional(),
      parentDocumentId: z
        .uuid()
        .meta({
          description:
            'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      statusFilter: z
        .array(z.enum(['draft', 'archived', 'published']))
        .meta({
          description:
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsDocumentsHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
  }),
  response: z.object({ data: NavigationNodeSchema.exactOptional() }),
})

export const postDocumentsDraftsHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      collectionId: z.uuid().meta({ description: 'A collection to search within' }).exactOptional(),
      dateFilter: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({
          description:
            'Any documents that have not been updated within the specified period will be filtered out',
          examples: ['month'],
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsViewedHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      sort: z
        .enum(['updatedAt', 'createdAt'])
        .default('updatedAt')
        .meta({
          description:
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
        })
        .exactOptional(),
      direction: z
        .enum(['ASC', 'DESC'])
        .default('DESC')
        .meta({ examples: ['DESC'] })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsAnswerQuestionHandler = defineHandler({
  json: z.object({
    query: z
      .string()
      .meta({ examples: ['What is our holiday policy?'] })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({
        description:
          'Any documents that have not been edited by the user identifier will be filtered out',
      })
      .exactOptional(),
    collectionId: z.uuid().meta({ description: 'A collection to search within' }).exactOptional(),
    documentId: z.uuid().meta({ description: 'A document to search within' }).exactOptional(),
    statusFilter: z
      .enum(['draft', 'archived', 'published'])
      .meta({
        description: 'Any documents that are not in the specified status will be filtered out',
      })
      .exactOptional(),
    dateFilter: z
      .enum(['day', 'week', 'month', 'year'])
      .meta({
        description:
          'Any documents that have not been updated within the specified period will be filtered out',
      })
      .exactOptional(),
  }),
  response: z.object({
    documents: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    search: SearchResultSchema.exactOptional(),
  }),
})

export const postDocumentsSearchTitlesHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      query: z.string().meta({ description: 'Search query to match against document titles' }),
      filters: z
        .array(DocumentFilterSchema)
        .meta({
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({
          description: 'Filter results based on user. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description:
            'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      statusFilter: z
        .array(z.enum(['draft', 'archived', 'published']))
        .meta({
          description:
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      dateFilter: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({
          description:
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          deprecated: true,
        })
        .exactOptional(),
      shareId: z
        .string()
        .meta({
          description: 'Filter results for the collection or document referenced by the shareId',
        })
        .exactOptional(),
      sort: z
        .enum(['relevance', 'createdAt', 'updatedAt', 'title'])
        .meta({ description: 'Specifies the attributes by which search results will be sorted' })
        .exactOptional(),
      direction: z
        .enum(['ASC', 'DESC'])
        .meta({ description: 'Specifies the sort order with respect to sort field' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsSearchHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      query: z
        .string()
        .meta({ examples: ['hiring'] })
        .exactOptional(),
      filters: z
        .array(DocumentFilterSchema)
        .meta({
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
        })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({
          description:
            'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'A collection to search within. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description: 'A document to search within. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      statusFilter: z
        .array(z.enum(['draft', 'archived', 'published']))
        .meta({
          description:
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        })
        .exactOptional(),
      dateFilter: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({
          description:
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          examples: ['month'],
          deprecated: true,
        })
        .exactOptional(),
      shareId: z
        .string()
        .meta({
          description: 'Filter results to the collection or document referenced by the shareId',
        })
        .exactOptional(),
      snippetMinWords: z
        .number()
        .default(20)
        .meta({ description: 'Minimum number of words to show in search result snippets' })
        .exactOptional(),
      snippetMaxWords: z
        .number()
        .default(30)
        .meta({ description: 'Maximum number of words to show in search result snippets' })
        .exactOptional(),
      sort: z
        .enum(['relevance', 'createdAt', 'updatedAt', 'title'])
        .meta({ description: 'Specifies the attributes by which search results will be sorted' })
        .exactOptional(),
      direction: z
        .enum(['ASC', 'DESC'])
        .meta({ description: 'Specifies the sort order with respect to sort field' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .array(
        z.object({
          context: z
            .string()
            .meta({
              description:
                'A short snippet of context from the document that includes the search query.',
              examples: ['At Acme Inc our hiring practices are inclusive'],
            })
            .exactOptional(),
          ranking: z
            .float32()
            .meta({
              description: 'The ranking used to order search results based on relevance.',
              examples: [1.1844109],
            })
            .exactOptional(),
          document: DocumentSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsCreateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Optional identifier for the document' }).exactOptional(),
    title: z
      .string()
      .max(100)
      .meta({ examples: ['Welcome to Acme Inc'] })
      .exactOptional(),
    text: z
      .string()
      .max(1536000)
      .meta({ description: 'The body of the document in markdown' })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'Icon displayed alongside the document title' })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({ description: 'Color for the document icon (hex format)' })
      .exactOptional(),
    collectionId: z
      .string()
      .nullable()
      .meta({
        description:
          "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
      })
      .exactOptional(),
    parentDocumentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Identifier for the parent document. Required to publish unless collectionId is provided',
      })
      .exactOptional(),
    templateId: z.uuid().exactOptional(),
    publish: z
      .boolean()
      .meta({
        description:
          'Whether this document should be immediately published and made visible to other workspace members.',
      })
      .exactOptional(),
    fullWidth: z
      .boolean()
      .meta({ description: 'Whether the document should be displayed in full width' })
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
      .meta({
        description:
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Optionally set the created date in the past' })
      .exactOptional(),
    dataAttributes: z
      .array(
        z.object({
          dataAttributeId: z
            .uuid()
            .meta({ description: 'Unique identifier for the data attribute.' }),
          value: z
            .xor([z.string(), z.boolean(), z.number()])
            .meta({
              description:
                'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
              examples: ['In Progress'],
            }),
        }),
      )
      .meta({ description: 'Data attributes to be included on the document.' })
      .exactOptional(),
    ownerIds: z
      .array(z.uuid())
      .max(5)
      .meta({
        description:
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsUpdateHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    title: z.string().max(100).meta({ description: 'The title of the document.' }).exactOptional(),
    text: z
      .string()
      .max(1536000)
      .meta({ description: 'The body of the document in markdown.' })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'Icon displayed alongside the document title' })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({ description: 'Color for the document icon (hex format)' })
      .exactOptional(),
    fullWidth: z
      .boolean()
      .meta({ description: 'Whether the document should be displayed in full width' })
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
      .meta({
        description:
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
      })
      .exactOptional(),
    templateId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the template this document is based on' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the collection to move the document to' })
      .exactOptional(),
    insightsEnabled: z
      .boolean()
      .meta({ description: 'Whether insights should be visible on the document' })
      .exactOptional(),
    editMode: TextEditModeSchema.exactOptional(),
    findText: z
      .string()
      .meta({
        description:
          'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
      })
      .exactOptional(),
    publish: z
      .boolean()
      .meta({
        description:
          'Whether this document should be published and made visible to other workspace members, if a draft',
      })
      .exactOptional(),
    lastRevision: z
      .int()
      .min(0)
      .meta({
        description:
          "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
      })
      .exactOptional(),
    dataAttributes: z
      .array(
        z.object({
          dataAttributeId: z
            .uuid()
            .meta({ description: 'Unique identifier for the data attribute.' }),
          value: z
            .xor([z.string(), z.boolean(), z.number()])
            .meta({
              description:
                'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
              examples: ['In Progress'],
            }),
        }),
      )
      .nullable()
      .meta({
        description:
          'Data attributes to be updated. Attributes not included will be removed from the document.',
      })
      .exactOptional(),
    deprecatedReason: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
      })
      .exactOptional(),
    ownerIds: z
      .array(z.uuid())
      .max(5)
      .meta({
        description:
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsTemplatizeHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the collection where the template should be created' })
      .exactOptional(),
    publish: z.boolean().meta({ description: 'Whether the new template should be published' }),
  }),
  response: z.object({
    data: TemplateSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsUnpublishHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    detach: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to detach the document from the collection' })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsMoveHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    collectionId: z.uuid().exactOptional(),
    parentDocumentId: z.uuid().exactOptional(),
    index: z
      .number()
      .meta({ description: 'The position index in the collection structure' })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        documents: z.array(DocumentSchema).exactOptional(),
        collections: z.array(CollectionSchema).exactOptional(),
      })
      .exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsArchiveHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    reason: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsRestoreHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    collectionId: z
      .uuid()
      .meta({ description: 'Identifier for the collection to restore the document to.' })
      .exactOptional(),
    revisionId: z
      .uuid()
      .meta({ description: 'Identifier for the revision to restore to.' })
      .exactOptional(),
  }),
  response: z.object({
    data: DocumentSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsDeleteHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    permanent: z
      .boolean()
      .meta({
        description:
          'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
        examples: [false],
      })
      .exactOptional(),
    reason: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
      })
      .exactOptional(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postDocumentsUsersHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    query: z
      .string()
      .meta({ description: 'If set, will filter the results by user name.' })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({ description: 'If set, will filter the results to a specific user.' })
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(UserSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsMembershipsHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
    query: z
      .string()
      .meta({ description: 'If set, will filter the results by user name' })
      .exactOptional(),
    permission: PermissionSchema.exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        memberships: z.array(MembershipSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsAddUserHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    userId: z.uuid(),
    permission: PermissionSchema.exactOptional(),
    owner: z
      .boolean()
      .meta({
        description:
          'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        memberships: z.array(MembershipSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postDocumentsRemoveUserHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    userId: z.uuid(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postDocumentsArchivedHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      collectionId: z
        .uuid()
        .meta({ description: 'Optionally filter to a specific collection' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsDeletedHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      filters: z
        .array(DocumentsDeletedFilterSchema)
        .meta({
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsDuplicateHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    title: z
      .string()
      .max(100)
      .meta({ description: 'New title for the duplicated document' })
      .exactOptional(),
    recursive: z
      .boolean()
      .meta({ description: 'Whether child documents should also be duplicated' })
      .exactOptional(),
    publish: z
      .boolean()
      .meta({ description: 'Whether the new document should be published' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .meta({ description: 'Identifier for the collection the document should be copied to' })
      .exactOptional(),
    parentDocumentId: z
      .uuid()
      .meta({ description: 'Identifier for the parent document the document should be copied to' })
      .exactOptional(),
  }),
  response: z.object({
    data: z.object({ documents: z.array(DocumentSchema).exactOptional() }).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postDocumentsAddGroupHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    groupId: z.uuid(),
    permission: PermissionSchema.exactOptional(),
  }),
  response: z.object({
    data: z
      .object({ groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional() })
      .exactOptional(),
  }),
})

export const postDocumentsRemoveGroupHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    groupId: z.uuid(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postDocumentsGroupMembershipsHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      query: z.string().meta({ description: 'Filter memberships by group names' }).exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .object({
        groups: z.array(GroupSchema).exactOptional(),
        groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postDocumentsEmptyTrashHandler = defineHandler({
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postEventsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      name: z
        .string()
        .meta({
          description:
            'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
        })
        .exactOptional(),
      actorId: z
        .uuid()
        .meta({ description: 'Filter to events performed by the selected user' })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({ description: 'Filter to events performed in the selected document' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({ description: 'Filter to events performed in the selected collection' })
        .exactOptional(),
      auditLog: z
        .boolean()
        .meta({
          description:
            'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(EventSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postFileOperationsInfoHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }),
  }),
  response: z.object({ data: FileOperationSchema.exactOptional() }),
})

export const postFileOperationsDeleteHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postFileOperationsRedirectHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }),
  }),
})

export const postFileOperationsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      type: z
        .enum(['export', 'import'])
        .meta({ description: 'The type of fileOperation', examples: ['export'] }),
    }),
  ),
  response: z.object({
    data: z.array(FileOperationSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postGroupMembershipsListHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      groupId: z
        .uuid()
        .meta({ description: 'Filter to memberships for a specific group.' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .object({
        groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
        groups: z.array(GroupSchema).exactOptional(),
        documents: z.array(DocumentSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postGroupsInfoHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the group.' }) }),
  response: z.object({
    data: GroupSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postGroupsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      userId: z
        .uuid()
        .meta({ description: 'Filter to groups including a specific user' })
        .exactOptional(),
      externalId: z
        .uuid()
        .meta({ description: 'Filter to groups matching an external ID' })
        .exactOptional(),
      query: z
        .uuid()
        .meta({ description: 'Filter to groups matching a search query' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .object({
        groups: z.array(GroupSchema).exactOptional(),
        groupMemberships: z
          .array(GroupMembershipSchema)
          .meta({
            description:
              'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postGroupsCreateHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .max(255)
      .meta({ examples: ['Designers'] }),
    description: z
      .string()
      .max(2000)
      .nullable()
      .meta({ description: 'A short description of the group.' })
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
  }),
  response: z.object({
    data: GroupSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postGroupsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    name: z
      .string()
      .max(255)
      .meta({ examples: ['Designers'] }),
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
  }),
  response: z.object({
    data: GroupSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postGroupsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postGroupsMembershipsHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      id: z
        .string()
        .meta({ description: 'Group id', examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
      query: z
        .string()
        .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postGroupsAddUserHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Identifier for the group' }),
    userId: z.uuid().meta({ description: 'Identifier for the user to add to the group' }),
    permission: z
      .enum(['member', 'admin'])
      .meta({
        description:
          "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        groups: z.array(GroupSchema).exactOptional(),
        groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postGroupsRemoveUserHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Identifier for the group' }),
    userId: z.uuid().meta({ description: 'Identifier for the user to remove from the group' }),
  }),
  response: z.object({
    data: z.object({ groups: z.array(GroupSchema).exactOptional() }).exactOptional(),
  }),
})

export const postGroupsUpdateUserHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Identifier for the group' }),
    userId: z
      .uuid()
      .meta({ description: 'Identifier for the user whose membership should be updated' }),
    permission: z
      .enum(['member', 'admin'])
      .meta({ description: 'The permission the user should have within the group' }),
  }),
  response: z.object({
    data: z
      .object({
        users: z.array(UserSchema).exactOptional(),
        groups: z.array(GroupSchema).exactOptional(),
        groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postNotificationsListHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      eventType: z
        .string()
        .meta({ description: 'Filter to notifications of a specific event type.' })
        .exactOptional(),
      archived: z
        .boolean()
        .meta({ description: 'When true, only archived notifications are returned.' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(NotificationSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postNotificationsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the notification.' }),
    viewedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the notification was viewed, or `null` to mark it unviewed.',
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time the notification was archived, or `null` to unarchive it.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: NotificationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postNotificationsUpdateAllHandler = defineHandler({
  json: z.object({
    viewedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time to archive notifications, or `null` to unarchive them.',
      })
      .exactOptional(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postOauthAuthenticationsListHandler = defineHandler({
  json: PaginationSchema,
  response: z.object({
    data: z.array(OAuthAuthenticationSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postOauthAuthenticationsDeleteHandler = defineHandler({
  json: z.object({ oauthClientId: z.uuid(), scope: z.array(z.string()).exactOptional() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postOauthClientsInfoHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }).exactOptional(),
    clientId: z
      .string()
      .max(1024)
      .meta({
        description:
          "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
        examples: ['2bquf8avrpdv31par42a'],
      })
      .exactOptional(),
  }),
  response: z.object({
    data: OAuthClientSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postOauthClientsListHandler = defineHandler({
  json: PaginationSchema,
  response: z.object({
    data: z.array(OAuthClientSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postOauthClientsCreateHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the OAuth client.', examples: ['My App'] }),
    description: z
      .string()
      .max(255)
      .meta({
        description: 'A short description of this OAuth client.',
        examples: ["Integrate Acme Inc's services into Outline."],
      })
      .exactOptional(),
    developerName: z
      .string()
      .max(100)
      .meta({
        description: 'The name of the developer who created this OAuth client.',
        examples: ['Acme Inc'],
      })
      .exactOptional(),
    developerUrl: z
      .string()
      .max(1024)
      .meta({
        description: 'The URL of the developer who created this OAuth client.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    avatarUrl: z
      .string()
      .max(1024)
      .meta({ description: 'A URL pointing to an image representing the OAuth client.' })
      .exactOptional(),
    redirectUris: z
      .array(z.string().max(1024))
      .meta({
        description:
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
      }),
    published: z
      .boolean()
      .meta({
        description: 'Whether the OAuth client is available to other workspaces.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.object({
    data: OAuthClientSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postOauthClientsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }),
    name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the OAuth client.', examples: ['My App'] })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({
        description: 'A short description of this OAuth client.',
        examples: ["Integrate Acme Inc's services into Outline."],
      })
      .exactOptional(),
    developerName: z
      .string()
      .max(100)
      .meta({
        description: 'The name of the developer who created this OAuth client.',
        examples: ['Acme Inc'],
      })
      .exactOptional(),
    developerUrl: z
      .string()
      .max(1024)
      .meta({
        description: 'The URL of the developer who created this OAuth client.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    avatarUrl: z
      .string()
      .max(1024)
      .meta({ description: 'A URL pointing to an image representing the OAuth client.' })
      .exactOptional(),
    redirectUris: z
      .array(z.string().max(1024))
      .meta({
        description:
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
      })
      .exactOptional(),
    published: z
      .boolean()
      .meta({
        description: 'Whether the OAuth client is available to other workspaces.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.object({
    data: OAuthClientSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postOauthClientsRotateSecretHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  response: z.object({
    data: OAuthClientSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postOauthClientsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postPinsCreateHandler = defineHandler({
  json: z.object({
    documentId: z
      .string()
      .meta({
        description:
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      }),
    collectionId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
      })
      .exactOptional(),
    index: z
      .string()
      .meta({ description: 'An optional fractional index to control the position of the pin.' })
      .exactOptional(),
  }),
  response: z.object({
    data: PinSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postPinsInfoHandler = defineHandler({
  json: z.object({
    documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }),
    collectionId: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier for the collection. Omit to retrieve the home screen pin.' })
      .exactOptional(),
  }),
  response: z.object({
    data: PinSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postPinsListHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      collectionId: z
        .uuid()
        .nullable()
        .meta({ description: 'The collection to list pins for. Omit to list home screen pins.' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(PinSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postPinsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the pin.' }),
    index: z.string().meta({ description: 'The fractional index to move the pin to.' }),
  }),
  response: z.object({
    data: PinSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postPinsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the pin.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postReactionsListHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      commentId: z
        .uuid()
        .meta({ description: 'Identifier for the comment to list reactions for.' }),
    }),
  ),
  response: z.object({
    data: z.array(ReactionSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postRevisionsInfoHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }),
  response: z.object({ data: RevisionDetailSchema.exactOptional() }),
})

export const postRevisionsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      documentId: z
        .uuid()
        .meta({ description: 'The document ID to retrieve revisions for' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(RevisionSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postRevisionsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the revision.' }),
    name: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the revision, or `null` to remove an existing name.' }),
  }),
  response: z.object({ data: RevisionSchema.exactOptional() }),
})

export const postRevisionsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postRevisionsExportHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }),
  response: z.object({
    data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
  }),
})

export const postSharesInfoHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
      })
      .exactOptional(),
    documentId: z
      .uuid()
      .meta({
        description: 'Unique identifier for a document. One of id or documentId must be provided.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: ShareSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postSharesListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      query: z
        .string()
        .meta({ description: 'Filter to shared documents matching a search query' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(ShareSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postSharesCreateHandler = defineHandler({
  json: z.xor([z.any(), z.any()]),
  response: z.object({
    data: ShareSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postSharesUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid(),
    published: z.boolean(),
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
          'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: ShareSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postSharesRevokeHandler = defineHandler({
  json: z.object({ id: z.uuid() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postStarsCreateHandler = defineHandler({
  json: z.object({
    documentId: z
      .string()
      .meta({
        description:
          'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
      })
      .exactOptional(),
    collectionId: z.uuid().exactOptional(),
    index: z.string().exactOptional(),
  }),
  response: z.object({
    data: StarSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postStarsListHandler = defineHandler({
  json: PaginationSchema,
  response: z.object({
    data: z
      .object({
        stars: z.array(StarSchema).exactOptional(),
        documents: z.array(DocumentSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postStarsUpdateHandler = defineHandler({
  json: z.object({ id: z.uuid(), index: z.string() }),
  response: z.object({
    data: StarSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postStarsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postSubscriptionsListHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      event: z
        .literal('documents')
        .meta({ description: 'The type of event that is subscribed to.' }),
      documentId: z
        .string()
        .meta({
          description:
            'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(SubscriptionSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postSubscriptionsInfoHandler = defineHandler({
  json: z.object({
    event: z.literal('documents').meta({ description: 'The type of event that is subscribed to.' }),
    documentId: z
      .string()
      .meta({
        description:
          'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      })
      .exactOptional(),
    collectionId: z
      .uuid()
      .meta({
        description:
          'The subscribed collection. Provide exactly one of documentId or collectionId.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: SubscriptionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postSubscriptionsCreateHandler = defineHandler({
  json: z.object({
    event: z.literal('documents').meta({ description: 'The type of event to subscribe to.' }),
    documentId: z
      .string()
      .meta({
        description:
          'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      })
      .exactOptional(),
    collectionId: z
      .uuid()
      .meta({
        description:
          'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: SubscriptionSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postSubscriptionsDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the subscription.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postTemplatesCreateHandler = defineHandler({
  json: z.object({
    id: z
      .uuid()
      .meta({ description: 'Optionally provide a specific UUID for the template.' })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title of the template. Required when publishing.' })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          'The body of the template as a Prosemirror document. Required when publishing.',
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'An emoji to use as the template icon.' })
      .exactOptional(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .meta({ description: 'The color of the template icon in hex format.' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .meta({ description: 'Identifier for the collection to which the template belongs.' })
      .exactOptional(),
    publish: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: TemplateSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postTemplatesListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      collectionId: z
        .uuid()
        .meta({ description: 'Optionally filter to a specific collection' })
        .exactOptional(),
      query: z
        .string()
        .meta({ description: 'Search query to filter templates by title' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(TemplateSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postTemplatesInfoHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
  }),
  response: z.object({
    data: TemplateSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postTemplatesUpdateHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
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
      .regex(/^#[0-9A-Fa-f]{6}$/)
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
      .meta({
        description:
          'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
      })
      .exactOptional(),
    publish: z
      .boolean()
      .meta({
        description:
          'Set to true to publish a draft template so it becomes available to other members.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: TemplateSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postTemplatesDeleteHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postTemplatesRestoreHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
  }),
  response: z.object({
    data: TemplateSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postTemplatesDuplicateHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      }),
    title: z
      .string()
      .meta({ description: 'Override the title of the duplicated template.' })
      .exactOptional(),
    collectionId: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
      })
      .exactOptional(),
  }),
  response: z.object({
    data: TemplateSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUserMembershipsListHandler = defineHandler({
  json: PaginationSchema,
  response: z.object({
    data: z
      .object({
        memberships: z.array(MembershipSchema).exactOptional(),
        documents: z.array(DocumentSchema).exactOptional(),
      })
      .exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUserMembershipsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the membership.' }),
    index: z
      .string()
      .meta({ description: 'The fractional index to move the document to in the sidebar.' }),
  }),
  response: z.object({
    data: MembershipSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUsersInviteHandler = defineHandler({
  json: z.object({
    invites: z.array(InviteSchema),
    suppressEmail: z
      .boolean()
      .meta({
        description:
          'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        sent: z.array(InviteSchema).exactOptional(),
        users: z.array(UserSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postUsersInfoHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }),
  response: z.object({
    data: UserSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUsersListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      query: z
        .string()
        .meta({ examples: ['jane'] })
        .exactOptional(),
      filters: z
        .array(UserFilterSchema)
        .meta({
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
        })
        .exactOptional(),
      emails: z
        .array(z.string())
        .meta({
          description:
            'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
          examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
          deprecated: true,
        })
        .exactOptional(),
      filter: z
        .enum(['all', 'invited', 'active', 'suspended'])
        .meta({
          description:
            'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
          deprecated: true,
        })
        .exactOptional(),
      role: UserRoleSchema.meta({
        description:
          'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
        deprecated: true,
      }).exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(UserSchema).exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postUsersUpdateHandler = defineHandler({
  json: z.object({
    name: z.string().max(255).exactOptional(),
    language: z.string().exactOptional(),
    avatarUrl: z.url().exactOptional(),
    preferences: z
      .object({
        sidebarSectionOrder: z
          .array(z.enum(['starred', 'shared', 'collections']))
          .meta({
            description:
              'The order in which the top-level sections appear in the sidebar of the app UI.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: UserSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUsersUpdateRoleHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the user.' }),
    role: UserRoleSchema,
  }),
  response: z.object({
    data: UserSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUsersSuspendHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }),
  response: z.object({
    data: UserSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUsersActivateHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }),
  response: z.object({
    data: UserSchema.exactOptional(),
    policies: z.array(PolicySchema).exactOptional(),
  }),
})

export const postUsersDeleteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postUsersResendInviteHandler = defineHandler({
  json: z.object({ id: z.uuid().meta({ description: 'Identifier for the invited user.' }) }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postUsersNotificationsSubscribeHandler = defineHandler({
  json: z.object({
    eventType: z
      .enum([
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
      ])
      .meta({ description: 'The notification event type to subscribe to.' })
      .exactOptional(),
  }),
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const postUsersNotificationsUnsubscribeHandler = defineHandler({
  json: z.object({
    eventType: z
      .enum([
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
      ])
      .meta({ description: 'The notification event type to unsubscribe from.' })
      .exactOptional(),
  }),
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const postViewsListHandler = defineHandler({
  json: z.intersection(
    PaginationSchema,
    z.object({
      documentId: z.uuid().meta({ description: 'The document ID to retrieve views for' }),
      includeSuspended: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to include views from suspended users' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(ViewSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postWebhookSubscriptionsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(PaginationSchema, SortingSchema),
    z.object({
      query: z
        .string()
        .meta({ description: 'Search query to filter webhook subscriptions by name.' })
        .exactOptional(),
    }),
  ),
  response: z.object({
    data: z.array(WebhookSubscriptionSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const postWebhookSubscriptionsCreateHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .max(255)
      .meta({
        description: 'A descriptive name for the webhook subscription.',
        examples: ['Production webhook'],
      }),
    url: z
      .url()
      .max(1024)
      .meta({
        description:
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        examples: ['https://example.com/webhooks/outline'],
      }),
    secret: z
      .string()
      .nullable()
      .meta({
        description: 'An optional secret used to sign webhook requests.',
        examples: ['ol_whs_1234567890abcdef'],
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description:
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        examples: [['documents.create', 'documents.update']],
      }),
  }),
  response: z.object({ data: WebhookSubscriptionSchema.exactOptional() }),
})

export const postWebhookSubscriptionsUpdateHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'A descriptive name for the webhook subscription.',
        examples: ['Production webhook'],
      }),
    url: z
      .url()
      .max(1024)
      .meta({
        description:
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        examples: ['https://example.com/webhooks/outline'],
      }),
    secret: z
      .string()
      .nullable()
      .meta({
        description: 'An optional secret used to sign webhook requests.',
        examples: ['ol_whs_1234567890abcdef'],
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description:
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        examples: [['documents.create', 'documents.update']],
      }),
  }),
  response: z.object({ data: WebhookSubscriptionSchema.exactOptional() }),
})

export const postWebhookSubscriptionsDeleteHandler = defineHandler({
  json: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})
