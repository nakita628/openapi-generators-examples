import { t } from 'elysia'

export const PermissionSchema = t.UnionEnum(['read', 'read_write'], { default: undefined })

export const TextEditModeSchema = t.UnionEnum(['append', 'prepend', 'replace', 'patch'], {
  description:
    'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  default: undefined,
})

export const UserRoleSchema = t.UnionEnum(['admin', 'member', 'viewer', 'guest'], {
  default: undefined,
})

export const UserSchema = t.Recursive((Self) =>
  t.Object({
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Jane Doe',
        description:
          'The name of this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
      }),
    ),
    avatarUrl: t.Optional(
      t.String({
        format: 'uri',
        description:
          'The URL for the image associated with this user, it will be displayed in the application UI and email notifications.',
      }),
    ),
    color: t.ReadonlyOptional(
      t.String({
        description: 'A color representing the user, used in the UI for avatars without an image.',
        readOnly: true,
      }),
    ),
    email: t.ReadonlyOptional(
      t.String({
        format: 'email',
        description:
          'The email associated with this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
        readOnly: true,
      }),
    ),
    role: t.Optional(UserRoleSchema),
    isSuspended: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this user has been suspended.', readOnly: true }),
    ),
    lastActiveAt: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'The last time this user made an API request, this value is updated at most every 5 minutes.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    timezone: t.Optional(
      t.Union([t.String({ description: 'The timezone this user has registered.' }), t.Null()]),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description: 'The date and time that this user first signed in or was invited as a guest.',
        readOnly: true,
      }),
    ),
    updatedAt: t.ReadonlyOptional(
      t.Date({ description: 'The date and time that this user was last updated.', readOnly: true }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The date and time that this user was deleted, if applicable.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    invitedBy: t.ReadonlyOptional(t.Union([Self, t.Null()])),
  }),
)

export const AccessRequestSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  documentId: t.Optional(
    t.String({ format: 'uuid', description: 'Identifier for the document this request is for.' }),
  ),
  userId: t.Optional(
    t.String({ format: 'uuid', description: 'Identifier for the user that made the request.' }),
  ),
  user: t.Optional(UserSchema),
  teamId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the workspace the request belongs to.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['pending', 'approved', 'dismissed'], {
      description: 'The current status of the access request.',
      default: undefined,
    }),
  ),
  responderId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the user that responded to the request, if any.',
      }),
      t.Null(),
    ]),
  ),
  responder: t.Optional(UserSchema),
  respondedAt: t.Optional(
    t.Union([
      t.Date({ description: 'The date and time the request was responded to, if any.' }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
})

export const AttachmentSchema = t.Object({
  contentType: t.Optional(t.String({ example: 'image/png' })),
  size: t.Optional(
    t.String({
      description:
        'The size of the attachment in bytes. Returned as a string as the value may exceed the safe integer range.',
    }),
  ),
  name: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'uri' })),
  documentId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Identifier for the associated document, if any.' }),
      t.Null(),
    ]),
  ),
  userId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user that created the attachment.',
    }),
  ),
})

export const PaginationSchema = t.Object({
  offset: t.Optional(t.Number({ example: 0 })),
  limit: t.Optional(t.Number({ example: 25 })),
})

export const SortingSchema = t.Object({
  sort: t.Optional(t.String({ example: 'updatedAt' })),
  direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'DESC', default: undefined })),
})

export const DocumentFilterSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        {
          field: t.UnionEnum(
            [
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
            ],
            { description: 'Name of the document field to filter on.', default: undefined },
          ),
          operator: t.UnionEnum(
            [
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
            ],
            {
              description:
                'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `createdById`, `userId`, `ownerIds` and `documentId` only support `eq` and `in`.',
              default: undefined,
            },
          ),
          value: t.Optional(t.Unknown()),
        },
        { description: 'A condition that compares a document field against a value.' },
      ),
      t.Object(
        { operator: t.UnionEnum(['AND', 'OR'], { default: undefined }), filters: t.Array(Self) },
        {
          description:
            'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
        },
      ),
    ],
    {
      description:
        'A single filter node, either a leaf condition matching a document field or a group combining nested filters with a logical operator.',
    },
  ),
)

export const DocumentsDeletedFilterSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        {
          field: t.UnionEnum(['deletedAt', 'deletedById'], {
            description: 'Name of the field to filter on.',
            default: undefined,
          }),
          operator: t.UnionEnum(
            ['eq', 'neq', 'lt', 'lte', 'gt', 'gte', 'in', 'notIn', 'isNull', 'isNotNull'],
            {
              description:
                'Comparison operator to apply. `deletedById` only supports `eq` and `in`.',
              default: undefined,
            },
          ),
          value: t.Optional(t.Unknown()),
        },
        { description: 'A condition that compares a deleted-document field against a value.' },
      ),
      t.Object(
        { operator: t.UnionEnum(['AND', 'OR'], { default: undefined }), filters: t.Array(Self) },
        {
          description:
            'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
        },
      ),
    ],
    {
      description:
        'A single filter node for `/documents.deleted`, either a leaf condition matching a supported field or a group combining nested filters with a logical operator.',
    },
  ),
)

export const CollectionFilterSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        {
          field: t.UnionEnum(
            ['name', 'createdAt', 'updatedAt', 'archivedAt', 'createdById', 'permission'],
            { description: 'Name of the collection field to filter on.', default: undefined },
          ),
          operator: t.UnionEnum(
            [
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
            ],
            {
              description:
                'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `permission` only supports `eq`, `neq`, `in`, `notIn`, `isNull` and `isNotNull`.',
              default: undefined,
            },
          ),
          value: t.Optional(t.Unknown()),
        },
        { description: 'A condition that compares a collection field against a value.' },
      ),
      t.Object(
        { operator: t.UnionEnum(['AND', 'OR'], { default: undefined }), filters: t.Array(Self) },
        {
          description:
            'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
        },
      ),
    ],
    {
      description:
        'A single filter node for `/collections.list`, either a leaf condition matching a collection field or a group combining nested filters with a logical operator.',
    },
  ),
)

export const UserFilterSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        {
          field: t.UnionEnum(
            [
              'id',
              'name',
              'email',
              'role',
              'createdAt',
              'updatedAt',
              'lastActiveAt',
              'suspendedAt',
            ],
            { description: 'Name of the user field to filter on.', default: undefined },
          ),
          operator: t.UnionEnum(
            [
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
            ],
            {
              description:
                'Comparison operator to apply. Note that some fields only accept a subset of operators – `id` and `role` only support `eq`, `neq`, `in` and `notIn`.',
              default: undefined,
            },
          ),
          value: t.Optional(t.Unknown()),
        },
        { description: 'A condition that compares a user field against a value.' },
      ),
      t.Object(
        { operator: t.UnionEnum(['AND', 'OR'], { default: undefined }), filters: t.Array(Self) },
        {
          description:
            'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
        },
      ),
    ],
    {
      description:
        'A single filter node for `/users.list`, either a leaf condition matching a user field or a group combining nested filters with a logical operator.',
    },
  ),
)

export const NavigationNodeSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the document.' }),
    ),
    title: t.Optional(t.String()),
    url: t.Optional(t.String()),
    children: t.Optional(t.Array(Self)),
  }),
)

export const PlanSchema = t.UnionEnum(
  ['community', 'standard', 'business', 'enterprise', 'legacy'],
  { description: 'The subscription plan that a workspace is on.', default: undefined },
)

export const PlanFeatureSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'A feature that may be entitled to a workspace based on its plan.',
    default: undefined,
  },
)

export const TeamSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of this workspace, it is usually auto-generated when the first SSO connection is made but can be changed if necessary.',
    }),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A short description of this workspace.' }), t.Null()]),
  ),
  avatarUrl: t.Optional(
    t.String({
      format: 'uri',
      description:
        'The URL for the image associated with this workspace, it will be displayed in the workspace switcher and in the top left of the knowledge base along with the name.',
    }),
  ),
  sharing: t.Optional(
    t.Boolean({
      description:
        'Whether this workspace has share links globally enabled. If this value is false then all sharing UI and APIs are disabled.',
    }),
  ),
  defaultCollectionId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'If set then the referenced collection is where users will be redirected to after signing in instead of the Home screen',
    }),
  ),
  defaultUserRole: t.Optional(UserRoleSchema),
  memberCollectionCreate: t.Optional(
    t.Boolean({
      description:
        'Whether members are allowed to create new collections. If false then only admins can create collections.',
    }),
  ),
  memberTeamCreate: t.Optional(
    t.Boolean({
      description:
        'Whether members are allowed to create new groups. If false then only admins can create groups.',
    }),
  ),
  documentEmbeds: t.Optional(
    t.Boolean({
      description:
        'Whether this workspace has embeds in documents globally enabled. It can be disabled to reduce potential data leakage to third parties.',
    }),
  ),
  inviteRequired: t.Optional(
    t.Boolean({
      description:
        'Whether an invite is required to join this workspace, if false users may join with a linked SSO provider.',
    }),
  ),
  allowedDomains: t.Optional(
    t.Array(t.String({ description: 'A hostname that user emails are restricted to' })),
  ),
  guestSignin: t.Optional(
    t.Boolean({
      description:
        'Whether this workspace has guest signin enabled. Guests can signin with an email address and are not required to have a Google Workspace/Slack SSO account once invited.',
    }),
  ),
  subdomain: t.Optional(
    t.String({
      description:
        "Represents the subdomain at which this workspace's knowledge base can be accessed.",
    }),
  ),
  domain: t.Optional(
    t.Union([
      t.String({ description: 'The custom domain configured for this workspace, if any.' }),
      t.Null(),
    ]),
  ),
  url: t.ReadonlyOptional(
    t.String({
      format: 'uri',
      description:
        "The fully qualified URL at which this workspace's knowledge base can be accessed.",
      readOnly: true,
    }),
  ),
  passkeysEnabled: t.Optional(
    t.Boolean({ description: 'Whether passkey authentication is enabled for this workspace.' }),
  ),
  preferences: t.Optional(
    t.Union([t.Object({}, { description: 'Workspace-level preference flags.' }), t.Null()]),
  ),
  guidanceMCP: t.Optional(
    t.Union([t.String({ description: 'Guidance text provided to MCP integrations.' }), t.Null()]),
  ),
  plan: t.ReadonlyOptional(PlanSchema),
  entitlements: t.ReadonlyOptional(
    t.Array(PlanFeatureSchema, {
      description:
        'The set of plan-based features that this workspace is entitled to use, derived from its current plan.',
      readOnly: true,
    }),
  ),
})

export const AuthSchema = t.Object({ user: t.Optional(UserSchema), team: t.Optional(TeamSchema) })

export const CollectionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  url: t.ReadonlyOptional(
    t.String({
      description: 'The relative URL path at which the collection can be accessed.',
      readOnly: true,
    }),
  ),
  urlId: t.ReadonlyOptional(
    t.String({
      example: 'hDYep1TPAM',
      description:
        'A short unique identifier that can be used to identify the collection instead of the UUID.',
      readOnly: true,
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Human Resources', description: 'The name of the collection.' }),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: '',
        description: 'A description of the collection, may contain markdown formatting',
      }),
      t.Null(),
    ]),
  ),
  data: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'The collection description as rich-text JSON, when available.' },
      ),
      t.Null(),
    ]),
  ),
  sort: t.Optional(
    t.Object(
      {
        field: t.Optional(t.String()),
        direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
      },
      {
        description:
          'The sort of documents in the collection. Note that not all API responses respect this and it is left as a frontend concern to implement.',
      },
    ),
  ),
  index: t.Optional(
    t.Union([
      t.String({ example: 'P', description: 'The position of the collection in the sidebar' }),
      t.Null(),
    ]),
  ),
  color: t.Optional(
    t.Union([
      t.String({
        example: '#123123',
        description:
          'A color representing the collection, this is used to help make collections more identifiable in the UI. It should be in HEX format including the #',
      }),
      t.Null(),
    ]),
  ),
  icon: t.Optional(
    t.Union([
      t.String({
        description: 'A string that represents an icon in the outline-icons package or an emoji',
      }),
      t.Null(),
    ]),
  ),
  ownerId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The identifier of the user who owns this collection when it is a personal collection. This is `null` for regular shared collections.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  ownerIds: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'Identifiers of the users who own the collection. Owners are responsible for the collection and can manage its access. Collection owners also own every document in the collection. A collection can have at most 5 owners.',
    }),
  ),
  permission: t.Optional(PermissionSchema),
  templateManagement: t.Optional(PermissionSchema),
  sharing: t.Optional(
    t.Boolean({
      description: 'Whether public document sharing is enabled in this collection',
      default: false,
    }),
  ),
  commenting: t.Optional(
    t.Union([
      t.Boolean({ description: 'Whether commenting is enabled in this collection' }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that this object was deleted', readOnly: true }),
      t.Null(),
    ]),
  ),
  archivedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that this object was archived', readOnly: true }),
      t.Null(),
    ]),
  ),
  archivedBy: t.Optional(UserSchema),
  deprecatedReason: t.ReadonlyOptional(
    t.Union([
      t.String({
        description: 'The reason the collection was archived or deleted, if one was provided.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  sourceMetadata: t.Optional(
    t.Union([
      t.Object(
        {
          externalId: t.Optional(t.String()),
          externalName: t.Optional(t.String()),
          createdByName: t.Optional(t.String()),
        },
        {
          description:
            'Metadata about the external source this collection was imported from, if any.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const CommentSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  data: t.Optional(t.Object({}, { description: 'The editor data representing this comment.' })),
  documentId: t.Optional(
    t.String({ format: 'uuid', description: 'Identifier for the document this is related to.' }),
  ),
  parentCommentId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the comment this is a child of, if any.',
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  createdBy: t.Optional(UserSchema),
  createdById: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user who created this comment.',
      readOnly: true,
    }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
  resolvedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description: 'The date and time that this comment was resolved, if it has been.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  resolvedBy: t.Optional(t.Intersect([t.Unknown(), UserSchema])),
  resolvedById: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the user who resolved this comment, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  reactions: t.ReadonlyOptional(
    t.Array(t.Object({}), {
      description: 'List of emoji reactions on this comment.',
      readOnly: true,
    }),
  ),
  anchorText: t.ReadonlyOptional(
    t.String({
      description:
        'The document text that the comment is anchored to, only included if includeAnchorText=true.',
      readOnly: true,
    }),
  ),
})

export const DataAttributeDataTypeSchema = t.UnionEnum(['string', 'number', 'boolean', 'list'], {
  description: 'The data type of the attribute value.',
  default: undefined,
})

export const DataAttributeOptionsSchema = t.Object(
  {
    icon: t.Optional(
      t.String({
        description: 'An icon representing the data attribute from the outline-icons package.',
      }),
    ),
    options: t.Optional(
      t.Array(
        t.Object({
          value: t.Optional(t.String({ description: 'The label/value of the option.' })),
          color: t.Optional(t.String({ description: 'Optional color for the option.' })),
        }),
        { description: 'Valid options for list data type.' },
      ),
    ),
  },
  { description: 'Additional options for certain data attribute types.' },
)

export const DataAttributeSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  name: t.Optional(
    t.String({ example: 'Status', description: 'The name of this data attribute.' }),
  ),
  description: t.Optional(
    t.String({
      example: 'The current status of the document.',
      description: 'A description of the data attribute.',
    }),
  ),
  dataType: t.Optional(DataAttributeDataTypeSchema),
  options: t.Optional(DataAttributeOptionsSchema),
  pinned: t.Optional(
    t.Boolean({
      description: 'Whether this data attribute is pinned to the top of documents.',
      default: false,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that this object was deleted', readOnly: true }),
      t.Null(),
    ]),
  ),
})

export const DocumentDataAttributeSchema = t.Object({
  dataAttributeId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Unique identifier for the associated data attribute.',
    }),
  ),
  value: t.Optional(
    t.Union([t.String(), t.Boolean(), t.Number()], {
      example: 'In Progress',
      description: 'The value of the data attribute for this document.',
    }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({
      description: 'The date and time that this object attribute was last changed',
      readOnly: true,
    }),
  ),
})

export const DocumentSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  collectionId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Identifier for the associated collection.' }),
      t.Null(),
    ]),
  ),
  parentDocumentId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the document this is a child of, if any.',
      }),
      t.Null(),
    ]),
  ),
  title: t.Optional(
    t.String({ example: 'Welcome to Acme Inc', description: 'The title of the document.' }),
  ),
  fullWidth: t.Optional(
    t.Boolean({ description: 'Whether this document should be displayed in a full-width view.' }),
  ),
  icon: t.Optional(
    t.Union([
      t.String({ example: '🎉', description: 'An emoji or icon associated with the document.' }),
      t.Null(),
    ]),
  ),
  color: t.Optional(
    t.Union([t.String({ description: 'The color of the document icon in hex format.' }), t.Null()]),
  ),
  text: t.Optional(
    t.String({
      example: '…',
      description: 'The text content of the document, contains markdown formatting',
    }),
  ),
  data: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'The body of the document as a Prosemirror document, returned in place of text when requested.',
        },
      ),
      t.Null(),
    ]),
  ),
  url: t.ReadonlyOptional(
    t.String({
      description: 'A URL path to access the document. Deprecated – prefer the `path` field.',
      readOnly: true,
      deprecated: true,
    }),
  ),
  path: t.ReadonlyOptional(
    t.String({ description: 'A URL path to access the document.', readOnly: true }),
  ),
  urlId: t.Optional(
    t.String({
      example: 'hDYep1TPAM',
      description:
        'A short unique ID that can be used to identify the document as an alternative to the UUID',
    }),
  ),
  collaboratorIds: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description: 'Identifiers of users who have edited the document.',
    }),
  ),
  ownerIds: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'Identifiers of the users who own the document. Owners are responsible for the document and can manage its access. A document can have at most 5 owners.',
    }),
  ),
  tasks: t.Optional(
    t.Object(
      { completed: t.Optional(t.Number()), total: t.Optional(t.Number()) },
      { description: 'Task completion counts for the document.' },
    ),
  ),
  templateId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Unique identifier for the template this document was created from, if any',
    }),
  ),
  revision: t.ReadonlyOptional(
    t.Number({
      description:
        'A number that is auto incrementing with every revision of the document that is saved',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  createdBy: t.Optional(UserSchema),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
  updatedBy: t.Optional(UserSchema),
  publishedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that this object was published', readOnly: true }),
      t.Null(),
    ]),
  ),
  dataAttributes: t.Optional(t.Union([t.Array(DocumentDataAttributeSchema), t.Null()])),
  archivedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that this object was archived', readOnly: true }),
      t.Null(),
    ]),
  ),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that this object was deleted', readOnly: true }),
      t.Null(),
    ]),
  ),
  deletedBy: t.Optional(t.Union([UserSchema, t.Null()])),
  deprecatedReason: t.ReadonlyOptional(
    t.Union([
      t.String({
        description: 'The reason the document was archived or deleted, if one was provided.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  preferences: t.Optional(
    t.Union([
      t.Object(
        {
          headingPrefix: t.Optional(
            t.UnionEnum(['none', 'numeric', 'alphanumeric', 'outline'], {
              description: "Numbering style applied to the document's headings when rendered.",
              default: undefined,
            }),
          ),
        },
        { description: 'Document-level display preferences.' },
      ),
      t.Null(),
    ]),
  ),
})

export const DocumentInsightSchema = t.Object(
  {
    date: t.Optional(
      t.Date({
        description:
          'The UTC day the rollup represents. For weekly rollups this is the first day (Monday) of the week.',
      }),
    ),
    period: t.Optional(
      t.UnionEnum(['day', 'week'], {
        description:
          'The length of time the rollup covers. Daily rollups are stored for recent activity, older rollups are aggregated into weekly buckets.',
        default: undefined,
      }),
    ),
    viewCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of document views on this day.',
      }),
    ),
    viewerCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of unique viewers on this day.',
      }),
    ),
    commentCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total comments made on this day.' }),
    ),
    reactionCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total reactions added on this day.' }),
    ),
    revisionCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of document revisions on this day.',
      }),
    ),
    editorCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of unique editors on this day.',
      }),
    ),
  },
  { description: 'A rollup of activity counts for a document over a daily or weekly period.' },
)

export const EventSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ example: 'documents.create', readOnly: true })),
  modelId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description:
        'Identifier for the object this event is associated with when it is not one of document, collection, or user.',
      readOnly: true,
    }),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user associated with the event, if any.',
      readOnly: true,
    }),
  ),
  actorId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'The user that performed the action.',
      readOnly: true,
    }),
  ),
  authType: t.ReadonlyOptional(
    t.Union([
      t.UnionEnum(['api', 'app', 'mcp', 'oauth'], {
        description: 'The authentication method used to perform the action.',
        readOnly: true,
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  actorIpAddress: t.ReadonlyOptional(
    t.String({
      example: '60.169.88.100',
      description:
        'The ip address the action was performed from. This field is only returned when the `auditLog` boolean is true.',
      readOnly: true,
    }),
  ),
  collectionId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated collection, if any',
      readOnly: true,
    }),
  ),
  documentId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated document, if any',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this event was created', readOnly: true }),
  ),
  data: t.ReadonlyOptional(
    t.Object(
      {},
      {
        example: { name: 'Equipment list' },
        description: 'Additional unstructured data associated with the event',
        readOnly: true,
      },
    ),
  ),
  changes: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'The set of changes made by this event. This field is only returned when the `auditLog` boolean is true.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  actor: t.Optional(UserSchema),
})

export const ErrorSchema = t.Object({
  ok: t.Optional(t.Boolean({ example: false })),
  error: t.Optional(t.String()),
  message: t.Optional(t.String()),
  status: t.Optional(t.Number()),
  data: t.Optional(t.Object({})),
})

export const FileOperationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(['import', 'export'], {
      example: 'export',
      description: 'The type of file operation.',
      readOnly: true,
      default: undefined,
    }),
  ),
  format: t.ReadonlyOptional(
    t.String({
      example: 'outline-markdown',
      description: 'The file format of the resulting file.',
      readOnly: true,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({
      description:
        'The name of the file operation, derived from the collection name, document title, or file name.',
      readOnly: true,
    }),
  ),
  state: t.ReadonlyOptional(
    t.UnionEnum(['creating', 'uploading', 'complete', 'error', 'expired'], {
      example: 'complete',
      description: 'The state of the file operation.',
      readOnly: true,
      default: undefined,
    }),
  ),
  error: t.ReadonlyOptional(
    t.Union([
      t.String({ description: 'An error message if the file operation failed.', readOnly: true }),
      t.Null(),
    ]),
  ),
  size: t.ReadonlyOptional(
    t.String({
      example: '2048',
      description:
        'The size of the resulting file in bytes. Returned as a string as the value may exceed the safe integer range.',
      readOnly: true,
    }),
  ),
  collectionId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'Identifier for the associated collection, if the file operation is scoped to a single collection.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  documentId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'Identifier for the associated document, if the file operation is scoped to a single document.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  user: t.Optional(UserSchema),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
})

export const GroupSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'Engineering', description: 'The name of this group.' })),
  description: t.Optional(
    t.Union([t.String({ description: 'A short description of this group.' }), t.Null()]),
  ),
  icon: t.Optional(
    t.Union([t.String({ description: 'An icon or emoji to use as the group icon.' }), t.Null()]),
  ),
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#[0-9A-Fa-f]{6}$',
        description: 'The color of the group icon in hex format.',
      }),
      t.Null(),
    ]),
  ),
  externalId: t.Optional(
    t.Union([
      t.String({ description: 'An identifier for this group in an external system, if linked.' }),
      t.Null(),
    ]),
  ),
  disableMentions: t.Optional(
    t.Boolean({ description: 'Whether mentioning this group is disabled.' }),
  ),
  externalGroup: t.Optional(
    t.Union([
      t.Object({}, { description: 'Details of the linked external group, if any.' }),
      t.Null(),
    ]),
  ),
  memberCount: t.ReadonlyOptional(
    t.Number({
      example: 11,
      description: 'The number of users that are members of the group',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was last changed', readOnly: true }),
  ),
})

export const OAuthClientSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  name: t.Optional(
    t.String({ example: 'Acme Inc', description: 'The name of this OAuth client.' }),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: "Integrate Acme Inc's services into Outline.",
        description: 'A short description of this OAuth client.',
      }),
      t.Null(),
    ]),
  ),
  developerName: t.Optional(
    t.Union([
      t.String({
        example: 'Acme Inc',
        description: 'The name of the developer who created this OAuth client.',
      }),
      t.Null(),
    ]),
  ),
  developerUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.com',
        description: 'The URL of the developer who created this OAuth client.',
      }),
      t.Null(),
    ]),
  ),
  avatarUrl: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to an image representing the OAuth client.' }),
      t.Null(),
    ]),
  ),
  clientId: t.ReadonlyOptional(
    t.String({
      example: '2bquf8avrpdv31par42a',
      description: 'The client ID for the OAuth client.',
      readOnly: true,
    }),
  ),
  clientSecret: t.ReadonlyOptional(
    t.String({
      example: 'ol_sk_rapdv31...',
      description:
        'The client secret for the OAuth client. Only returned when the request is authenticated with a credential whose scope permits managing OAuth clients.',
      readOnly: true,
    }),
  ),
  clientType: t.ReadonlyOptional(
    t.UnionEnum(['public', 'confidential'], {
      description: 'The type of the OAuth client.',
      readOnly: true,
      default: undefined,
    }),
  ),
  redirectUris: t.Optional(
    t.Array(t.String(), {
      example: ['https://example.com/callback'],
      description: 'The redirect URIs for the OAuth client.',
    }),
  ),
  published: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the OAuth client is available to other workspaces.',
    }),
  ),
  lastActiveAt: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description: 'Date and time when this OAuth client was last used.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this OAuth client was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this OAuth client was updated', readOnly: true }),
  ),
})

export const OAuthAuthenticationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  oauthClientId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated OAuthClient.',
      readOnly: true,
    }),
  ),
  oauthClient: t.ReadonlyOptional(
    t.Object(
      {
        name: t.Optional(t.String()),
        description: t.Optional(t.Union([t.String(), t.Null()])),
        developerName: t.Optional(t.Union([t.String(), t.Null()])),
        developerUrl: t.Optional(t.Union([t.String(), t.Null()])),
        avatarUrl: t.Optional(t.Union([t.String(), t.Null()])),
        clientId: t.Optional(t.String()),
        published: t.Optional(t.Boolean()),
      },
      {
        description: 'A reduced, public representation of the associated OAuth client.',
        readOnly: true,
      },
    ),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated User.',
      readOnly: true,
    }),
  ),
  scope: t.Optional(t.Array(t.String())),
  lastActiveAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this authentication was last used', readOnly: true }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this authentication was created', readOnly: true }),
  ),
})

export const RevisionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  documentId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated document.',
      readOnly: true,
    }),
  ),
  title: t.ReadonlyOptional(t.String({ description: 'Title of the document.', readOnly: true })),
  name: t.ReadonlyOptional(
    t.Union([
      t.String({ description: 'The name of the revision, if any.', readOnly: true }),
      t.Null(),
    ]),
  ),
  icon: t.ReadonlyOptional(
    t.Union([
      t.String({ description: 'An emoji or icon associated with the revision.', readOnly: true }),
      t.Null(),
    ]),
  ),
  color: t.ReadonlyOptional(
    t.Union([
      t.String({ description: 'The color of the revision icon in hex format.', readOnly: true }),
      t.Null(),
    ]),
  ),
  collaborators: t.Optional(t.Array(UserSchema)),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this revision was created', readOnly: true }),
  ),
  createdBy: t.Optional(UserSchema),
  createdById: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user who created this revision.',
      readOnly: true,
    }),
  ),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description: 'Date and time when this revision was deleted, if applicable.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  sourceMetadata: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          authType: t.ReadonlyOptional(
            t.Union([
              t.UnionEnum(['api', 'app', 'mcp', 'oauth'], {
                description: 'The authentication method used to create the revision.',
                readOnly: true,
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Metadata about how the revision was created, if any.', readOnly: true },
      ),
      t.Null(),
    ]),
  ),
})

export const RevisionDetailSchema = t.Intersect([
  RevisionSchema,
  t.Object({
    data: t.ReadonlyOptional(
      t.Object(
        {},
        { description: 'The body of the revision as a Prosemirror document.', readOnly: true },
      ),
    ),
    text: t.ReadonlyOptional(
      t.String({
        description: 'Body of the document, may contain markdown formatting',
        readOnly: true,
      }),
    ),
  }),
])

export const ShareSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  documentTitle: t.ReadonlyOptional(
    t.String({
      example: 'React best practices',
      description: 'Title of the shared document.',
      readOnly: true,
    }),
  ),
  documentUrl: t.ReadonlyOptional(
    t.String({ format: 'uri', description: 'URL of the original document.', readOnly: true }),
  ),
  sourceTitle: t.ReadonlyOptional(
    t.String({ description: 'Title of the shared document or collection.', readOnly: true }),
  ),
  sourcePath: t.ReadonlyOptional(
    t.String({ description: 'Path of the shared document or collection.', readOnly: true }),
  ),
  documentId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier of the shared document, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  collectionId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier of the shared collection, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  urlId: t.ReadonlyOptional(
    t.Union([
      t.String({ description: 'Short URL identifier for the share, if set.', readOnly: true }),
      t.Null(),
    ]),
  ),
  url: t.ReadonlyOptional(
    t.String({
      format: 'uri',
      description: 'URL of the publicly shared document.',
      readOnly: true,
    }),
  ),
  domain: t.Optional(
    t.Union([t.String({ description: 'Custom domain the share is served on, if any.' }), t.Null()]),
  ),
  title: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        description:
          'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
      }),
      t.Null(),
    ]),
  ),
  iconUrl: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        maxLength: 4096,
        description:
          'URL of an icon displayed on the publicly shared page, overriding the workspace branding.',
      }),
      t.Null(),
    ]),
  ),
  published: t.Optional(
    t.Boolean({
      example: false,
      description: 'If true the share can be loaded without a user account.',
    }),
  ),
  includeChildDocuments: t.Optional(
    t.Boolean({
      example: true,
      description: 'If to also give permission to view documents nested beneath this one.',
    }),
  ),
  allowSubscriptions: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether visitors to the public share can subscribe to receive email notifications when the document is updated. Requires SMTP to be configured on the workspace.',
    }),
  ),
  allowIndexing: t.Optional(
    t.Boolean({ description: 'Whether the shared page may be indexed by search engines.' }),
  ),
  showLastUpdated: t.Optional(
    t.Boolean({ description: 'Whether to show the last-updated time on the shared page.' }),
  ),
  showTOC: t.Optional(
    t.Boolean({ description: 'Whether to show a table of contents on the shared page.' }),
  ),
  expiresAt: t.Optional(
    t.Union([
      t.Date({
        description:
          'Date and time when the share link expires and can no longer be used to access the document. When `null` the share does not expire.',
      }),
      t.Null(),
    ]),
  ),
  views: t.ReadonlyOptional(
    t.Number({
      description: 'The number of times the shared page has been viewed.',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this share was created', readOnly: true }),
  ),
  createdBy: t.ReadonlyOptional(t.Union([UserSchema, t.Null()])),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this share was edited', readOnly: true }),
  ),
  lastAccessedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description:
          'Date and time when this share was last viewed. Only returned to workspace admins.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const StarSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  index: t.Optional(t.String({ description: 'Index of the star in the list of stars.' })),
  documentId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Unique identifier for the starred document.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  collectionId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Unique identifier for the starred collection.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this star was created', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this star was last changed', readOnly: true }),
  ),
})

export const InviteSchema = t.Object({
  name: t.Optional(t.String({ description: 'The full name of the user being invited' })),
  email: t.Optional(t.String({ description: 'The email address to invite' })),
  role: t.Optional(UserRoleSchema),
})

export const CollectionStatusSchema = t.Literal('archived')

export const MembershipSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated user.',
      readOnly: true,
    }),
  ),
  documentId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated document, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  collectionId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated collection, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  permission: t.Optional(PermissionSchema),
  createdById: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user who created this membership.',
      readOnly: true,
    }),
  ),
  sourceId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the membership this one was inherited from, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  index: t.Optional(
    t.Union([
      t.String({ description: "The position of the collection in the user's sidebar." }),
      t.Null(),
    ]),
  ),
})

export const SearchResultSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  query: t.ReadonlyOptional(
    t.String({
      example: 'What is our hiring policy?',
      description: 'The user-provided search query',
      readOnly: true,
    }),
  ),
  answer: t.ReadonlyOptional(
    t.String({
      example: 'Our hiring policy can be summarized as…',
      description: 'An answer to the query, if possible',
      readOnly: true,
    }),
  ),
  source: t.ReadonlyOptional(
    t.UnionEnum(['api', 'app', 'mcp'], {
      example: 'app',
      description: 'The source of the query',
      readOnly: true,
      default: undefined,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this object was created', readOnly: true }),
  ),
})

export const AbilitySchema = t.Union([t.Array(t.String()), t.Boolean()], {
  example: true,
  description: 'A single permission granted by a policy',
})

export const PolicySchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Unique identifier for the object this policy references.',
      readOnly: true,
    }),
  ),
  abilities: t.Optional(
    t.Record(t.String(), AbilitySchema, {
      example: { read: true, update: true, delete: false },
      description:
        "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
    }),
  ),
})

export const GroupMembershipSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  groupId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated group.',
      readOnly: true,
    }),
  ),
  documentId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated document, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  collectionId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated collection, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  permission: t.Optional(PermissionSchema),
  createdById: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the user who created this membership.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdBy: t.Optional(UserSchema),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that this membership was created.', readOnly: true }),
  ),
  sourceId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the membership this one was inherited from, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const CollectionGroupMembershipSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  groupId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated group.',
      readOnly: true,
    }),
  ),
  documentId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated document, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  collectionId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated collection, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  permission: t.Optional(PermissionSchema),
  sourceId: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the membership this one was inherited from, if any.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const TemplateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  url: t.ReadonlyOptional(
    t.String({
      description: 'A URL path to access the template. Deprecated – prefer the `path` field.',
      readOnly: true,
      deprecated: true,
    }),
  ),
  path: t.ReadonlyOptional(
    t.String({ description: 'A URL path to access the template.', readOnly: true }),
  ),
  urlId: t.ReadonlyOptional(
    t.String({
      description: 'A short unique identifier for the template used in URLs.',
      readOnly: true,
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of the template.' })),
  data: t.Optional(
    t.Object({}, { description: 'The body of the template as a Prosemirror document.' }),
  ),
  icon: t.Optional(
    t.Union([t.String({ description: 'An emoji to use as the template icon.' }), t.Null()]),
  ),
  color: t.Optional(
    t.Union([t.String({ description: 'The color of the template icon in hex format.' }), t.Null()]),
  ),
  fullWidth: t.Optional(
    t.Boolean({ description: 'Whether the template should be displayed full width.' }),
  ),
  collectionId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated collection, if any.',
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'The date and time that the template was created.', readOnly: true }),
  ),
  createdBy: t.Optional(UserSchema),
  updatedAt: t.ReadonlyOptional(
    t.Date({
      description: 'The date and time that the template was last changed.',
      readOnly: true,
    }),
  ),
  updatedBy: t.Optional(UserSchema),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that the template was deleted.', readOnly: true }),
      t.Null(),
    ]),
  ),
  publishedAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'The date and time that the template was published.', readOnly: true }),
      t.Null(),
    ]),
  ),
})

export const WebhookSubscriptionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook subscription.',
      readOnly: true,
    }),
  ),
  name: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Production webhook',
      description: 'The descriptive name of the webhook subscription.',
    }),
  ),
  url: t.Optional(
    t.String({
      format: 'uri',
      maxLength: 1024,
      example: 'https://example.com/webhooks/outline',
      description: 'The URL that receives webhook requests.',
    }),
  ),
  secret: t.Optional(
    t.Union([
      t.String({
        example: 'ol_whs_1234567890abcdef',
        description: 'The optional secret used to sign webhook requests.',
      }),
      t.Null(),
    ]),
  ),
  events: t.Optional(
    t.Array(t.String(), {
      example: ['documents.create', 'documents.update'],
      description:
        'Event names or namespaces that trigger the webhook. `*` subscribes to all events.',
    }),
  ),
  enabled: t.ReadonlyOptional(
    t.Boolean({ description: 'Whether the webhook subscription is enabled.', readOnly: true }),
  ),
  createdBy: t.ReadonlyOptional(UserSchema),
  createdById: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user who created the webhook subscription.',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({
      description: 'The date and time that the webhook subscription was created.',
      readOnly: true,
    }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({
      description: 'The date and time that the webhook subscription was last changed.',
      readOnly: true,
    }),
  ),
})

export const ViewSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  documentId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the associated document.',
      readOnly: true,
    }),
  ),
  firstViewedAt: t.ReadonlyOptional(
    t.Date({ description: 'When the document was first viewed by the user', readOnly: true }),
  ),
  lastViewedAt: t.ReadonlyOptional(
    t.Date({ description: 'When the document was last viewed by the user', readOnly: true }),
  ),
  count: t.ReadonlyOptional(
    t.Number({
      example: 22,
      description: 'The number of times the user has viewed the document.',
      readOnly: true,
    }),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier of the user who viewed the document.',
      readOnly: true,
    }),
  ),
  user: t.Optional(UserSchema),
})

export const ApiKeySchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  name: t.Optional(t.String({ description: 'A user provided name for the API key.' })),
  scope: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'An optional list of scopes that restrict which endpoints the key can access. When `null` the key has access to all endpoints available to the user.',
      }),
      t.Null(),
    ]),
  ),
  last4: t.ReadonlyOptional(
    t.String({
      description: 'The last four characters of the key, used to help identify it.',
      readOnly: true,
    }),
  ),
  value: t.ReadonlyOptional(
    t.String({
      description:
        'The full secret value of the key. Only returned once, in the response to `apiKeys.create`.',
      readOnly: true,
    }),
  ),
  expiresAt: t.Optional(
    t.Union([t.Date({ description: 'Date and time when this key expires, if ever.' }), t.Null()]),
  ),
  lastActiveAt: t.ReadonlyOptional(
    t.Union([
      t.Date({ description: 'Date and time when this key was last used.', readOnly: true }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this key was created.', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this key was last updated.', readOnly: true }),
  ),
})

export const PinSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  documentId: t.Optional(
    t.String({ format: 'uuid', description: 'Identifier for the pinned document.' }),
  ),
  collectionId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'Identifier for the collection the document is pinned to. When `null` the document is pinned to the home screen.',
      }),
      t.Null(),
    ]),
  ),
  index: t.Optional(t.String({ description: 'The position of the pin, used for ordering.' })),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this pin was created.', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this pin was last updated.', readOnly: true }),
  ),
})

export const SubscriptionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the subscribed user.',
      readOnly: true,
    }),
  ),
  documentId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Identifier for the subscribed document, if any.' }),
      t.Null(),
    ]),
  ),
  collectionId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the subscribed collection, if any.',
      }),
      t.Null(),
    ]),
  ),
  event: t.Optional(
    t.String({ example: 'documents', description: 'The type of event that is subscribed to.' }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this subscription was created.', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({
      description: 'Date and time when this subscription was last updated.',
      readOnly: true,
    }),
  ),
})

export const NotificationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  event: t.Optional(
    t.String({ description: 'The type of event that triggered the notification.' }),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user the notification belongs to.',
      readOnly: true,
    }),
  ),
  actorId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the user that triggered the notification, if any.',
      }),
      t.Null(),
    ]),
  ),
  actor: t.Optional(UserSchema),
  documentId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Identifier for the associated document, if any.' }),
      t.Null(),
    ]),
  ),
  collectionId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated collection, if any.',
      }),
      t.Null(),
    ]),
  ),
  commentId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Identifier for the associated comment, if any.' }),
      t.Null(),
    ]),
  ),
  revisionId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Identifier for the associated revision, if any.' }),
      t.Null(),
    ]),
  ),
  fileOperationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier for the associated file operation, such as an export, if any.',
      }),
      t.Null(),
    ]),
  ),
  fileOperation: t.Optional(FileOperationSchema),
  viewedAt: t.Optional(
    t.Union([
      t.Date({
        description: 'Date and time the notification was marked as viewed, if it has been.',
      }),
      t.Null(),
    ]),
  ),
  archivedAt: t.Optional(
    t.Union([
      t.Date({ description: 'Date and time the notification was archived, if it has been.' }),
      t.Null(),
    ]),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this notification was created.', readOnly: true }),
  ),
})

export const ReactionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', description: 'Unique identifier for the object.', readOnly: true }),
  ),
  emoji: t.Optional(t.String({ description: 'The native emoji that was reacted with.' })),
  commentId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the comment this reaction belongs to.',
      readOnly: true,
    }),
  ),
  userId: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Identifier for the user that added the reaction.',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this reaction was created.', readOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(
    t.Date({ description: 'Date and time when this reaction was last updated.', readOnly: true }),
  ),
})
