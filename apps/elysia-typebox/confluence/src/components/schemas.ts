import { t } from 'elysia'

export const AccountIdSchema = t.Object({ accountId: t.String() })

export const AccountIdEmailRecordSchema = t.Object({ accountId: t.String(), email: t.String() })

export const AccountIdEmailRecordArraySchema = t.Array(AccountIdEmailRecordSchema)

export const AffectedObjectSchema = t.Object({ name: t.String(), objectType: t.String() })

export const AsyncIdSchema = t.Object({ asyncId: t.String() })

export const AsyncIdArraySchema = t.Array(AsyncIdSchema)

export const AttachmentUpdateSchema = t.Object({
  version: t.Object(
    {
      number: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version number.',
      }),
    },
    {
      description:
        'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
    },
  ),
  id: t.String({ description: 'The ID of the attachment to be updated.' }),
  type: t.Literal('attachment', { description: 'Set this to `attachment`.' }),
  title: t.Optional(
    t.String({ maxLength: 255, description: 'The updated name of the attachment.' }),
  ),
  metadata: t.Optional(
    t.Object({
      mediaType: t.Optional(
        t.String({ description: "The media type of the attachment, e.g. 'img/jpg'." }),
      ),
      comment: t.Optional(t.String({ description: 'The comment for this update.' })),
    }),
  ),
  container: t.Optional(
    t.Object(
      {
        id: t.String({ description: 'The `id` of the parent content.' }),
        type: t.String({
          description:
            'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
        }),
      },
      { description: 'The new content to attach the attachment to.' },
    ),
  ),
})

export const OperationCheckResultSchema = t.Object(
  {
    operation: t.UnionEnum(
      [
        'administer',
        'archive',
        'clear_permissions',
        'copy',
        'create',
        'create_space',
        'delete',
        'export',
        'move',
        'purge',
        'purge_version',
        'read',
        'restore',
        'restrict_content',
        'update',
        'use',
      ],
      { description: 'The operation itself.', default: undefined },
    ),
    targetType: t.String({
      description:
        'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
    }),
  },
  { description: 'An operation and the target entity that it applies to, e.g. create page.' },
)

export const GenericUserNameSchema = t.Union([
  t.String({
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  }),
  t.Null(),
])

export const GenericUserKeySchema = t.Union([
  t.String({
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  }),
  t.Null(),
])

export const GenericAccountIdSchema = t.Union([
  t.String({
    description:
      'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
  }),
  t.Null(),
])

export const ChangedValueSchema = t.Object({
  name: t.String(),
  oldValue: t.String(),
  hiddenOldValue: t.Optional(t.String()),
  newValue: t.String(),
  hiddenNewValue: t.Optional(t.String()),
})

export const AuditRecordSchema = t.Object({
  author: t.Object({
    type: t.Literal('user', { default: 'user' }),
    displayName: t.String(),
    operations: t.Optional(t.Union([t.Array(OperationCheckResultSchema), t.Null()])),
    username: t.Optional(GenericUserNameSchema),
    userKey: t.Optional(GenericUserKeySchema),
    accountId: t.Optional(GenericAccountIdSchema),
    accountType: t.Optional(t.String()),
    externalCollaborator: t.Optional(
      t.Boolean({ description: 'This is deprecated. Use `isGuest` instead.' }),
    ),
    isExternalCollaborator: t.Optional(
      t.Boolean({
        description:
          'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
      }),
    ),
    isGuest: t.Optional(t.Boolean({ description: 'Whether the user is a guest user' })),
    publicName: t.Optional(
      t.String({
        description: 'The public name or nickname of the user. Will always contain a value.',
      }),
    ),
  }),
  remoteAddress: t.String(),
  creationDate: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The creation date-time of the audit record, as a timestamp.',
  }),
  summary: t.String(),
  description: t.String(),
  category: t.String(),
  sysAdmin: t.Boolean(),
  superAdmin: t.Optional(t.Boolean()),
  affectedObject: AffectedObjectSchema,
  changedValues: t.Array(ChangedValueSchema),
  associatedObjects: t.Array(AffectedObjectSchema),
})

export const GenericLinksSchema = t.Record(t.String(), t.Union([t.Object({}), t.String()]))

export const AuditRecordArraySchema = t.Object({
  results: t.Array(AuditRecordSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const AuditRecordCreateSchema = t.Object({
  author: t.Optional(
    t.Object(
      {
        type: t.Literal('user', { description: "Set to 'user'.", default: 'user' }),
        displayName: t.Optional(
          t.String({
            description: 'The name that is displayed on the audit log in the Confluence UI.',
          }),
        ),
        operations: t.Optional(
          t.Array(OperationCheckResultSchema, { description: 'Always defaults to null.' }),
        ),
        username: t.Optional(GenericUserNameSchema),
        userKey: t.Optional(GenericUserKeySchema),
      },
      {
        description:
          "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
      },
    ),
  ),
  remoteAddress: t.String({
    description: 'The IP address of the computer where the event was initiated from.',
  }),
  creationDate: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
    }),
  ),
  summary: t.Optional(
    t.String({
      description:
        "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
    }),
  ),
  description: t.Optional(
    t.String({
      description:
        "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
    }),
  ),
  category: t.Optional(
    t.String({
      description:
        "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
    }),
  ),
  sysAdmin: t.Optional(
    t.Boolean({
      description: 'Indicates whether the event was actioned by a system administrator.',
      default: false,
    }),
  ),
  affectedObject: t.Optional(AffectedObjectSchema),
  changedValues: t.Optional(
    t.Array(ChangedValueSchema, { description: 'The values that were changed in the event.' }),
  ),
  associatedObjects: t.Optional(
    t.Array(AffectedObjectSchema, {
      description:
        'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
    }),
  ),
})

export const ContentStateSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'identifier of content state. If 0, 1, or 2, this is a default space state',
  }),
  name: t.String({ description: 'name of content state.' }),
  color: t.String({ description: 'hex string representing color of state' }),
})

export const AvailableContentStatesSchema = t.Object({
  spaceContentStates: t.Array(ContentStateSchema, {
    description:
      'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
  }),
  customContentStates: t.Array(ContentStateSchema, {
    description:
      'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
  }),
})

export const LabelSchema = t.Object({
  prefix: t.String(),
  name: t.String(),
  id: t.String(),
  label: t.String(),
})

export const EmbeddableSchema = t.Object({})

export const EmbeddedContentSchema = t.Object({
  entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  entityType: t.Optional(t.String()),
  entity: t.Optional(EmbeddableSchema),
})

export const SuperBatchWebResourcesSchema = t.Object({
  uris: t.Optional(
    t.Object({
      all: t.Optional(t.Union([t.Array(t.String()), t.String()])),
      css: t.Optional(t.Union([t.Array(t.String()), t.String()])),
      js: t.Optional(t.Union([t.Array(t.String()), t.String()])),
    }),
  ),
  tags: t.Optional(
    t.Object({
      all: t.Optional(t.String()),
      css: t.Optional(t.String()),
      data: t.Optional(t.String()),
      js: t.Optional(t.String()),
    }),
  ),
  metatags: t.Optional(t.String()),
  _expandable: t.Optional(t.Object({})),
})

export const WebResourceDependenciesSchema = t.Object({
  _expandable: t.Optional(t.Object({ uris: t.Optional(t.Union([t.String(), t.Object({})])) })),
  keys: t.Optional(t.Array(t.String())),
  contexts: t.Optional(t.Array(t.String())),
  uris: t.Optional(
    t.Object({
      all: t.Optional(t.Union([t.Array(t.String()), t.String()])),
      css: t.Optional(t.Union([t.Array(t.String()), t.String()])),
      js: t.Optional(t.Union([t.Array(t.String()), t.String()])),
      _expandable: t.Optional(
        t.Object({
          css: t.Optional(t.Union([t.Array(t.String()), t.String()])),
          js: t.Optional(t.Union([t.Array(t.String()), t.String()])),
        }),
      ),
    }),
  ),
  tags: t.Optional(
    t.Object({
      all: t.Optional(t.String()),
      css: t.Optional(t.String()),
      data: t.Optional(t.String()),
      js: t.Optional(t.String()),
      _expandable: t.Optional(t.Object({})),
    }),
  ),
  superbatch: t.Optional(SuperBatchWebResourcesSchema),
})

export const ContentBodySchema = t.Object({
  value: t.String(),
  representation: t.UnionEnum(
    [
      'view',
      'export_view',
      'styled_view',
      'storage',
      'editor',
      'editor2',
      'anonymous_export_view',
      'wiki',
      'atlas_doc_format',
      'raw',
    ],
    { default: undefined },
  ),
  embeddedContent: t.Optional(t.Array(EmbeddedContentSchema)),
  webresource: t.Optional(WebResourceDependenciesSchema),
  mediaToken: t.Optional(
    t.Object({
      collectionIds: t.Optional(t.Array(t.String())),
      contentId: t.Optional(t.String()),
      expiryDateTime: t.Optional(t.String()),
      fileIds: t.Optional(t.Array(t.String())),
      token: t.Optional(t.String()),
    }),
  ),
  _expandable: t.Optional(
    t.Object({
      content: t.Optional(t.String()),
      embeddedContent: t.Optional(t.String()),
      webresource: t.Optional(t.String()),
      mediaToken: t.Optional(t.String()),
    }),
  ),
  _links: t.Optional(GenericLinksSchema),
})

export const ContentTemplateBodySchema = t.Object(
  {
    view: t.Optional(ContentBodySchema),
    export_view: t.Optional(ContentBodySchema),
    styled_view: t.Optional(ContentBodySchema),
    storage: t.Optional(ContentBodySchema),
    editor: t.Optional(ContentBodySchema),
    editor2: t.Optional(ContentBodySchema),
    wiki: t.Optional(ContentBodySchema),
    atlas_doc_format: t.Optional(ContentBodySchema),
    anonymous_export_view: t.Optional(ContentBodySchema),
  },
  {
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  },
)

export const BlueprintTemplateSchema = t.Object({
  templateId: t.String(),
  originalTemplate: t.Object({ pluginKey: t.String(), moduleKey: t.String() }),
  referencingBlueprint: t.String(),
  name: t.String(),
  description: t.String(),
  space: t.Optional(t.Object({})),
  labels: t.Array(LabelSchema),
  templateType: t.String(),
  editorVersion: t.Optional(t.String()),
  body: t.Optional(ContentTemplateBodySchema),
  _expandable: t.Optional(t.Object({ body: t.Optional(t.String()) })),
  _links: GenericLinksSchema,
})

export const BlueprintTemplateArraySchema = t.Object({
  results: t.Array(BlueprintTemplateSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const ButtonLookAndFeelSchema = t.Union([
  t.Object({ backgroundColor: t.String(), color: t.String() }),
  t.Null(),
])

export const BreadcrumbSchema = t.Object({
  label: t.String(),
  url: t.String(),
  separator: t.String(),
})

export const ConnectModuleSchema = t.Object(
  {},
  {
    example: {
      key: 'my-webitem',
      location: 'system.admin/globalsettings',
      url: '/my-web-item',
      name: { value: 'My Web Item' },
    },
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/confluence/modules/admin-page/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
  },
)

export const ConnectModulesSchema = t.Object(
  {
    modules: t.Array(ConnectModuleSchema, {
      description:
        'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
    }),
  },
  {
    example: {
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
  },
)

export const ContainerSchema = t.Union([
  t.Object(
    {},
    {
      description:
        'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
    },
  ),
  t.Null(),
])

export const ContainerLookAndFeelSchema = t.Union([
  t.Object({
    background: t.String(),
    backgroundAttachment: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundBlendMode: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundClip: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundColor: t.Union([t.String(), t.Null()]),
    backgroundImage: t.Union([t.String(), t.Null()]),
    backgroundOrigin: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundPosition: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundRepeat: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundSize: t.Union([t.String(), t.Null()]),
    padding: t.String(),
    borderRadius: t.String(),
  }),
  t.Null(),
])

export const ContainerSummarySchema = t.Object({ title: t.String(), displayUrl: t.String() })

export const IconSchema = t.Union([
  t.Object(
    {
      path: t.String(),
      width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      isDefault: t.Boolean(),
    },
    {
      description:
        "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
    },
  ),
  t.Null(),
])

export const UserDetailsSchema = t.Object({
  business: t.Optional(
    t.Object({
      position: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      department: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      location: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
    }),
  ),
  personal: t.Optional(
    t.Object({
      phone: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      im: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      website: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      email: t.Optional(
        t.String({
          description:
            'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
    }),
  ),
})

export const SpaceDescriptionSchema = t.Object({
  value: t.String(),
  representation: t.UnionEnum(['plain', 'view'], { default: undefined }),
  embeddedContent: t.Array(t.Object({})),
})

export const ContentChildTypeSchema = t.Object(
  {
    attachment: t.Optional(t.Object({ value: t.Boolean(), _links: GenericLinksSchema })),
    comment: t.Optional(t.Object({ value: t.Boolean(), _links: GenericLinksSchema })),
    page: t.Optional(t.Object({ value: t.Boolean(), _links: GenericLinksSchema })),
    _expandable: t.Optional(
      t.Object({
        all: t.Optional(t.String()),
        attachment: t.Optional(t.String()),
        comment: t.Optional(t.String()),
        page: t.Optional(t.String()),
        whiteboard: t.Optional(t.String()),
        database: t.Optional(t.String()),
        embed: t.Optional(t.String()),
        folder: t.Optional(t.String()),
      }),
    ),
  },
  {
    description:
      "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
  },
)

export const GroupSchema = t.Object({
  type: t.Literal('group', { default: 'group' }),
  name: t.String(),
  id: t.String(),
  usageType: t.Optional(
    t.UnionEnum(['USERBASE_GROUP', 'TEAM_COLLABORATION'], {
      description:
        'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
      default: 'USERBASE_GROUP',
    }),
  ),
  managedBy: t.Optional(
    t.UnionEnum(['ADMINS', 'EXTERNAL', 'TEAM_MEMBERS', 'OPEN'], {
      description:
        'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
      default: 'ADMINS',
    }),
  ),
  _links: t.Optional(GenericLinksSchema),
})

export const GroupArraySchema = t.Object({
  results: t.Array(GroupSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const LabelArraySchema = t.Object({
  results: t.Array(LabelSchema),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: t.Optional(GenericLinksSchema),
})

export const SpaceSettingsSchema = t.Union([
  t.Object({
    routeOverrideEnabled: t.Boolean({
      description:
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    }),
    editor: t.Optional(t.Object({ page: t.String(), blogpost: t.String(), default: t.String() })),
    contentMode: t.Optional(
      t.Union([
        t.UnionEnum(['standard', 'compact'], {
          description:
            'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    spaceKey: t.Optional(t.String()),
    _links: GenericLinksSchema,
  }),
  t.Null(),
])

export const ThemeSchema = t.Object({
  themeKey: t.String(),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  icon: t.Optional(IconSchema),
  _links: t.Optional(GenericLinksSchema),
})

export const MenusLookAndFeelSchema = t.Object({
  hoverOrFocus: t.Object({ backgroundColor: t.String() }),
  color: t.String(),
})

export const NavigationLookAndFeelSchema = t.Union([
  t.Object({
    color: t.String(),
    highlightColor: t.Optional(t.Union([t.String(), t.Null()])),
    hoverOrFocus: t.Object({ backgroundColor: t.String(), color: t.String() }),
  }),
  t.Null(),
])

export const SearchFieldLookAndFeelSchema = t.Union([
  t.Object({ backgroundColor: t.String(), color: t.String() }),
  t.Null(),
])

export const HeaderLookAndFeelSchema = t.Object({
  backgroundColor: t.String(),
  button: ButtonLookAndFeelSchema,
  primaryNavigation: NavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema,
  search: SearchFieldLookAndFeelSchema,
})

export const TopNavigationLookAndFeelSchema = t.Object({
  color: t.Optional(t.Union([t.String(), t.Null()])),
  highlightColor: t.String(),
  hoverOrFocus: t.Optional(
    t.Object({ backgroundColor: t.Optional(t.String()), color: t.Optional(t.String()) }),
  ),
})

export const HorizontalHeaderLookAndFeelSchema = t.Object({
  backgroundColor: t.String(),
  button: t.Optional(ButtonLookAndFeelSchema),
  primaryNavigation: TopNavigationLookAndFeelSchema,
  secondaryNavigation: t.Optional(NavigationLookAndFeelSchema),
  search: t.Optional(SearchFieldLookAndFeelSchema),
})

export const ScreenLookAndFeelSchema = t.Object({
  background: t.String(),
  backgroundAttachment: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundBlendMode: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundClip: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundImage: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundOrigin: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundPosition: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundRepeat: t.Optional(t.Union([t.String(), t.Null()])),
  backgroundSize: t.Optional(t.Union([t.String(), t.Null()])),
  layer: t.Optional(
    t.Union([
      t.Object({ width: t.Optional(t.String()), height: t.Optional(t.String()) }),
      t.Null(),
    ]),
  ),
  gutterTop: t.Optional(t.Union([t.String(), t.Null()])),
  gutterRight: t.Optional(t.Union([t.String(), t.Null()])),
  gutterBottom: t.Optional(t.Union([t.String(), t.Null()])),
  gutterLeft: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ContentLookAndFeelSchema = t.Object({
  screen: t.Optional(ScreenLookAndFeelSchema),
  container: t.Optional(ContainerLookAndFeelSchema),
  header: t.Optional(ContainerLookAndFeelSchema),
  body: t.Optional(ContainerLookAndFeelSchema),
})

export const LookAndFeelSchema = t.Object({
  headings: t.Object({ color: t.String() }),
  links: t.Object({ color: t.String() }),
  menus: MenusLookAndFeelSchema,
  header: HeaderLookAndFeelSchema,
  horizontalHeader: t.Optional(HorizontalHeaderLookAndFeelSchema),
  content: ContentLookAndFeelSchema,
  bordersAndDividers: t.Object({ color: t.String() }),
  spaceReference: t.Optional(t.Union([t.Object({}), t.Null()])),
})

const SpacePermissionModule = t.Module({
  SpacePermission: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      subjects: t.Optional(
        t.Object(
          {
            user: t.Optional(
              t.Object({
                results: t.Array(t.Ref('User')),
                size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                start: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
                limit: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
              }),
            ),
            group: t.Optional(
              t.Object({
                results: t.Array(GroupSchema),
                size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                start: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
                limit: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
              }),
            ),
            _expandable: t.Optional(
              t.Object({ user: t.Optional(t.String()), group: t.Optional(t.String()) }),
            ),
          },
          { description: 'The users and/or groups that the permission applies to.' },
        ),
      ),
      operation: OperationCheckResultSchema,
      anonymousAccess: t.Boolean({
        description: 'Grant anonymous users permission to use the operation.',
        default: false,
      }),
      unlicensedAccess: t.Boolean({
        description:
          "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
        default: false,
      }),
    },
    {
      description:
        "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
    },
  ),
  ContentMetadata: t.Object(
    {
      currentuser: t.Optional(
        t.Object({
          favourited: t.Optional(
            t.Object({
              isFavourite: t.Optional(t.Boolean()),
              favouritedDate: t.Optional(t.Date()),
            }),
          ),
          lastmodified: t.Optional(
            t.Object({
              version: t.Optional(t.Ref('Version')),
              friendlyLastModified: t.Optional(t.String()),
            }),
          ),
          lastcontributed: t.Optional(
            t.Object({ status: t.Optional(t.String()), when: t.Optional(t.Date()) }),
          ),
          viewed: t.Optional(
            t.Object({ lastSeen: t.Optional(t.Date()), friendlyLastSeen: t.Optional(t.String()) }),
          ),
          scheduled: t.Optional(t.Object({})),
          _expandable: t.Optional(
            t.Object({
              favourited: t.Optional(t.String()),
              lastmodified: t.Optional(t.String()),
              lastcontributed: t.Optional(t.String()),
              viewed: t.Optional(t.String()),
              scheduled: t.Optional(t.String()),
            }),
          ),
        }),
      ),
      properties: t.Optional(GenericLinksSchema),
      frontend: t.Optional(t.Object({})),
      labels: t.Optional(t.Union([LabelArraySchema, t.Array(LabelSchema)])),
    },
    { description: 'Metadata object for page, blogpost, comment content' },
  ),
  UserArray: t.Object({
    results: t.Array(t.Ref('User')),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
        default: 0,
      }),
    ),
    _links: t.Optional(GenericLinksSchema),
  }),
  ContentRestriction: t.Object({
    operation: t.UnionEnum(
      [
        'administer',
        'copy',
        'create',
        'delete',
        'export',
        'move',
        'purge',
        'purge_version',
        'read',
        'restore',
        'update',
        'use',
      ],
      { default: undefined },
    ),
    restrictions: t.Optional(
      t.Object({
        user: t.Optional(t.Ref('UserArray')),
        group: t.Optional(GroupArraySchema),
        _expandable: t.Optional(
          t.Object({ user: t.Optional(t.String()), group: t.Optional(t.String()) }),
        ),
      }),
    ),
    content: t.Optional(t.Ref('Content')),
    _expandable: t.Object({
      restrictions: t.Optional(t.String()),
      content: t.Optional(t.String()),
    }),
    _links: GenericLinksSchema,
  }),
  ContentArray: t.Object({
    results: t.Array(t.Ref('Content')),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    _links: GenericLinksSchema,
  }),
  ContentChildren: t.Object({
    attachment: t.Optional(t.Ref('ContentArray')),
    comment: t.Optional(t.Ref('ContentArray')),
    page: t.Optional(t.Ref('ContentArray')),
    whiteboard: t.Optional(t.Ref('ContentArray')),
    database: t.Optional(t.Ref('ContentArray')),
    embed: t.Optional(t.Ref('ContentArray')),
    folder: t.Optional(t.Ref('ContentArray')),
    _expandable: t.Optional(
      t.Object({
        attachment: t.Optional(t.String()),
        comment: t.Optional(t.String()),
        page: t.Optional(t.String()),
        whiteboard: t.Optional(t.String()),
        database: t.Optional(t.String()),
        embed: t.Optional(t.String()),
        folder: t.Optional(t.String()),
      }),
    ),
    _links: t.Optional(GenericLinksSchema),
  }),
  UsersUserKeys: t.Union([
    t.Object({
      users: t.Optional(t.Array(t.Ref('User'))),
      userKeys: t.Optional(t.Array(t.String())),
      _links: t.Optional(GenericLinksSchema),
    }),
    t.Null(),
  ]),
  ContentHistory: t.Union([
    t.Object({
      latest: t.Boolean(),
      createdBy: t.Optional(t.Ref('User')),
      ownedBy: t.Optional(t.Ref('User')),
      lastOwnedBy: t.Optional(t.Ref('User')),
      createdDate: t.Optional(t.Date()),
      lastUpdated: t.Optional(t.Ref('Version')),
      previousVersion: t.Optional(t.Ref('Version')),
      contributors: t.Optional(t.Object({ publishers: t.Optional(t.Ref('UsersUserKeys')) })),
      nextVersion: t.Optional(t.Ref('Version')),
      _expandable: t.Optional(
        t.Object({
          lastUpdated: t.Optional(t.String()),
          previousVersion: t.Optional(t.String()),
          contributors: t.Optional(t.String()),
          nextVersion: t.Optional(t.String()),
          ownedBy: t.Optional(t.String()),
          lastOwnedBy: t.Optional(t.String()),
        }),
      ),
      _links: t.Optional(GenericLinksSchema),
    }),
    t.Null(),
  ]),
  Content: t.Union([
    t.Object(
      {
        id: t.Optional(t.String()),
        type: t.String({ description: 'Can be "page", "blogpost", "attachment" or "content"' }),
        status: t.String(),
        title: t.Optional(t.String()),
        space: t.Optional(t.Ref('Space')),
        history: t.Optional(t.Ref('ContentHistory')),
        version: t.Optional(t.Ref('Version')),
        ancestors: t.Optional(t.Union([t.Array(t.Ref('Content')), t.Null()])),
        operations: t.Optional(t.Array(OperationCheckResultSchema)),
        children: t.Optional(t.Ref('ContentChildren')),
        childTypes: t.Optional(ContentChildTypeSchema),
        descendants: t.Optional(t.Ref('ContentChildren')),
        container: t.Optional(ContainerSchema),
        body: t.Optional(
          t.Object({
            view: t.Optional(ContentBodySchema),
            export_view: t.Optional(ContentBodySchema),
            styled_view: t.Optional(ContentBodySchema),
            storage: t.Optional(ContentBodySchema),
            wiki: t.Optional(ContentBodySchema),
            editor: t.Optional(ContentBodySchema),
            editor2: t.Optional(ContentBodySchema),
            anonymous_export_view: t.Optional(ContentBodySchema),
            atlas_doc_format: t.Optional(ContentBodySchema),
            dynamic: t.Optional(ContentBodySchema),
            raw: t.Optional(ContentBodySchema),
            _expandable: t.Optional(
              t.Object({
                editor: t.Optional(t.String()),
                view: t.Optional(t.String()),
                export_view: t.Optional(t.String()),
                styled_view: t.Optional(t.String()),
                storage: t.Optional(t.String()),
                editor2: t.Optional(t.String()),
                anonymous_export_view: t.Optional(t.String()),
                atlas_doc_format: t.Optional(t.String()),
                wiki: t.Optional(t.String()),
                dynamic: t.Optional(t.String()),
                raw: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        restrictions: t.Optional(
          t.Object({
            read: t.Optional(t.Ref('ContentRestriction')),
            update: t.Optional(t.Ref('ContentRestriction')),
            _expandable: t.Optional(
              t.Object({ read: t.Optional(t.String()), update: t.Optional(t.String()) }),
            ),
            _links: t.Optional(GenericLinksSchema),
          }),
        ),
        metadata: t.Optional(t.Ref('ContentMetadata')),
        macroRenderedOutput: t.Optional(t.Record(t.String(), t.Object({}))),
        extensions: t.Optional(t.Object({})),
        _expandable: t.Optional(
          t.Object({
            childTypes: t.Optional(t.String()),
            container: t.Optional(t.String()),
            metadata: t.Optional(t.String()),
            operations: t.Optional(t.String()),
            children: t.Optional(t.String()),
            restrictions: t.Optional(t.String()),
            history: t.Optional(t.String()),
            ancestors: t.Optional(t.String()),
            body: t.Optional(t.String()),
            version: t.Optional(t.String()),
            descendants: t.Optional(t.String()),
            space: t.Optional(t.String()),
            extensions: t.Optional(t.String()),
            schedulePublishDate: t.Optional(t.String()),
            schedulePublishInfo: t.Optional(t.String()),
            macroRenderedOutput: t.Optional(t.String()),
          }),
        ),
        _links: t.Optional(GenericLinksSchema),
      },
      { description: 'Base object for all content types.' },
    ),
    t.Null(),
  ]),
  Space: t.Union([
    t.Object({
      id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      key: t.String(),
      alias: t.Optional(t.String()),
      name: t.String(),
      icon: t.Optional(IconSchema),
      description: t.Optional(
        t.Object({
          plain: t.Optional(SpaceDescriptionSchema),
          view: t.Optional(SpaceDescriptionSchema),
          _expandable: t.Optional(
            t.Object({ view: t.Optional(t.String()), plain: t.Optional(t.String()) }),
          ),
        }),
      ),
      homepage: t.Optional(t.Ref('Content')),
      type: t.String(),
      metadata: t.Optional(
        t.Object({ labels: t.Optional(LabelArraySchema), _expandable: t.Optional(t.Object({})) }),
      ),
      operations: t.Optional(t.Array(OperationCheckResultSchema)),
      permissions: t.Optional(t.Array(t.Ref('SpacePermission'))),
      status: t.String(),
      settings: t.Optional(SpaceSettingsSchema),
      theme: t.Optional(ThemeSchema),
      lookAndFeel: t.Optional(LookAndFeelSchema),
      history: t.Optional(
        t.Object({ createdDate: t.Date(), createdBy: t.Optional(t.Ref('User')) }),
      ),
      _expandable: t.Object({
        settings: t.Optional(t.String()),
        metadata: t.Optional(t.String()),
        operations: t.Optional(t.String()),
        lookAndFeel: t.Optional(t.String()),
        permissions: t.Optional(t.String()),
        icon: t.Optional(t.String()),
        description: t.Optional(t.String()),
        theme: t.Optional(t.String()),
        history: t.Optional(t.String()),
        homepage: t.Optional(t.String()),
        identifiers: t.Optional(t.String()),
      }),
      _links: GenericLinksSchema,
    }),
    t.Null(),
  ]),
  User: t.Union([
    t.Object({
      type: t.UnionEnum(['known', 'unknown', 'anonymous', 'user'], { default: undefined }),
      username: t.Optional(GenericUserNameSchema),
      userKey: t.Optional(GenericUserKeySchema),
      accountId: t.Optional(GenericAccountIdSchema),
      accountType: t.Optional(
        t.UnionEnum(['atlassian', 'app', ''], {
          description:
            'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
          default: undefined,
        }),
      ),
      email: t.Optional(
        t.Union([
          t.String({
            description:
              "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
          }),
          t.Null(),
        ]),
      ),
      publicName: t.Optional(
        t.String({
          description: 'The public name or nickname of the user. Will always contain a value.',
        }),
      ),
      profilePicture: t.Optional(IconSchema),
      displayName: t.Optional(
        t.Union([
          t.String({
            description:
              "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
          }),
          t.Null(),
        ]),
      ),
      timeZone: t.Optional(
        t.Union([
          t.String({
            description:
              "This displays user time zone. Depending on the user's privacy setting, this may return null.",
          }),
          t.Null(),
        ]),
      ),
      externalCollaborator: t.Optional(
        t.Boolean({
          description:
            'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
        }),
      ),
      isExternalCollaborator: t.Optional(
        t.Boolean({
          description:
            'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
        }),
      ),
      isGuest: t.Optional(t.Boolean({ description: 'Whether the user is a guest user' })),
      operations: t.Optional(t.Union([t.Array(OperationCheckResultSchema), t.Null()])),
      details: t.Optional(UserDetailsSchema),
      personalSpace: t.Optional(t.Ref('Space')),
      _expandable: t.Optional(
        t.Object({
          operations: t.Optional(t.String()),
          details: t.Optional(t.String()),
          personalSpace: t.Optional(t.String()),
        }),
      ),
      _links: t.Optional(GenericLinksSchema),
    }),
    t.Null(),
  ]),
  Version: t.Union([
    t.Object({
      by: t.Optional(t.Ref('User')),
      when: t.Union([t.Date(), t.Null()]),
      friendlyWhen: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(t.Union([t.String(), t.Null()])),
      number: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Set this to the current version number incremented by one',
      }),
      minorEdit: t.Boolean({
        description:
          "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      }),
      content: t.Optional(t.Ref('Content')),
      collaborators: t.Optional(t.Ref('UsersUserKeys')),
      _expandable: t.Optional(
        t.Object({ content: t.Optional(t.String()), collaborators: t.Optional(t.String()) }),
      ),
      _links: t.Optional(GenericLinksSchema),
      contentTypeModified: t.Optional(
        t.Boolean({
          description: 'True if content type is modifed in this version (e.g. page to blog)',
        }),
      ),
      confRev: t.Optional(
        t.Union([
          t.String({
            description:
              'The revision id provided by confluence to be used as a revision in Synchrony',
          }),
          t.Null(),
        ]),
      ),
      syncRev: t.Optional(
        t.Union([t.String({ description: 'The revision id provided by Synchrony' }), t.Null()]),
      ),
      syncRevSource: t.Optional(
        t.Union([t.String({ description: 'Source of the synchrony revision' }), t.Null()]),
      ),
    }),
    t.Null(),
  ]),
})

export const SpacePermissionSchema = SpacePermissionModule.Import('SpacePermission')

export const ContentMetadataSchema = SpacePermissionModule.Import('ContentMetadata')

export const UserArraySchema = SpacePermissionModule.Import('UserArray')

export const ContentRestrictionSchema = SpacePermissionModule.Import('ContentRestriction')

export const ContentArraySchema = SpacePermissionModule.Import('ContentArray')

export const ContentChildrenSchema = SpacePermissionModule.Import('ContentChildren')

export const UsersUserKeysSchema = SpacePermissionModule.Import('UsersUserKeys')

export const ContentHistorySchema = SpacePermissionModule.Import('ContentHistory')

export const ContentSchema = SpacePermissionModule.Import('Content')

export const SpaceSchema = SpacePermissionModule.Import('Space')

export const UserSchema = SpacePermissionModule.Import('User')

export const VersionSchema = SpacePermissionModule.Import('Version')

export const AttachmentPropertiesUpdateBodySchema = t.Object({
  id: t.String(),
  type: t.String({ description: 'Set this to "attachment"' }),
  status: t.Optional(t.String()),
  title: t.Optional(t.String()),
  container: t.Optional(ContainerSchema),
  metadata: t.Optional(t.Object({ mediaType: t.Optional(t.String()) })),
  extensions: t.Optional(t.Object({})),
  version: VersionSchema,
})

export const ContentBlogpostSchema = t.Intersect(
  [ContentSchema, t.Object({ metadata: ContentMetadataSchema, _links: GenericLinksSchema })],
  { description: 'Representation of a blogpost (content)' },
)

export const ContentBlueprintDraftSchema = t.Object({
  version: t.Object(
    {
      number: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version number. Set this to `1`.',
      }),
    },
    { description: 'The version for the new content.' },
  ),
  title: t.String({
    maxLength: 255,
    description:
      "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
  }),
  type: t.Literal('page', { description: 'The type of content. Set this to `page`.' }),
  status: t.Optional(
    t.Literal('current', {
      description: 'The status of the content. Set this to `current` or omit it altogether.',
      default: 'current',
    }),
  ),
  space: t.Optional(
    t.Object(
      { key: t.String({ description: 'The key of the space' }) },
      { description: 'The space for the content.' },
    ),
  ),
  ancestors: t.Optional(
    t.Union([
      t.Array(t.Object({ id: t.String({ description: 'The content ID of the ancestor.' }) }), {
        description:
          'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
      }),
      t.Null(),
    ]),
  ),
})

export const AsyncContentBodySchema = t.Object({
  value: t.Optional(t.String()),
  representation: t.Optional(
    t.UnionEnum(
      [
        'view',
        'export_view',
        'styled_view',
        'storage',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
      ],
      { default: undefined },
    ),
  ),
  renderTaskId: t.Optional(t.String()),
  error: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['WORKING', 'QUEUED', 'FAILED', 'COMPLETED', 'RERUNNING'], {
      description:
        "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
      default: undefined,
    }),
  ),
  embeddedContent: t.Optional(t.Array(EmbeddedContentSchema)),
  webresource: t.Optional(WebResourceDependenciesSchema),
  mediaToken: t.Optional(
    t.Object({
      collectionIds: t.Optional(t.Array(t.String())),
      contentId: t.Optional(t.String()),
      expiryDateTime: t.Optional(t.String()),
      fileIds: t.Optional(t.Array(t.String())),
      token: t.Optional(t.String()),
    }),
  ),
  _expandable: t.Optional(
    t.Object({
      content: t.Optional(t.String()),
      embeddedContent: t.Optional(t.String()),
      webresource: t.Optional(t.String()),
      mediaToken: t.Optional(t.String()),
    }),
  ),
  _links: t.Optional(GenericLinksSchema),
})

export const AsyncContentBodyArraySchema = t.Array(AsyncContentBodySchema)

export const ContentBodyCreateSchema = t.Object(
  {
    value: t.String({ description: 'The body of the content in the relevant format.' }),
    representation: t.UnionEnum(
      [
        'view',
        'export_view',
        'styled_view',
        'storage',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
        'plain',
        'raw',
      ],
      {
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
        default: undefined,
      },
    ),
  },
  { description: 'This object is used when creating or updating content.' },
)

export const ContentBodyCreateStorageSchema = t.Object(
  {
    value: t.String({ description: 'The body of the content in the relevant format.' }),
    representation: t.UnionEnum(
      [
        'storage',
        'view',
        'export_view',
        'styled_view',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
      ],
      {
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
        default: undefined,
      },
    ),
  },
  { description: 'This object is used when creating or updating content.' },
)

export const GlobalSpaceIdentifierSchema = t.Union([
  t.Object({ spaceIdentifier: t.String() }),
  t.Null(),
])

export const ContentCreateSchema = t.Union([
  t.Object({
    id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the draft content. Required when publishing a draft.' }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
    type: t.String({
      description:
        "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
    }),
    space: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            name: t.Optional(t.Union([t.String(), t.Null()])),
            icon: t.Optional(IconSchema),
            identifiers: t.Optional(GlobalSpaceIdentifierSchema),
            description: t.Optional(
              t.Union([
                t.Object({
                  plain: t.Optional(SpaceDescriptionSchema),
                  view: t.Optional(SpaceDescriptionSchema),
                  _expandable: t.Optional(
                    t.Object({ view: t.Optional(t.String()), plain: t.Optional(t.String()) }),
                  ),
                }),
                t.Null(),
              ]),
            ),
            homepage: t.Optional(ContentSchema),
            type: t.Optional(t.Union([t.String(), t.Null()])),
            metadata: t.Optional(
              t.Union([
                t.Object({
                  labels: t.Optional(LabelArraySchema),
                  _expandable: t.Optional(t.Object({})),
                }),
                t.Null(),
              ]),
            ),
            operations: t.Optional(t.Union([t.Array(OperationCheckResultSchema), t.Null()])),
            permissions: t.Optional(t.Union([t.Array(SpacePermissionSchema), t.Null()])),
            status: t.Optional(t.Union([t.String(), t.Null()])),
            settings: t.Optional(SpaceSettingsSchema),
            theme: t.Optional(ThemeSchema),
            lookAndFeel: t.Optional(LookAndFeelSchema),
            history: t.Optional(
              t.Object({ createdDate: t.Date(), createdBy: t.Optional(UserSchema) }),
            ),
            key: t.String({ description: 'The key of the space.' }),
            links: t.Optional(t.Union([t.Object({}), t.Null()])),
          },
          { description: 'The space that the content is being created in.' },
        ),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.UnionEnum(['current', 'deleted', 'historical', 'draft'], {
        description: 'The status of the new content.',
        default: 'current',
      }),
    ),
    container: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
              description: 'The `id` of the container.',
            }),
            type: t.String({ description: 'The `type` of the container.' }),
          },
          {
            description:
              'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
          },
        ),
        t.Null(),
      ]),
    ),
    ancestors: t.Optional(
      t.Union([
        t.Array(t.Object({ id: t.String({ description: 'The `id` of the parent content.' }) }), {
          description:
            'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
        }),
        t.Null(),
      ]),
    ),
    body: t.Optional(
      t.Object(
        {
          view: t.Optional(ContentBodyCreateSchema),
          export_view: t.Optional(ContentBodyCreateSchema),
          styled_view: t.Optional(ContentBodyCreateSchema),
          storage: t.Optional(ContentBodyCreateSchema),
          editor: t.Optional(ContentBodyCreateSchema),
          editor2: t.Optional(ContentBodyCreateSchema),
          wiki: t.Optional(ContentBodyCreateSchema),
          anonymous_export_view: t.Optional(ContentBodyCreateSchema),
          plain: t.Optional(ContentBodyCreateSchema),
          atlas_doc_format: t.Optional(ContentBodyCreateSchema),
          raw: t.Optional(ContentBodyCreateSchema),
        },
        {
          description:
            'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
        },
      ),
    ),
  }),
  t.Null(),
])

export const ContentIdSchema = t.String()

export const ContentPropertySchema = t.Object({
  id: t.String(),
  key: t.String(),
  value: t.Union([t.Array(t.String()), t.Boolean(), t.Object({}), t.String()], {
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
  version: t.Optional(
    t.Object({
      when: t.Date(),
      message: t.String(),
      number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      minorEdit: t.Boolean(),
      contentTypeModified: t.Optional(
        t.Boolean({
          description: 'True if content type is modifed in this version (e.g. page to blog)',
        }),
      ),
    }),
  ),
  _links: GenericLinksSchema,
  _expandable: t.Optional(
    t.Object({ content: t.Optional(t.String()), additionalProperties: t.Optional(t.String()) }),
  ),
})

export const ContentPropertyArraySchema = t.Object({
  results: t.Array(ContentPropertySchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const ContentPropertyCreateSchema = t.Object({
  key: t.String({ maxLength: 255, description: 'The key of the new property.' }),
  value: t.Union([t.Array(t.String()), t.Boolean(), t.Object({}), t.String()], {
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
})

export const ContentPropertyCreateNoKeySchema = t.Object({
  value: t.Union([t.Array(t.String()), t.Boolean(), t.Object({}), t.String()], {
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
})

export const ContentPropertyUpdateSchema = t.Object({
  value: t.Union([t.Array(t.String()), t.Boolean(), t.Object({}), t.String()], {
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
  version: t.Union([
    t.Object(
      {
        number: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
          description:
            "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
        }),
        minorEdit: t.Optional(
          t.Boolean({
            description:
              "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
            default: true,
          }),
        ),
      },
      { description: 'The version number of the property.' },
    ),
    t.Null(),
  ]),
})

export const ContentRestrictionArraySchema = t.Object({
  results: t.Array(ContentRestrictionSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  restrictionsHash: t.String({
    description:
      'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
  }),
  _links: GenericLinksSchema,
})

export const ContentRestrictionUserInputSchema = t.Object(
  {
    accountId: t.String({ description: 'The Atlassian Account ID of the user.' }),
    type: t.Optional(
      t.Literal('known', { description: 'Optional user type. If supplied, use `known`.' }),
    ),
  },
  { description: 'A user to restrict. Only the Atlassian Account ID is required.' },
)

export const ContentRestrictionGroupInputSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the group.' }),
    type: t.Optional(
      t.Literal('group', { description: 'Optional group type. If supplied, use `group`.' }),
    ),
  },
  { description: 'A group to restrict. Only the group ID is required.' },
)

export const ContentRestrictionUpdateSchema = t.Object({
  operation: t.UnionEnum(['read', 'update'], {
    description: 'The operation to restrict. Include each operation at most once per request.',
    default: undefined,
  }),
  restrictions: t.Union([t.Unknown(), t.Unknown()], {
    description:
      'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
  }),
  content: t.Optional(
    t.Object(
      { id: t.String({ description: 'The ID of the content to restrict.' }) },
      {
        description:
          'Optional content reference. If supplied, its ID must match the path parameter.',
      },
    ),
  ),
})

export const ContentRestrictionAddOrUpdateArraySchema = t.Union(
  [
    t.Object({ results: t.Array(ContentRestrictionUpdateSchema, { minItems: 1 }) }),
    t.Array(ContentRestrictionUpdateSchema, { minItems: 1 }),
  ],
  {
    description:
      'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
  },
)

export const AddContentRestrictionSchema = t.Object({
  operation: t.UnionEnum(['read', 'update'], {
    description: 'The restriction operation applied to content.',
    default: undefined,
  }),
  restrictions: t.Object(
    {
      user: t.Optional(
        t.Array(
          t.Object(
            {
              type: t.UnionEnum(['known', 'unknown', 'anonymous', 'user'], {
                description: "Set to 'known'.",
                default: undefined,
              }),
              username: t.Optional(GenericUserNameSchema),
              userKey: t.Optional(GenericUserKeySchema),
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
      group: t.Optional(
        t.Array(
          t.Object(
            {
              type: t.Literal('group', { description: "Set to 'group'." }),
              name: t.String({ description: 'The name of the group.' }),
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
})

export const AddContentRestrictionUpdateArraySchema = t.Array(AddContentRestrictionSchema)

export const ContentPageResponseSchema = t.Object({
  results: t.Array(ContentSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ContentStateRestInputSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of content state. Maximum 20 characters.' })),
  color: t.Optional(
    t.String({
      description:
        'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
    }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'id of state. This can be 0,1, or 2 if you wish to specify a default space state.',
    }),
  ),
})

export const ContentStateResponseSchema = t.Object({
  contentState: t.Optional(ContentStateSchema),
  lastUpdated: t.Optional(
    t.String({ description: 'Timestamp of last publish event where content state changed' }),
  ),
})

export const ContentStateSettingsSchema = t.Object({
  contentStatesAllowed: t.Boolean({
    description: 'Whether users can place any content states on content',
  }),
  customContentStatesAllowed: t.Boolean({
    description: 'Whether users can place their custom states on content',
  }),
  spaceContentStatesAllowed: t.Boolean({
    description: 'Whether users can place space suggested states on content',
  }),
  spaceContentStates: t.Optional(
    t.Array(ContentStateSchema, {
      description: 'space suggested content states that users can choose from',
    }),
  ),
})

export const ContentTemplateSchema = t.Object({
  templateId: t.String(),
  originalTemplate: t.Optional(
    t.Object({ pluginKey: t.Optional(t.String()), moduleKey: t.Optional(t.String()) }),
  ),
  referencingBlueprint: t.Optional(t.String()),
  name: t.String(),
  description: t.String(),
  space: t.Optional(t.Object({})),
  labels: t.Array(LabelSchema),
  templateType: t.String(),
  editorVersion: t.Optional(t.String()),
  body: t.Optional(ContentTemplateBodySchema),
  _expandable: t.Optional(t.Object({ body: t.Optional(t.String()) })),
  _links: GenericLinksSchema,
})

export const ContentTemplateArraySchema = t.Object({
  results: t.Array(ContentTemplateSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const ContentTemplateBodyCreateSchema = t.Object(
  {
    view: t.Optional(ContentBodyCreateSchema),
    export_view: t.Optional(ContentBodyCreateSchema),
    styled_view: t.Optional(ContentBodyCreateSchema),
    storage: t.Optional(ContentBodyCreateSchema),
    editor: t.Optional(ContentBodyCreateSchema),
    editor2: t.Optional(ContentBodyCreateSchema),
    wiki: t.Optional(ContentBodyCreateSchema),
    atlas_doc_format: t.Optional(ContentBodyCreateSchema),
    anonymous_export_view: t.Optional(ContentBodyCreateSchema),
  },
  {
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  },
)

export const ContentTemplateCreateSchema = t.Object(
  {
    name: t.String({ description: 'The name of the new template.' }),
    templateType: t.String({ description: 'The type of the new template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: t.Optional(
      t.String({ maxLength: 255, description: 'A description of the new template.' }),
    ),
    labels: t.Optional(t.Array(LabelSchema, { description: 'Labels for the new template.' })),
    space: t.Optional(
      t.Union([
        t.Object(
          { key: t.String() },
          {
            description:
              'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'This object is used to create content templates.' },
)

export const ContentTemplateUpdateSchema = t.Object(
  {
    templateId: t.String({ description: 'The ID of the template being updated.' }),
    name: t.String({
      description:
        'The name of the template. Set to the current `name` if this field is\nnot being updated.',
    }),
    templateType: t.Literal('page', { description: 'The type of the template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: t.Optional(
      t.String({ maxLength: 100, description: 'A description of the template.' }),
    ),
    labels: t.Optional(t.Array(LabelSchema, { description: 'Labels for the template.' })),
    space: t.Optional(
      t.Union([
        t.Object(
          { key: t.String() },
          {
            description:
              'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'This object is used to update content templates.' },
)

export const ContentUpdateSchema = t.Object({
  version: t.Union([
    t.Object(
      {
        number: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The version number.',
        }),
        message: t.Optional(
          t.Union([
            t.String({
              description: 'An optional message to be stored with the corresponding version.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
      },
    ),
    t.Null(),
  ]),
  title: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        description:
          'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Union([
    t.String({
      description:
        'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
    }),
    t.Null(),
  ]),
  status: t.Optional(
    t.UnionEnum(['current', 'trashed', 'deleted', 'historical', 'draft'], {
      description:
        "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
      default: undefined,
    }),
  ),
  ancestors: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
            description: 'The `id` of the parent content.',
          }),
        }),
        {
          description:
            "The new parent for the content. Only one parent content 'id' can be specified.",
        },
      ),
      t.Null(),
    ]),
  ),
  body: t.Optional(
    t.Object(
      {
        view: t.Optional(ContentBodyCreateSchema),
        export_view: t.Optional(ContentBodyCreateSchema),
        styled_view: t.Optional(ContentBodyCreateSchema),
        storage: t.Optional(ContentBodyCreateStorageSchema),
        editor: t.Optional(ContentBodyCreateSchema),
        editor2: t.Optional(ContentBodyCreateSchema),
        wiki: t.Optional(ContentBodyCreateSchema),
        atlas_doc_format: t.Optional(ContentBodyCreateSchema),
        anonymous_export_view: t.Optional(ContentBodyCreateSchema),
      },
      {
        description:
          'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
      },
    ),
  ),
})

export const ContentBodyConversionInputSchema = t.Object({
  to: t.String({ description: 'The name of the target format for the content body conversion.' }),
  allowCache: t.Optional(
    t.Boolean({
      description:
        'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
      default: false,
    }),
  ),
  spaceKeyContext: t.Optional(
    t.String({
      description:
        'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
    }),
  ),
  contentIdContext: t.Optional(
    t.String({
      description:
        'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
    }),
  ),
  embeddedContentRender: t.Optional(
    t.UnionEnum(['current', 'version-at-save'], {
      description:
        'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
      default: 'current',
    }),
  ),
  expand: t.Optional(
    t.Array(t.String(), {
      description:
        'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
    }),
  ),
  body: ContentBodyCreateSchema,
})

export const BulkContentBodyConversionInputSchema = t.Object({
  conversionInputs: t.Optional(t.Array(ContentBodyConversionInputSchema)),
})

export const CopyPageHierarchyTitleOptionsSchema = t.Object(
  {
    prefix: t.Optional(t.String()),
    replace: t.Optional(t.String()),
    search: t.Optional(t.String()),
  },
  { description: 'Required for copying page in the same space.' },
)

export const CopyPageHierarchyRequestSchema = t.Object({
  copyAttachments: t.Optional(
    t.Boolean({
      description: 'If set to `true`, attachments are copied to the destination page.',
      default: false,
    }),
  ),
  copyPermissions: t.Optional(
    t.Boolean({
      description: 'If set to `true`, page permissions are copied to the destination page.',
      default: false,
    }),
  ),
  copyProperties: t.Optional(
    t.Boolean({
      description: 'If set to `true`, content properties are copied to the destination page.',
      default: false,
    }),
  ),
  copyLabels: t.Optional(
    t.Boolean({
      description: 'If set to `true`, labels are copied to the destination page.',
      default: false,
    }),
  ),
  copyCustomContents: t.Optional(
    t.Boolean({
      description: 'If set to `true`, custom contents are copied to the destination page.',
      default: false,
    }),
  ),
  copyDescendants: t.Optional(
    t.Boolean({
      description: 'If set to `true`, descendants are copied to the destination page.',
      default: true,
    }),
  ),
  destinationPageId: ContentIdSchema,
  titleOptions: t.Optional(CopyPageHierarchyTitleOptionsSchema),
})

export const CopyPageRequestDestinationSchema = t.Object(
  {
    type: t.UnionEnum(['space', 'existing_page', 'parent_page', 'parent_content'], {
      default: undefined,
    }),
    value: t.String({
      description:
        'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
    }),
  },
  {
    description:
      'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
  },
)

export const CopyPageRequestSchema = t.Object({
  copyAttachments: t.Optional(
    t.Boolean({
      description: 'If set to `true`, attachments are copied to the destination page.',
      default: false,
    }),
  ),
  copyPermissions: t.Optional(
    t.Boolean({
      description: 'If set to `true`, page permissions are copied to the destination page.',
      default: false,
    }),
  ),
  copyProperties: t.Optional(
    t.Boolean({
      description: 'If set to `true`, content properties are copied to the destination page.',
      default: false,
    }),
  ),
  copyLabels: t.Optional(
    t.Boolean({
      description: 'If set to `true`, labels are copied to the destination page.',
      default: false,
    }),
  ),
  copyCustomContents: t.Optional(
    t.Boolean({
      description: 'If set to `true`, custom contents are copied to the destination page.',
      default: false,
    }),
  ),
  destination: CopyPageRequestDestinationSchema,
  pageTitle: t.Optional(
    t.String({ description: 'If defined, this will replace the title of the destination page.' }),
  ),
  body: t.Optional(
    t.Object(
      {
        storage: t.Optional(ContentBodyCreateSchema),
        editor2: t.Optional(ContentBodyCreateSchema),
      },
      { description: 'If defined, this will replace the body of the destination page.' },
    ),
  ),
})

export const CQLPersonalDataConvertedQueriesSchema = t.Object(
  {
    queryStrings: t.Array(t.String(), {
      description:
        'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
    }),
  },
  { description: 'The converted CQL queries.' },
)

export const CQLPersonalDataMigrationRequestSchema = t.Object(
  {
    queryStrings: t.Array(t.String(), {
      example: ['type = page and creator != admin and space = DEV'],
      description: 'A list of queries with user identifiers. Maximum of 100 queries.',
    }),
  },
  { description: 'The CQL queries to be converted.' },
)

export const DynamicModulesErrorMessageSchema = t.Object(
  { message: t.String({ description: 'The error message.' }) },
  { example: { message: 'The request is not from a Connect app.' } },
)

export const GroupCreateSchema = t.Object({
  type: t.Literal('group', { default: 'group' }),
  id: t.Optional(t.String()),
})

export const GroupArrayWithLinksSchema = t.Object(
  {
    results: t.Array(GroupSchema),
    start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
        default: 0,
      }),
    ),
    _links: GenericLinksSchema,
  },
  { description: 'Same as GroupArray but with `_links` property.' },
)

export const GroupNameSchema = t.Object({ name: t.String() })

export const LabeledContentTypeSchema = t.UnionEnum(
  ['page', 'blogpost', 'attachment', 'page_template'],
  { default: undefined },
)

export const LabeledContentSchema = t.Object({
  contentType: LabeledContentTypeSchema,
  contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  title: t.String({ description: 'Title of the content.' }),
})

export const LabeledContentPageResponseSchema = t.Object({
  results: t.Array(LabeledContentSchema),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const LabelDetailsSchema = t.Object({
  label: LabelSchema,
  associatedContents: t.Optional(LabeledContentPageResponseSchema),
})

export const LabelCreateSchema = t.Object({
  prefix: t.String({ description: 'The prefix for the label. `global`, `my` `team`, etc.' }),
  name: t.String({ description: 'The name of the label, which will be shown in the UI.' }),
})

export const LabelCreateArraySchema = t.Array(LabelCreateSchema)

export const LongTaskSchema = t.Object({
  ari: t.Optional(t.String({ description: 'the ARI for the long task, based on its ID' })),
  id: t.String({ description: 'a unique identifier for the long task' }),
  links: t.Object({
    status: t.Optional(t.String({ description: 'The URL to retrive status of long task.' })),
  }),
})

export const LookAndFeelWithLinksSchema = t.Intersect(
  [LookAndFeelSchema, t.Object({ _links: t.Optional(GenericLinksSchema) })],
  { description: 'Look and feel settings returned after an update.' },
)

export const LookAndFeelSelectionSchema = t.Object(
  {
    spaceKey: t.String({
      description: 'The key of the space for which the look and feel settings will be\nset.',
    }),
    lookAndFeelType: t.UnionEnum(['global', 'custom', 'theme'], { default: undefined }),
  },
  { description: 'Look and feel selection' },
)

export const LookAndFeelSettingsSchema = t.Object({
  selected: t.UnionEnum(['global', 'custom'], { default: undefined }),
  global: LookAndFeelSchema,
  theme: t.Optional(LookAndFeelSchema),
  custom: LookAndFeelSchema,
})

export const MessageSchema = t.Object({
  translation: t.Optional(t.String()),
  args: t.Array(t.Union([t.String(), t.Object({})])),
})

export const LongTaskStatusSchema = t.Object(
  {
    ari: t.Optional(t.String({ description: 'the ARI for the long task, based on its ID' })),
    id: t.String(),
    name: t.Object({ key: t.String(), args: t.Array(t.Object({})) }),
    elapsedTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    percentageComplete: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    successful: t.Boolean(),
    finished: t.Boolean(),
    messages: t.Array(MessageSchema),
    status: t.Optional(t.String()),
    errors: t.Optional(t.Array(MessageSchema)),
    additionalDetails: t.Optional(
      t.Object({
        destinationId: t.Optional(t.String()),
        destinationUrl: t.Optional(t.String()),
        totalPageNeedToCopy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        additionalProperties: t.Optional(t.String()),
      }),
    ),
  },
  {
    description:
      'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  },
)

export const LongTaskStatusArraySchema = t.Object({
  results: t.Array(LongTaskStatusSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const LongTaskStatusWithLinksSchema = t.Object(
  {
    ari: t.Optional(t.String({ description: 'the ARI for the long task, based on its ID' })),
    id: t.String(),
    name: t.Object({ key: t.String(), args: t.Array(t.Object({})) }),
    elapsedTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    percentageComplete: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    successful: t.Boolean(),
    finished: t.Boolean(),
    messages: t.Array(MessageSchema),
    _links: GenericLinksSchema,
    status: t.Optional(t.String()),
    errors: t.Optional(t.Array(MessageSchema)),
    additionalDetails: t.Optional(
      t.Object({
        destinationId: t.Optional(t.Union([t.String(), t.Null()])),
        destinationUrl: t.Optional(t.String()),
        totalPageNeedToCopy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        additionalProperties: t.Optional(t.String()),
      }),
    ),
  },
  {
    description:
      'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  },
)

export const MacroInstanceSchema = t.Object({
  name: t.Optional(t.String()),
  body: t.Optional(t.String()),
  parameters: t.Optional(t.Object({})),
  _links: t.Optional(GenericLinksSchema),
})

export const BulkUserLookupSchema = t.Object({
  type: t.UnionEnum(['known', 'unknown', 'anonymous', 'user'], { default: undefined }),
  username: t.Optional(GenericUserNameSchema),
  userKey: t.Optional(GenericUserKeySchema),
  accountId: GenericAccountIdSchema,
  accountType: t.String({
    description: 'The account type of the user, may return empty string if unavailable.',
  }),
  email: t.String({
    description:
      "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
  }),
  publicName: t.String({
    description: 'The public name or nickname of the user. Will always contain a value.',
  }),
  profilePicture: IconSchema,
  displayName: t.String({
    description:
      "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
  }),
  timeZone: t.Optional(
    t.Union([
      t.String({
        description:
          "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      }),
      t.Null(),
    ]),
  ),
  isExternalCollaborator: t.Optional(
    t.Boolean({
      description:
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
    }),
  ),
  isGuest: t.Optional(t.Boolean({ description: 'Whether the user is a guest user' })),
  operations: t.Optional(t.Array(OperationCheckResultSchema)),
  details: t.Optional(UserDetailsSchema),
  personalSpace: t.Optional(SpaceSchema),
  _expandable: t.Object({
    operations: t.Optional(t.String()),
    details: t.Optional(t.String()),
    personalSpace: t.Optional(t.String()),
  }),
  _links: GenericLinksSchema,
})

export const BulkUserLookupArraySchema = t.Object({
  results: t.Array(BulkUserLookupSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const PropertyValueSchema = t.Union(
  [t.Array(t.String()), t.Boolean(), t.Object({}), t.String()],
  {
    description:
      'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
  },
)

export const RelationDataSchema = t.Object({
  createdBy: t.Optional(UserSchema),
  createdDate: t.Optional(t.Date()),
  friendlyCreatedDate: t.Optional(t.String()),
})

export const RelationSchema = t.Object({
  name: t.String(),
  relationData: t.Optional(RelationDataSchema),
  source: t.Optional(t.Union([ContentSchema, UserSchema, SpaceSchema])),
  target: t.Optional(t.Union([ContentSchema, UserSchema, SpaceSchema])),
  _expandable: t.Optional(
    t.Object({
      relationData: t.Optional(t.String()),
      source: t.Optional(t.String()),
      target: t.Optional(t.String()),
    }),
  ),
  _links: GenericLinksSchema,
})

export const RelationArraySchema = t.Object({
  results: t.Array(RelationSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const RetentionPeriodSchema = t.Object({
  number: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of units for the retention period.',
  }),
  units: t.UnionEnum(
    [
      'NANOS',
      'MICROS',
      'MILLIS',
      'SECONDS',
      'MINUTES',
      'HOURS',
      'HALF_DAYS',
      'DAYS',
      'WEEKS',
      'MONTHS',
      'YEARS',
      'DECADES',
      'CENTURIES',
      'MILLENNIA',
      'ERAS',
      'FOREVER',
    ],
    {
      description: 'The unit of time that the retention period is measured in.',
      default: undefined,
    },
  ),
})

export const SearchResultSchema = t.Object({
  content: t.Optional(ContentSchema),
  user: t.Optional(UserSchema),
  space: t.Optional(SpaceSchema),
  title: t.String(),
  excerpt: t.String(),
  url: t.String(),
  resultParentContainer: t.Optional(ContainerSummarySchema),
  resultGlobalContainer: t.Optional(ContainerSummarySchema),
  breadcrumbs: t.Array(BreadcrumbSchema),
  entityType: t.String(),
  iconCssClass: t.String(),
  lastModified: t.Date(),
  friendlyLastModified: t.Optional(t.String()),
  score: t.Optional(t.Number()),
})

export const SearchPageResponseSearchResultSchema = t.Object({
  results: t.Array(SearchResultSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  totalSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  cqlQuery: t.String(),
  searchDuration: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  archivedResultCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  _links: GenericLinksSchema,
})

export const SpaceArraySchema = t.Object({
  results: t.Array(SpaceSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const SpaceDescriptionCreateSchema = t.Union([
  t.Object(
    {
      plain: t.Object({
        value: t.Optional(t.String({ description: 'The space description.' })),
        representation: t.Optional(t.String({ description: "Set to 'plain'." })),
      }),
    },
    {
      description:
        "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
    },
  ),
  t.Null(),
])

export const SpacePermissionCreateSchema = t.Object(
  {
    subjects: t.Optional(
      t.Object(
        {
          user: t.Optional(
            t.Object({
              results: t.Array(UserSchema),
              size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            }),
          ),
          group: t.Optional(
            t.Object({
              results: t.Array(GroupCreateSchema),
              size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            }),
          ),
        },
        { description: 'The users and/or groups that the permission applies to.' },
      ),
    ),
    operation: OperationCheckResultSchema,
    anonymousAccess: t.Boolean({
      description: 'Grant anonymous users permission to use the operation.',
      default: false,
    }),
    unlicensedAccess: t.Boolean({
      description:
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      default: false,
    }),
  },
  {
    description:
      "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  },
)

export const SpaceCreateSchema = t.Object(
  {
    name: t.String({ maxLength: 200, description: 'The name of the new space.' }),
    key: t.Optional(
      t.String({
        description:
          'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
      }),
    ),
    alias: t.Optional(
      t.String({
        description:
          'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
      }),
    ),
    description: t.Optional(SpaceDescriptionCreateSchema),
    permissions: t.Optional(
      t.Union([
        t.Array(SpacePermissionCreateSchema, {
          description:
            'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'This is the request object used when creating a new space.' },
)

export const SpaceUpdateSchema = t.Object(
  {
    name: t.Optional(
      t.Union([
        t.String({ maxLength: 200, description: 'The updated name of the space.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(SpaceDescriptionCreateSchema),
    homepage: t.Optional(
      t.Union([t.Object({}, { description: 'The updated homepage for this space' }), t.Null()]),
    ),
    type: t.Optional(t.String({ description: 'The updated type for this space.' })),
    status: t.Optional(
      t.Union([t.String({ description: 'The updated status for this space.' }), t.Null()]),
    ),
  },
  { description: 'The properties of a space that can be updated.' },
)

export const SpacePropertySchema = t.Object({
  id: t.String(),
  key: t.String(),
  value: t.Union([t.Array(t.String()), t.Boolean(), t.Object({}), t.String()]),
  version: t.Optional(VersionSchema),
  space: t.Optional(SpaceSchema),
  _links: t.Optional(GenericLinksSchema),
  _expandable: t.Object({ version: t.Optional(t.String()), space: t.Optional(t.String()) }),
})

export const SpacePropertyArraySchema = t.Object({
  results: t.Array(SpacePropertySchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const SpacePropertyCreateSchema = t.Object({
  key: t.String({ description: 'The key of the new property.' }),
  value: PropertyValueSchema,
  space: t.Optional(
    t.Object({ key: t.Optional(t.String({ description: 'The key of the space' })) }),
  ),
})

export const SpacePropertyCreateNoKeySchema = t.Object({ value: PropertyValueSchema })

export const SpacePropertyUpdateSchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Union([t.Array(t.String()), t.Boolean(), t.Object({}), t.String()]),
  version: VersionSchema,
  space: t.Optional(
    t.Object({ key: t.Optional(t.String({ description: 'The key of the space' })) }),
  ),
})

export const SpaceSettingsUpdateSchema = t.Object({
  routeOverrideEnabled: t.Optional(
    t.Boolean({
      description:
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    }),
  ),
  contentMode: t.Optional(
    t.Union([
      t.UnionEnum(['standard', 'compact'], {
        description:
          'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const WatchUserSchema = t.Object(
  {
    type: t.String(),
    username: t.Optional(GenericUserNameSchema),
    userKey: t.Optional(GenericUserKeySchema),
    accountId: GenericAccountIdSchema,
    profilePicture: IconSchema,
    displayName: t.String(),
    timeZone: t.Optional(t.Union([t.String(), t.Null()])),
    operations: t.Union([t.Array(OperationCheckResultSchema), t.Null()]),
    externalCollaborator: t.Boolean(),
    isGuest: t.Union([t.Boolean(), t.Null()]),
    isExternalCollaborator: t.Boolean(),
    details: t.Optional(UserDetailsSchema),
    accountType: t.String(),
    email: t.String(),
    publicName: t.String(),
    personalSpace: t.Union([t.Object({}), t.Null()]),
  },
  {
    description:
      'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
  },
)

export const SpaceWatchSchema = t.Object({
  type: t.String(),
  watcher: WatchUserSchema,
  spaceKey: t.Optional(t.String()),
  labelName: t.Optional(t.String()),
  prefix: t.Optional(t.String()),
})

export const SpaceWatchArraySchema = t.Object({
  results: t.Array(SpaceWatchSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: t.Optional(GenericLinksSchema),
})

export const SystemInfoEntitySchema = t.Union([
  t.Object({
    cloudId: t.String(),
    commitHash: t.String(),
    baseUrl: t.Optional(t.String()),
    fallbackBaseUrl: t.Optional(t.String()),
    edition: t.Optional(t.String()),
    siteTitle: t.Optional(t.String()),
    defaultLocale: t.Optional(t.String()),
    defaultTimeZone: t.Optional(t.String()),
    microsPerimeter: t.Optional(t.String()),
  }),
  t.Null(),
])

export const TaskStatusUpdateSchema = t.Object({
  status: t.UnionEnum(['complete', 'incomplete'], { default: undefined }),
})

export const TaskSchema = t.Object({
  globalId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: t.String(),
  title: t.Optional(t.String()),
  description: t.Optional(t.String()),
  body: t.Optional(t.String()),
  creator: t.String(),
  assignee: t.Optional(t.String()),
  completeUser: t.Optional(t.String()),
  createDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  dueDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  updateDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  completeDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  _links: t.Optional(GenericLinksSchema),
})

export const TaskPageResponseSchema = t.Object({
  results: t.Array(TaskSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ThemeNoLinksSchema = t.Object(
  {
    themeKey: t.String(),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    icon: t.Optional(IconSchema),
  },
  { description: 'Theme object without links. Used in ThemeArray.' },
)

export const ThemeArraySchema = t.Object({
  results: t.Array(ThemeNoLinksSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const ThemeUpdateSchema = t.Object({
  themeKey: t.String({ description: 'The key of the theme to be set as the space theme.' }),
})

export const UserAnonymousSchema = t.Object({
  type: t.String(),
  profilePicture: IconSchema,
  displayName: t.String(),
  operations: t.Optional(t.Array(OperationCheckResultSchema)),
  _expandable: t.Optional(t.Object({ operations: t.Optional(t.String()) })),
  _links: GenericLinksSchema,
})

export const UserPropertySchema = t.Object({
  key: t.String(),
  value: t.Object({}, { description: 'The value of the content property.' }),
  id: t.String({ description: 'a unique identifier for the user property' }),
  lastModifiedDate: t.Date({
    description: 'datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`',
  }),
  createdDate: t.Date({
    description: 'datetime when the property was created such as `2022-01-01T12:00:00.111Z`',
  }),
  _links: t.Optional(GenericLinksSchema),
})

export const UserPropertyKeyArraySchema = t.Object({
  results: t.Array(t.Object({ key: t.Optional(t.String()) })),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  _links: t.Optional(GenericLinksSchema),
})

export const UserPropertyCreateSchema = t.Object(
  { value: t.Object({}, { description: 'The value of the user property.' }) },
  { additionalProperties: false },
)

export const UserPropertyUpdateSchema = t.Object(
  { value: t.Object({}, { description: 'The value of the user property.' }) },
  { additionalProperties: false },
)

export const UserWatchSchema = t.Object({ watching: t.Boolean() })

export const VersionArraySchema = t.Object({
  results: t.Array(VersionSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const VersionRestoreSchema = t.Object({
  operationKey: t.Literal('restore', { description: "Set to 'restore'." }),
  params: t.Object({
    versionNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The version number to be restored.',
    }),
    message: t.String({ description: 'Description for the version.' }),
    restoreTitle: t.Optional(
      t.Boolean({
        description:
          'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
        default: false,
      }),
    ),
  }),
})

export const WatchSchema = t.Object({
  type: t.String(),
  watcher: WatchUserSchema,
  contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const WatchArraySchema = t.Object({
  results: t.Array(WatchSchema),
  start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  _links: GenericLinksSchema,
})

export const PermissionSubjectSchema = t.Object(
  {
    type: t.UnionEnum(['user', 'group'], { default: undefined }),
    identifier: t.String({
      description:
        "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
    }),
  },
  { description: 'The user or group that the permission applies to.' },
)

export const PermissionSubjectWithGroupIdSchema = t.Object(
  {
    type: t.UnionEnum(['user', 'group'], { default: undefined }),
    identifier: t.String({
      description:
        "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
    }),
  },
  { description: 'The user or group that the permission applies to.' },
)

export const SpacePermissionV2Schema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    subject: PermissionSubjectSchema,
    operation: t.Object({
      key: t.UnionEnum(
        [
          'administer',
          'archive',
          'copy',
          'create',
          'delete',
          'export',
          'move',
          'purge',
          'purge_version',
          'read',
          'restore',
          'restrict_content',
          'update',
          'use',
        ],
        { default: undefined },
      ),
      target: t.UnionEnum(['page', 'blogpost', 'comment', 'attachment', 'space'], {
        description: 'The space or content type that the operation applies to.',
        default: undefined,
      }),
    }),
    _links: t.Optional(GenericLinksSchema),
  },
  {
    description:
      "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  },
)

export const SpacePermissionRequestSchema = t.Object(
  {
    subject: PermissionSubjectSchema,
    operation: t.Object({
      key: t.UnionEnum(
        [
          'administer',
          'archive',
          'copy',
          'create',
          'delete',
          'export',
          'move',
          'purge',
          'purge_version',
          'read',
          'restore',
          'restrict_content',
          'update',
          'use',
        ],
        { default: undefined },
      ),
      target: t.UnionEnum(['page', 'blogpost', 'comment', 'attachment', 'space'], {
        description: 'The space or content type that the operation applies to.',
        default: undefined,
      }),
    }),
    _links: t.Optional(GenericLinksSchema),
  },
  {
    description:
      "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  },
)

export const SpacePermissionCustomContentSchema = t.Object(
  {
    subject: PermissionSubjectSchema,
    operations: t.Array(
      t.Object({
        key: t.UnionEnum(['read', 'create', 'delete'], {
          description: 'The operation type',
          default: undefined,
        }),
        target: t.String({ description: 'The custom content type' }),
        access: t.Boolean({ description: 'Grant or restrict access' }),
      }),
    ),
  },
  {
    description:
      'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
  },
)

export const ContentPermissionRequestSchema = t.Object(
  {
    subject: PermissionSubjectWithGroupIdSchema,
    operation: t.UnionEnum(['read', 'update', 'delete'], {
      description: 'The content permission operation to check.',
      default: undefined,
    }),
  },
  { description: 'This object represents the request for the content permission check API.' },
)

export const PermissionCheckResponseSchema = t.Object(
  {
    hasPermission: t.Boolean(),
    errors: t.Optional(t.Array(MessageSchema)),
    _links: t.Optional(GenericLinksSchema),
  },
  {
    description:
      'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
  },
)
