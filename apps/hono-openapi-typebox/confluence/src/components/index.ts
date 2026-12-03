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

export const AccountIdSchema = Type.Object({ accountId: Type.String() }, { ref: 'AccountId' })

export type AccountId = Static<typeof AccountIdSchema>

export const AccountIdEmailRecordSchema = Type.Object(
  { accountId: Type.String(), email: Type.String() },
  { ref: 'AccountIdEmailRecord' },
)

export type AccountIdEmailRecord = Static<typeof AccountIdEmailRecordSchema>

export const AccountIdEmailRecordArraySchema = Type.Array(AccountIdEmailRecordSchema, {
  ref: 'AccountIdEmailRecordArray',
})

export type AccountIdEmailRecordArray = Static<typeof AccountIdEmailRecordArraySchema>

export const AffectedObjectSchema = Type.Object(
  { name: Type.String(), objectType: Type.String() },
  { ref: 'AffectedObject' },
)

export type AffectedObject = Static<typeof AffectedObjectSchema>

export const AsyncIdSchema = Type.Object({ asyncId: Type.String() }, { ref: 'AsyncId' })

export type AsyncId = Static<typeof AsyncIdSchema>

export const AsyncIdArraySchema = Type.Array(AsyncIdSchema, { ref: 'AsyncIdArray' })

export type AsyncIdArray = Static<typeof AsyncIdArraySchema>

export const AttachmentUpdateSchema = Type.Object(
  {
    version: Type.Object(
      { number: Type.Integer({ description: 'The version number.' }) },
      {
        description:
          'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
      },
    ),
    id: Type.String({ description: 'The ID of the attachment to be updated.' }),
    type: Type.Literal('attachment', { description: 'Set this to `attachment`.' }),
    title: Type.Optional(
      Type.String({ maxLength: 255, description: 'The updated name of the attachment.' }),
    ),
    metadata: Type.Optional(
      Type.Object({
        mediaType: Type.Optional(
          Type.String({ description: "The media type of the attachment, e.g. 'img/jpg'." }),
        ),
        comment: Type.Optional(Type.String({ description: 'The comment for this update.' })),
      }),
    ),
    container: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'The `id` of the parent content.' }),
          type: Type.String({
            description:
              'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
          }),
        },
        { description: 'The new content to attach the attachment to.' },
      ),
    ),
  },
  { ref: 'AttachmentUpdate' },
)

export type AttachmentUpdate = Static<typeof AttachmentUpdateSchema>

export const OperationCheckResultSchema = Type.Object(
  {
    operation: Type.Union(
      [
        Type.Literal('administer'),
        Type.Literal('archive'),
        Type.Literal('clear_permissions'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('create_space'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('restrict_content'),
        Type.Literal('update'),
        Type.Literal('use'),
      ],
      { description: 'The operation itself.' },
    ),
    targetType: Type.String({
      description:
        'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
    }),
  },
  {
    ref: 'OperationCheckResult',
    description: 'An operation and the target entity that it applies to, e.g. create page.',
  },
)

export type OperationCheckResult = Static<typeof OperationCheckResultSchema>

export const GenericUserNameSchema = Type.Union([
  Type.String({
    ref: 'GenericUserName',
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  }),
  Type.Null(),
])

export type GenericUserName = Static<typeof GenericUserNameSchema>

export const GenericUserKeySchema = Type.Union([
  Type.String({
    ref: 'GenericUserKey',
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  }),
  Type.Null(),
])

export type GenericUserKey = Static<typeof GenericUserKeySchema>

export const GenericAccountIdSchema = Type.Union([
  Type.String({
    ref: 'GenericAccountId',
    description:
      'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
  }),
  Type.Null(),
])

export type GenericAccountId = Static<typeof GenericAccountIdSchema>

export const ChangedValueSchema = Type.Object(
  {
    name: Type.String(),
    oldValue: Type.String(),
    hiddenOldValue: Type.Optional(Type.String()),
    newValue: Type.String(),
    hiddenNewValue: Type.Optional(Type.String()),
  },
  { ref: 'ChangedValue' },
)

export type ChangedValue = Static<typeof ChangedValueSchema>

export const AuditRecordSchema = Type.Object(
  {
    author: Type.Object({
      type: Type.Optional(Type.Literal('user', { default: 'user' })),
      displayName: Type.String(),
      operations: Type.Optional(Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()])),
      username: Type.Optional(GenericUserNameSchema),
      userKey: Type.Optional(GenericUserKeySchema),
      accountId: Type.Optional(GenericAccountIdSchema),
      accountType: Type.Optional(Type.String()),
      externalCollaborator: Type.Optional(
        Type.Boolean({ description: 'This is deprecated. Use `isGuest` instead.' }),
      ),
      isExternalCollaborator: Type.Optional(
        Type.Boolean({
          description:
            'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
        }),
      ),
      isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
      publicName: Type.Optional(
        Type.String({
          description: 'The public name or nickname of the user. Will always contain a value.',
        }),
      ),
    }),
    remoteAddress: Type.String(),
    creationDate: Type.Integer({
      description: 'The creation date-time of the audit record, as a timestamp.',
    }),
    summary: Type.String(),
    description: Type.String(),
    category: Type.String(),
    sysAdmin: Type.Boolean(),
    superAdmin: Type.Optional(Type.Boolean()),
    affectedObject: AffectedObjectSchema,
    changedValues: Type.Array(ChangedValueSchema),
    associatedObjects: Type.Array(AffectedObjectSchema),
  },
  { ref: 'AuditRecord' },
)

export type AuditRecord = Static<typeof AuditRecordSchema>

export const GenericLinksSchema = Type.Record(
  Type.String(),
  Type.Union([Type.Any(), Type.String()]),
  { ref: 'GenericLinks' },
)

export type GenericLinks = Static<typeof GenericLinksSchema>

export const AuditRecordArraySchema = Type.Object(
  {
    results: Type.Array(AuditRecordSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'AuditRecordArray' },
)

export type AuditRecordArray = Static<typeof AuditRecordArraySchema>

export const AuditRecordCreateSchema = Type.Object(
  {
    author: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Literal('user', { description: "Set to 'user'.", default: 'user' }),
          ),
          displayName: Type.Optional(
            Type.String({
              description: 'The name that is displayed on the audit log in the Confluence UI.',
            }),
          ),
          operations: Type.Optional(
            Type.Array(OperationCheckResultSchema, { description: 'Always defaults to null.' }),
          ),
          username: Type.Optional(GenericUserNameSchema),
          userKey: Type.Optional(GenericUserKeySchema),
        },
        {
          description:
            "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
        },
      ),
    ),
    remoteAddress: Type.String({
      description: 'The IP address of the computer where the event was initiated from.',
    }),
    creationDate: Type.Optional(
      Type.Integer({
        description:
          'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
      }),
    ),
    summary: Type.Optional(
      Type.String({
        description:
          "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
      }),
    ),
    sysAdmin: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the event was actioned by a system administrator.',
        default: false,
      }),
    ),
    affectedObject: Type.Optional(AffectedObjectSchema),
    changedValues: Type.Optional(
      Type.Array(ChangedValueSchema, { description: 'The values that were changed in the event.' }),
    ),
    associatedObjects: Type.Optional(
      Type.Array(AffectedObjectSchema, {
        description:
          'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
      }),
    ),
  },
  { ref: 'AuditRecordCreate' },
)

export type AuditRecordCreate = Static<typeof AuditRecordCreateSchema>

export const ContentStateSchema = Type.Object(
  {
    id: Type.Integer({
      description: 'identifier of content state. If 0, 1, or 2, this is a default space state',
    }),
    name: Type.String({ description: 'name of content state.' }),
    color: Type.String({ description: 'hex string representing color of state' }),
  },
  { ref: 'ContentState' },
)

export type ContentState = Static<typeof ContentStateSchema>

export const AvailableContentStatesSchema = Type.Object(
  {
    spaceContentStates: Type.Array(ContentStateSchema, {
      description:
        'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
    }),
    customContentStates: Type.Array(ContentStateSchema, {
      description:
        'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
    }),
  },
  { ref: 'AvailableContentStates' },
)

export type AvailableContentStates = Static<typeof AvailableContentStatesSchema>

export const LabelSchema = Type.Object(
  { prefix: Type.String(), name: Type.String(), id: Type.String(), label: Type.String() },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const EmbeddableSchema = Type.Any({ ref: 'Embeddable' })

export type Embeddable = Static<typeof EmbeddableSchema>

export const EmbeddedContentSchema = Type.Object(
  {
    entityId: Type.Optional(Type.Integer()),
    entityType: Type.Optional(Type.String()),
    entity: Type.Optional(EmbeddableSchema),
  },
  { ref: 'EmbeddedContent' },
)

export type EmbeddedContent = Static<typeof EmbeddedContentSchema>

export const SuperBatchWebResourcesSchema = Type.Object(
  {
    uris: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
        css: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
        js: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
      }),
    ),
    tags: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.String()),
        css: Type.Optional(Type.String()),
        data: Type.Optional(Type.String()),
        js: Type.Optional(Type.String()),
      }),
    ),
    metatags: Type.Optional(Type.String()),
    _expandable: Type.Optional(Type.Any()),
  },
  { ref: 'SuperBatchWebResources' },
)

export type SuperBatchWebResources = Static<typeof SuperBatchWebResourcesSchema>

export const WebResourceDependenciesSchema = Type.Object(
  {
    _expandable: Type.Optional(
      Type.Object({ uris: Type.Optional(Type.Union([Type.String(), Type.Any()])) }),
    ),
    keys: Type.Optional(Type.Array(Type.String())),
    contexts: Type.Optional(Type.Array(Type.String())),
    uris: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
        css: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
        js: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
        _expandable: Type.Optional(
          Type.Object({
            css: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
            js: Type.Optional(Type.Union([Type.Array(Type.String()), Type.String()])),
          }),
        ),
      }),
    ),
    tags: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.String()),
        css: Type.Optional(Type.String()),
        data: Type.Optional(Type.String()),
        js: Type.Optional(Type.String()),
        _expandable: Type.Optional(Type.Any()),
      }),
    ),
    superbatch: Type.Optional(SuperBatchWebResourcesSchema),
  },
  { ref: 'WebResourceDependencies' },
)

export type WebResourceDependencies = Static<typeof WebResourceDependenciesSchema>

export const ContentBodySchema = Type.Object(
  {
    value: Type.String(),
    representation: Type.Union([
      Type.Literal('view'),
      Type.Literal('export_view'),
      Type.Literal('styled_view'),
      Type.Literal('storage'),
      Type.Literal('editor'),
      Type.Literal('editor2'),
      Type.Literal('anonymous_export_view'),
      Type.Literal('wiki'),
      Type.Literal('atlas_doc_format'),
      Type.Literal('raw'),
    ]),
    embeddedContent: Type.Optional(Type.Array(EmbeddedContentSchema)),
    webresource: Type.Optional(WebResourceDependenciesSchema),
    mediaToken: Type.Optional(
      Type.Object({
        collectionIds: Type.Optional(Type.Array(Type.String())),
        contentId: Type.Optional(Type.String()),
        expiryDateTime: Type.Optional(Type.String()),
        fileIds: Type.Optional(Type.Array(Type.String())),
        token: Type.Optional(Type.String()),
      }),
    ),
    _expandable: Type.Optional(
      Type.Object({
        content: Type.Optional(Type.String()),
        embeddedContent: Type.Optional(Type.String()),
        webresource: Type.Optional(Type.String()),
        mediaToken: Type.Optional(Type.String()),
      }),
    ),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'ContentBody' },
)

export type ContentBody = Static<typeof ContentBodySchema>

export const ContentTemplateBodySchema = Type.Object(
  {
    view: Type.Optional(ContentBodySchema),
    export_view: Type.Optional(ContentBodySchema),
    styled_view: Type.Optional(ContentBodySchema),
    storage: Type.Optional(ContentBodySchema),
    editor: Type.Optional(ContentBodySchema),
    editor2: Type.Optional(ContentBodySchema),
    wiki: Type.Optional(ContentBodySchema),
    atlas_doc_format: Type.Optional(ContentBodySchema),
    anonymous_export_view: Type.Optional(ContentBodySchema),
  },
  {
    ref: 'ContentTemplateBody',
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  },
)

export type ContentTemplateBody = Static<typeof ContentTemplateBodySchema>

export const BlueprintTemplateSchema = Type.Object(
  {
    templateId: Type.String(),
    originalTemplate: Type.Object({ pluginKey: Type.String(), moduleKey: Type.String() }),
    referencingBlueprint: Type.String(),
    name: Type.String(),
    description: Type.String(),
    space: Type.Optional(Type.Any()),
    labels: Type.Array(LabelSchema),
    templateType: Type.String(),
    editorVersion: Type.Optional(Type.String()),
    body: Type.Optional(ContentTemplateBodySchema),
    _expandable: Type.Optional(Type.Object({ body: Type.Optional(Type.String()) })),
    _links: GenericLinksSchema,
  },
  { ref: 'BlueprintTemplate' },
)

export type BlueprintTemplate = Static<typeof BlueprintTemplateSchema>

export const BlueprintTemplateArraySchema = Type.Object(
  {
    results: Type.Array(BlueprintTemplateSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'BlueprintTemplateArray' },
)

export type BlueprintTemplateArray = Static<typeof BlueprintTemplateArraySchema>

export const ButtonLookAndFeelSchema = Type.Union([
  Type.Object(
    { backgroundColor: Type.String(), color: Type.String() },
    { ref: 'ButtonLookAndFeel' },
  ),
  Type.Null(),
])

export type ButtonLookAndFeel = Static<typeof ButtonLookAndFeelSchema>

export const BreadcrumbSchema = Type.Object(
  { label: Type.String(), url: Type.String(), separator: Type.String() },
  { ref: 'Breadcrumb' },
)

export type Breadcrumb = Static<typeof BreadcrumbSchema>

export const ConnectModuleSchema = Type.Object(
  {},
  {
    ref: 'ConnectModule',
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/confluence/modules/admin-page/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
    examples: [
      {
        key: 'my-webitem',
        location: 'system.admin/globalsettings',
        url: '/my-web-item',
        name: { value: 'My Web Item' },
      },
    ],
  },
)

export type ConnectModule = Static<typeof ConnectModuleSchema>

export const ConnectModulesSchema = Type.Object(
  {
    modules: Type.Array(ConnectModuleSchema, {
      description:
        'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
    }),
  },
  {
    ref: 'ConnectModules',
    examples: [
      {
        webItems: [
          {
            key: 'my-webitem',
            location: 'system.admin/globalsettings',
            url: '/my-web-item',
            name: { value: 'My Web Item' },
          },
        ],
        adminPages: [
          { key: 'my-admin-page', name: { value: 'My Admin Page' }, url: '/my-admin-page' },
        ],
      },
    ],
  },
)

export type ConnectModules = Static<typeof ConnectModulesSchema>

export const ContainerSchema = Type.Union([
  Type.Any({
    ref: 'Container',
    description:
      'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
  }),
  Type.Null(),
])

export type Container = Static<typeof ContainerSchema>

export const ContainerLookAndFeelSchema = Type.Union([
  Type.Object(
    {
      background: Type.String(),
      backgroundAttachment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      backgroundBlendMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      backgroundClip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      backgroundColor: Type.Union([Type.String(), Type.Null()]),
      backgroundImage: Type.Union([Type.String(), Type.Null()]),
      backgroundOrigin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      backgroundPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      backgroundRepeat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      backgroundSize: Type.Union([Type.String(), Type.Null()]),
      padding: Type.String(),
      borderRadius: Type.String(),
    },
    { ref: 'ContainerLookAndFeel' },
  ),
  Type.Null(),
])

export type ContainerLookAndFeel = Static<typeof ContainerLookAndFeelSchema>

export const ContainerSummarySchema = Type.Object(
  { title: Type.String(), displayUrl: Type.String() },
  { ref: 'ContainerSummary' },
)

export type ContainerSummary = Static<typeof ContainerSummarySchema>

export const IconSchema = Type.Union([
  Type.Object(
    {
      path: Type.String(),
      width: Type.Integer(),
      height: Type.Integer(),
      isDefault: Type.Boolean(),
    },
    {
      ref: 'Icon',
      description:
        "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
    },
  ),
  Type.Null(),
])

export type Icon = Static<typeof IconSchema>

export const UserDetailsSchema = Type.Object(
  {
    business: Type.Optional(
      Type.Object({
        position: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
        department: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
        location: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
      }),
    ),
    personal: Type.Optional(
      Type.Object({
        phone: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
        im: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
        website: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
        email: Type.Optional(
          Type.String({
            description:
              'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          }),
        ),
      }),
    ),
  },
  { ref: 'UserDetails' },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const SpaceDescriptionSchema = Type.Object(
  {
    value: Type.String(),
    representation: Type.Union([Type.Literal('plain'), Type.Literal('view')]),
    embeddedContent: Type.Array(Type.Object({})),
  },
  { ref: 'SpaceDescription' },
)

export type SpaceDescription = Static<typeof SpaceDescriptionSchema>

export const ContentChildTypeSchema = Type.Object(
  {
    attachment: Type.Optional(Type.Object({ value: Type.Boolean(), _links: GenericLinksSchema })),
    comment: Type.Optional(Type.Object({ value: Type.Boolean(), _links: GenericLinksSchema })),
    page: Type.Optional(Type.Object({ value: Type.Boolean(), _links: GenericLinksSchema })),
    _expandable: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.String()),
        attachment: Type.Optional(Type.String()),
        comment: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        whiteboard: Type.Optional(Type.String()),
        database: Type.Optional(Type.String()),
        embed: Type.Optional(Type.String()),
        folder: Type.Optional(Type.String()),
      }),
    ),
  },
  {
    ref: 'ContentChildType',
    description:
      "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
  },
)

export type ContentChildType = Static<typeof ContentChildTypeSchema>

export const GroupSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('group', { default: 'group' })),
    name: Type.String(),
    id: Type.String(),
    usageType: Type.Optional(
      Type.Union([Type.Literal('USERBASE_GROUP'), Type.Literal('TEAM_COLLABORATION')], {
        description:
          'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
        default: 'USERBASE_GROUP',
      }),
    ),
    managedBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADMINS'),
          Type.Literal('EXTERNAL'),
          Type.Literal('TEAM_MEMBERS'),
          Type.Literal('OPEN'),
        ],
        {
          description:
            'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
          default: 'ADMINS',
        },
      ),
    ),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const GroupArraySchema = Type.Object(
  {
    results: Type.Array(GroupSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
  },
  { ref: 'GroupArray' },
)

export type GroupArray = Static<typeof GroupArraySchema>

export const LabelArraySchema = Type.Object(
  {
    results: Type.Array(LabelSchema),
    start: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    size: Type.Integer(),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'LabelArray' },
)

export type LabelArray = Static<typeof LabelArraySchema>

export const SpaceSettingsSchema = Type.Union([
  Type.Object(
    {
      routeOverrideEnabled: Type.Boolean({
        description:
          'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
      }),
      editor: Type.Optional(
        Type.Object({ page: Type.String(), blogpost: Type.String(), default: Type.String() }),
      ),
      contentMode: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('standard'), Type.Literal('compact')], {
            description:
              'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
          }),
          Type.Null(),
        ]),
      ),
      spaceKey: Type.Optional(Type.String()),
      _links: GenericLinksSchema,
    },
    { ref: 'SpaceSettings' },
  ),
  Type.Null(),
])

export type SpaceSettings = Static<typeof SpaceSettingsSchema>

export const ThemeSchema = Type.Object(
  {
    themeKey: Type.String(),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    icon: Type.Optional(IconSchema),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'Theme' },
)

export type Theme = Static<typeof ThemeSchema>

export const MenusLookAndFeelSchema = Type.Object(
  { hoverOrFocus: Type.Object({ backgroundColor: Type.String() }), color: Type.String() },
  { ref: 'MenusLookAndFeel' },
)

export type MenusLookAndFeel = Static<typeof MenusLookAndFeelSchema>

export const NavigationLookAndFeelSchema = Type.Union([
  Type.Object(
    {
      color: Type.String(),
      highlightColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      hoverOrFocus: Type.Object({ backgroundColor: Type.String(), color: Type.String() }),
    },
    { ref: 'NavigationLookAndFeel' },
  ),
  Type.Null(),
])

export type NavigationLookAndFeel = Static<typeof NavigationLookAndFeelSchema>

export const SearchFieldLookAndFeelSchema = Type.Union([
  Type.Object(
    { backgroundColor: Type.String(), color: Type.String() },
    { ref: 'SearchFieldLookAndFeel' },
  ),
  Type.Null(),
])

export type SearchFieldLookAndFeel = Static<typeof SearchFieldLookAndFeelSchema>

export const HeaderLookAndFeelSchema = Type.Object(
  {
    backgroundColor: Type.String(),
    button: ButtonLookAndFeelSchema,
    primaryNavigation: NavigationLookAndFeelSchema,
    secondaryNavigation: NavigationLookAndFeelSchema,
    search: SearchFieldLookAndFeelSchema,
  },
  { ref: 'HeaderLookAndFeel' },
)

export type HeaderLookAndFeel = Static<typeof HeaderLookAndFeelSchema>

export const TopNavigationLookAndFeelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    highlightColor: Type.String(),
    hoverOrFocus: Type.Optional(
      Type.Object({
        backgroundColor: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'TopNavigationLookAndFeel' },
)

export type TopNavigationLookAndFeel = Static<typeof TopNavigationLookAndFeelSchema>

export const HorizontalHeaderLookAndFeelSchema = Type.Object(
  {
    backgroundColor: Type.String(),
    button: Type.Optional(ButtonLookAndFeelSchema),
    primaryNavigation: TopNavigationLookAndFeelSchema,
    secondaryNavigation: Type.Optional(NavigationLookAndFeelSchema),
    search: Type.Optional(SearchFieldLookAndFeelSchema),
  },
  { ref: 'HorizontalHeaderLookAndFeel' },
)

export type HorizontalHeaderLookAndFeel = Static<typeof HorizontalHeaderLookAndFeelSchema>

export const ScreenLookAndFeelSchema = Type.Object(
  {
    background: Type.String(),
    backgroundAttachment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundBlendMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundClip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundImage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundOrigin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundRepeat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundSize: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layer: Type.Optional(
      Type.Union([
        Type.Object({ width: Type.Optional(Type.String()), height: Type.Optional(Type.String()) }),
        Type.Null(),
      ]),
    ),
    gutterTop: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gutterRight: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gutterBottom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gutterLeft: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScreenLookAndFeel' },
)

export type ScreenLookAndFeel = Static<typeof ScreenLookAndFeelSchema>

export const ContentLookAndFeelSchema = Type.Object(
  {
    screen: Type.Optional(ScreenLookAndFeelSchema),
    container: Type.Optional(ContainerLookAndFeelSchema),
    header: Type.Optional(ContainerLookAndFeelSchema),
    body: Type.Optional(ContainerLookAndFeelSchema),
  },
  { ref: 'ContentLookAndFeel' },
)

export type ContentLookAndFeel = Static<typeof ContentLookAndFeelSchema>

export const LookAndFeelSchema = Type.Object(
  {
    headings: Type.Object({ color: Type.String() }),
    links: Type.Object({ color: Type.String() }),
    menus: MenusLookAndFeelSchema,
    header: HeaderLookAndFeelSchema,
    horizontalHeader: Type.Optional(HorizontalHeaderLookAndFeelSchema),
    content: ContentLookAndFeelSchema,
    bordersAndDividers: Type.Object({ color: Type.String() }),
    spaceReference: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
  },
  { ref: 'LookAndFeel' },
)

export type LookAndFeel = Static<typeof LookAndFeelSchema>

export const VersionSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
  },
  'VersionSchema',
  { ref: 'Version' },
)

export type Version = Static<typeof VersionSchema>

export const UserSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
  },
  'UserSchema',
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const SpaceSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
  },
  'SpaceSchema',
  { ref: 'Space' },
)

export type Space = Static<typeof SpaceSchema>

export const ContentSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
  },
  'ContentSchema',
  { ref: 'Content' },
)

export type Content = Static<typeof ContentSchema>

export const ContentHistorySchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
  },
  'ContentHistorySchema',
  { ref: 'ContentHistory' },
)

export type ContentHistory = Static<typeof ContentHistorySchema>

export const UsersUserKeysSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
  },
  'UsersUserKeysSchema',
  { ref: 'UsersUserKeys' },
)

export type UsersUserKeys = Static<typeof UsersUserKeysSchema>

export const ContentChildrenSchema = Type.Cyclic(
  {
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
  },
  'ContentChildrenSchema',
  { ref: 'ContentChildren' },
)

export type ContentChildren = Static<typeof ContentChildrenSchema>

export const ContentArraySchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
  },
  'ContentArraySchema',
  { ref: 'ContentArray' },
)

export type ContentArray = Static<typeof ContentArraySchema>

export const ContentRestrictionSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
  },
  'ContentRestrictionSchema',
  { ref: 'ContentRestriction' },
)

export type ContentRestriction = Static<typeof ContentRestrictionSchema>

export const UserArraySchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
  },
  'UserArraySchema',
  { ref: 'UserArray' },
)

export type UserArray = Static<typeof UserArraySchema>

export const ContentMetadataSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
  },
  'ContentMetadataSchema',
  { ref: 'ContentMetadata' },
)

export type ContentMetadata = Static<typeof ContentMetadataSchema>

export const SpacePermissionSchema = Type.Cyclic(
  {
    ContentChildrenSchema: Type.Object({
      attachment: Type.Optional(Type.Ref('ContentArraySchema')),
      comment: Type.Optional(Type.Ref('ContentArraySchema')),
      page: Type.Optional(Type.Ref('ContentArraySchema')),
      whiteboard: Type.Optional(Type.Ref('ContentArraySchema')),
      database: Type.Optional(Type.Ref('ContentArraySchema')),
      embed: Type.Optional(Type.Ref('ContentArraySchema')),
      folder: Type.Optional(Type.Ref('ContentArraySchema')),
      _expandable: Type.Optional(
        Type.Object({
          attachment: Type.Optional(Type.String()),
          comment: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          whiteboard: Type.Optional(Type.String()),
          database: Type.Optional(Type.String()),
          embed: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    SpaceSchema: Type.Union([
      Type.Object({
        id: Type.Optional(Type.Integer()),
        key: Type.String(),
        alias: Type.Optional(Type.String()),
        name: Type.String(),
        icon: Type.Optional(IconSchema),
        description: Type.Optional(
          Type.Object({
            plain: Type.Optional(SpaceDescriptionSchema),
            view: Type.Optional(SpaceDescriptionSchema),
            _expandable: Type.Optional(
              Type.Object({
                view: Type.Optional(Type.String()),
                plain: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        homepage: Type.Optional(Type.Ref('ContentSchema')),
        type: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            labels: Type.Optional(LabelArraySchema),
            _expandable: Type.Optional(Type.Object({})),
          }),
        ),
        operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
        permissions: Type.Optional(Type.Array(Type.Ref('SpacePermissionSchema'))),
        status: Type.String(),
        settings: Type.Optional(SpaceSettingsSchema),
        theme: Type.Optional(ThemeSchema),
        lookAndFeel: Type.Optional(LookAndFeelSchema),
        history: Type.Optional(
          Type.Object({
            createdDate: Type.String({ format: 'date-time' }),
            createdBy: Type.Optional(Type.Ref('UserSchema')),
          }),
        ),
        _expandable: Type.Object({
          settings: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          lookAndFeel: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.String()),
          icon: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          theme: Type.Optional(Type.String()),
          history: Type.Optional(Type.String()),
          homepage: Type.Optional(Type.String()),
          identifiers: Type.Optional(Type.String()),
        }),
        _links: GenericLinksSchema,
      }),
      Type.Null(),
    ]),
    UserSchema: Type.Union([
      Type.Object({
        type: Type.Union([
          Type.Literal('known'),
          Type.Literal('unknown'),
          Type.Literal('anonymous'),
          Type.Literal('user'),
        ]),
        username: Type.Optional(GenericUserNameSchema),
        userKey: Type.Optional(GenericUserKeySchema),
        accountId: Type.Optional(GenericAccountIdSchema),
        accountType: Type.Optional(
          Type.Union([Type.Literal('atlassian'), Type.Literal('app'), Type.Literal('')], {
            description:
              'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          }),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
            }),
            Type.Null(),
          ]),
        ),
        publicName: Type.Optional(
          Type.String({
            description: 'The public name or nickname of the user. Will always contain a value.',
          }),
        ),
        profilePicture: Type.Optional(IconSchema),
        displayName: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
            }),
            Type.Null(),
          ]),
        ),
        timeZone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "This displays user time zone. Depending on the user's privacy setting, this may return null.",
            }),
            Type.Null(),
          ]),
        ),
        externalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isExternalCollaborator: Type.Optional(
          Type.Boolean({
            description:
              'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
          }),
        ),
        isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
        operations: Type.Optional(
          Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
        ),
        details: Type.Optional(UserDetailsSchema),
        personalSpace: Type.Optional(Type.Ref('SpaceSchema')),
        _expandable: Type.Optional(
          Type.Object({
            operations: Type.Optional(Type.String()),
            details: Type.Optional(Type.String()),
            personalSpace: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    UsersUserKeysSchema: Type.Union([
      Type.Object({
        users: Type.Optional(Type.Array(Type.Ref('UserSchema'))),
        userKeys: Type.Optional(Type.Array(Type.String())),
        _links: Type.Optional(GenericLinksSchema),
        userAccountIds: Type.Unknown(),
      }),
      Type.Null(),
    ]),
    VersionSchema: Type.Union([
      Type.Object({
        by: Type.Optional(Type.Ref('UserSchema')),
        when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        friendlyWhen: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        number: Type.Integer({
          description: 'Set this to the current version number incremented by one',
        }),
        minorEdit: Type.Boolean({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        }),
        content: Type.Optional(Type.Ref('ContentSchema')),
        collaborators: Type.Optional(Type.Ref('UsersUserKeysSchema')),
        _expandable: Type.Optional(
          Type.Object({
            content: Type.Optional(Type.String()),
            collaborators: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
        confRev: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The revision id provided by confluence to be used as a revision in Synchrony',
            }),
            Type.Null(),
          ]),
        ),
        syncRev: Type.Optional(
          Type.Union([
            Type.String({ description: 'The revision id provided by Synchrony' }),
            Type.Null(),
          ]),
        ),
        syncRevSource: Type.Optional(
          Type.Union([
            Type.String({ description: 'Source of the synchrony revision' }),
            Type.Null(),
          ]),
        ),
      }),
      Type.Null(),
    ]),
    ContentHistorySchema: Type.Union([
      Type.Object({
        latest: Type.Boolean(),
        createdBy: Type.Optional(Type.Ref('UserSchema')),
        ownedBy: Type.Optional(Type.Ref('UserSchema')),
        lastOwnedBy: Type.Optional(Type.Ref('UserSchema')),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        lastUpdated: Type.Optional(Type.Ref('VersionSchema')),
        previousVersion: Type.Optional(Type.Ref('VersionSchema')),
        contributors: Type.Optional(
          Type.Object({ publishers: Type.Optional(Type.Ref('UsersUserKeysSchema')) }),
        ),
        nextVersion: Type.Optional(Type.Ref('VersionSchema')),
        _expandable: Type.Optional(
          Type.Object({
            lastUpdated: Type.Optional(Type.String()),
            previousVersion: Type.Optional(Type.String()),
            contributors: Type.Optional(Type.String()),
            nextVersion: Type.Optional(Type.String()),
            ownedBy: Type.Optional(Type.String()),
            lastOwnedBy: Type.Optional(Type.String()),
          }),
        ),
        _links: Type.Optional(GenericLinksSchema),
      }),
      Type.Null(),
    ]),
    ContentMetadataSchema: Type.Object(
      {
        currentuser: Type.Optional(
          Type.Object({
            favourited: Type.Optional(
              Type.Object({
                isFavourite: Type.Optional(Type.Boolean()),
                favouritedDate: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            lastmodified: Type.Optional(
              Type.Object({
                version: Type.Optional(Type.Ref('VersionSchema')),
                friendlyLastModified: Type.Optional(Type.String()),
              }),
            ),
            lastcontributed: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String()),
                when: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
            viewed: Type.Optional(
              Type.Object({
                lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
                friendlyLastSeen: Type.Optional(Type.String()),
              }),
            ),
            scheduled: Type.Optional(Type.Object({})),
            _expandable: Type.Optional(
              Type.Object({
                favourited: Type.Optional(Type.String()),
                lastmodified: Type.Optional(Type.String()),
                lastcontributed: Type.Optional(Type.String()),
                viewed: Type.Optional(Type.String()),
                scheduled: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        properties: Type.Optional(GenericLinksSchema),
        frontend: Type.Optional(Type.Any()),
        labels: Type.Optional(Type.Union([LabelArraySchema, Type.Array(LabelSchema)])),
      },
      { description: 'Metadata object for page, blogpost, comment content' },
    ),
    UserArraySchema: Type.Object({
      results: Type.Array(Type.Ref('UserSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Optional(Type.Integer()),
      totalSize: Type.Optional(
        Type.Integer({
          description:
            'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
          default: 0,
        }),
      ),
      _links: Type.Optional(GenericLinksSchema),
    }),
    ContentRestrictionSchema: Type.Object({
      operation: Type.Union([
        Type.Literal('administer'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      restrictions: Type.Optional(
        Type.Object({
          user: Type.Optional(Type.Ref('UserArraySchema')),
          group: Type.Optional(GroupArraySchema),
          _expandable: Type.Optional(
            Type.Object({
              user: Type.Optional(Type.String()),
              group: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      content: Type.Optional(Type.Ref('ContentSchema')),
      _expandable: Type.Object({
        restrictions: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
      }),
      _links: GenericLinksSchema,
    }),
    ContentSchema: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.String({
            description: 'Can be "page", "blogpost", "attachment" or "content"',
          }),
          status: Type.String(),
          title: Type.Optional(Type.String()),
          space: Type.Optional(Type.Ref('SpaceSchema')),
          history: Type.Optional(Type.Ref('ContentHistorySchema')),
          version: Type.Optional(Type.Ref('VersionSchema')),
          ancestors: Type.Optional(
            Type.Union([Type.Array(Type.Ref('ContentSchema')), Type.Null()]),
          ),
          operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
          children: Type.Optional(Type.Ref('ContentChildrenSchema')),
          childTypes: Type.Optional(ContentChildTypeSchema),
          descendants: Type.Optional(Type.Ref('ContentChildrenSchema')),
          container: Type.Optional(ContainerSchema),
          body: Type.Optional(
            Type.Object({
              view: Type.Optional(ContentBodySchema),
              export_view: Type.Optional(ContentBodySchema),
              styled_view: Type.Optional(ContentBodySchema),
              storage: Type.Optional(ContentBodySchema),
              wiki: Type.Optional(ContentBodySchema),
              editor: Type.Optional(ContentBodySchema),
              editor2: Type.Optional(ContentBodySchema),
              anonymous_export_view: Type.Optional(ContentBodySchema),
              atlas_doc_format: Type.Optional(ContentBodySchema),
              dynamic: Type.Optional(ContentBodySchema),
              raw: Type.Optional(ContentBodySchema),
              _expandable: Type.Optional(
                Type.Object({
                  editor: Type.Optional(Type.String()),
                  view: Type.Optional(Type.String()),
                  export_view: Type.Optional(Type.String()),
                  styled_view: Type.Optional(Type.String()),
                  storage: Type.Optional(Type.String()),
                  editor2: Type.Optional(Type.String()),
                  anonymous_export_view: Type.Optional(Type.String()),
                  atlas_doc_format: Type.Optional(Type.String()),
                  wiki: Type.Optional(Type.String()),
                  dynamic: Type.Optional(Type.String()),
                  raw: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          restrictions: Type.Optional(
            Type.Object({
              read: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              update: Type.Optional(Type.Ref('ContentRestrictionSchema')),
              _expandable: Type.Optional(
                Type.Object({
                  read: Type.Optional(Type.String()),
                  update: Type.Optional(Type.String()),
                }),
              ),
              _links: Type.Optional(GenericLinksSchema),
            }),
          ),
          metadata: Type.Optional(Type.Ref('ContentMetadataSchema')),
          macroRenderedOutput: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          extensions: Type.Optional(Type.Object({})),
          _expandable: Type.Optional(
            Type.Object({
              childTypes: Type.Optional(Type.String()),
              container: Type.Optional(Type.String()),
              metadata: Type.Optional(Type.String()),
              operations: Type.Optional(Type.String()),
              children: Type.Optional(Type.String()),
              restrictions: Type.Optional(Type.String()),
              history: Type.Optional(Type.String()),
              ancestors: Type.Optional(Type.String()),
              body: Type.Optional(Type.String()),
              version: Type.Optional(Type.String()),
              descendants: Type.Optional(Type.String()),
              space: Type.Optional(Type.String()),
              extensions: Type.Optional(Type.String()),
              schedulePublishDate: Type.Optional(Type.String()),
              schedulePublishInfo: Type.Optional(Type.String()),
              macroRenderedOutput: Type.Optional(Type.String()),
            }),
          ),
          _links: Type.Optional(GenericLinksSchema),
        },
        { description: 'Base object for all content types.' },
      ),
      Type.Null(),
    ]),
    ContentArraySchema: Type.Object({
      results: Type.Array(Type.Ref('ContentSchema')),
      start: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      size: Type.Integer(),
      _links: GenericLinksSchema,
    }),
    SpacePermissionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subjects: Type.Optional(
          Type.Object(
            {
              user: Type.Optional(
                Type.Object({
                  results: Type.Array(Type.Ref('UserSchema')),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              group: Type.Optional(
                Type.Object({
                  results: Type.Array(GroupSchema),
                  size: Type.Integer(),
                  start: Type.Optional(Type.Integer()),
                  limit: Type.Optional(Type.Integer()),
                }),
              ),
              _expandable: Type.Optional(
                Type.Object({
                  user: Type.Optional(Type.String()),
                  group: Type.Optional(Type.String()),
                }),
              ),
            },
            { description: 'The users and/or groups that the permission applies to.' },
          ),
        ),
        operation: OperationCheckResultSchema,
        anonymousAccess: Type.Optional(
          Type.Boolean({
            description: 'Grant anonymous users permission to use the operation.',
            default: false,
          }),
        ),
        unlicensedAccess: Type.Optional(
          Type.Boolean({
            description:
              "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
            default: false,
          }),
        ),
      },
      {
        description:
          "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
      },
    ),
  },
  'SpacePermissionSchema',
  { ref: 'SpacePermission' },
)

export type SpacePermission = Static<typeof SpacePermissionSchema>

export const AttachmentPropertiesUpdateBodySchema = Type.Object(
  {
    id: Type.String(),
    type: Type.String({ description: 'Set this to "attachment"' }),
    status: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    container: Type.Optional(ContainerSchema),
    metadata: Type.Optional(Type.Object({ mediaType: Type.Optional(Type.String()) })),
    extensions: Type.Optional(Type.Object({})),
    version: VersionSchema,
  },
  { ref: 'AttachmentPropertiesUpdateBody' },
)

export type AttachmentPropertiesUpdateBody = Static<typeof AttachmentPropertiesUpdateBodySchema>

export const ContentBlogpostSchema = Type.Intersect(
  [ContentSchema, Type.Object({ metadata: ContentMetadataSchema, _links: GenericLinksSchema })],
  { ref: 'ContentBlogpost', description: 'Representation of a blogpost (content)' },
)

export type ContentBlogpost = Static<typeof ContentBlogpostSchema>

export const ContentBlueprintDraftSchema = Type.Object(
  {
    version: Type.Object(
      { number: Type.Integer({ description: 'The version number. Set this to `1`.' }) },
      { description: 'The version for the new content.' },
    ),
    title: Type.String({
      maxLength: 255,
      description:
        "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
    }),
    type: Type.Literal('page', { description: 'The type of content. Set this to `page`.' }),
    status: Type.Optional(
      Type.Literal('current', {
        description: 'The status of the content. Set this to `current` or omit it altogether.',
        default: 'current',
      }),
    ),
    space: Type.Optional(
      Type.Object(
        { key: Type.String({ description: 'The key of the space' }) },
        { description: 'The space for the content.' },
      ),
    ),
    ancestors: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({ id: Type.String({ description: 'The content ID of the ancestor.' }) }),
          {
            description:
              'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContentBlueprintDraft' },
)

export type ContentBlueprintDraft = Static<typeof ContentBlueprintDraftSchema>

export const AsyncContentBodySchema = Type.Object(
  {
    value: Type.Optional(Type.String()),
    representation: Type.Optional(
      Type.Union([
        Type.Literal('view'),
        Type.Literal('export_view'),
        Type.Literal('styled_view'),
        Type.Literal('storage'),
        Type.Literal('editor'),
        Type.Literal('editor2'),
        Type.Literal('anonymous_export_view'),
        Type.Literal('wiki'),
        Type.Literal('atlas_doc_format'),
      ]),
    ),
    renderTaskId: Type.Optional(Type.String()),
    error: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKING'),
          Type.Literal('QUEUED'),
          Type.Literal('FAILED'),
          Type.Literal('COMPLETED'),
          Type.Literal('RERUNNING'),
        ],
        {
          description:
            "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
        },
      ),
    ),
    embeddedContent: Type.Optional(Type.Array(EmbeddedContentSchema)),
    webresource: Type.Optional(WebResourceDependenciesSchema),
    mediaToken: Type.Optional(
      Type.Object({
        collectionIds: Type.Optional(Type.Array(Type.String())),
        contentId: Type.Optional(Type.String()),
        expiryDateTime: Type.Optional(Type.String()),
        fileIds: Type.Optional(Type.Array(Type.String())),
        token: Type.Optional(Type.String()),
      }),
    ),
    _expandable: Type.Optional(
      Type.Object({
        content: Type.Optional(Type.String()),
        embeddedContent: Type.Optional(Type.String()),
        webresource: Type.Optional(Type.String()),
        mediaToken: Type.Optional(Type.String()),
      }),
    ),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'AsyncContentBody' },
)

export type AsyncContentBody = Static<typeof AsyncContentBodySchema>

export const AsyncContentBodyArraySchema = Type.Array(AsyncContentBodySchema, {
  ref: 'AsyncContentBodyArray',
})

export type AsyncContentBodyArray = Static<typeof AsyncContentBodyArraySchema>

export const ContentBodyCreateSchema = Type.Object(
  {
    value: Type.String({ description: 'The body of the content in the relevant format.' }),
    representation: Type.Union(
      [
        Type.Literal('view'),
        Type.Literal('export_view'),
        Type.Literal('styled_view'),
        Type.Literal('storage'),
        Type.Literal('editor'),
        Type.Literal('editor2'),
        Type.Literal('anonymous_export_view'),
        Type.Literal('wiki'),
        Type.Literal('atlas_doc_format'),
        Type.Literal('plain'),
        Type.Literal('raw'),
      ],
      {
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      },
    ),
  },
  {
    ref: 'ContentBodyCreate',
    description: 'This object is used when creating or updating content.',
  },
)

export type ContentBodyCreate = Static<typeof ContentBodyCreateSchema>

export const ContentBodyCreateStorageSchema = Type.Object(
  {
    value: Type.String({ description: 'The body of the content in the relevant format.' }),
    representation: Type.Union(
      [
        Type.Literal('storage'),
        Type.Literal('view'),
        Type.Literal('export_view'),
        Type.Literal('styled_view'),
        Type.Literal('editor'),
        Type.Literal('editor2'),
        Type.Literal('anonymous_export_view'),
        Type.Literal('wiki'),
        Type.Literal('atlas_doc_format'),
      ],
      {
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      },
    ),
  },
  {
    ref: 'ContentBodyCreateStorage',
    description: 'This object is used when creating or updating content.',
  },
)

export type ContentBodyCreateStorage = Static<typeof ContentBodyCreateStorageSchema>

export const GlobalSpaceIdentifierSchema = Type.Union([
  Type.Object({ spaceIdentifier: Type.String() }, { ref: 'GlobalSpaceIdentifier' }),
  Type.Null(),
])

export type GlobalSpaceIdentifier = Static<typeof GlobalSpaceIdentifierSchema>

export const ContentCreateSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The ID of the draft content. Required when publishing a draft.',
          }),
          Type.Null(),
        ]),
      ),
      title: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
      type: Type.String({
        description:
          "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
      }),
      space: Type.Optional(
        Type.Union([
          Type.Object(
            {
              id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              icon: Type.Optional(IconSchema),
              identifiers: Type.Optional(GlobalSpaceIdentifierSchema),
              description: Type.Optional(
                Type.Union([
                  Type.Object({
                    plain: Type.Optional(SpaceDescriptionSchema),
                    view: Type.Optional(SpaceDescriptionSchema),
                    _expandable: Type.Optional(
                      Type.Object({
                        view: Type.Optional(Type.String()),
                        plain: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                  Type.Null(),
                ]),
              ),
              homepage: Type.Optional(ContentSchema),
              type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              metadata: Type.Optional(
                Type.Union([
                  Type.Object({
                    labels: Type.Optional(LabelArraySchema),
                    _expandable: Type.Optional(Type.Object({})),
                  }),
                  Type.Null(),
                ]),
              ),
              operations: Type.Optional(
                Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
              ),
              permissions: Type.Optional(
                Type.Union([Type.Array(SpacePermissionSchema), Type.Null()]),
              ),
              status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              settings: Type.Optional(SpaceSettingsSchema),
              theme: Type.Optional(ThemeSchema),
              lookAndFeel: Type.Optional(LookAndFeelSchema),
              history: Type.Optional(
                Type.Object({
                  createdDate: Type.String({ format: 'date-time' }),
                  createdBy: Type.Optional(UserSchema),
                }),
              ),
              key: Type.String({ description: 'The key of the space.' }),
              links: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
            },
            { description: 'The space that the content is being created in.' },
          ),
          Type.Null(),
        ]),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('current'),
            Type.Literal('deleted'),
            Type.Literal('historical'),
            Type.Literal('draft'),
          ],
          { description: 'The status of the new content.', default: 'current' },
        ),
      ),
      container: Type.Optional(
        Type.Union([
          Type.Object(
            {
              id: Type.Union([Type.Integer(), Type.String()], {
                description: 'The `id` of the container.',
              }),
              type: Type.String({ description: 'The `type` of the container.' }),
            },
            {
              description:
                'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
            },
          ),
          Type.Null(),
        ]),
      ),
      ancestors: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Object({ id: Type.String({ description: 'The `id` of the parent content.' }) }),
            {
              description:
                'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
            },
          ),
          Type.Null(),
        ]),
      ),
      body: Type.Optional(
        Type.Object(
          {
            view: Type.Optional(ContentBodyCreateSchema),
            export_view: Type.Optional(ContentBodyCreateSchema),
            styled_view: Type.Optional(ContentBodyCreateSchema),
            storage: Type.Optional(ContentBodyCreateSchema),
            editor: Type.Optional(ContentBodyCreateSchema),
            editor2: Type.Optional(ContentBodyCreateSchema),
            wiki: Type.Optional(ContentBodyCreateSchema),
            anonymous_export_view: Type.Optional(ContentBodyCreateSchema),
            plain: Type.Optional(ContentBodyCreateSchema),
            atlas_doc_format: Type.Optional(ContentBodyCreateSchema),
            raw: Type.Optional(ContentBodyCreateSchema),
          },
          {
            description:
              'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
          },
        ),
      ),
    },
    { ref: 'ContentCreate' },
  ),
  Type.Null(),
])

export type ContentCreate = Static<typeof ContentCreateSchema>

export const ContentIdSchema = Type.String({ ref: 'ContentId' })

export type ContentId = Static<typeof ContentIdSchema>

export const ContentPropertySchema = Type.Object(
  {
    id: Type.String(),
    key: Type.String(),
    value: Type.Union([Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()], {
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
    version: Type.Optional(
      Type.Object({
        when: Type.String({ format: 'date-time' }),
        message: Type.String(),
        number: Type.Integer(),
        minorEdit: Type.Boolean(),
        contentTypeModified: Type.Optional(
          Type.Boolean({
            description: 'True if content type is modifed in this version (e.g. page to blog)',
          }),
        ),
      }),
    ),
    _links: GenericLinksSchema,
    _expandable: Type.Optional(
      Type.Object({
        content: Type.Optional(Type.String()),
        additionalProperties: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'ContentProperty' },
)

export type ContentProperty = Static<typeof ContentPropertySchema>

export const ContentPropertyArraySchema = Type.Object(
  {
    results: Type.Array(ContentPropertySchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'ContentPropertyArray' },
)

export type ContentPropertyArray = Static<typeof ContentPropertyArraySchema>

export const ContentPropertyCreateSchema = Type.Object(
  {
    key: Type.String({ maxLength: 255, description: 'The key of the new property.' }),
    value: Type.Union([Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()], {
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
  },
  { ref: 'ContentPropertyCreate' },
)

export type ContentPropertyCreate = Static<typeof ContentPropertyCreateSchema>

export const ContentPropertyCreateNoKeySchema = Type.Object(
  {
    value: Type.Union([Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()], {
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
  },
  { ref: 'ContentPropertyCreateNoKey' },
)

export type ContentPropertyCreateNoKey = Static<typeof ContentPropertyCreateNoKeySchema>

export const ContentPropertyUpdateSchema = Type.Object(
  {
    value: Type.Union([Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()], {
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
    version: Type.Union([
      Type.Object(
        {
          number: Type.Union([Type.Integer(), Type.String()], {
            description:
              "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
          }),
          minorEdit: Type.Optional(
            Type.Boolean({
              description:
                "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
              default: true,
            }),
          ),
        },
        { description: 'The version number of the property.' },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'ContentPropertyUpdate' },
)

export type ContentPropertyUpdate = Static<typeof ContentPropertyUpdateSchema>

export const ContentRestrictionArraySchema = Type.Object(
  {
    results: Type.Array(ContentRestrictionSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    restrictionsHash: Type.String({
      description:
        'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
    }),
    _links: GenericLinksSchema,
  },
  { ref: 'ContentRestrictionArray' },
)

export type ContentRestrictionArray = Static<typeof ContentRestrictionArraySchema>

export const ContentRestrictionUserInputSchema = Type.Object(
  {
    accountId: Type.String({ description: 'The Atlassian Account ID of the user.' }),
    type: Type.Optional(
      Type.Literal('known', { description: 'Optional user type. If supplied, use `known`.' }),
    ),
  },
  {
    ref: 'ContentRestrictionUserInput',
    description: 'A user to restrict. Only the Atlassian Account ID is required.',
  },
)

export type ContentRestrictionUserInput = Static<typeof ContentRestrictionUserInputSchema>

export const ContentRestrictionGroupInputSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the group.' }),
    type: Type.Optional(
      Type.Literal('group', { description: 'Optional group type. If supplied, use `group`.' }),
    ),
  },
  {
    ref: 'ContentRestrictionGroupInput',
    description: 'A group to restrict. Only the group ID is required.',
  },
)

export type ContentRestrictionGroupInput = Static<typeof ContentRestrictionGroupInputSchema>

export const ContentRestrictionUpdateSchema = Type.Object(
  {
    operation: Type.Union([Type.Literal('read'), Type.Literal('update')], {
      description: 'The operation to restrict. Include each operation at most once per request.',
    }),
    restrictions: Type.Union([Type.Any(), Type.Any()], {
      description:
        'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
    }),
    content: Type.Optional(
      Type.Object(
        { id: Type.String({ description: 'The ID of the content to restrict.' }) },
        {
          description:
            'Optional content reference. If supplied, its ID must match the path parameter.',
        },
      ),
    ),
  },
  { ref: 'ContentRestrictionUpdate' },
)

export type ContentRestrictionUpdate = Static<typeof ContentRestrictionUpdateSchema>

export const ContentRestrictionAddOrUpdateArraySchema = Type.Union(
  [
    Type.Object({ results: Type.Array(ContentRestrictionUpdateSchema, { minItems: 1 }) }),
    Type.Array(ContentRestrictionUpdateSchema, { minItems: 1 }),
  ],
  {
    ref: 'ContentRestrictionAddOrUpdateArray',
    description:
      'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
  },
)

export type ContentRestrictionAddOrUpdateArray = Static<
  typeof ContentRestrictionAddOrUpdateArraySchema
>

export const AddContentRestrictionSchema = Type.Object(
  {
    operation: Type.Union([Type.Literal('read'), Type.Literal('update')], {
      description: 'The restriction operation applied to content.',
    }),
    restrictions: Type.Object(
      {
        user: Type.Optional(
          Type.Array(
            Type.Object(
              {
                type: Type.Union(
                  [
                    Type.Literal('known'),
                    Type.Literal('unknown'),
                    Type.Literal('anonymous'),
                    Type.Literal('user'),
                  ],
                  { description: "Set to 'known'." },
                ),
                username: Type.Optional(GenericUserNameSchema),
                userKey: Type.Optional(GenericUserKeySchema),
                accountId: GenericAccountIdSchema,
              },
              {
                description:
                  'A user that the restriction will be applied to. Either the `username`\nor the `userKey` must be specified to identify the user.',
              },
            ),
            {
              description:
                'The users that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
            },
          ),
        ),
        group: Type.Optional(
          Type.Array(
            Type.Object(
              {
                type: Type.Literal('group', { description: "Set to 'group'." }),
                name: Type.String({ description: 'The name of the group.' }),
              },
              { description: 'A group that the restriction will be applied to.' },
            ),
            {
              description:
                'The groups that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
            },
          ),
        ),
      },
      {
        description:
          'The users/groups that the restrictions will be applied to. At least one of\n`user` or `group` must be specified for this object.',
      },
    ),
  },
  { ref: 'AddContentRestriction' },
)

export type AddContentRestriction = Static<typeof AddContentRestrictionSchema>

export const AddContentRestrictionUpdateArraySchema = Type.Array(AddContentRestrictionSchema, {
  ref: 'AddContentRestrictionUpdateArray',
})

export type AddContentRestrictionUpdateArray = Static<typeof AddContentRestrictionUpdateArraySchema>

export const ContentPageResponseSchema = Type.Object(
  {
    results: Type.Array(ContentSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
  },
  { ref: 'ContentPageResponse' },
)

export type ContentPageResponse = Static<typeof ContentPageResponseSchema>

export const ContentStateRestInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of content state. Maximum 20 characters.' }),
    ),
    color: Type.Optional(
      Type.String({
        description:
          'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'id of state. This can be 0,1, or 2 if you wish to specify a default space state.',
      }),
    ),
  },
  { ref: 'ContentStateRestInput' },
)

export type ContentStateRestInput = Static<typeof ContentStateRestInputSchema>

export const ContentStateResponseSchema = Type.Object(
  {
    contentState: Type.Optional(ContentStateSchema),
    lastUpdated: Type.Optional(
      Type.String({ description: 'Timestamp of last publish event where content state changed' }),
    ),
  },
  { ref: 'ContentStateResponse' },
)

export type ContentStateResponse = Static<typeof ContentStateResponseSchema>

export const ContentStateSettingsSchema = Type.Object(
  {
    contentStatesAllowed: Type.Boolean({
      description: 'Whether users can place any content states on content',
    }),
    customContentStatesAllowed: Type.Boolean({
      description: 'Whether users can place their custom states on content',
    }),
    spaceContentStatesAllowed: Type.Boolean({
      description: 'Whether users can place space suggested states on content',
    }),
    spaceContentStates: Type.Optional(
      Type.Array(ContentStateSchema, {
        description: 'space suggested content states that users can choose from',
      }),
    ),
  },
  { ref: 'ContentStateSettings' },
)

export type ContentStateSettings = Static<typeof ContentStateSettingsSchema>

export const ContentTemplateSchema = Type.Object(
  {
    templateId: Type.String(),
    originalTemplate: Type.Optional(
      Type.Object({
        pluginKey: Type.Optional(Type.String()),
        moduleKey: Type.Optional(Type.String()),
      }),
    ),
    referencingBlueprint: Type.Optional(Type.String()),
    name: Type.String(),
    description: Type.String(),
    space: Type.Optional(Type.Any()),
    labels: Type.Array(LabelSchema),
    templateType: Type.String(),
    editorVersion: Type.Optional(Type.String()),
    body: Type.Optional(ContentTemplateBodySchema),
    _expandable: Type.Optional(Type.Object({ body: Type.Optional(Type.String()) })),
    _links: GenericLinksSchema,
  },
  { ref: 'ContentTemplate' },
)

export type ContentTemplate = Static<typeof ContentTemplateSchema>

export const ContentTemplateArraySchema = Type.Object(
  {
    results: Type.Array(ContentTemplateSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'ContentTemplateArray' },
)

export type ContentTemplateArray = Static<typeof ContentTemplateArraySchema>

export const ContentTemplateBodyCreateSchema = Type.Object(
  {
    view: Type.Optional(ContentBodyCreateSchema),
    export_view: Type.Optional(ContentBodyCreateSchema),
    styled_view: Type.Optional(ContentBodyCreateSchema),
    storage: Type.Optional(ContentBodyCreateSchema),
    editor: Type.Optional(ContentBodyCreateSchema),
    editor2: Type.Optional(ContentBodyCreateSchema),
    wiki: Type.Optional(ContentBodyCreateSchema),
    atlas_doc_format: Type.Optional(ContentBodyCreateSchema),
    anonymous_export_view: Type.Optional(ContentBodyCreateSchema),
  },
  {
    ref: 'ContentTemplateBodyCreate',
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  },
)

export type ContentTemplateBodyCreate = Static<typeof ContentTemplateBodyCreateSchema>

export const ContentTemplateCreateSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the new template.' }),
    templateType: Type.String({ description: 'The type of the new template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'A description of the new template.' }),
    ),
    labels: Type.Optional(Type.Array(LabelSchema, { description: 'Labels for the new template.' })),
    space: Type.Optional(
      Type.Union([
        Type.Object(
          { key: Type.String() },
          {
            description:
              'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContentTemplateCreate', description: 'This object is used to create content templates.' },
)

export type ContentTemplateCreate = Static<typeof ContentTemplateCreateSchema>

export const ContentTemplateUpdateSchema = Type.Object(
  {
    templateId: Type.String({ description: 'The ID of the template being updated.' }),
    name: Type.String({
      description:
        'The name of the template. Set to the current `name` if this field is\nnot being updated.',
    }),
    templateType: Type.Literal('page', { description: 'The type of the template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: Type.Optional(
      Type.String({ maxLength: 100, description: 'A description of the template.' }),
    ),
    labels: Type.Optional(Type.Array(LabelSchema, { description: 'Labels for the template.' })),
    space: Type.Optional(
      Type.Union([
        Type.Object(
          { key: Type.String() },
          {
            description:
              'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContentTemplateUpdate', description: 'This object is used to update content templates.' },
)

export type ContentTemplateUpdate = Static<typeof ContentTemplateUpdateSchema>

export const ContentUpdateSchema = Type.Object(
  {
    version: Type.Union([
      Type.Object(
        {
          number: Type.Integer({ description: 'The version number.' }),
          message: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional message to be stored with the corresponding version.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
        },
      ),
      Type.Null(),
    ]),
    title: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union([
      Type.String({
        description:
          'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
      }),
      Type.Null(),
    ]),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('current'),
          Type.Literal('trashed'),
          Type.Literal('deleted'),
          Type.Literal('historical'),
          Type.Literal('draft'),
        ],
        {
          description:
            "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
        },
      ),
    ),
    ancestors: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            id: Type.Union([Type.Integer(), Type.String()], {
              description: 'The `id` of the parent content.',
            }),
          }),
          {
            description:
              "The new parent for the content. Only one parent content 'id' can be specified.",
          },
        ),
        Type.Null(),
      ]),
    ),
    body: Type.Optional(
      Type.Object(
        {
          view: Type.Optional(ContentBodyCreateSchema),
          export_view: Type.Optional(ContentBodyCreateSchema),
          styled_view: Type.Optional(ContentBodyCreateSchema),
          storage: Type.Optional(ContentBodyCreateStorageSchema),
          editor: Type.Optional(ContentBodyCreateSchema),
          editor2: Type.Optional(ContentBodyCreateSchema),
          wiki: Type.Optional(ContentBodyCreateSchema),
          atlas_doc_format: Type.Optional(ContentBodyCreateSchema),
          anonymous_export_view: Type.Optional(ContentBodyCreateSchema),
        },
        {
          description:
            'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
        },
      ),
    ),
  },
  { ref: 'ContentUpdate' },
)

export type ContentUpdate = Static<typeof ContentUpdateSchema>

export const ContentBodyConversionInputSchema = Type.Object(
  {
    to: Type.String({
      description: 'The name of the target format for the content body conversion.',
    }),
    allowCache: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
        default: false,
      }),
    ),
    spaceKeyContext: Type.Optional(
      Type.String({
        description:
          'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
      }),
    ),
    contentIdContext: Type.Optional(
      Type.String({
        description:
          'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
      }),
    ),
    embeddedContentRender: Type.Optional(
      Type.Union([Type.Literal('current'), Type.Literal('version-at-save')], {
        description:
          'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
        default: 'current',
      }),
    ),
    expand: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
      }),
    ),
    body: ContentBodyCreateSchema,
  },
  { ref: 'ContentBodyConversionInput' },
)

export type ContentBodyConversionInput = Static<typeof ContentBodyConversionInputSchema>

export const BulkContentBodyConversionInputSchema = Type.Object(
  { conversionInputs: Type.Optional(Type.Array(ContentBodyConversionInputSchema)) },
  { ref: 'BulkContentBodyConversionInput' },
)

export type BulkContentBodyConversionInput = Static<typeof BulkContentBodyConversionInputSchema>

export const CopyPageHierarchyTitleOptionsSchema = Type.Object(
  {
    prefix: Type.Optional(Type.String()),
    replace: Type.Optional(Type.String()),
    search: Type.Optional(Type.String()),
  },
  {
    ref: 'CopyPageHierarchyTitleOptions',
    description: 'Required for copying page in the same space.',
  },
)

export type CopyPageHierarchyTitleOptions = Static<typeof CopyPageHierarchyTitleOptionsSchema>

export const CopyPageHierarchyRequestSchema = Type.Object(
  {
    copyAttachments: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, attachments are copied to the destination page.',
        default: false,
      }),
    ),
    copyPermissions: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, page permissions are copied to the destination page.',
        default: false,
      }),
    ),
    copyProperties: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, content properties are copied to the destination page.',
        default: false,
      }),
    ),
    copyLabels: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, labels are copied to the destination page.',
        default: false,
      }),
    ),
    copyCustomContents: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, custom contents are copied to the destination page.',
        default: false,
      }),
    ),
    copyDescendants: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, descendants are copied to the destination page.',
        default: true,
      }),
    ),
    destinationPageId: ContentIdSchema,
    titleOptions: Type.Optional(CopyPageHierarchyTitleOptionsSchema),
  },
  { ref: 'CopyPageHierarchyRequest' },
)

export type CopyPageHierarchyRequest = Static<typeof CopyPageHierarchyRequestSchema>

export const CopyPageRequestDestinationSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('space'),
      Type.Literal('existing_page'),
      Type.Literal('parent_page'),
      Type.Literal('parent_content'),
    ]),
    value: Type.String({
      description:
        'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
    }),
  },
  {
    ref: 'CopyPageRequestDestination',
    description:
      'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
  },
)

export type CopyPageRequestDestination = Static<typeof CopyPageRequestDestinationSchema>

export const CopyPageRequestSchema = Type.Object(
  {
    copyAttachments: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, attachments are copied to the destination page.',
        default: false,
      }),
    ),
    copyPermissions: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, page permissions are copied to the destination page.',
        default: false,
      }),
    ),
    copyProperties: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, content properties are copied to the destination page.',
        default: false,
      }),
    ),
    copyLabels: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, labels are copied to the destination page.',
        default: false,
      }),
    ),
    copyCustomContents: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, custom contents are copied to the destination page.',
        default: false,
      }),
    ),
    destination: CopyPageRequestDestinationSchema,
    pageTitle: Type.Optional(
      Type.String({
        description: 'If defined, this will replace the title of the destination page.',
      }),
    ),
    body: Type.Optional(
      Type.Object(
        {
          storage: Type.Optional(ContentBodyCreateSchema),
          editor2: Type.Optional(ContentBodyCreateSchema),
        },
        { description: 'If defined, this will replace the body of the destination page.' },
      ),
    ),
  },
  { ref: 'CopyPageRequest' },
)

export type CopyPageRequest = Static<typeof CopyPageRequestSchema>

export const CQLPersonalDataConvertedQueriesSchema = Type.Object(
  {
    queryStrings: Type.Array(Type.String(), {
      description:
        'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
    }),
  },
  { ref: 'CQLPersonalDataConvertedQueries', description: 'The converted CQL queries.' },
)

export type CQLPersonalDataConvertedQueries = Static<typeof CQLPersonalDataConvertedQueriesSchema>

export const CQLPersonalDataMigrationRequestSchema = Type.Object(
  {
    queryStrings: Type.Array(Type.String(), {
      description: 'A list of queries with user identifiers. Maximum of 100 queries.',
      examples: [['type = page and creator != admin and space = DEV']],
    }),
  },
  { ref: 'CQLPersonalDataMigrationRequest', description: 'The CQL queries to be converted.' },
)

export type CQLPersonalDataMigrationRequest = Static<typeof CQLPersonalDataMigrationRequestSchema>

export const DynamicModulesErrorMessageSchema = Type.Object(
  { message: Type.String({ description: 'The error message.' }) },
  {
    ref: 'DynamicModulesErrorMessage',
    examples: [{ message: 'The request is not from a Connect app.' }],
  },
)

export type DynamicModulesErrorMessage = Static<typeof DynamicModulesErrorMessageSchema>

export const GroupCreateSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('group', { default: 'group' })),
    id: Type.Optional(Type.String()),
  },
  { ref: 'GroupCreate' },
)

export type GroupCreate = Static<typeof GroupCreateSchema>

export const GroupArrayWithLinksSchema = Type.Object(
  {
    results: Type.Array(GroupSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    totalSize: Type.Optional(
      Type.Integer({
        description:
          'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
        default: 0,
      }),
    ),
    _links: GenericLinksSchema,
  },
  { ref: 'GroupArrayWithLinks', description: 'Same as GroupArray but with `_links` property.' },
)

export type GroupArrayWithLinks = Static<typeof GroupArrayWithLinksSchema>

export const GroupNameSchema = Type.Object({ name: Type.String() }, { ref: 'GroupName' })

export type GroupName = Static<typeof GroupNameSchema>

export const LabeledContentTypeSchema = Type.Union(
  [
    Type.Literal('page'),
    Type.Literal('blogpost'),
    Type.Literal('attachment'),
    Type.Literal('page_template'),
  ],
  { ref: 'LabeledContentType' },
)

export type LabeledContentType = Static<typeof LabeledContentTypeSchema>

export const LabeledContentSchema = Type.Object(
  {
    contentType: LabeledContentTypeSchema,
    contentId: Type.Integer(),
    title: Type.String({ description: 'Title of the content.' }),
  },
  { ref: 'LabeledContent' },
)

export type LabeledContent = Static<typeof LabeledContentSchema>

export const LabeledContentPageResponseSchema = Type.Object(
  {
    results: Type.Array(LabeledContentSchema),
    start: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    size: Type.Integer(),
  },
  { ref: 'LabeledContentPageResponse' },
)

export type LabeledContentPageResponse = Static<typeof LabeledContentPageResponseSchema>

export const LabelDetailsSchema = Type.Object(
  { label: LabelSchema, associatedContents: Type.Optional(LabeledContentPageResponseSchema) },
  { ref: 'LabelDetails' },
)

export type LabelDetails = Static<typeof LabelDetailsSchema>

export const LabelCreateSchema = Type.Object(
  {
    prefix: Type.String({ description: 'The prefix for the label. `global`, `my` `team`, etc.' }),
    name: Type.String({ description: 'The name of the label, which will be shown in the UI.' }),
  },
  { ref: 'LabelCreate' },
)

export type LabelCreate = Static<typeof LabelCreateSchema>

export const LabelCreateArraySchema = Type.Array(LabelCreateSchema, { ref: 'LabelCreateArray' })

export type LabelCreateArray = Static<typeof LabelCreateArraySchema>

export const LongTaskSchema = Type.Object(
  {
    ari: Type.Optional(Type.String({ description: 'the ARI for the long task, based on its ID' })),
    id: Type.String({ description: 'a unique identifier for the long task' }),
    links: Type.Object({
      status: Type.Optional(
        Type.String({ description: 'The URL to retrive status of long task.' }),
      ),
    }),
  },
  { ref: 'LongTask' },
)

export type LongTask = Static<typeof LongTaskSchema>

export const LookAndFeelWithLinksSchema = Type.Intersect(
  [LookAndFeelSchema, Type.Object({ _links: Type.Optional(GenericLinksSchema) })],
  { ref: 'LookAndFeelWithLinks', description: 'Look and feel settings returned after an update.' },
)

export type LookAndFeelWithLinks = Static<typeof LookAndFeelWithLinksSchema>

export const LookAndFeelSelectionSchema = Type.Object(
  {
    spaceKey: Type.String({
      description: 'The key of the space for which the look and feel settings will be\nset.',
    }),
    lookAndFeelType: Type.Union([
      Type.Literal('global'),
      Type.Literal('custom'),
      Type.Literal('theme'),
    ]),
  },
  { ref: 'LookAndFeelSelection', description: 'Look and feel selection' },
)

export type LookAndFeelSelection = Static<typeof LookAndFeelSelectionSchema>

export const LookAndFeelSettingsSchema = Type.Object(
  {
    selected: Type.Union([Type.Literal('global'), Type.Literal('custom')]),
    global: LookAndFeelSchema,
    theme: Type.Optional(LookAndFeelSchema),
    custom: LookAndFeelSchema,
  },
  { ref: 'LookAndFeelSettings' },
)

export type LookAndFeelSettings = Static<typeof LookAndFeelSettingsSchema>

export const MessageSchema = Type.Object(
  {
    translation: Type.Optional(Type.String()),
    args: Type.Array(Type.Union([Type.String(), Type.Any()])),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const LongTaskStatusSchema = Type.Object(
  {
    ari: Type.Optional(Type.String({ description: 'the ARI for the long task, based on its ID' })),
    id: Type.String(),
    name: Type.Object({ key: Type.String(), args: Type.Array(Type.Object({})) }),
    elapsedTime: Type.Integer(),
    percentageComplete: Type.Integer(),
    successful: Type.Boolean(),
    finished: Type.Boolean(),
    messages: Type.Array(MessageSchema),
    status: Type.Optional(Type.String()),
    errors: Type.Optional(Type.Array(MessageSchema)),
    additionalDetails: Type.Optional(
      Type.Object({
        destinationId: Type.Optional(Type.String()),
        destinationUrl: Type.Optional(Type.String()),
        totalPageNeedToCopy: Type.Optional(Type.Integer()),
        additionalProperties: Type.Optional(Type.String()),
      }),
    ),
  },
  {
    ref: 'LongTaskStatus',
    description:
      'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  },
)

export type LongTaskStatus = Static<typeof LongTaskStatusSchema>

export const LongTaskStatusArraySchema = Type.Object(
  {
    results: Type.Array(LongTaskStatusSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'LongTaskStatusArray' },
)

export type LongTaskStatusArray = Static<typeof LongTaskStatusArraySchema>

export const LongTaskStatusWithLinksSchema = Type.Object(
  {
    ari: Type.Optional(Type.String({ description: 'the ARI for the long task, based on its ID' })),
    id: Type.String(),
    name: Type.Object({ key: Type.String(), args: Type.Array(Type.Object({})) }),
    elapsedTime: Type.Integer(),
    percentageComplete: Type.Integer(),
    successful: Type.Boolean(),
    finished: Type.Boolean(),
    messages: Type.Array(MessageSchema),
    _links: GenericLinksSchema,
    status: Type.Optional(Type.String()),
    errors: Type.Optional(Type.Array(MessageSchema)),
    additionalDetails: Type.Optional(
      Type.Object({
        destinationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        destinationUrl: Type.Optional(Type.String()),
        totalPageNeedToCopy: Type.Optional(Type.Integer()),
        additionalProperties: Type.Optional(Type.String()),
      }),
    ),
  },
  {
    ref: 'LongTaskStatusWithLinks',
    description:
      'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  },
)

export type LongTaskStatusWithLinks = Static<typeof LongTaskStatusWithLinksSchema>

export const MacroInstanceSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Object({})),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'MacroInstance' },
)

export type MacroInstance = Static<typeof MacroInstanceSchema>

export const BulkUserLookupSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('known'),
      Type.Literal('unknown'),
      Type.Literal('anonymous'),
      Type.Literal('user'),
    ]),
    username: Type.Optional(GenericUserNameSchema),
    userKey: Type.Optional(GenericUserKeySchema),
    accountId: GenericAccountIdSchema,
    accountType: Type.String({
      description: 'The account type of the user, may return empty string if unavailable.',
    }),
    email: Type.String({
      description:
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
    }),
    publicName: Type.String({
      description: 'The public name or nickname of the user. Will always contain a value.',
    }),
    profilePicture: IconSchema,
    displayName: Type.String({
      description:
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
    }),
    timeZone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "This displays user time zone. Depending on the user's privacy setting, this may return null.",
        }),
        Type.Null(),
      ]),
    ),
    isExternalCollaborator: Type.Optional(
      Type.Boolean({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      }),
    ),
    isGuest: Type.Optional(Type.Boolean({ description: 'Whether the user is a guest user' })),
    operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
    details: Type.Optional(UserDetailsSchema),
    personalSpace: Type.Optional(SpaceSchema),
    _expandable: Type.Object({
      operations: Type.Optional(Type.String()),
      details: Type.Optional(Type.String()),
      personalSpace: Type.Optional(Type.String()),
    }),
    _links: GenericLinksSchema,
  },
  { ref: 'BulkUserLookup' },
)

export type BulkUserLookup = Static<typeof BulkUserLookupSchema>

export const BulkUserLookupArraySchema = Type.Object(
  {
    results: Type.Array(BulkUserLookupSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'BulkUserLookupArray' },
)

export type BulkUserLookupArray = Static<typeof BulkUserLookupArraySchema>

export const PropertyValueSchema = Type.Union(
  [Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()],
  {
    ref: 'PropertyValue',
    description:
      'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
  },
)

export type PropertyValue = Static<typeof PropertyValueSchema>

export const RelationDataSchema = Type.Object(
  {
    createdBy: Type.Optional(UserSchema),
    createdDate: Type.Optional(Type.String({ format: 'date-time' })),
    friendlyCreatedDate: Type.Optional(Type.String()),
  },
  { ref: 'RelationData' },
)

export type RelationData = Static<typeof RelationDataSchema>

export const RelationSchema = Type.Object(
  {
    name: Type.String(),
    relationData: Type.Optional(RelationDataSchema),
    source: Type.Optional(Type.Union([ContentSchema, UserSchema, SpaceSchema])),
    target: Type.Optional(Type.Union([ContentSchema, UserSchema, SpaceSchema])),
    _expandable: Type.Optional(
      Type.Object({
        relationData: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        target: Type.Optional(Type.String()),
      }),
    ),
    _links: GenericLinksSchema,
  },
  { ref: 'Relation' },
)

export type Relation = Static<typeof RelationSchema>

export const RelationArraySchema = Type.Object(
  {
    results: Type.Array(RelationSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'RelationArray' },
)

export type RelationArray = Static<typeof RelationArraySchema>

export const RetentionPeriodSchema = Type.Object(
  {
    number: Type.Integer({ description: 'The number of units for the retention period.' }),
    units: Type.Union(
      [
        Type.Literal('NANOS'),
        Type.Literal('MICROS'),
        Type.Literal('MILLIS'),
        Type.Literal('SECONDS'),
        Type.Literal('MINUTES'),
        Type.Literal('HOURS'),
        Type.Literal('HALF_DAYS'),
        Type.Literal('DAYS'),
        Type.Literal('WEEKS'),
        Type.Literal('MONTHS'),
        Type.Literal('YEARS'),
        Type.Literal('DECADES'),
        Type.Literal('CENTURIES'),
        Type.Literal('MILLENNIA'),
        Type.Literal('ERAS'),
        Type.Literal('FOREVER'),
      ],
      { description: 'The unit of time that the retention period is measured in.' },
    ),
  },
  { ref: 'RetentionPeriod' },
)

export type RetentionPeriod = Static<typeof RetentionPeriodSchema>

export const SearchResultSchema = Type.Object(
  {
    content: Type.Optional(ContentSchema),
    user: Type.Optional(UserSchema),
    space: Type.Optional(SpaceSchema),
    title: Type.String(),
    excerpt: Type.String(),
    url: Type.String(),
    resultParentContainer: Type.Optional(ContainerSummarySchema),
    resultGlobalContainer: Type.Optional(ContainerSummarySchema),
    breadcrumbs: Type.Array(BreadcrumbSchema),
    entityType: Type.String(),
    iconCssClass: Type.String(),
    lastModified: Type.String({ format: 'date-time' }),
    friendlyLastModified: Type.Optional(Type.String()),
    score: Type.Optional(Type.Number()),
  },
  { ref: 'SearchResult' },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const SearchPageResponseSearchResultSchema = Type.Object(
  {
    results: Type.Array(SearchResultSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    totalSize: Type.Integer(),
    cqlQuery: Type.String(),
    searchDuration: Type.Integer(),
    archivedResultCount: Type.Optional(Type.Integer()),
    _links: GenericLinksSchema,
  },
  { ref: 'SearchPageResponseSearchResult' },
)

export type SearchPageResponseSearchResult = Static<typeof SearchPageResponseSearchResultSchema>

export const SpaceArraySchema = Type.Object(
  {
    results: Type.Array(SpaceSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'SpaceArray' },
)

export type SpaceArray = Static<typeof SpaceArraySchema>

export const SpaceDescriptionCreateSchema = Type.Union([
  Type.Object(
    {
      plain: Type.Object({
        value: Type.Optional(Type.String({ description: 'The space description.' })),
        representation: Type.Optional(Type.String({ description: "Set to 'plain'." })),
      }),
    },
    {
      ref: 'SpaceDescriptionCreate',
      description:
        "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
    },
  ),
  Type.Null(),
])

export type SpaceDescriptionCreate = Static<typeof SpaceDescriptionCreateSchema>

export const SpacePermissionCreateSchema = Type.Object(
  {
    subjects: Type.Optional(
      Type.Object(
        {
          user: Type.Optional(
            Type.Object({ results: Type.Array(UserSchema), size: Type.Integer() }),
          ),
          group: Type.Optional(
            Type.Object({ results: Type.Array(GroupCreateSchema), size: Type.Integer() }),
          ),
        },
        { description: 'The users and/or groups that the permission applies to.' },
      ),
    ),
    operation: OperationCheckResultSchema,
    anonymousAccess: Type.Optional(
      Type.Boolean({
        description: 'Grant anonymous users permission to use the operation.',
        default: false,
      }),
    ),
    unlicensedAccess: Type.Optional(
      Type.Boolean({
        description:
          "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
        default: false,
      }),
    ),
  },
  {
    ref: 'SpacePermissionCreate',
    description:
      "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  },
)

export type SpacePermissionCreate = Static<typeof SpacePermissionCreateSchema>

export const SpaceCreateSchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the new space.' }),
    key: Type.Optional(
      Type.String({
        description:
          'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
      }),
    ),
    alias: Type.Optional(
      Type.String({
        description:
          'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
      }),
    ),
    description: Type.Optional(SpaceDescriptionCreateSchema),
    permissions: Type.Optional(
      Type.Union([
        Type.Array(SpacePermissionCreateSchema, {
          description:
            'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SpaceCreate', description: 'This is the request object used when creating a new space.' },
)

export type SpaceCreate = Static<typeof SpaceCreateSchema>

export const SpaceUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 200, description: 'The updated name of the space.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(SpaceDescriptionCreateSchema),
    homepage: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The updated homepage for this space' }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(Type.String({ description: 'The updated type for this space.' })),
    status: Type.Optional(
      Type.Union([Type.String({ description: 'The updated status for this space.' }), Type.Null()]),
    ),
  },
  { ref: 'SpaceUpdate', description: 'The properties of a space that can be updated.' },
)

export type SpaceUpdate = Static<typeof SpaceUpdateSchema>

export const SpacePropertySchema = Type.Object(
  {
    id: Type.String(),
    key: Type.String(),
    value: Type.Union([Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()]),
    version: Type.Optional(VersionSchema),
    space: Type.Optional(SpaceSchema),
    _links: Type.Optional(GenericLinksSchema),
    _expandable: Type.Object({
      version: Type.Optional(Type.String()),
      space: Type.Optional(Type.String()),
    }),
  },
  { ref: 'SpaceProperty' },
)

export type SpaceProperty = Static<typeof SpacePropertySchema>

export const SpacePropertyArraySchema = Type.Object(
  {
    results: Type.Array(SpacePropertySchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'SpacePropertyArray' },
)

export type SpacePropertyArray = Static<typeof SpacePropertyArraySchema>

export const SpacePropertyCreateSchema = Type.Object(
  {
    key: Type.String({ description: 'The key of the new property.' }),
    value: PropertyValueSchema,
    space: Type.Optional(
      Type.Object({ key: Type.Optional(Type.String({ description: 'The key of the space' })) }),
    ),
  },
  { ref: 'SpacePropertyCreate' },
)

export type SpacePropertyCreate = Static<typeof SpacePropertyCreateSchema>

export const SpacePropertyCreateNoKeySchema = Type.Object(
  { value: PropertyValueSchema },
  { ref: 'SpacePropertyCreateNoKey' },
)

export type SpacePropertyCreateNoKey = Static<typeof SpacePropertyCreateNoKeySchema>

export const SpacePropertyUpdateSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    value: Type.Union([Type.Array(Type.String()), Type.Boolean(), Type.Object({}), Type.String()]),
    version: VersionSchema,
    space: Type.Optional(
      Type.Object({ key: Type.Optional(Type.String({ description: 'The key of the space' })) }),
    ),
  },
  { ref: 'SpacePropertyUpdate' },
)

export type SpacePropertyUpdate = Static<typeof SpacePropertyUpdateSchema>

export const SpaceSettingsUpdateSchema = Type.Object(
  {
    routeOverrideEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
      }),
    ),
    contentMode: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('standard'), Type.Literal('compact')], {
          description:
            'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SpaceSettingsUpdate' },
)

export type SpaceSettingsUpdate = Static<typeof SpaceSettingsUpdateSchema>

export const WatchUserSchema = Type.Object(
  {
    type: Type.String(),
    username: Type.Optional(GenericUserNameSchema),
    userKey: Type.Optional(GenericUserKeySchema),
    accountId: GenericAccountIdSchema,
    profilePicture: IconSchema,
    displayName: Type.String(),
    timeZone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    operations: Type.Union([Type.Array(OperationCheckResultSchema), Type.Null()]),
    externalCollaborator: Type.Boolean(),
    isGuest: Type.Union([Type.Boolean(), Type.Null()]),
    isExternalCollaborator: Type.Boolean(),
    details: Type.Optional(UserDetailsSchema),
    accountType: Type.String(),
    email: Type.String(),
    publicName: Type.String(),
    personalSpace: Type.Union([Type.Object({}), Type.Null()]),
  },
  {
    ref: 'WatchUser',
    description:
      'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
  },
)

export type WatchUser = Static<typeof WatchUserSchema>

export const SpaceWatchSchema = Type.Object(
  {
    type: Type.String(),
    watcher: WatchUserSchema,
    spaceKey: Type.Optional(Type.String()),
    labelName: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.String()),
  },
  { ref: 'SpaceWatch' },
)

export type SpaceWatch = Static<typeof SpaceWatchSchema>

export const SpaceWatchArraySchema = Type.Object(
  {
    results: Type.Array(SpaceWatchSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'SpaceWatchArray' },
)

export type SpaceWatchArray = Static<typeof SpaceWatchArraySchema>

export const SystemInfoEntitySchema = Type.Union([
  Type.Object(
    {
      cloudId: Type.String(),
      commitHash: Type.String(),
      baseUrl: Type.Optional(Type.String()),
      fallbackBaseUrl: Type.Optional(Type.String()),
      edition: Type.Optional(Type.String()),
      siteTitle: Type.Optional(Type.String()),
      defaultLocale: Type.Optional(Type.String()),
      defaultTimeZone: Type.Optional(Type.String()),
      microsPerimeter: Type.Optional(Type.String()),
    },
    { ref: 'SystemInfoEntity' },
  ),
  Type.Null(),
])

export type SystemInfoEntity = Static<typeof SystemInfoEntitySchema>

export const TaskStatusUpdateSchema = Type.Object(
  { status: Type.Union([Type.Literal('complete'), Type.Literal('incomplete')]) },
  { ref: 'TaskStatusUpdate' },
)

export type TaskStatusUpdate = Static<typeof TaskStatusUpdateSchema>

export const TaskSchema = Type.Object(
  {
    globalId: Type.Integer(),
    id: Type.Integer(),
    contentId: Type.Integer(),
    status: Type.String(),
    title: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    creator: Type.String(),
    assignee: Type.Optional(Type.String()),
    completeUser: Type.Optional(Type.String()),
    createDate: Type.Integer(),
    dueDate: Type.Optional(Type.Integer()),
    updateDate: Type.Optional(Type.Integer()),
    completeDate: Type.Optional(Type.Integer()),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const TaskPageResponseSchema = Type.Object(
  {
    results: Type.Array(TaskSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
  },
  { ref: 'TaskPageResponse' },
)

export type TaskPageResponse = Static<typeof TaskPageResponseSchema>

export const ThemeNoLinksSchema = Type.Object(
  {
    themeKey: Type.String(),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    icon: Type.Optional(IconSchema),
  },
  { ref: 'ThemeNoLinks', description: 'Theme object without links. Used in ThemeArray.' },
)

export type ThemeNoLinks = Static<typeof ThemeNoLinksSchema>

export const ThemeArraySchema = Type.Object(
  {
    results: Type.Array(ThemeNoLinksSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'ThemeArray' },
)

export type ThemeArray = Static<typeof ThemeArraySchema>

export const ThemeUpdateSchema = Type.Object(
  { themeKey: Type.String({ description: 'The key of the theme to be set as the space theme.' }) },
  { ref: 'ThemeUpdate' },
)

export type ThemeUpdate = Static<typeof ThemeUpdateSchema>

export const UserAnonymousSchema = Type.Object(
  {
    type: Type.String(),
    profilePicture: IconSchema,
    displayName: Type.String(),
    operations: Type.Optional(Type.Array(OperationCheckResultSchema)),
    _expandable: Type.Optional(Type.Object({ operations: Type.Optional(Type.String()) })),
    _links: GenericLinksSchema,
  },
  { ref: 'UserAnonymous' },
)

export type UserAnonymous = Static<typeof UserAnonymousSchema>

export const UserPropertySchema = Type.Object(
  {
    key: Type.String(),
    value: Type.Object({}, { description: 'The value of the content property.' }),
    id: Type.String({ description: 'a unique identifier for the user property' }),
    lastModifiedDate: Type.String({
      format: 'date-time',
      description:
        'datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`',
    }),
    createdDate: Type.String({
      format: 'date-time',
      description: 'datetime when the property was created such as `2022-01-01T12:00:00.111Z`',
    }),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'UserProperty' },
)

export type UserProperty = Static<typeof UserPropertySchema>

export const UserPropertyKeyArraySchema = Type.Object(
  {
    results: Type.Array(Type.Object({ key: Type.Optional(Type.String()) })),
    start: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    _links: Type.Optional(GenericLinksSchema),
  },
  { ref: 'UserPropertyKeyArray' },
)

export type UserPropertyKeyArray = Static<typeof UserPropertyKeyArraySchema>

export const UserPropertyCreateSchema = Type.Object(
  { value: Type.Object({}, { description: 'The value of the user property.' }) },
  { ref: 'UserPropertyCreate', additionalProperties: false },
)

export type UserPropertyCreate = Static<typeof UserPropertyCreateSchema>

export const UserPropertyUpdateSchema = Type.Object(
  { value: Type.Object({}, { description: 'The value of the user property.' }) },
  { ref: 'UserPropertyUpdate', additionalProperties: false },
)

export type UserPropertyUpdate = Static<typeof UserPropertyUpdateSchema>

export const UserWatchSchema = Type.Object({ watching: Type.Boolean() }, { ref: 'UserWatch' })

export type UserWatch = Static<typeof UserWatchSchema>

export const VersionArraySchema = Type.Object(
  {
    results: Type.Array(VersionSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'VersionArray' },
)

export type VersionArray = Static<typeof VersionArraySchema>

export const VersionRestoreSchema = Type.Object(
  {
    operationKey: Type.Literal('restore', { description: "Set to 'restore'." }),
    params: Type.Object({
      versionNumber: Type.Integer({ description: 'The version number to be restored.' }),
      message: Type.String({ description: 'Description for the version.' }),
      restoreTitle: Type.Optional(
        Type.Boolean({
          description:
            'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
          default: false,
        }),
      ),
    }),
  },
  { ref: 'VersionRestore' },
)

export type VersionRestore = Static<typeof VersionRestoreSchema>

export const WatchSchema = Type.Object(
  { type: Type.String(), watcher: WatchUserSchema, contentId: Type.Integer() },
  { ref: 'Watch' },
)

export type Watch = Static<typeof WatchSchema>

export const WatchArraySchema = Type.Object(
  {
    results: Type.Array(WatchSchema),
    start: Type.Integer(),
    limit: Type.Integer(),
    size: Type.Integer(),
    _links: GenericLinksSchema,
  },
  { ref: 'WatchArray' },
)

export type WatchArray = Static<typeof WatchArraySchema>

export const PermissionSubjectSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('group')]),
    identifier: Type.String({
      description:
        "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
    }),
  },
  { ref: 'PermissionSubject', description: 'The user or group that the permission applies to.' },
)

export type PermissionSubject = Static<typeof PermissionSubjectSchema>

export const PermissionSubjectWithGroupIdSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('group')]),
    identifier: Type.String({
      description:
        "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
    }),
  },
  {
    ref: 'PermissionSubjectWithGroupId',
    description: 'The user or group that the permission applies to.',
  },
)

export type PermissionSubjectWithGroupId = Static<typeof PermissionSubjectWithGroupIdSchema>

export const SpacePermissionV2Schema = Type.Object(
  {
    id: Type.Integer(),
    subject: PermissionSubjectSchema,
    operation: Type.Object({
      key: Type.Union([
        Type.Literal('administer'),
        Type.Literal('archive'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('restrict_content'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      target: Type.Union(
        [
          Type.Literal('page'),
          Type.Literal('blogpost'),
          Type.Literal('comment'),
          Type.Literal('attachment'),
          Type.Literal('space'),
        ],
        { description: 'The space or content type that the operation applies to.' },
      ),
    }),
    _links: Type.Optional(GenericLinksSchema),
  },
  {
    ref: 'SpacePermissionV2',
    description:
      "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  },
)

export type SpacePermissionV2 = Static<typeof SpacePermissionV2Schema>

export const SpacePermissionRequestSchema = Type.Object(
  {
    subject: PermissionSubjectSchema,
    operation: Type.Object({
      key: Type.Union([
        Type.Literal('administer'),
        Type.Literal('archive'),
        Type.Literal('copy'),
        Type.Literal('create'),
        Type.Literal('delete'),
        Type.Literal('export'),
        Type.Literal('move'),
        Type.Literal('purge'),
        Type.Literal('purge_version'),
        Type.Literal('read'),
        Type.Literal('restore'),
        Type.Literal('restrict_content'),
        Type.Literal('update'),
        Type.Literal('use'),
      ]),
      target: Type.Union(
        [
          Type.Literal('page'),
          Type.Literal('blogpost'),
          Type.Literal('comment'),
          Type.Literal('attachment'),
          Type.Literal('space'),
        ],
        { description: 'The space or content type that the operation applies to.' },
      ),
    }),
    _links: Type.Optional(GenericLinksSchema),
  },
  {
    ref: 'SpacePermissionRequest',
    description:
      "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  },
)

export type SpacePermissionRequest = Static<typeof SpacePermissionRequestSchema>

export const SpacePermissionCustomContentSchema = Type.Object(
  {
    subject: PermissionSubjectSchema,
    operations: Type.Array(
      Type.Object({
        key: Type.Union([Type.Literal('read'), Type.Literal('create'), Type.Literal('delete')], {
          description: 'The operation type',
        }),
        target: Type.String({ description: 'The custom content type' }),
        access: Type.Boolean({ description: 'Grant or restrict access' }),
      }),
    ),
  },
  {
    ref: 'SpacePermissionCustomContent',
    description:
      'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
  },
)

export type SpacePermissionCustomContent = Static<typeof SpacePermissionCustomContentSchema>

export const ContentPermissionRequestSchema = Type.Object(
  {
    subject: PermissionSubjectWithGroupIdSchema,
    operation: Type.Union([Type.Literal('read'), Type.Literal('update'), Type.Literal('delete')], {
      description: 'The content permission operation to check.',
    }),
  },
  {
    ref: 'ContentPermissionRequest',
    description: 'This object represents the request for the content permission check API.',
  },
)

export type ContentPermissionRequest = Static<typeof ContentPermissionRequestSchema>

export const PermissionCheckResponseSchema = Type.Object(
  {
    hasPermission: Type.Boolean(),
    errors: Type.Optional(Type.Array(MessageSchema)),
    _links: Type.Optional(GenericLinksSchema),
  },
  {
    ref: 'PermissionCheckResponse',
    description:
      'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
  },
)

export type PermissionCheckResponse = Static<typeof PermissionCheckResponseSchema>

export const ContentExpandParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const BodyConversionExpandParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ContentExpandWithSubExpandLimitParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const TemplateExpandParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Union([Type.Literal('body'), Type.Literal('body.storage')]))),
)
export const SpaceExpandParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('settings'),
        Type.Literal('metadata'),
        Type.Literal('metadata.labels'),
        Type.Literal('operations'),
        Type.Literal('lookAndFeel'),
        Type.Literal('permissions'),
        Type.Literal('icon'),
        Type.Literal('description'),
        Type.Literal('description.plain'),
        Type.Literal('description.view'),
        Type.Literal('theme'),
        Type.Literal('homepage'),
        Type.Literal('history'),
      ]),
    ),
  ),
)
export const UserLookupKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserLookupUsernameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserLookupAccountIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BasicAuthSecurityScheme = {
  type: 'http',
  description: 'You can access this resource via basic auth.',
  scheme: 'basic',
}
export const OAuthDefinitionsSecurityScheme = {
  type: 'oauth2',
  description: 'This API uses OAuth 2 with the authorizationCode grant flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.atlassian.com/authorize',
      tokenUrl: 'https://auth.atlassian.com/oauth/token',
      scopes: {
        'read:confluence-content.all':
          'Read all content, including content body (expansions permitted). Note, APIs using this scope may also return data allowed by read:confluence-space.summary. However, this scope is not a substitute for read:confluence-space.summary.',
        'read:confluence-content.permission': 'Read content permissions.',
        'read:confluence-content.summary':
          'Read a summary of the content, which is the content without expansions. Note, APIs using this scope may also return data allowed by read:confluence-space.summary. However, this scope is not a substitute for read:confluence-space.summary.',
        'write:confluence-content': 'Permits the creation of pages, blogs, comments and questions.',
        'read:confluence-space.summary': 'Read a summary of space information without expansions.',
        'write:confluence-space': 'Create, update and delete space information.',
        'write:confluence-file': 'Upload attachments.',
        'read:confluence-props': 'Read content properties.',
        'write:confluence-props': 'Write content properties.',
        'search:confluence':
          'Search Confluence. Note, APIs using this scope may also return data allowed by read:confluence-space.summary and read:confluence-content.summary. However, this scope is not a substitute for read:confluence-space.summary or read:confluence-content.summary.',
        'manage:confluence-configuration': 'Manage global settings.',
        'read:confluence-groups': 'Read user groups.',
        'write:confluence-groups': 'Create, remove and update user groups.',
        'read:confluence-user': 'Read users.',
        'readonly:content.attachment:confluence':
          'Download attachments of a Confluence page or blogpost that you have access to.',
        'read:content:confluence': 'View content.',
        'read:content-details:confluence': 'View content details.',
        'write:content:confluence': 'Create and update content.',
        'delete:content:confluence': 'Delete content.',
        'read:space-details:confluence': 'View space details.',
        'read:analytics.content:confluence': 'View analytics for content.',
        'read:audit-log:confluence': 'View audit records.',
        'write:audit-log:confluence': 'Create audit records.',
        'read:configuration:confluence': 'View Confluence settings.',
        'write:configuration:confluence': 'Update Confluence settings.',
        'read:page:confluence': 'View pages.',
        'write:page:confluence': 'Create and update pages.',
        'delete:page:confluence': 'Delete pages.',
        'read:blogpost:confluence': 'View blogposts.',
        'write:blogpost:confluence': 'Create and update blogposts.',
        'delete:blogpost:confluence': 'Delete blogposts.',
        'read:whiteboard:confluence': 'View whiteboards.',
        'write:whiteboard:confluence': 'Create and update whiteboards.',
        'delete:whiteboard:confluence': 'Delete whiteboards.',
        'read:custom-content:confluence': 'View custom content.',
        'write:custom-content:confluence': 'Create and update custom content.',
        'delete:custom-content:confluence': 'Delete custom content.',
        'read:attachment:confluence': 'View and download content attachments.',
        'write:attachment:confluence': 'Create and update attachments.',
        'delete:attachment:confluence': 'Delete attachments.',
        'read:comment:confluence': 'View comments.',
        'write:comment:confluence': 'Create and update comments.',
        'delete:comment:confluence': 'Delete comments.',
        'read:template:confluence': 'View content templates.',
        'write:template:confluence': 'Create, update and delete content templates.',
        'read:label:confluence': 'View labels.',
        'write:label:confluence': 'Add and remove labels.',
        'read:content.permission:confluence': 'Check content permissions.',
        'read:content.property:confluence': 'View content properties.',
        'write:content.property:confluence': 'Create, update and delete content properties.',
        'read:content.restriction:confluence': 'View content restrictions.',
        'write:content.restriction:confluence': 'Update content restrictions.',
        'read:content.metadata:confluence': 'View content summaries.',
        'read:watcher:confluence': 'View content watchers.',
        'write:watcher:confluence': 'Add and remove content watchers.',
        'read:group:confluence': 'View groups.',
        'write:group:confluence': 'Create and delete groups.',
        'read:inlinetask:confluence': 'View tasks.',
        'write:inlinetask:confluence': 'Update tasks.',
        'read:relation:confluence': 'View entity relationships.',
        'write:relation:confluence': 'Create and update entity relationships.',
        'read:space:confluence': 'View spaces.',
        'write:space:confluence': 'Create and update spaces.',
        'delete:space:confluence': 'Delete spaces.',
        'read:space.permission:confluence': 'View space permissions.',
        'write:space.permission:confluence': 'Update space permissions.',
        'read:space.property:confluence': 'View space properties.',
        'write:space.property:confluence': 'Create, update and delete space properties.',
        'read:user.property:confluence': 'View user properties.',
        'write:user.property:confluence': 'Create, update and delete user properties.',
        'read:space.setting:confluence': 'View space settings.',
        'write:space.setting:confluence': 'Update space settings.',
        'read:user:confluence': 'View user details.',
        'moderate:core-content:confluence': 'Moderate core contents',
        'moderate:comment:confluence': 'Moderate comments',
        'read:email-address:confluence':
          'View email addresses of all users regardless of the user’s profile visibility settings.',
      },
    },
  },
}
