import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountIdSchema = type({ accountId: 'string' })

export type AccountId = typeof AccountIdSchema.infer

export const AccountIdEmailRecordSchema = type({ accountId: 'string', email: 'string' })

export type AccountIdEmailRecord = typeof AccountIdEmailRecordSchema.infer

export const AccountIdEmailRecordArraySchema = type(AccountIdEmailRecordSchema).array()

export type AccountIdEmailRecordArray = typeof AccountIdEmailRecordArraySchema.infer

export const AffectedObjectSchema = type({ name: 'string', objectType: 'string' })

export type AffectedObject = typeof AffectedObjectSchema.infer

export const AsyncIdSchema = type({ asyncId: 'string' })

export type AsyncId = typeof AsyncIdSchema.infer

export const AsyncIdArraySchema = type(AsyncIdSchema).array()

export type AsyncIdArray = typeof AsyncIdArraySchema.infer

export const AttachmentUpdateSchema = type({
  version: type({
    number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The version number.',
    ),
  }).describe(
    'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
  ),
  id: type('string').describe('The ID of the attachment to be updated.'),
  type: type("'attachment'").describe('Set this to `attachment`.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The updated name of the attachment.'),
  'metadata?': type({
    'mediaType?': type('string').describe("The media type of the attachment, e.g. 'img/jpg'."),
    'comment?': type('string').describe('The comment for this update.'),
  }),
  'container?': type({
    id: type('string').describe('The `id` of the parent content.'),
    type: type('string').describe(
      'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
    ),
  }).describe('The new content to attach the attachment to.'),
})

export type AttachmentUpdate = typeof AttachmentUpdateSchema.infer

export const OperationCheckResultSchema = type({
  operation: type(
    "'administer' | 'archive' | 'clear_permissions' | 'copy' | 'create' | 'create_space' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'restrict_content' | 'update' | 'use'",
  ).describe('The operation itself.'),
  targetType: type('string').describe(
    'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
  ),
}).describe('An operation and the target entity that it applies to, e.g. create page.')

export type OperationCheckResult = typeof OperationCheckResultSchema.infer

export const GenericUserNameSchema = type('string | null').describe(
  'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
)

export type GenericUserName = typeof GenericUserNameSchema.infer

export const GenericUserKeySchema = type('string | null').describe(
  'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
)

export type GenericUserKey = typeof GenericUserKeySchema.infer

export const GenericAccountIdSchema = type('string | null').describe(
  'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
)

export type GenericAccountId = typeof GenericAccountIdSchema.infer

export const ChangedValueSchema = type({
  name: 'string',
  oldValue: 'string',
  'hiddenOldValue?': 'string',
  newValue: 'string',
  'hiddenNewValue?': 'string',
})

export type ChangedValue = typeof ChangedValueSchema.infer

export const AuditRecordSchema = type({
  author: type({
    type: "'user'",
    displayName: 'string',
    'operations?': type(type(OperationCheckResultSchema).array()).or('null'),
    'username?': GenericUserNameSchema,
    'userKey?': GenericUserKeySchema,
    'accountId?': GenericAccountIdSchema,
    'accountType?': 'string',
    'externalCollaborator?': type('boolean').describe('This is deprecated. Use `isGuest` instead.'),
    'isExternalCollaborator?': type('boolean').describe(
      'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
    ),
    'isGuest?': type('boolean').describe('Whether the user is a guest user'),
    'publicName?': type('string').describe(
      'The public name or nickname of the user. Will always contain a value.',
    ),
  }),
  remoteAddress: 'string',
  creationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation date-time of the audit record, as a timestamp.'),
  summary: 'string',
  description: 'string',
  category: 'string',
  sysAdmin: 'boolean',
  'superAdmin?': 'boolean',
  affectedObject: AffectedObjectSchema,
  changedValues: type(ChangedValueSchema).array(),
  associatedObjects: type(AffectedObjectSchema).array(),
})

export type AuditRecord = typeof AuditRecordSchema.infer

export const GenericLinksSchema = type({ '[string]': 'unknown | string' })

export type GenericLinks = typeof GenericLinksSchema.infer

export const AuditRecordArraySchema = type({
  results: type(AuditRecordSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type AuditRecordArray = typeof AuditRecordArraySchema.infer

export const AuditRecordCreateSchema = type({
  'author?': type({
    type: type("'user'").describe("Set to 'user'."),
    'displayName?': type('string').describe(
      'The name that is displayed on the audit log in the Confluence UI.',
    ),
    'operations?': type(OperationCheckResultSchema).array().describe('Always defaults to null.'),
    'username?': GenericUserNameSchema,
    'userKey?': GenericUserKeySchema,
  }).describe(
    "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
  ),
  remoteAddress: type('string').describe(
    'The IP address of the computer where the event was initiated from.',
  ),
  'creationDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
    ),
  'summary?': type('string').describe(
    "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
  ),
  'description?': type('string').describe(
    "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
  ),
  'category?': type('string').describe(
    "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
  ),
  'sysAdmin?': type('boolean').describe(
    'Indicates whether the event was actioned by a system administrator.',
  ),
  'affectedObject?': AffectedObjectSchema,
  'changedValues?': type(ChangedValueSchema)
    .array()
    .describe('The values that were changed in the event.'),
  'associatedObjects?': type(AffectedObjectSchema)
    .array()
    .describe(
      'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
    ),
})

export type AuditRecordCreate = typeof AuditRecordCreateSchema.infer

export const ContentStateSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('identifier of content state. If 0, 1, or 2, this is a default space state'),
  name: type('string').describe('name of content state.'),
  color: type('string').describe('hex string representing color of state'),
})

export type ContentState = typeof ContentStateSchema.infer

export const AvailableContentStatesSchema = type({
  spaceContentStates: type(ContentStateSchema)
    .array()
    .describe(
      'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
    ),
  customContentStates: type(ContentStateSchema)
    .array()
    .describe(
      'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
    ),
})

export type AvailableContentStates = typeof AvailableContentStatesSchema.infer

export const LabelSchema = type({ prefix: 'string', name: 'string', id: 'string', label: 'string' })

export type Label = typeof LabelSchema.infer

export const EmbeddableSchema = type('unknown')

export type Embeddable = typeof EmbeddableSchema.infer

export const EmbeddedContentSchema = type({
  'entityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'entityType?': 'string',
  'entity?': EmbeddableSchema,
  '+': 'delete',
})

export type EmbeddedContent = typeof EmbeddedContentSchema.infer

export const SuperBatchWebResourcesSchema = type({
  'uris?': type({
    'all?': 'string[] | string',
    'css?': 'string[] | string',
    'js?': 'string[] | string',
  }),
  'tags?': type({ 'all?': 'string', 'css?': 'string', 'data?': 'string', 'js?': 'string' }),
  'metatags?': 'string',
  '_expandable?': 'unknown',
})

export type SuperBatchWebResources = typeof SuperBatchWebResourcesSchema.infer

export const WebResourceDependenciesSchema = type({
  '_expandable?': type({ 'uris?': 'string | unknown', '+': 'delete' }),
  'keys?': 'string[]',
  'contexts?': 'string[]',
  'uris?': type({
    'all?': 'string[] | string',
    'css?': 'string[] | string',
    'js?': 'string[] | string',
    '_expandable?': type({
      'css?': 'string[] | string',
      'js?': 'string[] | string',
      '+': 'delete',
    }),
  }),
  'tags?': type({
    'all?': 'string',
    'css?': 'string',
    'data?': 'string',
    'js?': 'string',
    '_expandable?': 'unknown',
  }),
  'superbatch?': SuperBatchWebResourcesSchema,
})

export type WebResourceDependencies = typeof WebResourceDependenciesSchema.infer

export const ContentBodySchema = type({
  value: 'string',
  representation:
    "'view' | 'export_view' | 'styled_view' | 'storage' | 'editor' | 'editor2' | 'anonymous_export_view' | 'wiki' | 'atlas_doc_format' | 'raw'",
  'embeddedContent?': type(EmbeddedContentSchema).array(),
  'webresource?': WebResourceDependenciesSchema,
  'mediaToken?': type({
    'collectionIds?': 'string[]',
    'contentId?': 'string',
    'expiryDateTime?': 'string',
    'fileIds?': 'string[]',
    'token?': 'string',
  }),
  '_expandable?': type({
    'content?': 'string',
    'embeddedContent?': 'string',
    'webresource?': 'string',
    'mediaToken?': 'string',
  }),
  '_links?': GenericLinksSchema,
})

export type ContentBody = typeof ContentBodySchema.infer

export const ContentTemplateBodySchema = type({
  'view?': ContentBodySchema,
  'export_view?': ContentBodySchema,
  'styled_view?': ContentBodySchema,
  'storage?': ContentBodySchema,
  'editor?': ContentBodySchema,
  'editor2?': ContentBodySchema,
  'wiki?': ContentBodySchema,
  'atlas_doc_format?': ContentBodySchema,
  'anonymous_export_view?': ContentBodySchema,
}).describe(
  'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
)

export type ContentTemplateBody = typeof ContentTemplateBodySchema.infer

export const BlueprintTemplateSchema = type({
  templateId: 'string',
  originalTemplate: type({ pluginKey: 'string', moduleKey: 'string' }),
  referencingBlueprint: 'string',
  name: 'string',
  description: 'string',
  'space?': 'unknown',
  labels: type(LabelSchema).array(),
  templateType: 'string',
  'editorVersion?': 'string',
  'body?': ContentTemplateBodySchema,
  '_expandable?': type({ 'body?': 'string' }),
  _links: GenericLinksSchema,
})

export type BlueprintTemplate = typeof BlueprintTemplateSchema.infer

export const BlueprintTemplateArraySchema = type({
  results: type(BlueprintTemplateSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type BlueprintTemplateArray = typeof BlueprintTemplateArraySchema.infer

export const ButtonLookAndFeelSchema = type(
  type({ backgroundColor: 'string', color: 'string' }),
).or('null')

export type ButtonLookAndFeel = typeof ButtonLookAndFeelSchema.infer

export const BreadcrumbSchema = type({ label: 'string', url: 'string', separator: 'string' })

export type Breadcrumb = typeof BreadcrumbSchema.infer

export const ConnectModuleSchema = type({}).describe(
  'A [Connect module](https://developer.atlassian.com/cloud/confluence/modules/admin-page/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
)

export type ConnectModule = typeof ConnectModuleSchema.infer

export const ConnectModulesSchema = type({
  modules: type(ConnectModuleSchema)
    .array()
    .describe(
      'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
    ),
})

export type ConnectModules = typeof ConnectModulesSchema.infer

export const ContainerSchema = type('unknown | null').describe(
  'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
)

export type Container = typeof ContainerSchema.infer

export const ContainerLookAndFeelSchema = type(
  type({
    background: 'string',
    'backgroundAttachment?': 'string | null',
    'backgroundBlendMode?': 'string | null',
    'backgroundClip?': 'string | null',
    backgroundColor: 'string | null',
    backgroundImage: 'string | null',
    'backgroundOrigin?': 'string | null',
    'backgroundPosition?': 'string | null',
    'backgroundRepeat?': 'string | null',
    backgroundSize: 'string | null',
    padding: 'string',
    borderRadius: 'string',
  }),
).or('null')

export type ContainerLookAndFeel = typeof ContainerLookAndFeelSchema.infer

export const ContainerSummarySchema = type({ title: 'string', displayUrl: 'string' })

export type ContainerSummary = typeof ContainerSummarySchema.infer

export const IconSchema = type(
  type({
    path: 'string',
    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    isDefault: 'boolean',
  }),
)
  .or('null')
  .describe(
    "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
  )

export type Icon = typeof IconSchema.infer

export const UserDetailsSchema = type({
  'business?': type({
    'position?': type('string').describe(
      'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
    'department?': type('string').describe(
      'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
    'location?': type('string').describe(
      'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
  }),
  'personal?': type({
    'phone?': type('string').describe(
      'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
    'im?': type('string').describe(
      'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
    'website?': type('string').describe(
      'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
    'email?': type('string').describe(
      'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
    ),
  }),
})

export type UserDetails = typeof UserDetailsSchema.infer

export const SpaceDescriptionSchema = type({
  value: 'string',
  representation: "'plain' | 'view'",
  embeddedContent: type(type({})).array(),
  '+': 'delete',
})

export type SpaceDescription = typeof SpaceDescriptionSchema.infer

export const ContentChildTypeSchema = type({
  'attachment?': type({ value: 'boolean', _links: GenericLinksSchema }),
  'comment?': type({ value: 'boolean', _links: GenericLinksSchema }),
  'page?': type({ value: 'boolean', _links: GenericLinksSchema }),
  '_expandable?': type({
    'all?': 'string',
    'attachment?': 'string',
    'comment?': 'string',
    'page?': 'string',
    'whiteboard?': 'string',
    'database?': 'string',
    'embed?': 'string',
    'folder?': 'string',
  }),
  '+': 'delete',
}).describe(
  "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
)

export type ContentChildType = typeof ContentChildTypeSchema.infer

export const GroupSchema = type({
  type: "'group'",
  name: 'string',
  id: 'string',
  'usageType?': type("'USERBASE_GROUP' | 'TEAM_COLLABORATION'").describe(
    'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
  ),
  'managedBy?': type("'ADMINS' | 'EXTERNAL' | 'TEAM_MEMBERS' | 'OPEN'").describe(
    'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
  ),
  '_links?': GenericLinksSchema,
})

export type Group = typeof GroupSchema.infer

export const GroupArraySchema = type({
  results: type(GroupSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type GroupArray = typeof GroupArraySchema.infer

export const LabelArraySchema = type({
  results: type(LabelSchema).array(),
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '_links?': GenericLinksSchema,
})

export type LabelArray = typeof LabelArraySchema.infer

export const SpaceSettingsSchema = type(
  type({
    routeOverrideEnabled: type('boolean').describe(
      'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    ),
    'editor?': type({ page: 'string', blogpost: 'string', default: 'string' }),
    'contentMode?': type("'standard' | 'compact' | null").describe(
      'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
    ),
    'spaceKey?': 'string',
    _links: GenericLinksSchema,
  }),
).or('null')

export type SpaceSettings = typeof SpaceSettingsSchema.infer

export const ThemeSchema = type({
  themeKey: 'string',
  'name?': 'string',
  'description?': 'string',
  'icon?': IconSchema,
  '_links?': GenericLinksSchema,
})

export type Theme = typeof ThemeSchema.infer

export const MenusLookAndFeelSchema = type({
  hoverOrFocus: type({ backgroundColor: 'string' }),
  color: 'string',
})

export type MenusLookAndFeel = typeof MenusLookAndFeelSchema.infer

export const NavigationLookAndFeelSchema = type(
  type({
    color: 'string',
    'highlightColor?': 'string | null',
    hoverOrFocus: type({ backgroundColor: 'string', color: 'string' }),
  }),
).or('null')

export type NavigationLookAndFeel = typeof NavigationLookAndFeelSchema.infer

export const SearchFieldLookAndFeelSchema = type(
  type({ backgroundColor: 'string', color: 'string' }),
).or('null')

export type SearchFieldLookAndFeel = typeof SearchFieldLookAndFeelSchema.infer

export const HeaderLookAndFeelSchema = type({
  backgroundColor: 'string',
  button: ButtonLookAndFeelSchema,
  primaryNavigation: NavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema,
  search: SearchFieldLookAndFeelSchema,
})

export type HeaderLookAndFeel = typeof HeaderLookAndFeelSchema.infer

export const TopNavigationLookAndFeelSchema = type({
  'color?': 'string | null',
  highlightColor: 'string',
  'hoverOrFocus?': type({ 'backgroundColor?': 'string', 'color?': 'string' }),
})

export type TopNavigationLookAndFeel = typeof TopNavigationLookAndFeelSchema.infer

export const HorizontalHeaderLookAndFeelSchema = type({
  backgroundColor: 'string',
  'button?': ButtonLookAndFeelSchema,
  primaryNavigation: TopNavigationLookAndFeelSchema,
  'secondaryNavigation?': NavigationLookAndFeelSchema,
  'search?': SearchFieldLookAndFeelSchema,
})

export type HorizontalHeaderLookAndFeel = typeof HorizontalHeaderLookAndFeelSchema.infer

export const ScreenLookAndFeelSchema = type({
  background: 'string',
  'backgroundAttachment?': 'string | null',
  'backgroundBlendMode?': 'string | null',
  'backgroundClip?': 'string | null',
  'backgroundColor?': 'string | null',
  'backgroundImage?': 'string | null',
  'backgroundOrigin?': 'string | null',
  'backgroundPosition?': 'string | null',
  'backgroundRepeat?': 'string | null',
  'backgroundSize?': 'string | null',
  'layer?': type(type({ 'width?': 'string', 'height?': 'string' })).or('null'),
  'gutterTop?': 'string | null',
  'gutterRight?': 'string | null',
  'gutterBottom?': 'string | null',
  'gutterLeft?': 'string | null',
})

export type ScreenLookAndFeel = typeof ScreenLookAndFeelSchema.infer

export const ContentLookAndFeelSchema = type({
  'screen?': ScreenLookAndFeelSchema,
  'container?': ContainerLookAndFeelSchema,
  'header?': ContainerLookAndFeelSchema,
  'body?': ContainerLookAndFeelSchema,
})

export type ContentLookAndFeel = typeof ContentLookAndFeelSchema.infer

export const LookAndFeelSchema = type({
  headings: type({ color: 'string' }),
  links: type({ color: 'string' }),
  menus: MenusLookAndFeelSchema,
  header: HeaderLookAndFeelSchema,
  'horizontalHeader?': HorizontalHeaderLookAndFeelSchema,
  content: ContentLookAndFeelSchema,
  bordersAndDividers: type({ color: 'string' }),
  'spaceReference?': type(type({})).or('null'),
})

export type LookAndFeel = typeof LookAndFeelSchema.infer

export const VersionSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().VersionSchema

export type Version = typeof VersionSchema.infer

export const UserSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().UserSchema

export type User = typeof UserSchema.infer

export const SpaceSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().SpaceSchema

export type Space = typeof SpaceSchema.infer

export const ContentSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().ContentSchema

export type Content = typeof ContentSchema.infer

export const ContentHistorySchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().ContentHistorySchema

export type ContentHistory = typeof ContentHistorySchema.infer

export const UsersUserKeysSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().UsersUserKeysSchema

export type UsersUserKeys = typeof UsersUserKeysSchema.infer

export const ContentChildrenSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().ContentChildrenSchema

export type ContentChildren = typeof ContentChildrenSchema.infer

export const ContentArraySchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().ContentArraySchema

export type ContentArray = typeof ContentArraySchema.infer

export const ContentRestrictionSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().ContentRestrictionSchema

export type ContentRestriction = typeof ContentRestrictionSchema.infer

export const UserArraySchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().UserArraySchema

export type UserArray = typeof UserArraySchema.infer

export const ContentMetadataSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().ContentMetadataSchema

export type ContentMetadata = typeof ContentMetadataSchema.infer

export const SpacePermissionSchema = scope({
  GenericLinksSchema: GenericLinksSchema,
  GenericUserNameSchema: GenericUserNameSchema,
  GenericUserKeySchema: GenericUserKeySchema,
  GenericAccountIdSchema: GenericAccountIdSchema,
  IconSchema: IconSchema,
  OperationCheckResultSchema: OperationCheckResultSchema,
  UserDetailsSchema: UserDetailsSchema,
  SpaceDescriptionSchema: SpaceDescriptionSchema,
  LabelArraySchema: LabelArraySchema,
  SpaceSettingsSchema: SpaceSettingsSchema,
  ThemeSchema: ThemeSchema,
  LookAndFeelSchema: LookAndFeelSchema,
  ContentChildTypeSchema: ContentChildTypeSchema,
  ContainerSchema: ContainerSchema,
  ContentBodySchema: ContentBodySchema,
  GroupArraySchema: GroupArraySchema,
  LabelSchema: LabelSchema,
  GroupSchema: GroupSchema,
  ContentChildrenSchema: {
    'attachment?': 'ContentArraySchema',
    'comment?': 'ContentArraySchema',
    'page?': 'ContentArraySchema',
    'whiteboard?': 'ContentArraySchema',
    'database?': 'ContentArraySchema',
    'embed?': 'ContentArraySchema',
    'folder?': 'ContentArraySchema',
    '_expandable?': {
      'attachment?': 'string',
      'comment?': 'string',
      'page?': 'string',
      'whiteboard?': 'string',
      'database?': 'string',
      'embed?': 'string',
      'folder?': 'string',
      '+': 'delete',
    },
    '_links?': 'GenericLinksSchema',
    '+': 'delete',
  },
  SpacePermissionSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'subjects?': [
        {
          'user?': {
            results: 'UserSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          'group?': {
            results: 'GroupSchema[]',
            size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          },
          '_expandable?': { 'user?': 'string', 'group?': 'string' },
        },
        '@',
        'The users and/or groups that the permission applies to.',
      ],
      operation: 'OperationCheckResultSchema',
      anonymousAccess: ['boolean', '@', 'Grant anonymous users permission to use the operation.'],
      unlicensedAccess: [
        'boolean',
        '@',
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ],
    },
    '@',
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ],
  SpaceSchema: [
    {
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
      'alias?': 'string',
      name: 'string',
      'icon?': 'IconSchema',
      'description?': {
        'plain?': 'SpaceDescriptionSchema',
        'view?': 'SpaceDescriptionSchema',
        '_expandable?': { 'view?': 'string', 'plain?': 'string' },
      },
      'homepage?': 'ContentSchema',
      type: 'string',
      'metadata?': { 'labels?': 'LabelArraySchema', '_expandable?': {} },
      'operations?': 'OperationCheckResultSchema[]',
      'permissions?': 'SpacePermissionSchema[]',
      status: 'string',
      'settings?': 'SpaceSettingsSchema',
      'theme?': 'ThemeSchema',
      'lookAndFeel?': 'LookAndFeelSchema',
      'history?': {
        createdDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBy?': 'UserSchema',
      },
      _expandable: {
        'settings?': 'string',
        'metadata?': 'string',
        'operations?': 'string',
        'lookAndFeel?': 'string',
        'permissions?': 'string',
        'icon?': 'string',
        'description?': 'string',
        'theme?': 'string',
        'history?': 'string',
        'homepage?': 'string',
        'identifiers?': 'string',
      },
      _links: 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  UserSchema: [
    {
      type: "'known' | 'unknown' | 'anonymous' | 'user'",
      'username?': 'GenericUserNameSchema',
      'userKey?': 'GenericUserKeySchema',
      'accountId?': 'GenericAccountIdSchema',
      'accountType?': [
        "'atlassian' | 'app' | ''",
        '@',
        'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      ],
      'email?': [
        'string | null',
        '@',
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      ],
      'publicName?': [
        'string',
        '@',
        'The public name or nickname of the user. Will always contain a value.',
      ],
      'profilePicture?': 'IconSchema',
      'displayName?': [
        'string | null',
        '@',
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      ],
      'timeZone?': [
        'string | null',
        '@',
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ],
      'externalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isExternalCollaborator?': [
        'boolean',
        '@',
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ],
      'isGuest?': ['boolean', '@', 'Whether the user is a guest user'],
      'operations?': 'OperationCheckResultSchema[] | null',
      'details?': 'UserDetailsSchema',
      'personalSpace?': 'SpaceSchema',
      '_expandable?': { 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' },
      '_links?': 'GenericLinksSchema',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  UsersUserKeysSchema: [
    {
      'users?': 'UserSchema[]',
      'userKeys?': 'string[]',
      '_links?': 'GenericLinksSchema',
      userAccountIds: 'unknown',
      '+': 'delete',
    },
    '|',
    'null',
  ],
  VersionSchema: [
    {
      'by?': 'UserSchema',
      when: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'friendlyWhen?': 'string | null',
      'message?': 'string | null',
      number: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Set this to the current version number incremented by one',
      ],
      minorEdit: [
        'boolean',
        '@',
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ],
      'content?': 'ContentSchema',
      'collaborators?': 'UsersUserKeysSchema',
      '_expandable?': { 'content?': 'string', 'collaborators?': 'string' },
      '_links?': 'GenericLinksSchema',
      'contentTypeModified?': [
        'boolean',
        '@',
        'True if content type is modifed in this version (e.g. page to blog)',
      ],
      'confRev?': [
        'string | null',
        '@',
        'The revision id provided by confluence to be used as a revision in Synchrony',
      ],
      'syncRev?': ['string | null', '@', 'The revision id provided by Synchrony'],
      'syncRevSource?': ['string | null', '@', 'Source of the synchrony revision'],
      '+': 'delete',
    },
    '|',
    'null',
  ],
  ContentHistorySchema: [
    {
      latest: 'boolean',
      'createdBy?': 'UserSchema',
      'ownedBy?': 'UserSchema',
      'lastOwnedBy?': 'UserSchema',
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdated?': 'VersionSchema',
      'previousVersion?': 'VersionSchema',
      'contributors?': { 'publishers?': 'UsersUserKeysSchema' },
      'nextVersion?': 'VersionSchema',
      '_expandable?': {
        'lastUpdated?': 'string',
        'previousVersion?': 'string',
        'contributors?': 'string',
        'nextVersion?': 'string',
        'ownedBy?': 'string',
        'lastOwnedBy?': 'string',
      },
      '_links?': 'GenericLinksSchema',
    },
    '|',
    'null',
  ],
  ContentMetadataSchema: [
    {
      'currentuser?': {
        'favourited?': {
          'isFavourite?': 'boolean',
          'favouritedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'lastmodified?': { 'version?': 'VersionSchema', 'friendlyLastModified?': 'string' },
        'lastcontributed?': {
          'status?': 'string',
          'when?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        },
        'viewed?': {
          'lastSeen?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'friendlyLastSeen?': 'string',
        },
        'scheduled?': {},
        '_expandable?': {
          'favourited?': 'string',
          'lastmodified?': 'string',
          'lastcontributed?': 'string',
          'viewed?': 'string',
          'scheduled?': 'string',
        },
      },
      'properties?': 'GenericLinksSchema',
      'frontend?': 'unknown',
      'labels?': 'LabelArraySchema | LabelSchema[]',
      '+': 'delete',
    },
    '@',
    'Metadata object for page, blogpost, comment content',
  ],
  UserArraySchema: {
    results: 'UserSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'totalSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    '_links?': 'GenericLinksSchema',
  },
  ContentRestrictionSchema: {
    operation:
      "'administer' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'update' | 'use'",
    'restrictions?': {
      'user?': 'UserArraySchema',
      'group?': 'GroupArraySchema',
      '_expandable?': { 'user?': 'string', 'group?': 'string' },
    },
    'content?': 'ContentSchema',
    _expandable: { 'restrictions?': 'string', 'content?': 'string' },
    _links: 'GenericLinksSchema',
  },
  ContentSchema: [
    [
      {
        'id?': 'string',
        type: ['string', '@', 'Can be "page", "blogpost", "attachment" or "content"'],
        status: 'string',
        'title?': 'string',
        'space?': 'SpaceSchema',
        'history?': 'ContentHistorySchema',
        'version?': 'VersionSchema',
        'ancestors?': 'ContentSchema[] | null',
        'operations?': 'OperationCheckResultSchema[]',
        'children?': 'ContentChildrenSchema',
        'childTypes?': 'ContentChildTypeSchema',
        'descendants?': 'ContentChildrenSchema',
        'container?': 'ContainerSchema',
        'body?': {
          'view?': 'ContentBodySchema',
          'export_view?': 'ContentBodySchema',
          'styled_view?': 'ContentBodySchema',
          'storage?': 'ContentBodySchema',
          'wiki?': 'ContentBodySchema',
          'editor?': 'ContentBodySchema',
          'editor2?': 'ContentBodySchema',
          'anonymous_export_view?': 'ContentBodySchema',
          'atlas_doc_format?': 'ContentBodySchema',
          'dynamic?': 'ContentBodySchema',
          'raw?': 'ContentBodySchema',
          '_expandable?': {
            'editor?': 'string',
            'view?': 'string',
            'export_view?': 'string',
            'styled_view?': 'string',
            'storage?': 'string',
            'editor2?': 'string',
            'anonymous_export_view?': 'string',
            'atlas_doc_format?': 'string',
            'wiki?': 'string',
            'dynamic?': 'string',
            'raw?': 'string',
          },
        },
        'restrictions?': {
          'read?': 'ContentRestrictionSchema',
          'update?': 'ContentRestrictionSchema',
          '_expandable?': { 'read?': 'string', 'update?': 'string' },
          '_links?': 'GenericLinksSchema',
        },
        'metadata?': 'ContentMetadataSchema',
        'macroRenderedOutput?': { '[string]': {} },
        'extensions?': {},
        '_expandable?': {
          'childTypes?': 'string',
          'container?': 'string',
          'metadata?': 'string',
          'operations?': 'string',
          'children?': 'string',
          'restrictions?': 'string',
          'history?': 'string',
          'ancestors?': 'string',
          'body?': 'string',
          'version?': 'string',
          'descendants?': 'string',
          'space?': 'string',
          'extensions?': 'string',
          'schedulePublishDate?': 'string',
          'schedulePublishInfo?': 'string',
          'macroRenderedOutput?': 'string',
        },
        '_links?': 'GenericLinksSchema',
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Base object for all content types.',
  ],
  ContentArraySchema: {
    results: 'ContentSchema[]',
    'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    _links: 'GenericLinksSchema',
  },
}).export().SpacePermissionSchema

export type SpacePermission = typeof SpacePermissionSchema.infer

export const AttachmentPropertiesUpdateBodySchema = type({
  id: 'string',
  type: type('string').describe('Set this to "attachment"'),
  'status?': 'string',
  'title?': 'string',
  'container?': ContainerSchema,
  'metadata?': type({ 'mediaType?': 'string' }),
  'extensions?': type({}),
  version: VersionSchema,
  '+': 'delete',
})

export type AttachmentPropertiesUpdateBody = typeof AttachmentPropertiesUpdateBodySchema.infer

export const ContentBlogpostSchema = type(ContentSchema)
  .and(type({ metadata: ContentMetadataSchema, _links: GenericLinksSchema }))
  .describe('Representation of a blogpost (content)')

export type ContentBlogpost = typeof ContentBlogpostSchema.infer

export const ContentBlueprintDraftSchema = type({
  version: type({
    number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The version number. Set this to `1`.',
    ),
    '+': 'delete',
  }).describe('The version for the new content.'),
  title: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
    ),
  type: type("'page'").describe('The type of content. Set this to `page`.'),
  'status?': type("'current'").describe(
    'The status of the content. Set this to `current` or omit it altogether.',
  ),
  'space?': type({ key: type('string').describe('The key of the space'), '+': 'delete' }).describe(
    'The space for the content.',
  ),
  'ancestors?': type(
    type(type({ id: type('string').describe('The content ID of the ancestor.') })).array(),
  )
    .or('null')
    .describe(
      'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
    ),
  '+': 'delete',
})

export type ContentBlueprintDraft = typeof ContentBlueprintDraftSchema.infer

export const AsyncContentBodySchema = type({
  'value?': 'string',
  'representation?':
    "'view' | 'export_view' | 'styled_view' | 'storage' | 'editor' | 'editor2' | 'anonymous_export_view' | 'wiki' | 'atlas_doc_format'",
  'renderTaskId?': 'string',
  'error?': 'string',
  'status?': type("'WORKING' | 'QUEUED' | 'FAILED' | 'COMPLETED' | 'RERUNNING'").describe(
    "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
  ),
  'embeddedContent?': type(EmbeddedContentSchema).array(),
  'webresource?': WebResourceDependenciesSchema,
  'mediaToken?': type({
    'collectionIds?': 'string[]',
    'contentId?': 'string',
    'expiryDateTime?': 'string',
    'fileIds?': 'string[]',
    'token?': 'string',
  }),
  '_expandable?': type({
    'content?': 'string',
    'embeddedContent?': 'string',
    'webresource?': 'string',
    'mediaToken?': 'string',
  }),
  '_links?': GenericLinksSchema,
})

export type AsyncContentBody = typeof AsyncContentBodySchema.infer

export const AsyncContentBodyArraySchema = type(AsyncContentBodySchema).array()

export type AsyncContentBodyArray = typeof AsyncContentBodyArraySchema.infer

export const ContentBodyCreateSchema = type({
  value: type('string').describe('The body of the content in the relevant format.'),
  representation: type(
    "'view' | 'export_view' | 'styled_view' | 'storage' | 'editor' | 'editor2' | 'anonymous_export_view' | 'wiki' | 'atlas_doc_format' | 'plain' | 'raw'",
  ).describe(
    "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
  ),
  '+': 'delete',
}).describe('This object is used when creating or updating content.')

export type ContentBodyCreate = typeof ContentBodyCreateSchema.infer

export const ContentBodyCreateStorageSchema = type({
  value: type('string').describe('The body of the content in the relevant format.'),
  representation: type(
    "'storage' | 'view' | 'export_view' | 'styled_view' | 'editor' | 'editor2' | 'anonymous_export_view' | 'wiki' | 'atlas_doc_format'",
  ).describe(
    "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
  ),
  '+': 'delete',
}).describe('This object is used when creating or updating content.')

export type ContentBodyCreateStorage = typeof ContentBodyCreateStorageSchema.infer

export const GlobalSpaceIdentifierSchema = type(type({ spaceIdentifier: 'string' })).or('null')

export type GlobalSpaceIdentifier = typeof GlobalSpaceIdentifierSchema.infer

export const ContentCreateSchema = type(
  type({
    'id?': type('string | null').describe(
      'The ID of the draft content. Required when publishing a draft.',
    ),
    'title?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    ).or('null'),
    type: type('string').describe(
      "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
    ),
    'space?': type(
      type({
        'id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'name?': 'string | null',
        'icon?': IconSchema,
        'identifiers?': GlobalSpaceIdentifierSchema,
        'description?': type(
          type({
            'plain?': SpaceDescriptionSchema,
            'view?': SpaceDescriptionSchema,
            '_expandable?': type({ 'view?': 'string', 'plain?': 'string' }),
          }),
        ).or('null'),
        'homepage?': ContentSchema,
        'type?': 'string | null',
        'metadata?': type(type({ 'labels?': LabelArraySchema, '_expandable?': type({}) })).or(
          'null',
        ),
        'operations?': type(type(OperationCheckResultSchema).array()).or('null'),
        'permissions?': type(type(SpacePermissionSchema).array()).or('null'),
        'status?': 'string | null',
        'settings?': SpaceSettingsSchema,
        'theme?': ThemeSchema,
        'lookAndFeel?': LookAndFeelSchema,
        'history?': type({
          createdDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'createdBy?': UserSchema,
        }),
        key: type('string').describe('The key of the space.'),
        'links?': 'unknown | null',
      }),
    )
      .or('null')
      .describe('The space that the content is being created in.'),
    'status?': type("'current' | 'deleted' | 'historical' | 'draft'").describe(
      'The status of the new content.',
    ),
    'container?': type(
      type({
        id: type('number.integer | string').describe('The `id` of the container.'),
        type: type('string').describe('The `type` of the container.'),
        '+': 'delete',
      }),
    )
      .or('null')
      .describe(
        'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
      ),
    'ancestors?': type(
      type(
        type({ id: type('string').describe('The `id` of the parent content.'), '+': 'delete' }),
      ).array(),
    )
      .or('null')
      .describe(
        'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
      ),
    'body?': type({
      'view?': ContentBodyCreateSchema,
      'export_view?': ContentBodyCreateSchema,
      'styled_view?': ContentBodyCreateSchema,
      'storage?': ContentBodyCreateSchema,
      'editor?': ContentBodyCreateSchema,
      'editor2?': ContentBodyCreateSchema,
      'wiki?': ContentBodyCreateSchema,
      'anonymous_export_view?': ContentBodyCreateSchema,
      'plain?': ContentBodyCreateSchema,
      'atlas_doc_format?': ContentBodyCreateSchema,
      'raw?': ContentBodyCreateSchema,
    }).describe(
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
    ),
    '+': 'delete',
  }),
).or('null')

export type ContentCreate = typeof ContentCreateSchema.infer

export const ContentIdSchema = type('string')

export type ContentId = typeof ContentIdSchema.infer

export const ContentPropertySchema = type({
  id: 'string',
  key: 'string',
  value: type(type(type('string[]').or('boolean')).or(type({ '+': 'delete' })))
    .or('string')
    .describe('The value of the content property. This can be empty or a complex object.'),
  'version?': type({
    when: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    message: 'string',
    number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    minorEdit: 'boolean',
    'contentTypeModified?': type('boolean').describe(
      'True if content type is modifed in this version (e.g. page to blog)',
    ),
    '+': 'delete',
  }),
  _links: GenericLinksSchema,
  '_expandable?': type({ 'content?': 'string', 'additionalProperties?': 'string' }),
  '+': 'delete',
})

export type ContentProperty = typeof ContentPropertySchema.infer

export const ContentPropertyArraySchema = type({
  results: type(ContentPropertySchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type ContentPropertyArray = typeof ContentPropertyArraySchema.infer

export const ContentPropertyCreateSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The key of the new property.'),
  value: type(type(type('string[]').or('boolean')).or(type({ '+': 'delete' })))
    .or('string')
    .describe('The value of the content property. This can be empty or a complex object.'),
  '+': 'delete',
})

export type ContentPropertyCreate = typeof ContentPropertyCreateSchema.infer

export const ContentPropertyCreateNoKeySchema = type({
  value: type(type(type('string[]').or('boolean')).or(type({ '+': 'delete' })))
    .or('string')
    .describe('The value of the content property. This can be empty or a complex object.'),
  '+': 'delete',
})

export type ContentPropertyCreateNoKey = typeof ContentPropertyCreateNoKeySchema.infer

export const ContentPropertyUpdateSchema = type({
  value: type(type(type('string[]').or('boolean')).or(type({ '+': 'delete' })))
    .or('string')
    .describe('The value of the content property. This can be empty or a complex object.'),
  version: type(
    type({
      number: type('number.integer | string').describe(
        "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
      ),
      'minorEdit?': type('boolean').describe(
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ),
      '+': 'delete',
    }),
  )
    .or('null')
    .describe('The version number of the property.'),
  '+': 'delete',
})

export type ContentPropertyUpdate = typeof ContentPropertyUpdateSchema.infer

export const ContentRestrictionArraySchema = type({
  results: type(ContentRestrictionSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restrictionsHash: type('string').describe(
    'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
  ),
  _links: GenericLinksSchema,
})

export type ContentRestrictionArray = typeof ContentRestrictionArraySchema.infer

export const ContentRestrictionUserInputSchema = type({
  accountId: type('string').describe('The Atlassian Account ID of the user.'),
  'type?': type("'known'").describe('Optional user type. If supplied, use `known`.'),
}).describe('A user to restrict. Only the Atlassian Account ID is required.')

export type ContentRestrictionUserInput = typeof ContentRestrictionUserInputSchema.infer

export const ContentRestrictionGroupInputSchema = type({
  id: type('string').describe('The ID of the group.'),
  'type?': type("'group'").describe('Optional group type. If supplied, use `group`.'),
}).describe('A group to restrict. Only the group ID is required.')

export type ContentRestrictionGroupInput = typeof ContentRestrictionGroupInputSchema.infer

export const ContentRestrictionUpdateSchema = type({
  operation: type("'read' | 'update'").describe(
    'The operation to restrict. Include each operation at most once per request.',
  ),
  restrictions: type('unknown | unknown').describe(
    'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
  ),
  'content?': type({ id: type('string').describe('The ID of the content to restrict.') }).describe(
    'Optional content reference. If supplied, its ID must match the path parameter.',
  ),
})

export type ContentRestrictionUpdate = typeof ContentRestrictionUpdateSchema.infer

export const ContentRestrictionAddOrUpdateArraySchema = type(
  type({ results: type(type(ContentRestrictionUpdateSchema).array()).and(type('unknown[] >= 1')) }),
)
  .or(type(type(ContentRestrictionUpdateSchema).array()).and(type('unknown[] >= 1')))
  .describe(
    'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
  )

export type ContentRestrictionAddOrUpdateArray =
  typeof ContentRestrictionAddOrUpdateArraySchema.infer

export const AddContentRestrictionSchema = type({
  operation: type("'read' | 'update'").describe('The restriction operation applied to content.'),
  restrictions: type({
    'user?': type(
      type({
        type: type("'known' | 'unknown' | 'anonymous' | 'user'").describe("Set to 'known'."),
        'username?': GenericUserNameSchema,
        'userKey?': GenericUserKeySchema,
        accountId: GenericAccountIdSchema,
      }).describe(
        'A user that the restriction will be applied to. Either the `username`\nor the `userKey` must be specified to identify the user.',
      ),
    )
      .array()
      .describe(
        'The users that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
      ),
    'group?': type(
      type({
        type: type("'group'").describe("Set to 'group'."),
        name: type('string').describe('The name of the group.'),
      }).describe('A group that the restriction will be applied to.'),
    )
      .array()
      .describe(
        'The groups that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
      ),
  }).describe(
    'The users/groups that the restrictions will be applied to. At least one of\n`user` or `group` must be specified for this object.',
  ),
})

export type AddContentRestriction = typeof AddContentRestrictionSchema.infer

export const AddContentRestrictionUpdateArraySchema = type(AddContentRestrictionSchema).array()

export type AddContentRestrictionUpdateArray = typeof AddContentRestrictionUpdateArraySchema.infer

export const ContentPageResponseSchema = type({
  results: type(ContentSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ContentPageResponse = typeof ContentPageResponseSchema.infer

export const ContentStateRestInputSchema = type({
  'name?': type('string').describe('Name of content state. Maximum 20 characters.'),
  'color?': type('string').describe(
    'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id of state. This can be 0,1, or 2 if you wish to specify a default space state.'),
})

export type ContentStateRestInput = typeof ContentStateRestInputSchema.infer

export const ContentStateResponseSchema = type({
  'contentState?': ContentStateSchema.describe('Null or content state'),
  'lastUpdated?': type('string').describe(
    'Timestamp of last publish event where content state changed',
  ),
})

export type ContentStateResponse = typeof ContentStateResponseSchema.infer

export const ContentStateSettingsSchema = type({
  contentStatesAllowed: type('boolean').describe(
    'Whether users can place any content states on content',
  ),
  customContentStatesAllowed: type('boolean').describe(
    'Whether users can place their custom states on content',
  ),
  spaceContentStatesAllowed: type('boolean').describe(
    'Whether users can place space suggested states on content',
  ),
  'spaceContentStates?': type(ContentStateSchema)
    .array()
    .describe('space suggested content states that users can choose from'),
})

export type ContentStateSettings = typeof ContentStateSettingsSchema.infer

export const ContentTemplateSchema = type({
  templateId: 'string',
  'originalTemplate?': type({ 'pluginKey?': 'string', 'moduleKey?': 'string' }),
  'referencingBlueprint?': 'string',
  name: 'string',
  description: 'string',
  'space?': 'unknown',
  labels: type(LabelSchema).array(),
  templateType: 'string',
  'editorVersion?': 'string',
  'body?': ContentTemplateBodySchema,
  '_expandable?': type({ 'body?': 'string' }),
  _links: GenericLinksSchema,
})

export type ContentTemplate = typeof ContentTemplateSchema.infer

export const ContentTemplateArraySchema = type({
  results: type(ContentTemplateSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type ContentTemplateArray = typeof ContentTemplateArraySchema.infer

export const ContentTemplateBodyCreateSchema = type({
  'view?': ContentBodyCreateSchema,
  'export_view?': ContentBodyCreateSchema,
  'styled_view?': ContentBodyCreateSchema,
  'storage?': ContentBodyCreateSchema,
  'editor?': ContentBodyCreateSchema,
  'editor2?': ContentBodyCreateSchema,
  'wiki?': ContentBodyCreateSchema,
  'atlas_doc_format?': ContentBodyCreateSchema,
  'anonymous_export_view?': ContentBodyCreateSchema,
}).describe(
  'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
)

export type ContentTemplateBodyCreate = typeof ContentTemplateBodyCreateSchema.infer

export const ContentTemplateCreateSchema = type({
  name: type('string').describe('The name of the new template.'),
  templateType: type('string').describe('The type of the new template. Set to `page`.'),
  body: ContentTemplateBodyCreateSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A description of the new template.'),
  'labels?': type(LabelSchema).array().describe('Labels for the new template.'),
  'space?': type(type({ key: 'string', '+': 'delete' }))
    .or('null')
    .describe(
      'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
    ),
  '+': 'delete',
}).describe('This object is used to create content templates.')

export type ContentTemplateCreate = typeof ContentTemplateCreateSchema.infer

export const ContentTemplateUpdateSchema = type({
  templateId: type('string').describe('The ID of the template being updated.'),
  name: type('string').describe(
    'The name of the template. Set to the current `name` if this field is\nnot being updated.',
  ),
  templateType: type("'page'").describe('The type of the template. Set to `page`.'),
  body: ContentTemplateBodyCreateSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('A description of the template.'),
  'labels?': type(LabelSchema).array().describe('Labels for the template.'),
  'space?': type(type({ key: 'string', '+': 'delete' }))
    .or('null')
    .describe(
      'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
    ),
  '+': 'delete',
}).describe('This object is used to update content templates.')

export type ContentTemplateUpdate = typeof ContentTemplateUpdateSchema.infer

export const ContentUpdateSchema = type({
  version: type(
    type({
      number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The version number.',
      ),
      'message?': type('string | null').describe(
        'An optional message to be stored with the corresponding version.',
      ),
      '+': 'delete',
    }),
  )
    .or('null')
    .describe(
      "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
    ),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
    ),
  type: type('string | null').describe(
    'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
  ),
  'status?': type("'current' | 'trashed' | 'deleted' | 'historical' | 'draft'").describe(
    "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
  ),
  'ancestors?': type(
    type(
      type({
        id: type('number.integer | string').describe('The `id` of the parent content.'),
        '+': 'delete',
      }),
    ).array(),
  )
    .or('null')
    .describe("The new parent for the content. Only one parent content 'id' can be specified."),
  'body?': type({
    'view?': ContentBodyCreateSchema,
    'export_view?': ContentBodyCreateSchema,
    'styled_view?': ContentBodyCreateSchema,
    'storage?': ContentBodyCreateStorageSchema,
    'editor?': ContentBodyCreateSchema,
    'editor2?': ContentBodyCreateSchema,
    'wiki?': ContentBodyCreateSchema,
    'atlas_doc_format?': ContentBodyCreateSchema,
    'anonymous_export_view?': ContentBodyCreateSchema,
  }).describe(
    'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
  ),
  '+': 'delete',
})

export type ContentUpdate = typeof ContentUpdateSchema.infer

export const ContentBodyConversionInputSchema = type({
  to: type('string').describe('The name of the target format for the content body conversion.'),
  'allowCache?': type('boolean').describe(
    'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
  ),
  'spaceKeyContext?': type('string').describe(
    'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
  ),
  'contentIdContext?': type('string').describe(
    'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
  ),
  'embeddedContentRender?': type("'current' | 'version-at-save'").describe(
    'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
  ),
  'expand?': type('string[]').describe(
    'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
  ),
  body: ContentBodyCreateSchema,
})

export type ContentBodyConversionInput = typeof ContentBodyConversionInputSchema.infer

export const BulkContentBodyConversionInputSchema = type({
  'conversionInputs?': type(ContentBodyConversionInputSchema).array(),
})

export type BulkContentBodyConversionInput = typeof BulkContentBodyConversionInputSchema.infer

export const CopyPageHierarchyTitleOptionsSchema = type({
  'prefix?': 'string',
  'replace?': 'string',
  'search?': 'string',
}).describe('Required for copying page in the same space.')

export type CopyPageHierarchyTitleOptions = typeof CopyPageHierarchyTitleOptionsSchema.infer

export const CopyPageHierarchyRequestSchema = type({
  'copyAttachments?': type('boolean').describe(
    'If set to `true`, attachments are copied to the destination page.',
  ),
  'copyPermissions?': type('boolean').describe(
    'If set to `true`, page permissions are copied to the destination page.',
  ),
  'copyProperties?': type('boolean').describe(
    'If set to `true`, content properties are copied to the destination page.',
  ),
  'copyLabels?': type('boolean').describe(
    'If set to `true`, labels are copied to the destination page.',
  ),
  'copyCustomContents?': type('boolean').describe(
    'If set to `true`, custom contents are copied to the destination page.',
  ),
  'copyDescendants?': type('boolean').describe(
    'If set to `true`, descendants are copied to the destination page.',
  ),
  destinationPageId: ContentIdSchema,
  'titleOptions?': CopyPageHierarchyTitleOptionsSchema,
})

export type CopyPageHierarchyRequest = typeof CopyPageHierarchyRequestSchema.infer

export const CopyPageRequestDestinationSchema = type({
  type: "'space' | 'existing_page' | 'parent_page' | 'parent_content'",
  value: type('string').describe(
    'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
  ),
}).describe(
  'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
)

export type CopyPageRequestDestination = typeof CopyPageRequestDestinationSchema.infer

export const CopyPageRequestSchema = type({
  'copyAttachments?': type('boolean').describe(
    'If set to `true`, attachments are copied to the destination page.',
  ),
  'copyPermissions?': type('boolean').describe(
    'If set to `true`, page permissions are copied to the destination page.',
  ),
  'copyProperties?': type('boolean').describe(
    'If set to `true`, content properties are copied to the destination page.',
  ),
  'copyLabels?': type('boolean').describe(
    'If set to `true`, labels are copied to the destination page.',
  ),
  'copyCustomContents?': type('boolean').describe(
    'If set to `true`, custom contents are copied to the destination page.',
  ),
  destination: CopyPageRequestDestinationSchema,
  'pageTitle?': type('string').describe(
    'If defined, this will replace the title of the destination page.',
  ),
  'body?': type({
    'storage?': ContentBodyCreateSchema,
    'editor2?': ContentBodyCreateSchema,
  }).describe('If defined, this will replace the body of the destination page.'),
})

export type CopyPageRequest = typeof CopyPageRequestSchema.infer

export const CQLPersonalDataConvertedQueriesSchema = type({
  queryStrings: type('string[]').describe(
    'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
  ),
}).describe('The converted CQL queries.')

export type CQLPersonalDataConvertedQueries = typeof CQLPersonalDataConvertedQueriesSchema.infer

export const CQLPersonalDataMigrationRequestSchema = type({
  queryStrings: type('string[]').describe(
    'A list of queries with user identifiers. Maximum of 100 queries.',
  ),
}).describe('The CQL queries to be converted.')

export type CQLPersonalDataMigrationRequest = typeof CQLPersonalDataMigrationRequestSchema.infer

export const DynamicModulesErrorMessageSchema = type({
  message: type('string').describe('The error message.'),
})

export type DynamicModulesErrorMessage = typeof DynamicModulesErrorMessageSchema.infer

export const GroupCreateSchema = type({ type: "'group'", 'id?': 'string', '+': 'delete' })

export type GroupCreate = typeof GroupCreateSchema.infer

export const GroupArrayWithLinksSchema = type({
  results: type(GroupSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
    ),
  _links: GenericLinksSchema,
}).describe('Same as GroupArray but with `_links` property.')

export type GroupArrayWithLinks = typeof GroupArrayWithLinksSchema.infer

export const GroupNameSchema = type({ name: 'string' })

export type GroupName = typeof GroupNameSchema.infer

export const LabeledContentTypeSchema = type("'page' | 'blogpost' | 'attachment' | 'page_template'")

export type LabeledContentType = typeof LabeledContentTypeSchema.infer

export const LabeledContentSchema = type({
  contentType: LabeledContentTypeSchema,
  contentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  title: type('string').describe('Title of the content.'),
})

export type LabeledContent = typeof LabeledContentSchema.infer

export const LabeledContentPageResponseSchema = type({
  results: type(LabeledContentSchema).array(),
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LabeledContentPageResponse = typeof LabeledContentPageResponseSchema.infer

export const LabelDetailsSchema = type({
  label: LabelSchema,
  'associatedContents?': LabeledContentPageResponseSchema,
})

export type LabelDetails = typeof LabelDetailsSchema.infer

export const LabelCreateSchema = type({
  prefix: type('string').describe('The prefix for the label. `global`, `my` `team`, etc.'),
  name: type('string').describe('The name of the label, which will be shown in the UI.'),
  '+': 'delete',
})

export type LabelCreate = typeof LabelCreateSchema.infer

export const LabelCreateArraySchema = type(LabelCreateSchema).array()

export type LabelCreateArray = typeof LabelCreateArraySchema.infer

export const LongTaskSchema = type({
  'ari?': type('string').describe('the ARI for the long task, based on its ID'),
  id: type('string').describe('a unique identifier for the long task'),
  links: type({
    'status?': type('string').describe('The URL to retrive status of long task.'),
    '+': 'delete',
  }),
})

export type LongTask = typeof LongTaskSchema.infer

export const LookAndFeelWithLinksSchema = type(LookAndFeelSchema)
  .and(type({ '_links?': GenericLinksSchema }))
  .describe('Look and feel settings returned after an update.')

export type LookAndFeelWithLinks = typeof LookAndFeelWithLinksSchema.infer

export const LookAndFeelSelectionSchema = type({
  spaceKey: type('string').describe(
    'The key of the space for which the look and feel settings will be\nset.',
  ),
  lookAndFeelType: "'global' | 'custom' | 'theme'",
}).describe('Look and feel selection')

export type LookAndFeelSelection = typeof LookAndFeelSelectionSchema.infer

export const LookAndFeelSettingsSchema = type({
  selected: "'global' | 'custom'",
  global: LookAndFeelSchema,
  'theme?': LookAndFeelSchema,
  custom: LookAndFeelSchema,
})

export type LookAndFeelSettings = typeof LookAndFeelSettingsSchema.infer

export const MessageSchema = type({
  'translation?': 'string',
  args: type('string | unknown').array(),
  '+': 'delete',
})

export type Message = typeof MessageSchema.infer

export const LongTaskStatusSchema = type({
  'ari?': type('string').describe('the ARI for the long task, based on its ID'),
  id: 'string',
  name: type({ key: 'string', args: type(type({})).array() }),
  elapsedTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  percentageComplete: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  successful: 'boolean',
  finished: 'boolean',
  messages: type(MessageSchema).array(),
  'status?': 'string',
  'errors?': type(MessageSchema).array(),
  'additionalDetails?': type({
    'destinationId?': 'string',
    'destinationUrl?': 'string',
    'totalPageNeedToCopy?': 'number.integer',
    'additionalProperties?': 'string',
  }),
}).describe(
  'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
)

export type LongTaskStatus = typeof LongTaskStatusSchema.infer

export const LongTaskStatusArraySchema = type({
  results: type(LongTaskStatusSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type LongTaskStatusArray = typeof LongTaskStatusArraySchema.infer

export const LongTaskStatusWithLinksSchema = type({
  'ari?': type('string').describe('the ARI for the long task, based on its ID'),
  id: 'string',
  name: type({ key: 'string', args: type(type({})).array() }),
  elapsedTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  percentageComplete: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  successful: 'boolean',
  finished: 'boolean',
  messages: type(MessageSchema).array(),
  _links: GenericLinksSchema,
  'status?': 'string',
  'errors?': type(MessageSchema).array(),
  'additionalDetails?': type({
    'destinationId?': 'string | null',
    'destinationUrl?': 'string',
    'totalPageNeedToCopy?': 'number.integer',
    'additionalProperties?': 'string',
  }),
}).describe(
  'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
)

export type LongTaskStatusWithLinks = typeof LongTaskStatusWithLinksSchema.infer

export const MacroInstanceSchema = type({
  'name?': 'string',
  'body?': 'string',
  'parameters?': type({}),
  '_links?': GenericLinksSchema,
})

export type MacroInstance = typeof MacroInstanceSchema.infer

export const BulkUserLookupSchema = type({
  type: "'known' | 'unknown' | 'anonymous' | 'user'",
  'username?': GenericUserNameSchema,
  'userKey?': GenericUserKeySchema,
  accountId: GenericAccountIdSchema,
  accountType: type('string').describe(
    'The account type of the user, may return empty string if unavailable.',
  ),
  email: type('string').describe(
    "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
  ),
  publicName: type('string').describe(
    'The public name or nickname of the user. Will always contain a value.',
  ),
  profilePicture: IconSchema,
  displayName: type('string').describe(
    "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
  ),
  'timeZone?': type('string | null').describe(
    "This displays user time zone. Depending on the user's privacy setting, this may return null.",
  ),
  'isExternalCollaborator?': type('boolean').describe(
    'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
  ),
  'isGuest?': type('boolean').describe('Whether the user is a guest user'),
  'operations?': type(OperationCheckResultSchema).array(),
  'details?': UserDetailsSchema,
  'personalSpace?': SpaceSchema,
  _expandable: type({ 'operations?': 'string', 'details?': 'string', 'personalSpace?': 'string' }),
  _links: GenericLinksSchema,
})

export type BulkUserLookup = typeof BulkUserLookupSchema.infer

export const BulkUserLookupArraySchema = type({
  results: type(BulkUserLookupSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type BulkUserLookupArray = typeof BulkUserLookupArraySchema.infer

export const PropertyValueSchema = type(
  type(type('string[]').or('boolean')).or(type({ '+': 'delete' })),
)
  .or('string')
  .describe(
    'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
  )

export type PropertyValue = typeof PropertyValueSchema.infer

export const RelationDataSchema = type({
  'createdBy?': UserSchema,
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'friendlyCreatedDate?': 'string',
})

export type RelationData = typeof RelationDataSchema.infer

export const RelationSchema = type({
  name: 'string',
  'relationData?': RelationDataSchema,
  'source?': type(type(ContentSchema).or(UserSchema)).or(SpaceSchema),
  'target?': type(type(ContentSchema).or(UserSchema)).or(SpaceSchema),
  '_expandable?': type({ 'relationData?': 'string', 'source?': 'string', 'target?': 'string' }),
  _links: GenericLinksSchema,
})

export type Relation = typeof RelationSchema.infer

export const RelationArraySchema = type({
  results: type(RelationSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type RelationArray = typeof RelationArraySchema.infer

export const RetentionPeriodSchema = type({
  number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of units for the retention period.',
  ),
  units: type(
    "'NANOS' | 'MICROS' | 'MILLIS' | 'SECONDS' | 'MINUTES' | 'HOURS' | 'HALF_DAYS' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS' | 'DECADES' | 'CENTURIES' | 'MILLENNIA' | 'ERAS' | 'FOREVER'",
  ).describe('The unit of time that the retention period is measured in.'),
})

export type RetentionPeriod = typeof RetentionPeriodSchema.infer

export const SearchResultSchema = type({
  'content?': ContentSchema,
  'user?': UserSchema,
  'space?': SpaceSchema,
  title: 'string',
  excerpt: 'string',
  url: 'string',
  'resultParentContainer?': ContainerSummarySchema,
  'resultGlobalContainer?': ContainerSummarySchema,
  breadcrumbs: type(BreadcrumbSchema).array(),
  entityType: 'string',
  iconCssClass: 'string',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'friendlyLastModified?': 'string',
  'score?': 'number',
})

export type SearchResult = typeof SearchResultSchema.infer

export const SearchPageResponseSearchResultSchema = type({
  results: type(SearchResultSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  cqlQuery: 'string',
  searchDuration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'archivedResultCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type SearchPageResponseSearchResult = typeof SearchPageResponseSearchResultSchema.infer

export const SpaceArraySchema = type({
  results: type(SpaceSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type SpaceArray = typeof SpaceArraySchema.infer

export const SpaceDescriptionCreateSchema = type(
  type({
    plain: type({
      'value?': type('string').describe('The space description.'),
      'representation?': type('string').describe("Set to 'plain'."),
      '+': 'delete',
    }),
  }),
)
  .or('null')
  .describe(
    "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
  )

export type SpaceDescriptionCreate = typeof SpaceDescriptionCreateSchema.infer

export const SpacePermissionCreateSchema = type({
  'subjects?': type({
    'user?': type({
      results: type(UserSchema).array(),
      size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
    'group?': type({
      results: type(GroupCreateSchema).array(),
      size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
  }).describe('The users and/or groups that the permission applies to.'),
  operation: OperationCheckResultSchema,
  anonymousAccess: type('boolean').describe(
    'Grant anonymous users permission to use the operation.',
  ),
  unlicensedAccess: type('boolean').describe(
    "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
  ),
  '+': 'delete',
}).describe(
  "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
)

export type SpacePermissionCreate = typeof SpacePermissionCreateSchema.infer

export const SpaceCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the new space.'),
  'key?': type('string').describe(
    'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
  ),
  'alias?': type('string').describe(
    'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
  ),
  'description?': SpaceDescriptionCreateSchema,
  'permissions?': type(type(SpacePermissionCreateSchema).array())
    .or('null')
    .describe(
      'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
    ),
  '+': 'delete',
}).describe('This is the request object used when creating a new space.')

export type SpaceCreate = typeof SpaceCreateSchema.infer

export const SpaceUpdateSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe('The updated name of the space.'),
  'description?': SpaceDescriptionCreateSchema,
  'homepage?': type(type({})).or('null').describe('The updated homepage for this space'),
  'type?': type('string').describe('The updated type for this space.'),
  'status?': type('string | null').describe('The updated status for this space.'),
  '+': 'delete',
}).describe('The properties of a space that can be updated.')

export type SpaceUpdate = typeof SpaceUpdateSchema.infer

export const SpacePropertySchema = type({
  id: 'string',
  key: 'string',
  value: type(type(type('string[]').or('boolean')).or(type({ '+': 'delete' }))).or('string'),
  'version?': VersionSchema,
  'space?': SpaceSchema,
  '_links?': GenericLinksSchema,
  _expandable: type({ 'version?': 'string', 'space?': 'string' }),
})

export type SpaceProperty = typeof SpacePropertySchema.infer

export const SpacePropertyArraySchema = type({
  results: type(SpacePropertySchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type SpacePropertyArray = typeof SpacePropertyArraySchema.infer

export const SpacePropertyCreateSchema = type({
  key: type('string').describe('The key of the new property.'),
  value: PropertyValueSchema,
  'space?': type({ 'key?': type('string').describe('The key of the space'), '+': 'delete' }),
})

export type SpacePropertyCreate = typeof SpacePropertyCreateSchema.infer

export const SpacePropertyCreateNoKeySchema = type({ value: PropertyValueSchema })

export type SpacePropertyCreateNoKey = typeof SpacePropertyCreateNoKeySchema.infer

export const SpacePropertyUpdateSchema = type({
  'key?': 'string',
  value: type(type(type('string[]').or('boolean')).or(type({ '+': 'delete' }))).or('string'),
  version: VersionSchema,
  'space?': type({ 'key?': type('string').describe('The key of the space'), '+': 'delete' }),
})

export type SpacePropertyUpdate = typeof SpacePropertyUpdateSchema.infer

export const SpaceSettingsUpdateSchema = type({
  'routeOverrideEnabled?': type('boolean').describe(
    'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
  ),
  'contentMode?': type("'standard' | 'compact' | null").describe(
    'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
  ),
})

export type SpaceSettingsUpdate = typeof SpaceSettingsUpdateSchema.infer

export const WatchUserSchema = type({
  type: 'string',
  'username?': GenericUserNameSchema,
  'userKey?': GenericUserKeySchema,
  accountId: GenericAccountIdSchema,
  profilePicture: IconSchema,
  displayName: 'string',
  'timeZone?': 'string | null',
  operations: type(type(OperationCheckResultSchema).array()).or('null'),
  externalCollaborator: 'boolean',
  isGuest: 'boolean | null',
  isExternalCollaborator: 'boolean',
  'details?': UserDetailsSchema,
  accountType: 'string',
  email: 'string',
  publicName: 'string',
  personalSpace: type(type({})).or('null'),
}).describe(
  'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
)

export type WatchUser = typeof WatchUserSchema.infer

export const SpaceWatchSchema = type({
  type: 'string',
  watcher: WatchUserSchema,
  'spaceKey?': 'string',
  'labelName?': 'string',
  'prefix?': 'string',
})

export type SpaceWatch = typeof SpaceWatchSchema.infer

export const SpaceWatchArraySchema = type({
  results: type(SpaceWatchSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '_links?': GenericLinksSchema,
})

export type SpaceWatchArray = typeof SpaceWatchArraySchema.infer

export const SystemInfoEntitySchema = type(
  type({
    cloudId: 'string',
    commitHash: 'string',
    'baseUrl?': 'string',
    'fallbackBaseUrl?': 'string',
    'edition?': 'string',
    'siteTitle?': 'string',
    'defaultLocale?': 'string',
    'defaultTimeZone?': 'string',
    'microsPerimeter?': 'string',
  }),
).or('null')

export type SystemInfoEntity = typeof SystemInfoEntitySchema.infer

export const TaskStatusUpdateSchema = type({ status: "'complete' | 'incomplete'" })

export type TaskStatusUpdate = typeof TaskStatusUpdateSchema.infer

export const TaskSchema = type({
  globalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  contentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: 'string',
  'title?': 'string',
  'description?': 'string',
  'body?': 'string',
  creator: 'string',
  'assignee?': 'string',
  'completeUser?': 'string',
  createDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dueDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updateDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'completeDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '_links?': GenericLinksSchema,
})

export type Task = typeof TaskSchema.infer

export const TaskPageResponseSchema = type({
  results: type(TaskSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TaskPageResponse = typeof TaskPageResponseSchema.infer

export const ThemeNoLinksSchema = type({
  themeKey: 'string',
  'name?': 'string',
  'description?': 'string',
  'icon?': IconSchema,
}).describe('Theme object without links. Used in ThemeArray.')

export type ThemeNoLinks = typeof ThemeNoLinksSchema.infer

export const ThemeArraySchema = type({
  results: type(ThemeNoLinksSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type ThemeArray = typeof ThemeArraySchema.infer

export const ThemeUpdateSchema = type({
  themeKey: type('string').describe('The key of the theme to be set as the space theme.'),
})

export type ThemeUpdate = typeof ThemeUpdateSchema.infer

export const UserAnonymousSchema = type({
  type: 'string',
  profilePicture: IconSchema,
  displayName: 'string',
  'operations?': type(OperationCheckResultSchema).array(),
  '_expandable?': type({ 'operations?': 'string' }),
  _links: GenericLinksSchema,
})

export type UserAnonymous = typeof UserAnonymousSchema.infer

export const UserPropertySchema = type({
  key: 'string',
  value: type({ '+': 'delete' }).describe('The value of the content property.'),
  id: type('string').describe('a unique identifier for the user property'),
  lastModifiedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`'),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('datetime when the property was created such as `2022-01-01T12:00:00.111Z`'),
  '_links?': GenericLinksSchema,
})

export type UserProperty = typeof UserPropertySchema.infer

export const UserPropertyKeyArraySchema = type({
  results: type(type({ 'key?': 'string' })).array(),
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '_links?': GenericLinksSchema,
})

export type UserPropertyKeyArray = typeof UserPropertyKeyArraySchema.infer

export const UserPropertyCreateSchema = type({
  value: type({ '+': 'delete' }).describe('The value of the user property.'),
  '+': 'reject',
})

export type UserPropertyCreate = typeof UserPropertyCreateSchema.infer

export const UserPropertyUpdateSchema = type({
  value: type({ '+': 'delete' }).describe('The value of the user property.'),
  '+': 'reject',
})

export type UserPropertyUpdate = typeof UserPropertyUpdateSchema.infer

export const UserWatchSchema = type({ watching: 'boolean' })

export type UserWatch = typeof UserWatchSchema.infer

export const VersionArraySchema = type({
  results: type(VersionSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type VersionArray = typeof VersionArraySchema.infer

export const VersionRestoreSchema = type({
  operationKey: type("'restore'").describe("Set to 'restore'."),
  params: type({
    versionNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The version number to be restored.',
    ),
    message: type('string').describe('Description for the version.'),
    'restoreTitle?': type('boolean').describe(
      'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
    ),
  }),
})

export type VersionRestore = typeof VersionRestoreSchema.infer

export const WatchSchema = type({
  type: 'string',
  watcher: WatchUserSchema,
  contentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Watch = typeof WatchSchema.infer

export const WatchArraySchema = type({
  results: type(WatchSchema).array(),
  start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  _links: GenericLinksSchema,
})

export type WatchArray = typeof WatchArraySchema.infer

export const PermissionSubjectSchema = type({
  type: "'user' | 'group'",
  identifier: type('string').describe(
    "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
  ),
}).describe('The user or group that the permission applies to.')

export type PermissionSubject = typeof PermissionSubjectSchema.infer

export const PermissionSubjectWithGroupIdSchema = type({
  type: "'user' | 'group'",
  identifier: type('string').describe(
    "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
  ),
}).describe('The user or group that the permission applies to.')

export type PermissionSubjectWithGroupId = typeof PermissionSubjectWithGroupIdSchema.infer

export const SpacePermissionV2Schema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  subject: PermissionSubjectSchema,
  operation: type({
    key: "'administer' | 'archive' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'restrict_content' | 'update' | 'use'",
    target: type("'page' | 'blogpost' | 'comment' | 'attachment' | 'space'").describe(
      'The space or content type that the operation applies to.',
    ),
  }),
  '_links?': GenericLinksSchema,
}).describe(
  "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
)

export type SpacePermissionV2 = typeof SpacePermissionV2Schema.infer

export const SpacePermissionRequestSchema = type({
  subject: PermissionSubjectSchema,
  operation: type({
    key: "'administer' | 'archive' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'restrict_content' | 'update' | 'use'",
    target: type("'page' | 'blogpost' | 'comment' | 'attachment' | 'space'").describe(
      'The space or content type that the operation applies to.',
    ),
  }),
  '_links?': GenericLinksSchema,
  '+': 'delete',
}).describe(
  "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
)

export type SpacePermissionRequest = typeof SpacePermissionRequestSchema.infer

export const SpacePermissionCustomContentSchema = type({
  subject: PermissionSubjectSchema,
  operations: type(
    type({
      key: type("'read' | 'create' | 'delete'").describe('The operation type'),
      target: type('string').describe('The custom content type'),
      access: type('boolean').describe('Grant or restrict access'),
    }),
  ).array(),
}).describe(
  'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
)

export type SpacePermissionCustomContent = typeof SpacePermissionCustomContentSchema.infer

export const ContentPermissionRequestSchema = type({
  subject: PermissionSubjectWithGroupIdSchema,
  operation: type("'read' | 'update' | 'delete'").describe(
    'The content permission operation to check.',
  ),
}).describe('This object represents the request for the content permission check API.')

export type ContentPermissionRequest = typeof ContentPermissionRequestSchema.infer

export const PermissionCheckResponseSchema = type({
  hasPermission: 'boolean',
  'errors?': type(MessageSchema).array(),
  '_links?': GenericLinksSchema,
}).describe(
  'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
)

export type PermissionCheckResponse = typeof PermissionCheckResponseSchema.infer

export const ContentExpandParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const BodyConversionExpandParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ContentExpandWithSubExpandLimitParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const TemplateExpandParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'body' | 'body.storage'").array(),
  ),
)
export const SpaceExpandParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      "'settings' | 'metadata' | 'metadata.labels' | 'operations' | 'lookAndFeel' | 'permissions' | 'icon' | 'description' | 'description.plain' | 'description.view' | 'theme' | 'homepage' | 'history'",
    ).array(),
  ),
)
export const UserLookupKeyParamsSchema = type('string')
export const UserLookupUsernameParamsSchema = type('string')
export const UserLookupAccountIdParamsSchema = type('string')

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

export const getWikiRestApiAuditHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'searchString?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': AuditRecordArraySchema['~standard'] },
})

export const postWikiRestApiAuditHandler = defineHandler({
  json: { '~standard': AuditRecordCreateSchema['~standard'] },
  response: { '~standard': AuditRecordSchema['~standard'] },
})

export const getWikiRestApiAuditExportHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'searchString?': 'string',
      'format?': "'csv' | 'zip'",
    })['~standard'],
  },
})

export const getWikiRestApiAuditRetentionHandler = defineHandler({
  response: { '~standard': RetentionPeriodSchema['~standard'] },
})

export const putWikiRestApiAuditRetentionHandler = defineHandler({
  json: { '~standard': RetentionPeriodSchema['~standard'] },
  response: { '~standard': RetentionPeriodSchema['~standard'] },
})

export const getWikiRestApiAuditSinceHandler = defineHandler({
  query: {
    '~standard': type({
      'number?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'units?':
        "'NANOS' | 'MICROS' | 'MILLIS' | 'SECONDS' | 'MINUTES' | 'HOURS' | 'HALF_DAYS' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS' | 'DECADES' | 'CENTURIES'",
      'searchString?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': AuditRecordArraySchema['~standard'] },
})

export const postWikiRestApiContentArchiveHandler = defineHandler({
  json: {
    '~standard': type({
      'pages?': type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The `id` of the page to be archived.'),
        }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': LongTaskSchema['~standard'] },
})

export const putWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: { '~standard': type({ draftId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'status?': 'string',
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ContentBlueprintDraftSchema['~standard'] },
  response: { '~standard': ContentSchema['~standard'] },
})

export const postWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: { '~standard': type({ draftId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'status?': 'string',
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ContentBlueprintDraftSchema['~standard'] },
  response: { '~standard': ContentSchema['~standard'] },
})

export const getWikiRestApiContentSearchHandler = defineHandler({
  query: {
    '~standard': type({
      cql: 'string',
      'cqlcontext?': 'string',
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ContentArraySchema['~standard'] },
})

export const deleteWikiRestApiContentIdPageTreeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LongTaskSchema['~standard'] },
})

export const putWikiRestApiContentPageIdMovePositionTargetIdHandler = defineHandler({
  param: {
    '~standard': type({
      pageId: 'string',
      position: "'before' | 'after' | 'append'",
      targetId: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'pageId?': ContentIdSchema })['~standard'] },
})

export const putWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'status?': "'current' | 'draft'" })['~standard'] },
  form: {
    '~standard': type({
      file: type('File').describe(
        'The relative location and name of the attachment to be added to\nthe content.',
      ),
      'comment?': type('File').describe(
        "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      ),
      minorEdit: type('File').describe(
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      ),
    })['~standard'],
  },
  response: { '~standard': ContentArraySchema['~standard'] },
})

export const postWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'status?': "'current' | 'draft'" })['~standard'] },
  form: {
    '~standard': type({
      file: type('File').describe(
        'The relative location and name of the attachment to be added to\nthe content.',
      ),
      'comment?': type('File').describe(
        "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      ),
      minorEdit: type('File').describe(
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      ),
    })['~standard'],
  },
  response: { '~standard': ContentArraySchema['~standard'] },
})

export const putWikiRestApiContentIdChildAttachmentAttachmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', attachmentId: 'string' })['~standard'] },
  json: { '~standard': AttachmentPropertiesUpdateBodySchema['~standard'] },
  response: { '~standard': ContentSchema['~standard'] },
})

export const postWikiRestApiContentIdChildAttachmentAttachmentIdDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', attachmentId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      file: type('File').describe(
        'The relative location and name of the attachment to be added to\nthe content.',
      ),
      'comment?': type('File').describe(
        "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      ),
      minorEdit: type('File').describe(
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      ),
    })['~standard'],
  },
  response: { '~standard': ContentSchema['~standard'] },
})

export const getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string', attachmentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getWikiRestApiContentIdDescendantHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'attachment' | 'comment' | 'page'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ContentChildrenSchema['~standard'] },
})

export const getWikiRestApiContentIdDescendantTypeHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', type: "'page' | 'comment' | 'attachment'" })['~standard'],
  },
  query: {
    '~standard': type({
      'depth?': "'all' | 'root' | '<any positive integer argument in the range of 1 and 100>'",
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ContentArraySchema['~standard'] },
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      macroId: 'string',
    })['~standard'],
  },
  response: { '~standard': MacroInstanceSchema['~standard'] },
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      macroId: 'string',
      to: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'spaceKeyContext?': 'string',
      'embeddedContentRender?': "'current' | 'version-at-save'",
    })['~standard'],
  },
  response: { '~standard': ContentBodySchema['~standard'] },
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        macroId: 'string',
        to: "'export_view' | 'view' | 'styled_view'",
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'allowCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spaceKeyContext?': 'string',
        'embeddedContentRender?': "'current' | 'version-at-save'",
      })['~standard'],
    },
    response: { '~standard': AsyncIdSchema['~standard'] },
  })

export const postWikiRestApiContentIdLabelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type(LabelCreateArraySchema).or(LabelCreateSchema)['~standard'] },
  response: { '~standard': LabelArraySchema['~standard'] },
})

export const deleteWikiRestApiContentIdLabelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ name: 'string' })['~standard'] },
})

export const deleteWikiRestApiContentIdLabelLabelHandler = defineHandler({
  param: { '~standard': type({ id: 'string', label: 'string' })['~standard'] },
})

export const getWikiRestApiContentIdNotificationChildCreatedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': WatchArraySchema['~standard'] },
})

export const getWikiRestApiContentIdNotificationCreatedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': SpaceWatchArraySchema['~standard'] },
})

export const postWikiRestApiContentIdPagehierarchyCopyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CopyPageHierarchyRequestSchema['~standard'] },
  response: { '~standard': LongTaskSchema['~standard'] },
})

export const postWikiRestApiContentIdCopyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CopyPageRequestSchema['~standard'] },
})

export const postWikiRestApiContentIdPermissionCheckHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ContentPermissionRequestSchema['~standard'] },
  response: { '~standard': PermissionCheckResponseSchema['~standard'] },
})

export const getWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ContentRestrictionArraySchema['~standard'] },
})

export const putWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ContentRestrictionAddOrUpdateArraySchema['~standard'] },
  response: { '~standard': ContentRestrictionArraySchema['~standard'] },
})

export const postWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ContentRestrictionAddOrUpdateArraySchema['~standard'] },
  response: { '~standard': ContentRestrictionArraySchema['~standard'] },
})

export const deleteWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ContentRestrictionArraySchema['~standard'] },
})

export const getWikiRestApiContentIdRestrictionByOperationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'restrictions.user' | 'restrictions.group' | 'content'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': type({
        'operationType?': ContentRestrictionSchema,
        '_links?': GenericLinksSchema,
      }),
    })['~standard'],
  },
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string', operationKey: "'read' | 'update'" })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'restrictions.user' | 'restrictions.group' | 'content'").array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ContentRestrictionSchema['~standard'] },
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' })[
        '~standard'
      ],
    },
  })

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' })[
        '~standard'
      ],
    },
  })

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' })[
        '~standard'
      ],
    },
  })

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: { '~standard': type({ id: 'string', operationKey: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
})

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: { '~standard': type({ id: 'string', operationKey: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
})

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler =
  defineHandler({
    param: { '~standard': type({ id: 'string', operationKey: "'read' | 'update'" })['~standard'] },
    query: {
      '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
        '~standard'
      ],
    },
  })

export const getWikiRestApiContentIdStateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'status?': "'current' | 'draft' | 'archived'" })['~standard'] },
  response: { '~standard': ContentStateResponseSchema['~standard'] },
})

export const putWikiRestApiContentIdStateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ status: "'current' | 'draft'" })['~standard'] },
  json: { '~standard': ContentStateRestInputSchema['~standard'] },
  response: { '~standard': ContentStateResponseSchema['~standard'] },
})

export const deleteWikiRestApiContentIdStateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'status?': "'current' | 'draft'" })['~standard'] },
  response: { '~standard': ContentStateResponseSchema['~standard'] },
})

export const getWikiRestApiContentIdStateAvailableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AvailableContentStatesSchema['~standard'] },
})

export const postWikiRestApiContentIdVersionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VersionRestoreSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const deleteWikiRestApiContentIdVersionVersionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWikiRestApiContentStatesHandler = defineHandler({
  response: { '~standard': type(ContentStateSchema).array()['~standard'] },
})

export const postWikiRestApiContentbodyConvertAsyncToHandler = defineHandler({
  param: { '~standard': type({ to: "'export_view'" })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'spaceKeyContext?': 'string',
      'contentIdContext?': 'string',
      'allowCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'embeddedContentRender?': "'current' | 'version-at-save'",
    })['~standard'],
  },
  json: { '~standard': ContentBodyCreateSchema['~standard'] },
  response: { '~standard': AsyncIdSchema['~standard'] },
})

export const getWikiRestApiContentbodyConvertAsyncIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AsyncContentBodySchema['~standard'] },
})

export const getWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AsyncContentBodyArraySchema['~standard'] },
})

export const postWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  json: { '~standard': BulkContentBodyConversionInputSchema['~standard'] },
  response: { '~standard': AsyncIdArraySchema['~standard'] },
})

export const getWikiRestApiLabelHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      'type?': "'page' | 'blogpost' | 'attachment' | 'page_template'",
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LabelDetailsSchema['~standard'] },
})

export const getWikiRestApiGroupHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'accessType?': "'user' | 'admin' | 'site-admin'",
    })['~standard'],
  },
  response: { '~standard': GroupArrayWithLinksSchema['~standard'] },
})

export const postWikiRestApiGroupHandler = defineHandler({
  json: { '~standard': GroupNameSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getWikiRestApiGroupByIdHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteWikiRestApiGroupByIdHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getWikiRestApiGroupPickerHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'shouldReturnTotalSize?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': GroupArrayWithLinksSchema['~standard'] },
})

export const getWikiRestApiGroupGroupIdMembersByGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'shouldReturnTotalSize?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': UserArraySchema['~standard'] },
})

export const postWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: { '~standard': type({ groupId: 'string' })['~standard'] },
  json: { '~standard': AccountIdSchema['~standard'] },
})

export const deleteWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: {
    '~standard': type({
      groupId: 'string',
      accountId: 'string',
      'key?': 'string',
      'username?': 'string',
    })['~standard'],
  },
})

export const getWikiRestApiLongtaskHandler = defineHandler({
  query: {
    '~standard': type({
      'key?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': LongTaskStatusArraySchema['~standard'] },
})

export const getWikiRestApiLongtaskIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LongTaskStatusWithLinksSchema['~standard'] },
})

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
      })['~standard'],
    },
    query: {
      '~standard': type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'relationData' | 'source' | 'target'").array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      })['~standard'],
    },
    response: { '~standard': RelationArraySchema['~standard'] },
  })

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'relationData' | 'source' | 'target'").array(),
        ),
      })['~standard'],
    },
    response: { '~standard': RelationSchema['~standard'] },
  })

export const putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': RelationSchema['~standard'] },
  })

export const deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
  })

export const getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'relationData' | 'source' | 'target'").array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      })['~standard'],
    },
    response: { '~standard': RelationArraySchema['~standard'] },
  })

export const getWikiRestApiSearchHandler = defineHandler({
  query: {
    '~standard': type({
      cql: 'string',
      'cqlcontext?': 'string',
      'cursor?': 'string',
      'next?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prev?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'includeArchivedSpaces?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'excludeCurrentSpaces?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'excerpt?': "'highlight' | 'indexed' | 'none' | 'highlight_unescaped' | 'indexed_unescaped'",
      'sitePermissionTypeFilter?': "'all' | 'externalCollaborator' | 'none'",
      '_?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SearchPageResponseSearchResultSchema['~standard'] },
})

export const getWikiRestApiSearchUserHandler = defineHandler({
  query: {
    '~standard': type({
      cql: 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sitePermissionTypeFilter?': "'all' | 'externalCollaborator' | 'none'",
    })['~standard'],
  },
  response: { '~standard': SearchPageResponseSearchResultSchema['~standard'] },
})

export const getWikiRestApiSettingsLookandfeelHandler = defineHandler({
  query: { '~standard': type({ 'spaceKey?': 'string' })['~standard'] },
  response: { '~standard': LookAndFeelSettingsSchema['~standard'] },
})

export const putWikiRestApiSettingsLookandfeelHandler = defineHandler({
  json: { '~standard': LookAndFeelSelectionSchema['~standard'] },
  response: { '~standard': LookAndFeelSelectionSchema['~standard'] },
})

export const postWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: { '~standard': type({ 'spaceKey?': 'string' })['~standard'] },
  json: { '~standard': LookAndFeelSchema['~standard'] },
  response: { '~standard': LookAndFeelWithLinksSchema['~standard'] },
})

export const deleteWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: { '~standard': type({ 'spaceKey?': 'string' })['~standard'] },
})

export const getWikiRestApiSettingsSystemInfoHandler = defineHandler({
  response: { '~standard': SystemInfoEntitySchema['~standard'] },
})

export const getWikiRestApiSettingsThemeHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ThemeArraySchema['~standard'] },
})

export const getWikiRestApiSettingsThemeSelectedHandler = defineHandler({
  response: { '~standard': ThemeSchema['~standard'] },
})

export const getWikiRestApiSettingsThemeThemeKeyHandler = defineHandler({
  param: { '~standard': type({ themeKey: 'string' })['~standard'] },
  response: { '~standard': ThemeSchema['~standard'] },
})

export const postWikiRestApiSpaceHandler = defineHandler({
  json: { '~standard': SpaceCreateSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const postWikiRestApiSpacePrivateHandler = defineHandler({
  json: { '~standard': SpaceCreateSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const putWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  json: { '~standard': SpaceUpdateSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const deleteWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  response: { '~standard': LongTaskSchema['~standard'] },
})

export const postWikiRestApiSpaceSpaceKeyPermissionHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  json: { '~standard': SpacePermissionRequestSchema['~standard'] },
  response: { '~standard': SpacePermissionV2Schema['~standard'] },
})

export const postWikiRestApiSpaceSpaceKeyPermissionCustomContentHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  json: { '~standard': SpacePermissionCustomContentSchema['~standard'] },
})

export const deleteWikiRestApiSpaceSpaceKeyPermissionIdHandler = defineHandler({
  param: {
    '~standard': type({
      spaceKey: 'string',
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  response: { '~standard': SpaceSettingsSchema['~standard'] },
})

export const putWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  json: { '~standard': SpaceSettingsUpdateSchema['~standard'] },
  response: { '~standard': SpaceSettingsSchema['~standard'] },
})

export const getWikiRestApiSpaceSpaceKeyStateHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  response: {
    '~standard': type(ContentStateSchema)
      .array()
      .describe('Space suggested content states that users can choose from')['~standard'],
  },
})

export const getWikiRestApiSpaceSpaceKeyStateSettingsHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  response: { '~standard': ContentStateSettingsSchema['~standard'] },
})

export const getWikiRestApiSpaceSpaceKeyStateContentHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'state-id': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ContentArraySchema['~standard'] },
})

export const getWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  response: { '~standard': ThemeSchema['~standard'] },
})

export const putWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  json: { '~standard': ThemeUpdateSchema['~standard'] },
  response: { '~standard': ThemeSchema['~standard'] },
})

export const deleteWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
})

export const getWikiRestApiSpaceSpaceKeyWatchHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'start?': 'string', 'limit?': 'string' })['~standard'] },
  response: { '~standard': SpaceWatchArraySchema['~standard'] },
})

export const getWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'prefix?': "'global' | 'my' | 'team'",
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': LabelArraySchema['~standard'] },
})

export const postWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  json: { '~standard': type(LabelCreateSchema).array()['~standard'] },
  response: { '~standard': LabelArraySchema['~standard'] },
})

export const deleteWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: { '~standard': type({ name: 'string', 'prefix?': 'string' })['~standard'] },
})

export const putWikiRestApiTemplateHandler = defineHandler({
  json: { '~standard': ContentTemplateUpdateSchema['~standard'] },
  response: { '~standard': ContentTemplateSchema['~standard'] },
})

export const postWikiRestApiTemplateHandler = defineHandler({
  json: { '~standard': ContentTemplateCreateSchema['~standard'] },
  response: { '~standard': ContentTemplateSchema['~standard'] },
})

export const getWikiRestApiTemplateBlueprintHandler = defineHandler({
  query: {
    '~standard': type({
      'spaceKey?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'body' | 'body.storage'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BlueprintTemplateArraySchema['~standard'] },
})

export const getWikiRestApiTemplatePageHandler = defineHandler({
  query: {
    '~standard': type({
      'spaceKey?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'body' | 'body.storage'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ContentTemplateArraySchema['~standard'] },
})

export const getWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: { '~standard': type({ contentTemplateId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'body' | 'body.storage'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ContentTemplateSchema['~standard'] },
})

export const deleteWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: { '~standard': type({ contentTemplateId: 'string' })['~standard'] },
})

export const getWikiRestApiUserHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getWikiRestApiUserAnonymousHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'operations'[]"),
    })['~standard'],
  },
  response: { '~standard': UserAnonymousSchema['~standard'] },
})

export const getWikiRestApiUserCurrentHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getWikiRestApiUserMemberofHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': GroupArrayWithLinksSchema['~standard'] },
})

export const getWikiRestApiUserBulkHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BulkUserLookupArraySchema['~standard'] },
})

export const getWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': UserWatchSchema['~standard'] },
})

export const postWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
})

export const deleteWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-atlassian-token': 'string' })['~standard'] },
})

export const getWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: { '~standard': type({ labelName: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': UserWatchSchema['~standard'] },
})

export const postWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: { '~standard': type({ labelName: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-atlassian-token': 'string' })['~standard'] },
})

export const deleteWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: { '~standard': type({ labelName: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
})

export const getWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': UserWatchSchema['~standard'] },
})

export const postWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-atlassian-token': 'string' })['~standard'] },
})

export const deleteWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: { '~standard': type({ spaceKey: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })[
      '~standard'
    ],
  },
})

export const getWikiRestApiUserEmailHandler = defineHandler({
  query: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': AccountIdEmailRecordSchema['~standard'] },
})

export const getWikiRestApiUserEmailBulkHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AccountIdEmailRecordArraySchema['~standard'] },
})

export const getWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const postWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const deleteWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: {
    '~standard': type({
      moduleKey: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getWikiRestApiAnalyticsContentContentIdViewsHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  query: { '~standard': type({ 'fromDate?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': type('number.integer').describe('The content ID.'),
      'count?': type('number.integer').describe('The total number of views for the content.'),
    })['~standard'],
  },
})

export const getWikiRestApiAnalyticsContentContentIdViewersHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  query: { '~standard': type({ 'fromDate?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': type('number.integer').describe('The content ID.'),
      'count?': type('number.integer').describe(
        'The total number of distinct viewers for the content.',
      ),
    })['~standard'],
  },
})

export const getWikiRestApiUserUserIdPropertyHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 25',
        ),
    })['~standard'],
  },
  response: { '~standard': UserPropertyKeyArraySchema['~standard'] },
})

export const getWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })[
      '~standard'
    ],
  },
  response: { '~standard': UserPropertySchema['~standard'] },
})

export const putWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })[
      '~standard'
    ],
  },
  json: { '~standard': UserPropertyUpdateSchema['~standard'] },
})

export const postWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })[
      '~standard'
    ],
  },
  json: { '~standard': UserPropertyCreateSchema['~standard'] },
})

export const deleteWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })[
      '~standard'
    ],
  },
})
