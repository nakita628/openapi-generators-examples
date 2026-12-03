import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PermissionSchema = Type.Union([Type.Literal('read'), Type.Literal('read_write')], {
  ref: 'Permission',
})

export type Permission = Static<typeof PermissionSchema>

export const TextEditModeSchema = Type.Union(
  [Type.Literal('append'), Type.Literal('prepend'), Type.Literal('replace'), Type.Literal('patch')],
  {
    ref: 'TextEditMode',
    description:
      'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  },
)

export type TextEditMode = Static<typeof TextEditModeSchema>

export const UserRoleSchema = Type.Union(
  [Type.Literal('admin'), Type.Literal('member'), Type.Literal('viewer'), Type.Literal('guest')],
  { ref: 'UserRole' },
)

export type UserRole = Static<typeof UserRoleSchema>

export const UserSchema = Type.Cyclic(
  {
    UserSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Unique identifier for the object.',
          readOnly: true,
        }),
      ),
      name: Type.Optional(
        Type.String({
          description:
            'The name of this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
          examples: ['Jane Doe'],
        }),
      ),
      avatarUrl: Type.Optional(
        Type.String({
          format: 'uri',
          description:
            'The URL for the image associated with this user, it will be displayed in the application UI and email notifications.',
        }),
      ),
      color: Type.Optional(
        Type.String({
          description:
            'A color representing the user, used in the UI for avatars without an image.',
          readOnly: true,
        }),
      ),
      email: Type.Optional(
        Type.String({
          format: 'email',
          description:
            'The email associated with this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
          readOnly: true,
        }),
      ),
      role: Type.Optional(UserRoleSchema),
      isSuspended: Type.Optional(
        Type.Boolean({ description: 'Whether this user has been suspended.', readOnly: true }),
      ),
      lastActiveAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The last time this user made an API request, this value is updated at most every 5 minutes.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      timezone: Type.Optional(
        Type.Union([
          Type.String({ description: 'The timezone this user has registered.' }),
          Type.Null(),
        ]),
      ),
      createdAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time that this user first signed in or was invited as a guest.',
          readOnly: true,
        }),
      ),
      updatedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time that this user was last updated.',
          readOnly: true,
        }),
      ),
      deletedAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The date and time that this user was deleted, if applicable.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      invitedBy: Type.Optional(Type.Union([Type.Ref('UserSchema'), Type.Null()])),
    }),
  },
  'UserSchema',
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const AccessRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the document this request is for.',
      }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user that made the request.',
      }),
    ),
    user: Type.Optional(UserSchema),
    teamId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the workspace the request belongs to.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('approved'), Type.Literal('dismissed')], {
        description: 'The current status of the access request.',
      }),
    ),
    responderId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the user that responded to the request, if any.',
        }),
        Type.Null(),
      ]),
    ),
    responder: Type.Optional(UserSchema),
    respondedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the request was responded to, if any.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AccessRequest' },
)

export type AccessRequest = Static<typeof AccessRequestSchema>

export const AttachmentSchema = Type.Object(
  {
    contentType: Type.Optional(Type.String({ examples: ['image/png'] })),
    size: Type.Optional(
      Type.String({
        description:
          'The size of the attachment in bytes. Returned as a string as the value may exceed the safe integer range.',
      }),
    ),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ format: 'uri' })),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
        }),
        Type.Null(),
      ]),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user that created the attachment.',
      }),
    ),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const PaginationSchema = Type.Object(
  {
    offset: Type.Optional(Type.Number({ examples: [0] })),
    limit: Type.Optional(Type.Number({ examples: [25] })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const SortingSchema = Type.Object(
  {
    sort: Type.Optional(Type.String({ examples: ['updatedAt'] })),
    direction: Type.Optional(
      Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['DESC'] }),
    ),
  },
  { ref: 'Sorting' },
)

export type Sorting = Static<typeof SortingSchema>

export const DocumentFilterSchema = Type.Cyclic(
  {
    DocumentFilterSchema: Type.Union(
      [
        Type.Object(
          {
            field: Type.Union(
              [
                Type.Literal('createdAt'),
                Type.Literal('updatedAt'),
                Type.Literal('publishedAt'),
                Type.Literal('archivedAt'),
                Type.Literal('title'),
                Type.Literal('templateId'),
                Type.Literal('collectionId'),
                Type.Literal('createdById'),
                Type.Literal('userId'),
                Type.Literal('ownerIds'),
                Type.Literal('documentId'),
                Type.Literal('parentDocumentId'),
              ],
              { description: 'Name of the document field to filter on.' },
            ),
            operator: Type.Union(
              [
                Type.Literal('eq'),
                Type.Literal('neq'),
                Type.Literal('lt'),
                Type.Literal('lte'),
                Type.Literal('gt'),
                Type.Literal('gte'),
                Type.Literal('contains'),
                Type.Literal('startsWith'),
                Type.Literal('endsWith'),
                Type.Literal('containsStrict'),
                Type.Literal('startsWithStrict'),
                Type.Literal('endsWithStrict'),
                Type.Literal('in'),
                Type.Literal('notIn'),
                Type.Literal('isNull'),
                Type.Literal('isNotNull'),
              ],
              {
                description:
                  'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `createdById`, `userId`, `ownerIds` and `documentId` only support `eq` and `in`.',
              },
            ),
            value: Type.Optional(
              Type.Any({
                description:
                  'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). Omit for `isNull` and `isNotNull`.',
              }),
            ),
          },
          { description: 'A condition that compares a document field against a value.' },
        ),
        Type.Object(
          {
            operator: Type.Union([Type.Literal('AND'), Type.Literal('OR')]),
            filters: Type.Array(Type.Ref('DocumentFilterSchema')),
          },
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
  },
  'DocumentFilterSchema',
  { ref: 'DocumentFilter' },
)

export type DocumentFilter = Static<typeof DocumentFilterSchema>

export const DocumentsDeletedFilterSchema = Type.Cyclic(
  {
    DocumentsDeletedFilterSchema: Type.Union(
      [
        Type.Object(
          {
            field: Type.Union([Type.Literal('deletedAt'), Type.Literal('deletedById')], {
              description: 'Name of the field to filter on.',
            }),
            operator: Type.Union(
              [
                Type.Literal('eq'),
                Type.Literal('neq'),
                Type.Literal('lt'),
                Type.Literal('lte'),
                Type.Literal('gt'),
                Type.Literal('gte'),
                Type.Literal('in'),
                Type.Literal('notIn'),
                Type.Literal('isNull'),
                Type.Literal('isNotNull'),
              ],
              {
                description:
                  'Comparison operator to apply. `deletedById` only supports `eq` and `in`.',
              },
            ),
            value: Type.Optional(
              Type.Any({
                description:
                  'Value to compare against. `deletedAt` accepts an ISO 8601 date or an ISO 8601 duration (relative to now); `deletedById` accepts a user UUID (or an array of UUIDs with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
              }),
            ),
          },
          { description: 'A condition that compares a deleted-document field against a value.' },
        ),
        Type.Object(
          {
            operator: Type.Union([Type.Literal('AND'), Type.Literal('OR')]),
            filters: Type.Array(Type.Ref('DocumentsDeletedFilterSchema')),
          },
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
  },
  'DocumentsDeletedFilterSchema',
  { ref: 'DocumentsDeletedFilter' },
)

export type DocumentsDeletedFilter = Static<typeof DocumentsDeletedFilterSchema>

export const CollectionFilterSchema = Type.Cyclic(
  {
    CollectionFilterSchema: Type.Union(
      [
        Type.Object(
          {
            field: Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('createdAt'),
                Type.Literal('updatedAt'),
                Type.Literal('archivedAt'),
                Type.Literal('createdById'),
                Type.Literal('permission'),
              ],
              { description: 'Name of the collection field to filter on.' },
            ),
            operator: Type.Union(
              [
                Type.Literal('eq'),
                Type.Literal('neq'),
                Type.Literal('lt'),
                Type.Literal('lte'),
                Type.Literal('gt'),
                Type.Literal('gte'),
                Type.Literal('contains'),
                Type.Literal('startsWith'),
                Type.Literal('endsWith'),
                Type.Literal('containsStrict'),
                Type.Literal('startsWithStrict'),
                Type.Literal('endsWithStrict'),
                Type.Literal('in'),
                Type.Literal('notIn'),
                Type.Literal('isNull'),
                Type.Literal('isNotNull'),
              ],
              {
                description:
                  'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `permission` only supports `eq`, `neq`, `in`, `notIn`, `isNull` and `isNotNull`.',
              },
            ),
            value: Type.Optional(
              Type.Any({
                description:
                  'Value to compare against. May be a string, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `permission` accepts a `Permission` enum value (or an array with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
              }),
            ),
          },
          { description: 'A condition that compares a collection field against a value.' },
        ),
        Type.Object(
          {
            operator: Type.Union([Type.Literal('AND'), Type.Literal('OR')]),
            filters: Type.Array(Type.Ref('CollectionFilterSchema')),
          },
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
  },
  'CollectionFilterSchema',
  { ref: 'CollectionFilter' },
)

export type CollectionFilter = Static<typeof CollectionFilterSchema>

export const UserFilterSchema = Type.Cyclic(
  {
    UserFilterSchema: Type.Union(
      [
        Type.Object(
          {
            field: Type.Union(
              [
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('email'),
                Type.Literal('role'),
                Type.Literal('createdAt'),
                Type.Literal('updatedAt'),
                Type.Literal('lastActiveAt'),
                Type.Literal('suspendedAt'),
              ],
              { description: 'Name of the user field to filter on.' },
            ),
            operator: Type.Union(
              [
                Type.Literal('eq'),
                Type.Literal('neq'),
                Type.Literal('lt'),
                Type.Literal('lte'),
                Type.Literal('gt'),
                Type.Literal('gte'),
                Type.Literal('contains'),
                Type.Literal('startsWith'),
                Type.Literal('endsWith'),
                Type.Literal('containsStrict'),
                Type.Literal('startsWithStrict'),
                Type.Literal('endsWithStrict'),
                Type.Literal('in'),
                Type.Literal('notIn'),
                Type.Literal('isNull'),
                Type.Literal('isNotNull'),
              ],
              {
                description:
                  'Comparison operator to apply. Note that some fields only accept a subset of operators – `id` and `role` only support `eq`, `neq`, `in` and `notIn`.',
              },
            ),
            value: Type.Optional(
              Type.Any({
                description:
                  'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `role` accepts one of the values in `UserRole`. Omit for `isNull` and `isNotNull`.',
              }),
            ),
          },
          { description: 'A condition that compares a user field against a value.' },
        ),
        Type.Object(
          {
            operator: Type.Union([Type.Literal('AND'), Type.Literal('OR')]),
            filters: Type.Array(Type.Ref('UserFilterSchema')),
          },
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
  },
  'UserFilterSchema',
  { ref: 'UserFilter' },
)

export type UserFilter = Static<typeof UserFilterSchema>

export const NavigationNodeSchema = Type.Cyclic(
  {
    NavigationNodeSchema: Type.Object({
      id: Type.Optional(
        Type.String({ format: 'uuid', description: 'Unique identifier for the document.' }),
      ),
      title: Type.Optional(Type.String()),
      url: Type.Optional(Type.String()),
      children: Type.Optional(Type.Array(Type.Ref('NavigationNodeSchema'))),
    }),
  },
  'NavigationNodeSchema',
  { ref: 'NavigationNode' },
)

export type NavigationNode = Static<typeof NavigationNodeSchema>

export const PlanSchema = Type.Union(
  [
    Type.Literal('community'),
    Type.Literal('standard'),
    Type.Literal('business'),
    Type.Literal('enterprise'),
    Type.Literal('legacy'),
  ],
  { ref: 'Plan', description: 'The subscription plan that a workspace is on.' },
)

export type Plan = Static<typeof PlanSchema>

export const PlanFeatureSchema = Type.Union(
  [
    Type.Literal('auditLog'),
    Type.Literal('advancedSecurity'),
    Type.Literal('guests'),
    Type.Literal('groupSync'),
    Type.Literal('premiumIntegrations'),
    Type.Literal('apiKeyManagement'),
    Type.Literal('contentManagement'),
    Type.Literal('aiAnswers'),
    Type.Literal('customDomain'),
    Type.Literal('saml'),
  ],
  {
    ref: 'PlanFeature',
    description: 'A feature that may be entitled to a workspace based on its plan.',
  },
)

export type PlanFeature = Static<typeof PlanFeatureSchema>

export const TeamSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this workspace, it is usually auto-generated when the first SSO connection is made but can be changed if necessary.',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A short description of this workspace.' }),
        Type.Null(),
      ]),
    ),
    avatarUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL for the image associated with this workspace, it will be displayed in the workspace switcher and in the top left of the knowledge base along with the name.',
      }),
    ),
    sharing: Type.Optional(
      Type.Boolean({
        description:
          'Whether this workspace has share links globally enabled. If this value is false then all sharing UI and APIs are disabled.',
      }),
    ),
    defaultCollectionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'If set then the referenced collection is where users will be redirected to after signing in instead of the Home screen',
      }),
    ),
    defaultUserRole: Type.Optional(UserRoleSchema),
    memberCollectionCreate: Type.Optional(
      Type.Boolean({
        description:
          'Whether members are allowed to create new collections. If false then only admins can create collections.',
      }),
    ),
    memberTeamCreate: Type.Optional(
      Type.Boolean({
        description:
          'Whether members are allowed to create new groups. If false then only admins can create groups.',
      }),
    ),
    documentEmbeds: Type.Optional(
      Type.Boolean({
        description:
          'Whether this workspace has embeds in documents globally enabled. It can be disabled to reduce potential data leakage to third parties.',
      }),
    ),
    inviteRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether an invite is required to join this workspace, if false users may join with a linked SSO provider.',
      }),
    ),
    allowedDomains: Type.Optional(
      Type.Array(Type.String({ description: 'A hostname that user emails are restricted to' })),
    ),
    guestSignin: Type.Optional(
      Type.Boolean({
        description:
          'Whether this workspace has guest signin enabled. Guests can signin with an email address and are not required to have a Google Workspace/Slack SSO account once invited.',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          "Represents the subdomain at which this workspace's knowledge base can be accessed.",
      }),
    ),
    domain: Type.Optional(
      Type.Union([
        Type.String({ description: 'The custom domain configured for this workspace, if any.' }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The fully qualified URL at which this workspace's knowledge base can be accessed.",
        readOnly: true,
      }),
    ),
    passkeysEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether passkey authentication is enabled for this workspace.',
      }),
    ),
    preferences: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Workspace-level preference flags.' }),
        Type.Null(),
      ]),
    ),
    guidanceMCP: Type.Optional(
      Type.Union([
        Type.String({ description: 'Guidance text provided to MCP integrations.' }),
        Type.Null(),
      ]),
    ),
    plan: Type.Optional(PlanSchema),
    entitlements: Type.Optional(
      Type.Array(PlanFeatureSchema, {
        description:
          'The set of plan-based features that this workspace is entitled to use, derived from its current plan.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const AuthSchema = Type.Object(
  { user: Type.Optional(UserSchema), team: Type.Optional(TeamSchema) },
  { ref: 'Auth' },
)

export type Auth = Static<typeof AuthSchema>

export const CollectionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The relative URL path at which the collection can be accessed.',
        readOnly: true,
      }),
    ),
    urlId: Type.Optional(
      Type.String({
        description:
          'A short unique identifier that can be used to identify the collection instead of the UUID.',
        examples: ['hDYep1TPAM'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the collection.', examples: ['Human Resources'] }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of the collection, may contain markdown formatting',
          examples: [''],
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'The collection description as rich-text JSON, when available.' },
        ),
        Type.Null(),
      ]),
    ),
    sort: Type.Optional(
      Type.Object(
        {
          field: Type.Optional(Type.String()),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        },
        {
          description:
            'The sort of documents in the collection. Note that not all API responses respect this and it is left as a frontend concern to implement.',
        },
      ),
    ),
    index: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The position of the collection in the sidebar',
          examples: ['P'],
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A color representing the collection, this is used to help make collections more identifiable in the UI. It should be in HEX format including the #',
          examples: ['#123123'],
        }),
        Type.Null(),
      ]),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A string that represents an icon in the outline-icons package or an emoji',
        }),
        Type.Null(),
      ]),
    ),
    ownerId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The identifier of the user who owns this collection when it is a personal collection. This is `null` for regular shared collections.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ownerIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Identifiers of the users who own the collection. Owners are responsible for the collection and can manage its access. Collection owners also own every document in the collection. A collection can have at most 5 owners.',
      }),
    ),
    permission: Type.Optional(PermissionSchema),
    templateManagement: Type.Optional(PermissionSchema),
    sharing: Type.Optional(
      Type.Boolean({
        description: 'Whether public document sharing is enabled in this collection',
        default: false,
      }),
    ),
    commenting: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether commenting is enabled in this collection' }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this object was deleted',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this object was archived',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    archivedBy: Type.Optional(UserSchema),
    deprecatedReason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason the collection was archived or deleted, if one was provided.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    sourceMetadata: Type.Optional(
      Type.Union([
        Type.Object(
          {
            externalId: Type.Optional(Type.String()),
            externalName: Type.Optional(Type.String()),
            createdByName: Type.Optional(Type.String()),
          },
          {
            description:
              'Metadata about the external source this collection was imported from, if any.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Collection' },
)

export type Collection = Static<typeof CollectionSchema>

export const CommentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    data: Type.Optional(
      Type.Object({}, { description: 'The editor data representing this comment.' }),
    ),
    documentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the document this is related to.',
      }),
    ),
    parentCommentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the comment this is a child of, if any.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    createdBy: Type.Optional(UserSchema),
    createdById: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user who created this comment.',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
    resolvedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this comment was resolved, if it has been.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    resolvedBy: Type.Optional(Type.Union([UserSchema, Type.Null()])),
    resolvedById: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the user who resolved this comment, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    reactions: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'List of emoji reactions on this comment.',
        readOnly: true,
      }),
    ),
    anchorText: Type.Optional(
      Type.String({
        description:
          'The document text that the comment is anchored to, only included if includeAnchorText=true.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const DataAttributeDataTypeSchema = Type.Union(
  [Type.Literal('string'), Type.Literal('number'), Type.Literal('boolean'), Type.Literal('list')],
  { ref: 'DataAttributeDataType', description: 'The data type of the attribute value.' },
)

export type DataAttributeDataType = Static<typeof DataAttributeDataTypeSchema>

export const DataAttributeOptionsSchema = Type.Object(
  {
    icon: Type.Optional(
      Type.String({
        description: 'An icon representing the data attribute from the outline-icons package.',
      }),
    ),
    options: Type.Optional(
      Type.Array(
        Type.Object({
          value: Type.Optional(Type.String({ description: 'The label/value of the option.' })),
          color: Type.Optional(Type.String({ description: 'Optional color for the option.' })),
        }),
        { description: 'Valid options for list data type.' },
      ),
    ),
  },
  {
    ref: 'DataAttributeOptions',
    description: 'Additional options for certain data attribute types.',
  },
)

export type DataAttributeOptions = Static<typeof DataAttributeOptionsSchema>

export const DataAttributeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of this data attribute.', examples: ['Status'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description of the data attribute.',
        examples: ['The current status of the document.'],
      }),
    ),
    dataType: Type.Optional(DataAttributeDataTypeSchema),
    options: Type.Optional(DataAttributeOptionsSchema),
    pinned: Type.Optional(
      Type.Boolean({
        description: 'Whether this data attribute is pinned to the top of documents.',
        default: false,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this object was deleted',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataAttribute' },
)

export type DataAttribute = Static<typeof DataAttributeSchema>

export const DocumentDataAttributeSchema = Type.Object(
  {
    dataAttributeId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the associated data attribute.',
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.String(), Type.Boolean(), Type.Number()], {
        description: 'The value of the data attribute for this document.',
        examples: ['In Progress'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object attribute was last changed',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DocumentDataAttribute' },
)

export type DocumentDataAttribute = Static<typeof DocumentDataAttributeSchema>

export const DocumentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Identifier for the associated collection.' }),
        Type.Null(),
      ]),
    ),
    parentDocumentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the document this is a child of, if any.',
        }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the document.', examples: ['Welcome to Acme Inc'] }),
    ),
    fullWidth: Type.Optional(
      Type.Boolean({
        description: 'Whether this document should be displayed in a full-width view.',
      }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An emoji or icon associated with the document.',
          examples: ['🎉'],
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({ description: 'The color of the document icon in hex format.' }),
        Type.Null(),
      ]),
    ),
    text: Type.Optional(
      Type.String({
        description: 'The text content of the document, contains markdown formatting',
        examples: ['…'],
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'The body of the document as a Prosemirror document, returned in place of text when requested.',
          },
        ),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A URL path to access the document. Deprecated – prefer the `path` field.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'A URL path to access the document.', readOnly: true }),
    ),
    urlId: Type.Optional(
      Type.String({
        description:
          'A short unique ID that can be used to identify the document as an alternative to the UUID',
        examples: ['hDYep1TPAM'],
      }),
    ),
    collaboratorIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Identifiers of users who have edited the document.',
      }),
    ),
    ownerIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Identifiers of the users who own the document. Owners are responsible for the document and can manage its access. A document can have at most 5 owners.',
      }),
    ),
    tasks: Type.Optional(
      Type.Object(
        { completed: Type.Optional(Type.Number()), total: Type.Optional(Type.Number()) },
        { description: 'Task completion counts for the document.' },
      ),
    ),
    templateId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the template this document was created from, if any',
      }),
    ),
    revision: Type.Optional(
      Type.Number({
        description:
          'A number that is auto incrementing with every revision of the document that is saved',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    createdBy: Type.Optional(UserSchema),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
    updatedBy: Type.Optional(UserSchema),
    publishedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this object was published',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dataAttributes: Type.Optional(
      Type.Union([Type.Array(DocumentDataAttributeSchema), Type.Null()]),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this object was archived',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that this object was deleted',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    deletedBy: Type.Optional(Type.Union([UserSchema, Type.Null()])),
    deprecatedReason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason the document was archived or deleted, if one was provided.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    preferences: Type.Optional(
      Type.Union([
        Type.Object(
          {
            headingPrefix: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('numeric'),
                  Type.Literal('alphanumeric'),
                  Type.Literal('outline'),
                ],
                {
                  description: "Numbering style applied to the document's headings when rendered.",
                },
              ),
            ),
          },
          { description: 'Document-level display preferences.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentInsightSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The UTC day the rollup represents. For weekly rollups this is the first day (Monday) of the week.',
      }),
    ),
    period: Type.Optional(
      Type.Union([Type.Literal('day'), Type.Literal('week')], {
        description:
          'The length of time the rollup covers. Daily rollups are stored for recent activity, older rollups are aggregated into weekly buckets.',
      }),
    ),
    viewCount: Type.Optional(
      Type.Integer({ description: 'Total number of document views on this day.' }),
    ),
    viewerCount: Type.Optional(
      Type.Integer({ description: 'Number of unique viewers on this day.' }),
    ),
    commentCount: Type.Optional(Type.Integer({ description: 'Total comments made on this day.' })),
    reactionCount: Type.Optional(
      Type.Integer({ description: 'Total reactions added on this day.' }),
    ),
    revisionCount: Type.Optional(
      Type.Integer({ description: 'Number of document revisions on this day.' }),
    ),
    editorCount: Type.Optional(
      Type.Integer({ description: 'Number of unique editors on this day.' }),
    ),
  },
  {
    ref: 'DocumentInsight',
    description: 'A rollup of activity counts for a document over a daily or weekly period.',
  },
)

export type DocumentInsight = Static<typeof DocumentInsightSchema>

export const EventSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ examples: ['documents.create'], readOnly: true })),
    modelId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Identifier for the object this event is associated with when it is not one of document, collection, or user.',
        readOnly: true,
      }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user associated with the event, if any.',
        readOnly: true,
      }),
    ),
    actorId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The user that performed the action.',
        readOnly: true,
      }),
    ),
    authType: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('api'), Type.Literal('app'), Type.Literal('mcp'), Type.Literal('oauth')],
          { description: 'The authentication method used to perform the action.', readOnly: true },
        ),
        Type.Null(),
      ]),
    ),
    actorIpAddress: Type.Optional(
      Type.String({
        description:
          'The ip address the action was performed from. This field is only returned when the `auditLog` boolean is true.',
        examples: ['60.169.88.100'],
        readOnly: true,
      }),
    ),
    collectionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated collection, if any',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated document, if any',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this event was created',
        readOnly: true,
      }),
    ),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Additional unstructured data associated with the event',
          examples: [{ name: 'Equipment list' }],
          readOnly: true,
        },
      ),
    ),
    changes: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'The set of changes made by this event. This field is only returned when the `auditLog` boolean is true.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    actor: Type.Optional(UserSchema),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ErrorSchema = Type.Object(
  {
    ok: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    status: Type.Optional(Type.Number()),
    data: Type.Optional(Type.Object({})),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FileOperationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('import'), Type.Literal('export')], {
        description: 'The type of file operation.',
        examples: ['export'],
        readOnly: true,
      }),
    ),
    format: Type.Optional(
      Type.String({
        description: 'The file format of the resulting file.',
        examples: ['outline-markdown'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the file operation, derived from the collection name, document title, or file name.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('creating'),
          Type.Literal('uploading'),
          Type.Literal('complete'),
          Type.Literal('error'),
          Type.Literal('expired'),
        ],
        { description: 'The state of the file operation.', examples: ['complete'], readOnly: true },
      ),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An error message if the file operation failed.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(
      Type.String({
        description:
          'The size of the resulting file in bytes. Returned as a string as the value may exceed the safe integer range.',
        examples: ['2048'],
        readOnly: true,
      }),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Identifier for the associated collection, if the file operation is scoped to a single collection.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Identifier for the associated document, if the file operation is scoped to a single document.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    user: Type.Optional(UserSchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
  },
  { ref: 'FileOperation' },
)

export type FileOperation = Static<typeof FileOperationSchema>

export const GroupSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of this group.', examples: ['Engineering'] }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'A short description of this group.' }), Type.Null()]),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({ description: 'An icon or emoji to use as the group icon.' }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The color of the group icon in hex format.',
        }),
        Type.Null(),
      ]),
    ),
    externalId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An identifier for this group in an external system, if linked.',
        }),
        Type.Null(),
      ]),
    ),
    disableMentions: Type.Optional(
      Type.Boolean({ description: 'Whether mentioning this group is disabled.' }),
    ),
    externalGroup: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Details of the linked external group, if any.' }),
        Type.Null(),
      ]),
    ),
    memberCount: Type.Optional(
      Type.Number({
        description: 'The number of users that are members of the group',
        examples: [11],
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was last changed',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const OAuthClientSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of this OAuth client.', examples: ['Acme Inc'] }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A short description of this OAuth client.',
          examples: ["Integrate Acme Inc's services into Outline."],
        }),
        Type.Null(),
      ]),
    ),
    developerName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the developer who created this OAuth client.',
          examples: ['Acme Inc'],
        }),
        Type.Null(),
      ]),
    ),
    developerUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL of the developer who created this OAuth client.',
          examples: ['https://example.com'],
        }),
        Type.Null(),
      ]),
    ),
    avatarUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'A URL pointing to an image representing the OAuth client.' }),
        Type.Null(),
      ]),
    ),
    clientId: Type.Optional(
      Type.String({
        description: 'The client ID for the OAuth client.',
        examples: ['2bquf8avrpdv31par42a'],
        readOnly: true,
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({
        description:
          'The client secret for the OAuth client. Only returned when the request is authenticated with a credential whose scope permits managing OAuth clients.',
        examples: ['ol_sk_rapdv31...'],
        readOnly: true,
      }),
    ),
    clientType: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('confidential')], {
        description: 'The type of the OAuth client.',
        readOnly: true,
      }),
    ),
    redirectUris: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The redirect URIs for the OAuth client.',
        examples: [['https://example.com/callback']],
      }),
    ),
    published: Type.Optional(
      Type.Boolean({
        description: 'Whether the OAuth client is available to other workspaces.',
        examples: [true],
      }),
    ),
    lastActiveAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time when this OAuth client was last used.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this OAuth client was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this OAuth client was updated',
        readOnly: true,
      }),
    ),
  },
  { ref: 'OAuthClient' },
)

export type OAuthClient = Static<typeof OAuthClientSchema>

export const OAuthAuthenticationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    oauthClientId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated OAuthClient.',
        readOnly: true,
      }),
    ),
    oauthClient: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          developerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          developerUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          avatarUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          clientId: Type.Optional(Type.String()),
          published: Type.Optional(Type.Boolean()),
        },
        {
          description: 'A reduced, public representation of the associated OAuth client.',
          readOnly: true,
        },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated User.',
        readOnly: true,
      }),
    ),
    scope: Type.Optional(Type.Array(Type.String())),
    lastActiveAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this authentication was last used',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this authentication was created',
        readOnly: true,
      }),
    ),
  },
  { ref: 'OAuthAuthentication' },
)

export type OAuthAuthentication = Static<typeof OAuthAuthenticationSchema>

export const RevisionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated document.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the document.', readOnly: true })),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the revision, if any.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An emoji or icon associated with the revision.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The color of the revision icon in hex format.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    collaborators: Type.Optional(Type.Array(UserSchema)),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this revision was created',
        readOnly: true,
      }),
    ),
    createdBy: Type.Optional(UserSchema),
    createdById: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user who created this revision.',
        readOnly: true,
      }),
    ),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time when this revision was deleted, if applicable.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    sourceMetadata: Type.Optional(
      Type.Union([
        Type.Object(
          {
            authType: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('api'),
                    Type.Literal('app'),
                    Type.Literal('mcp'),
                    Type.Literal('oauth'),
                  ],
                  {
                    description: 'The authentication method used to create the revision.',
                    readOnly: true,
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Metadata about how the revision was created, if any.', readOnly: true },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Revision' },
)

export type Revision = Static<typeof RevisionSchema>

export const RevisionDetailSchema = Type.Intersect(
  [
    RevisionSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object(
          {},
          { description: 'The body of the revision as a Prosemirror document.', readOnly: true },
        ),
      ),
      text: Type.Optional(
        Type.String({
          description: 'Body of the document, may contain markdown formatting',
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'RevisionDetail' },
)

export type RevisionDetail = Static<typeof RevisionDetailSchema>

export const ShareSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    documentTitle: Type.Optional(
      Type.String({
        description: 'Title of the shared document.',
        examples: ['React best practices'],
        readOnly: true,
      }),
    ),
    documentUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'URL of the original document.', readOnly: true }),
    ),
    sourceTitle: Type.Optional(
      Type.String({ description: 'Title of the shared document or collection.', readOnly: true }),
    ),
    sourcePath: Type.Optional(
      Type.String({ description: 'Path of the shared document or collection.', readOnly: true }),
    ),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier of the shared document, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier of the shared collection, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    urlId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short URL identifier for the share, if set.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL of the publicly shared document.',
        readOnly: true,
      }),
    ),
    domain: Type.Optional(
      Type.Union([
        Type.String({ description: 'Custom domain the share is served on, if any.' }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        }),
        Type.Null(),
      ]),
    ),
    iconUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 4096,
          description:
            'URL of an icon displayed on the publicly shared page, overriding the workspace branding.',
        }),
        Type.Null(),
      ]),
    ),
    published: Type.Optional(
      Type.Boolean({
        description: 'If true the share can be loaded without a user account.',
        examples: [false],
      }),
    ),
    includeChildDocuments: Type.Optional(
      Type.Boolean({
        description: 'If to also give permission to view documents nested beneath this one.',
        examples: [true],
      }),
    ),
    allowSubscriptions: Type.Optional(
      Type.Boolean({
        description:
          'Whether visitors to the public share can subscribe to receive email notifications when the document is updated. Requires SMTP to be configured on the workspace.',
        examples: [true],
      }),
    ),
    allowIndexing: Type.Optional(
      Type.Boolean({ description: 'Whether the shared page may be indexed by search engines.' }),
    ),
    showLastUpdated: Type.Optional(
      Type.Boolean({ description: 'Whether to show the last-updated time on the shared page.' }),
    ),
    showTOC: Type.Optional(
      Type.Boolean({ description: 'Whether to show a table of contents on the shared page.' }),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time when the share link expires and can no longer be used to access the document. When `null` the share does not expire.',
        }),
        Type.Null(),
      ]),
    ),
    views: Type.Optional(
      Type.Number({
        description: 'The number of times the shared page has been viewed.',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this share was created',
        readOnly: true,
      }),
    ),
    createdBy: Type.Optional(Type.Union([UserSchema, Type.Null()])),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this share was edited',
        readOnly: true,
      }),
    ),
    lastAccessedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time when this share was last viewed. Only returned to workspace admins.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Share' },
)

export type Share = Static<typeof ShareSchema>

export const StarSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    index: Type.Optional(Type.String({ description: 'Index of the star in the list of stars.' })),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier for the starred document.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier for the starred collection.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this star was created',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this star was last changed',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Star' },
)

export type Star = Static<typeof StarSchema>

export const InviteSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The full name of the user being invited' })),
    email: Type.Optional(Type.String({ description: 'The email address to invite' })),
    role: Type.Optional(UserRoleSchema),
  },
  { ref: 'Invite' },
)

export type Invite = Static<typeof InviteSchema>

export const CollectionStatusSchema = Type.Literal('archived', { ref: 'CollectionStatus' })

export type CollectionStatus = Static<typeof CollectionStatusSchema>

export const MembershipSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique identifier for the object.', readOnly: true }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated user.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated collection, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    permission: Type.Optional(PermissionSchema),
    createdById: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user who created this membership.',
        readOnly: true,
      }),
    ),
    sourceId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the membership this one was inherited from, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    index: Type.Optional(
      Type.Union([
        Type.String({ description: "The position of the collection in the user's sidebar." }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Membership' },
)

export type Membership = Static<typeof MembershipSchema>

export const SearchResultSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    query: Type.Optional(
      Type.String({
        description: 'The user-provided search query',
        examples: ['What is our hiring policy?'],
        readOnly: true,
      }),
    ),
    answer: Type.Optional(
      Type.String({
        description: 'An answer to the query, if possible',
        examples: ['Our hiring policy can be summarized as…'],
        readOnly: true,
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('api'), Type.Literal('app'), Type.Literal('mcp')], {
        description: 'The source of the query',
        examples: ['app'],
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this object was created',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SearchResult' },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const AbilitySchema = Type.Union([Type.Array(Type.String()), Type.Boolean()], {
  ref: 'Ability',
  description: 'A single permission granted by a policy',
  examples: [true],
})

export type Ability = Static<typeof AbilitySchema>

export const PolicySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object this policy references.',
        readOnly: true,
      }),
    ),
    abilities: Type.Optional(
      Type.Record(Type.String(), AbilitySchema, {
        description:
          "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
        examples: [{ read: true, update: true, delete: false }],
      }),
    ),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const GroupMembershipSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique identifier for the object.', readOnly: true }),
    ),
    groupId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated group.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated collection, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    permission: Type.Optional(PermissionSchema),
    createdById: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the user who created this membership.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    createdBy: Type.Optional(UserSchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this membership was created.',
        readOnly: true,
      }),
    ),
    sourceId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the membership this one was inherited from, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GroupMembership' },
)

export type GroupMembership = Static<typeof GroupMembershipSchema>

export const CollectionGroupMembershipSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique identifier for the object.', readOnly: true }),
    ),
    groupId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated group.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated collection, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    permission: Type.Optional(PermissionSchema),
    sourceId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the membership this one was inherited from, if any.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CollectionGroupMembership' },
)

export type CollectionGroupMembership = Static<typeof CollectionGroupMembershipSchema>

export const TemplateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A URL path to access the template. Deprecated – prefer the `path` field.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'A URL path to access the template.', readOnly: true }),
    ),
    urlId: Type.Optional(
      Type.String({
        description: 'A short unique identifier for the template used in URLs.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the template.' })),
    data: Type.Optional(
      Type.Object({}, { description: 'The body of the template as a Prosemirror document.' }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({ description: 'An emoji to use as the template icon.' }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({ description: 'The color of the template icon in hex format.' }),
        Type.Null(),
      ]),
    ),
    fullWidth: Type.Optional(
      Type.Boolean({ description: 'Whether the template should be displayed full width.' }),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated collection, if any.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the template was created.',
        readOnly: true,
      }),
    ),
    createdBy: Type.Optional(UserSchema),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the template was last changed.',
        readOnly: true,
      }),
    ),
    updatedBy: Type.Optional(UserSchema),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that the template was deleted.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    publishedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that the template was published.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const WebhookSubscriptionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the webhook subscription.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The descriptive name of the webhook subscription.',
        examples: ['Production webhook'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'The URL that receives webhook requests.',
        examples: ['https://example.com/webhooks/outline'],
      }),
    ),
    secret: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The optional secret used to sign webhook requests.',
          examples: ['ol_whs_1234567890abcdef'],
        }),
        Type.Null(),
      ]),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Event names or namespaces that trigger the webhook. `*` subscribes to all events.',
        examples: [['documents.create', 'documents.update']],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the webhook subscription is enabled.', readOnly: true }),
    ),
    createdBy: Type.Optional(UserSchema),
    createdById: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user who created the webhook subscription.',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the webhook subscription was created.',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the webhook subscription was last changed.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'WebhookSubscription' },
)

export type WebhookSubscription = Static<typeof WebhookSubscriptionSchema>

export const ViewSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique identifier for the object.', readOnly: true }),
    ),
    documentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the associated document.',
        readOnly: true,
      }),
    ),
    firstViewedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the document was first viewed by the user',
        readOnly: true,
      }),
    ),
    lastViewedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the document was last viewed by the user',
        readOnly: true,
      }),
    ),
    count: Type.Optional(
      Type.Number({
        description: 'The number of times the user has viewed the document.',
        examples: [22],
        readOnly: true,
      }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the user who viewed the document.',
        readOnly: true,
      }),
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'View' },
)

export type View = Static<typeof ViewSchema>

export const ApiKeySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'A user provided name for the API key.' })),
    scope: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'An optional list of scopes that restrict which endpoints the key can access. When `null` the key has access to all endpoints available to the user.',
        }),
        Type.Null(),
      ]),
    ),
    last4: Type.Optional(
      Type.String({
        description: 'The last four characters of the key, used to help identify it.',
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The full secret value of the key. Only returned once, in the response to `apiKeys.create`.',
        readOnly: true,
      }),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time when this key expires, if ever.',
        }),
        Type.Null(),
      ]),
    ),
    lastActiveAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time when this key was last used.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this key was created.',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this key was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const PinSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifier for the pinned document.' }),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Identifier for the collection the document is pinned to. When `null` the document is pinned to the home screen.',
        }),
        Type.Null(),
      ]),
    ),
    index: Type.Optional(
      Type.String({ description: 'The position of the pin, used for ordering.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this pin was created.',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this pin was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Pin' },
)

export type Pin = Static<typeof PinSchema>

export const SubscriptionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the subscribed user.',
        readOnly: true,
      }),
    ),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the subscribed document, if any.',
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the subscribed collection, if any.',
        }),
        Type.Null(),
      ]),
    ),
    event: Type.Optional(
      Type.String({
        description: 'The type of event that is subscribed to.',
        examples: ['documents'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this subscription was created.',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this subscription was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    event: Type.Optional(
      Type.String({ description: 'The type of event that triggered the notification.' }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user the notification belongs to.',
        readOnly: true,
      }),
    ),
    actorId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the user that triggered the notification, if any.',
        }),
        Type.Null(),
      ]),
    ),
    actor: Type.Optional(UserSchema),
    documentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
        }),
        Type.Null(),
      ]),
    ),
    collectionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated collection, if any.',
        }),
        Type.Null(),
      ]),
    ),
    commentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated comment, if any.',
        }),
        Type.Null(),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated revision, if any.',
        }),
        Type.Null(),
      ]),
    ),
    fileOperationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated file operation, such as an export, if any.',
        }),
        Type.Null(),
      ]),
    ),
    fileOperation: Type.Optional(FileOperationSchema),
    viewedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time the notification was marked as viewed, if it has been.',
        }),
        Type.Null(),
      ]),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time the notification was archived, if it has been.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this notification was created.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const ReactionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the object.',
        readOnly: true,
      }),
    ),
    emoji: Type.Optional(Type.String({ description: 'The native emoji that was reacted with.' })),
    commentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the comment this reaction belongs to.',
        readOnly: true,
      }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier for the user that added the reaction.',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this reaction was created.',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this reaction was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Reaction' },
)

export type Reaction = Static<typeof ReactionSchema>

export const RetryAfterHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RateLimitLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RateLimitRemainingHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RateLimitResetHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const ValidationResponse = {
  description: 'The request failed one or more validations.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'The current API key is not authorized to perform this action.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthenticatedResponse = {
  description: 'The API key is missing or otherwise invalid.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
        toStandardSchemaV1(
          Type.Object({
            ok: Type.Optional(Type.Boolean({ examples: [false] })),
            error: Type.Optional(Type.String({ examples: ['rate_limit_exceeded'] })),
            status: Type.Optional(Type.Number({ examples: [429] })),
          }),
        ),
      ),
    },
  },
}
