import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountIdSchema = v.object({ accountId: v.string() })

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountIdEmailRecordSchema = v.object({ accountId: v.string(), email: v.string() })

export type AccountIdEmailRecord = v.InferOutput<typeof AccountIdEmailRecordSchema>

export const AccountIdEmailRecordArraySchema = v.array(AccountIdEmailRecordSchema)

export type AccountIdEmailRecordArray = v.InferOutput<typeof AccountIdEmailRecordArraySchema>

export const AffectedObjectSchema = v.object({ name: v.string(), objectType: v.string() })

export type AffectedObject = v.InferOutput<typeof AffectedObjectSchema>

export const AsyncIdSchema = v.object({ asyncId: v.string() })

export type AsyncId = v.InferOutput<typeof AsyncIdSchema>

export const AsyncIdArraySchema = v.array(AsyncIdSchema)

export type AsyncIdArray = v.InferOutput<typeof AsyncIdArraySchema>

export const AttachmentUpdateSchema = v.object({
  version: v.pipe(
    v.object({
      number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version number.'),
      ),
    }),
    v.description(
      'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
    ),
  ),
  id: v.pipe(v.string(), v.description('The ID of the attachment to be updated.')),
  type: v.pipe(v.literal('attachment'), v.description('Set this to `attachment`.')),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The updated name of the attachment.'),
    ),
  ),
  metadata: v.optional(
    v.partial(
      v.object({
        mediaType: v.pipe(
          v.string(),
          v.description("The media type of the attachment, e.g. 'img/jpg'."),
        ),
        comment: v.pipe(v.string(), v.description('The comment for this update.')),
      }),
    ),
  ),
  container: v.optional(
    v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description('The `id` of the parent content.')),
        type: v.pipe(
          v.string(),
          v.description(
            'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
          ),
        ),
      }),
      v.description('The new content to attach the attachment to.'),
    ),
  ),
})

export type AttachmentUpdate = v.InferOutput<typeof AttachmentUpdateSchema>

export const OperationCheckResultSchema = v.pipe(
  v.object({
    operation: v.pipe(
      v.picklist([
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
      ]),
      v.description('The operation itself.'),
    ),
    targetType: v.pipe(
      v.string(),
      v.description(
        'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
      ),
    ),
  }),
  v.description('An operation and the target entity that it applies to, e.g. create page.'),
)

export type OperationCheckResult = v.InferOutput<typeof OperationCheckResultSchema>

export const GenericUserNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
)

export type GenericUserName = v.InferOutput<typeof GenericUserNameSchema>

export const GenericUserKeySchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
)

export type GenericUserKey = v.InferOutput<typeof GenericUserKeySchema>

export const GenericAccountIdSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
  ),
)

export type GenericAccountId = v.InferOutput<typeof GenericAccountIdSchema>

export const ChangedValueSchema = v.object({
  name: v.string(),
  oldValue: v.string(),
  hiddenOldValue: v.optional(v.string()),
  newValue: v.string(),
  hiddenNewValue: v.optional(v.string()),
})

export type ChangedValue = v.InferOutput<typeof ChangedValueSchema>

export const AuditRecordSchema = v.object({
  author: v.object({
    type: v.optional(v.literal('user'), 'user'),
    displayName: v.string(),
    operations: v.optional(v.nullable(v.array(OperationCheckResultSchema))),
    username: v.optional(GenericUserNameSchema),
    userKey: v.optional(GenericUserKeySchema),
    accountId: v.optional(GenericAccountIdSchema),
    accountType: v.optional(v.string()),
    externalCollaborator: v.optional(
      v.pipe(v.boolean(), v.description('This is deprecated. Use `isGuest` instead.')),
    ),
    isExternalCollaborator: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
        ),
      ),
    ),
    isGuest: v.optional(v.pipe(v.boolean(), v.description('Whether the user is a guest user'))),
    publicName: v.optional(
      v.pipe(
        v.string(),
        v.description('The public name or nickname of the user. Will always contain a value.'),
      ),
    ),
  }),
  remoteAddress: v.string(),
  creationDate: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The creation date-time of the audit record, as a timestamp.'),
  ),
  summary: v.string(),
  description: v.string(),
  category: v.string(),
  sysAdmin: v.boolean(),
  superAdmin: v.optional(v.boolean()),
  affectedObject: AffectedObjectSchema,
  changedValues: v.array(ChangedValueSchema),
  associatedObjects: v.array(AffectedObjectSchema),
})

export type AuditRecord = v.InferOutput<typeof AuditRecordSchema>

export const GenericLinksSchema = v.record(v.string(), v.union([v.any(), v.string()]))

export type GenericLinks = v.InferOutput<typeof GenericLinksSchema>

export const AuditRecordArraySchema = v.object({
  results: v.array(AuditRecordSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type AuditRecordArray = v.InferOutput<typeof AuditRecordArraySchema>

export const AuditRecordCreateSchema = v.object({
  author: v.optional(
    v.pipe(
      v.object({
        type: v.pipe(v.optional(v.literal('user'), 'user'), v.description("Set to 'user'.")),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name that is displayed on the audit log in the Confluence UI.'),
          ),
        ),
        operations: v.optional(
          v.pipe(v.array(OperationCheckResultSchema), v.description('Always defaults to null.')),
        ),
        username: v.optional(GenericUserNameSchema),
        userKey: v.optional(GenericUserKeySchema),
      }),
      v.description(
        "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
      ),
    ),
  ),
  remoteAddress: v.pipe(
    v.string(),
    v.description('The IP address of the computer where the event was initiated from.'),
  ),
  creationDate: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
      ),
    ),
  ),
  summary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
      ),
    ),
  ),
  category: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
      ),
    ),
  ),
  sysAdmin: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Indicates whether the event was actioned by a system administrator.'),
  ),
  affectedObject: v.optional(AffectedObjectSchema),
  changedValues: v.optional(
    v.pipe(
      v.array(ChangedValueSchema),
      v.description('The values that were changed in the event.'),
    ),
  ),
  associatedObjects: v.optional(
    v.pipe(
      v.array(AffectedObjectSchema),
      v.description(
        'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
      ),
    ),
  ),
})

export type AuditRecordCreate = v.InferOutput<typeof AuditRecordCreateSchema>

export const ContentStateSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('identifier of content state. If 0, 1, or 2, this is a default space state'),
  ),
  name: v.pipe(v.string(), v.description('name of content state.')),
  color: v.pipe(v.string(), v.description('hex string representing color of state')),
})

export type ContentState = v.InferOutput<typeof ContentStateSchema>

export const AvailableContentStatesSchema = v.object({
  spaceContentStates: v.pipe(
    v.array(ContentStateSchema),
    v.description(
      'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
    ),
  ),
  customContentStates: v.pipe(
    v.array(ContentStateSchema),
    v.description(
      'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
    ),
  ),
})

export type AvailableContentStates = v.InferOutput<typeof AvailableContentStatesSchema>

export const LabelSchema = v.object({
  prefix: v.string(),
  name: v.string(),
  id: v.string(),
  label: v.string(),
})

export type Label = v.InferOutput<typeof LabelSchema>

export const EmbeddableSchema = v.any()

export type Embeddable = v.InferOutput<typeof EmbeddableSchema>

export const EmbeddedContentSchema = v.partial(
  v.looseObject({
    entityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    entityType: v.string(),
    entity: EmbeddableSchema,
  }),
)

export type EmbeddedContent = v.InferOutput<typeof EmbeddedContentSchema>

export const SuperBatchWebResourcesSchema = v.partial(
  v.object({
    uris: v.partial(
      v.object({
        all: v.union([v.array(v.string()), v.string()]),
        css: v.union([v.array(v.string()), v.string()]),
        js: v.union([v.array(v.string()), v.string()]),
      }),
    ),
    tags: v.partial(
      v.object({ all: v.string(), css: v.string(), data: v.string(), js: v.string() }),
    ),
    metatags: v.string(),
    _expandable: v.any(),
  }),
)

export type SuperBatchWebResources = v.InferOutput<typeof SuperBatchWebResourcesSchema>

export const WebResourceDependenciesSchema = v.partial(
  v.object({
    _expandable: v.partial(v.looseObject({ uris: v.union([v.string(), v.any()]) })),
    keys: v.array(v.string()),
    contexts: v.array(v.string()),
    uris: v.partial(
      v.object({
        all: v.union([v.array(v.string()), v.string()]),
        css: v.union([v.array(v.string()), v.string()]),
        js: v.union([v.array(v.string()), v.string()]),
        _expandable: v.partial(
          v.looseObject({
            css: v.union([v.array(v.string()), v.string()]),
            js: v.union([v.array(v.string()), v.string()]),
          }),
        ),
      }),
    ),
    tags: v.partial(
      v.object({
        all: v.string(),
        css: v.string(),
        data: v.string(),
        js: v.string(),
        _expandable: v.any(),
      }),
    ),
    superbatch: SuperBatchWebResourcesSchema,
  }),
)

export type WebResourceDependencies = v.InferOutput<typeof WebResourceDependenciesSchema>

export const ContentBodySchema = v.object({
  value: v.string(),
  representation: v.picklist([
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
  ]),
  embeddedContent: v.optional(v.array(EmbeddedContentSchema)),
  webresource: v.optional(WebResourceDependenciesSchema),
  mediaToken: v.optional(
    v.partial(
      v.object({
        collectionIds: v.array(v.string()),
        contentId: v.string(),
        expiryDateTime: v.string(),
        fileIds: v.array(v.string()),
        token: v.string(),
      }),
    ),
  ),
  _expandable: v.optional(
    v.partial(
      v.object({
        content: v.string(),
        embeddedContent: v.string(),
        webresource: v.string(),
        mediaToken: v.string(),
      }),
    ),
  ),
  _links: v.optional(GenericLinksSchema),
})

export type ContentBody = v.InferOutput<typeof ContentBodySchema>

export const ContentTemplateBodySchema = v.pipe(
  v.partial(
    v.object({
      view: ContentBodySchema,
      export_view: ContentBodySchema,
      styled_view: ContentBodySchema,
      storage: ContentBodySchema,
      editor: ContentBodySchema,
      editor2: ContentBodySchema,
      wiki: ContentBodySchema,
      atlas_doc_format: ContentBodySchema,
      anonymous_export_view: ContentBodySchema,
    }),
  ),
  v.description(
    'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  ),
)

export type ContentTemplateBody = v.InferOutput<typeof ContentTemplateBodySchema>

export const BlueprintTemplateSchema = v.object({
  templateId: v.string(),
  originalTemplate: v.object({ pluginKey: v.string(), moduleKey: v.string() }),
  referencingBlueprint: v.string(),
  name: v.string(),
  description: v.string(),
  space: v.optional(v.any()),
  labels: v.array(LabelSchema),
  templateType: v.string(),
  editorVersion: v.optional(v.string()),
  body: v.optional(ContentTemplateBodySchema),
  _expandable: v.optional(v.partial(v.object({ body: v.string() }))),
  _links: GenericLinksSchema,
})

export type BlueprintTemplate = v.InferOutput<typeof BlueprintTemplateSchema>

export const BlueprintTemplateArraySchema = v.object({
  results: v.array(BlueprintTemplateSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type BlueprintTemplateArray = v.InferOutput<typeof BlueprintTemplateArraySchema>

export const ButtonLookAndFeelSchema = v.nullable(
  v.object({ backgroundColor: v.string(), color: v.string() }),
)

export type ButtonLookAndFeel = v.InferOutput<typeof ButtonLookAndFeelSchema>

export const BreadcrumbSchema = v.object({
  label: v.string(),
  url: v.string(),
  separator: v.string(),
})

export type Breadcrumb = v.InferOutput<typeof BreadcrumbSchema>

export const ConnectModuleSchema = v.pipe(
  v.object({}),
  v.description(
    'A [Connect module](https://developer.atlassian.com/cloud/confluence/modules/admin-page/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
  ),
  v.metadata({
    examples: [
      {
        key: 'my-webitem',
        location: 'system.admin/globalsettings',
        url: '/my-web-item',
        name: { value: 'My Web Item' },
      },
    ],
  }),
)

export type ConnectModule = v.InferOutput<typeof ConnectModuleSchema>

export const ConnectModulesSchema = v.pipe(
  v.object({
    modules: v.pipe(
      v.array(ConnectModuleSchema),
      v.description(
        'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type ConnectModules = v.InferOutput<typeof ConnectModulesSchema>

export const ContainerSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
  ),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainerLookAndFeelSchema = v.nullable(
  v.object({
    background: v.string(),
    backgroundAttachment: v.optional(v.nullable(v.string())),
    backgroundBlendMode: v.optional(v.nullable(v.string())),
    backgroundClip: v.optional(v.nullable(v.string())),
    backgroundColor: v.nullable(v.string()),
    backgroundImage: v.nullable(v.string()),
    backgroundOrigin: v.optional(v.nullable(v.string())),
    backgroundPosition: v.optional(v.nullable(v.string())),
    backgroundRepeat: v.optional(v.nullable(v.string())),
    backgroundSize: v.nullable(v.string()),
    padding: v.string(),
    borderRadius: v.string(),
  }),
)

export type ContainerLookAndFeel = v.InferOutput<typeof ContainerLookAndFeelSchema>

export const ContainerSummarySchema = v.object({ title: v.string(), displayUrl: v.string() })

export type ContainerSummary = v.InferOutput<typeof ContainerSummarySchema>

export const IconSchema = v.pipe(
  v.nullable(
    v.object({
      path: v.string(),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isDefault: v.boolean(),
    }),
  ),
  v.description(
    "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
  ),
)

export type Icon = v.InferOutput<typeof IconSchema>

export const UserDetailsSchema = v.partial(
  v.object({
    business: v.partial(
      v.object({
        position: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
        department: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
        location: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
      }),
    ),
    personal: v.partial(
      v.object({
        phone: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
        im: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
        website: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description(
            'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
          ),
        ),
      }),
    ),
  }),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const SpaceDescriptionSchema = v.looseObject({
  value: v.string(),
  representation: v.picklist(['plain', 'view']),
  embeddedContent: v.array(v.partial(v.object({}))),
})

export type SpaceDescription = v.InferOutput<typeof SpaceDescriptionSchema>

export const ContentChildTypeSchema = v.pipe(
  v.partial(
    v.looseObject({
      attachment: v.object({ value: v.boolean(), _links: GenericLinksSchema }),
      comment: v.object({ value: v.boolean(), _links: GenericLinksSchema }),
      page: v.object({ value: v.boolean(), _links: GenericLinksSchema }),
      _expandable: v.partial(
        v.object({
          all: v.string(),
          attachment: v.string(),
          comment: v.string(),
          page: v.string(),
          whiteboard: v.string(),
          database: v.string(),
          embed: v.string(),
          folder: v.string(),
        }),
      ),
    }),
  ),
  v.description(
    "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
  ),
)

export type ContentChildType = v.InferOutput<typeof ContentChildTypeSchema>

export const GroupSchema = v.object({
  type: v.optional(v.literal('group'), 'group'),
  name: v.string(),
  id: v.string(),
  usageType: v.pipe(
    v.optional(v.picklist(['USERBASE_GROUP', 'TEAM_COLLABORATION']), 'USERBASE_GROUP'),
    v.description(
      'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
    ),
  ),
  managedBy: v.pipe(
    v.optional(v.picklist(['ADMINS', 'EXTERNAL', 'TEAM_MEMBERS', 'OPEN']), 'ADMINS'),
    v.description(
      'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
    ),
  ),
  _links: v.optional(GenericLinksSchema),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupArraySchema = v.object({
  results: v.array(GroupSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type GroupArray = v.InferOutput<typeof GroupArraySchema>

export const LabelArraySchema = v.object({
  results: v.array(LabelSchema),
  start: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  limit: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: v.optional(GenericLinksSchema),
})

export type LabelArray = v.InferOutput<typeof LabelArraySchema>

export const SpaceSettingsSchema = v.nullable(
  v.object({
    routeOverrideEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
      ),
    ),
    editor: v.optional(v.object({ page: v.string(), blogpost: v.string(), default: v.string() })),
    contentMode: v.optional(
      v.pipe(
        v.nullable(v.picklist(['standard', 'compact'])),
        v.description(
          'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
        ),
      ),
    ),
    spaceKey: v.optional(v.string()),
    _links: GenericLinksSchema,
  }),
)

export type SpaceSettings = v.InferOutput<typeof SpaceSettingsSchema>

export const ThemeSchema = v.object({
  themeKey: v.string(),
  name: v.optional(v.string()),
  description: v.optional(v.string()),
  icon: v.optional(IconSchema),
  _links: v.optional(GenericLinksSchema),
})

export type Theme = v.InferOutput<typeof ThemeSchema>

export const MenusLookAndFeelSchema = v.object({
  hoverOrFocus: v.object({ backgroundColor: v.string() }),
  color: v.string(),
})

export type MenusLookAndFeel = v.InferOutput<typeof MenusLookAndFeelSchema>

export const NavigationLookAndFeelSchema = v.nullable(
  v.object({
    color: v.string(),
    highlightColor: v.optional(v.nullable(v.string())),
    hoverOrFocus: v.object({ backgroundColor: v.string(), color: v.string() }),
  }),
)

export type NavigationLookAndFeel = v.InferOutput<typeof NavigationLookAndFeelSchema>

export const SearchFieldLookAndFeelSchema = v.nullable(
  v.object({ backgroundColor: v.string(), color: v.string() }),
)

export type SearchFieldLookAndFeel = v.InferOutput<typeof SearchFieldLookAndFeelSchema>

export const HeaderLookAndFeelSchema = v.object({
  backgroundColor: v.string(),
  button: ButtonLookAndFeelSchema,
  primaryNavigation: NavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema,
  search: SearchFieldLookAndFeelSchema,
})

export type HeaderLookAndFeel = v.InferOutput<typeof HeaderLookAndFeelSchema>

export const TopNavigationLookAndFeelSchema = v.object({
  color: v.optional(v.nullable(v.string())),
  highlightColor: v.string(),
  hoverOrFocus: v.optional(v.partial(v.object({ backgroundColor: v.string(), color: v.string() }))),
})

export type TopNavigationLookAndFeel = v.InferOutput<typeof TopNavigationLookAndFeelSchema>

export const HorizontalHeaderLookAndFeelSchema = v.object({
  backgroundColor: v.string(),
  button: v.optional(ButtonLookAndFeelSchema),
  primaryNavigation: TopNavigationLookAndFeelSchema,
  secondaryNavigation: v.optional(NavigationLookAndFeelSchema),
  search: v.optional(SearchFieldLookAndFeelSchema),
})

export type HorizontalHeaderLookAndFeel = v.InferOutput<typeof HorizontalHeaderLookAndFeelSchema>

export const ScreenLookAndFeelSchema = v.object({
  background: v.string(),
  backgroundAttachment: v.optional(v.nullable(v.string())),
  backgroundBlendMode: v.optional(v.nullable(v.string())),
  backgroundClip: v.optional(v.nullable(v.string())),
  backgroundColor: v.optional(v.nullable(v.string())),
  backgroundImage: v.optional(v.nullable(v.string())),
  backgroundOrigin: v.optional(v.nullable(v.string())),
  backgroundPosition: v.optional(v.nullable(v.string())),
  backgroundRepeat: v.optional(v.nullable(v.string())),
  backgroundSize: v.optional(v.nullable(v.string())),
  layer: v.optional(v.nullable(v.partial(v.object({ width: v.string(), height: v.string() })))),
  gutterTop: v.optional(v.nullable(v.string())),
  gutterRight: v.optional(v.nullable(v.string())),
  gutterBottom: v.optional(v.nullable(v.string())),
  gutterLeft: v.optional(v.nullable(v.string())),
})

export type ScreenLookAndFeel = v.InferOutput<typeof ScreenLookAndFeelSchema>

export const ContentLookAndFeelSchema = v.partial(
  v.object({
    screen: ScreenLookAndFeelSchema,
    container: ContainerLookAndFeelSchema,
    header: ContainerLookAndFeelSchema,
    body: ContainerLookAndFeelSchema,
  }),
)

export type ContentLookAndFeel = v.InferOutput<typeof ContentLookAndFeelSchema>

export const LookAndFeelSchema = v.object({
  headings: v.object({ color: v.string() }),
  links: v.object({ color: v.string() }),
  menus: MenusLookAndFeelSchema,
  header: HeaderLookAndFeelSchema,
  horizontalHeader: v.optional(HorizontalHeaderLookAndFeelSchema),
  content: ContentLookAndFeelSchema,
  bordersAndDividers: v.object({ color: v.string() }),
  spaceReference: v.optional(v.nullable(v.object({}))),
})

export type LookAndFeel = v.InferOutput<typeof LookAndFeelSchema>

type VersionType = {
  by?: v.InferOutput<typeof UserSchema> | undefined
  when: string | null
  friendlyWhen?: (string | null) | undefined
  message?: (string | null) | undefined
  number: number
  minorEdit: boolean
  content?: v.InferOutput<typeof ContentSchema> | undefined
  collaborators?: v.InferOutput<typeof UsersUserKeysSchema> | undefined
  _expandable?: { content?: string | undefined; collaborators?: string | undefined } | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
  contentTypeModified?: boolean | undefined
  confRev?: (string | null) | undefined
  syncRev?: (string | null) | undefined
  syncRevSource?: (string | null) | undefined
} | null

export const VersionSchema: v.GenericSchema<VersionType> = v.nullable(
  v.looseObject({
    by: v.optional(v.lazy(() => UserSchema)),
    when: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    friendlyWhen: v.optional(v.nullable(v.string())),
    message: v.optional(v.nullable(v.string())),
    number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Set this to the current version number incremented by one'),
    ),
    minorEdit: v.pipe(
      v.boolean(),
      v.description(
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      ),
    ),
    content: v.optional(v.lazy(() => ContentSchema)),
    collaborators: v.optional(v.lazy(() => UsersUserKeysSchema)),
    _expandable: v.optional(
      v.partial(v.object({ content: v.string(), collaborators: v.string() })),
    ),
    _links: v.optional(GenericLinksSchema),
    contentTypeModified: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if content type is modifed in this version (e.g. page to blog)'),
      ),
    ),
    confRev: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The revision id provided by confluence to be used as a revision in Synchrony',
        ),
      ),
    ),
    syncRev: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The revision id provided by Synchrony')),
    ),
    syncRevSource: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Source of the synchrony revision')),
    ),
  }),
)

export type Version = v.InferOutput<typeof VersionSchema>

type UserType = {
  type: 'known' | 'unknown' | 'anonymous' | 'user'
  username?: v.InferOutput<typeof GenericUserNameSchema> | undefined
  userKey?: v.InferOutput<typeof GenericUserKeySchema> | undefined
  accountId?: v.InferOutput<typeof GenericAccountIdSchema> | undefined
  accountType?: 'atlassian' | 'app' | '' | undefined
  email?: (string | null) | undefined
  publicName?: string | undefined
  profilePicture?: v.InferOutput<typeof IconSchema> | undefined
  displayName?: (string | null) | undefined
  timeZone?: (string | null) | undefined
  externalCollaborator?: boolean | undefined
  isExternalCollaborator?: boolean | undefined
  isGuest?: boolean | undefined
  operations?: (v.InferOutput<typeof OperationCheckResultSchema>[] | null) | undefined
  details?: v.InferOutput<typeof UserDetailsSchema> | undefined
  personalSpace?: v.InferOutput<typeof SpaceSchema> | undefined
  _expandable?:
    | {
        operations?: string | undefined
        details?: string | undefined
        personalSpace?: string | undefined
      }
    | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
} | null

export const UserSchema: v.GenericSchema<UserType> = v.nullable(
  v.looseObject({
    type: v.picklist(['known', 'unknown', 'anonymous', 'user']),
    username: v.optional(GenericUserNameSchema),
    userKey: v.optional(GenericUserKeySchema),
    accountId: v.optional(GenericAccountIdSchema),
    accountType: v.optional(
      v.pipe(
        v.picklist(['atlassian', 'app', '']),
        v.description(
          'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
        ),
      ),
    ),
    publicName: v.optional(
      v.pipe(
        v.string(),
        v.description('The public name or nickname of the user. Will always contain a value.'),
      ),
    ),
    profilePicture: v.optional(IconSchema),
    displayName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
        ),
      ),
    ),
    timeZone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "This displays user time zone. Depending on the user's privacy setting, this may return null.",
        ),
      ),
    ),
    externalCollaborator: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
        ),
      ),
    ),
    isExternalCollaborator: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
        ),
      ),
    ),
    isGuest: v.optional(v.pipe(v.boolean(), v.description('Whether the user is a guest user'))),
    operations: v.optional(v.nullable(v.array(OperationCheckResultSchema))),
    details: v.optional(UserDetailsSchema),
    personalSpace: v.optional(v.lazy(() => SpaceSchema)),
    _expandable: v.optional(
      v.partial(
        v.object({ operations: v.string(), details: v.string(), personalSpace: v.string() }),
      ),
    ),
    _links: v.optional(GenericLinksSchema),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

type SpaceType = {
  id?: number | undefined
  key: string
  alias?: string | undefined
  name: string
  icon?: v.InferOutput<typeof IconSchema> | undefined
  description?:
    | {
        plain?: v.InferOutput<typeof SpaceDescriptionSchema> | undefined
        view?: v.InferOutput<typeof SpaceDescriptionSchema> | undefined
        _expandable?: { view?: string | undefined; plain?: string | undefined } | undefined
      }
    | undefined
  homepage?: v.InferOutput<typeof ContentSchema> | undefined
  type: string
  metadata?:
    | {
        labels?: v.InferOutput<typeof LabelArraySchema> | undefined
        _expandable?: { [key: string]: unknown } | undefined
      }
    | undefined
  operations?: v.InferOutput<typeof OperationCheckResultSchema>[] | undefined
  permissions?: v.InferOutput<typeof SpacePermissionSchema>[] | undefined
  status: string
  settings?: v.InferOutput<typeof SpaceSettingsSchema> | undefined
  theme?: v.InferOutput<typeof ThemeSchema> | undefined
  lookAndFeel?: v.InferOutput<typeof LookAndFeelSchema> | undefined
  history?:
    | { createdDate: string; createdBy?: v.InferOutput<typeof UserSchema> | undefined }
    | undefined
  _expandable: {
    settings?: string | undefined
    metadata?: string | undefined
    operations?: string | undefined
    lookAndFeel?: string | undefined
    permissions?: string | undefined
    icon?: string | undefined
    description?: string | undefined
    theme?: string | undefined
    history?: string | undefined
    homepage?: string | undefined
    identifiers?: string | undefined
  }
  _links: v.InferOutput<typeof GenericLinksSchema>
} | null

export const SpaceSchema: v.GenericSchema<SpaceType> = v.nullable(
  v.object({
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    key: v.string(),
    alias: v.optional(v.string()),
    name: v.string(),
    icon: v.optional(IconSchema),
    description: v.optional(
      v.partial(
        v.object({
          plain: SpaceDescriptionSchema,
          view: SpaceDescriptionSchema,
          _expandable: v.partial(v.object({ view: v.string(), plain: v.string() })),
        }),
      ),
    ),
    homepage: v.optional(v.lazy(() => ContentSchema)),
    type: v.string(),
    metadata: v.optional(
      v.partial(v.object({ labels: LabelArraySchema, _expandable: v.object({}) })),
    ),
    operations: v.optional(v.array(OperationCheckResultSchema)),
    permissions: v.optional(v.array(v.lazy(() => SpacePermissionSchema))),
    status: v.string(),
    settings: v.optional(SpaceSettingsSchema),
    theme: v.optional(ThemeSchema),
    lookAndFeel: v.optional(LookAndFeelSchema),
    history: v.optional(
      v.object({
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdBy: v.optional(v.lazy(() => UserSchema)),
      }),
    ),
    _expandable: v.partial(
      v.object({
        settings: v.string(),
        metadata: v.string(),
        operations: v.string(),
        lookAndFeel: v.string(),
        permissions: v.string(),
        icon: v.string(),
        description: v.string(),
        theme: v.string(),
        history: v.string(),
        homepage: v.string(),
        identifiers: v.string(),
      }),
    ),
    _links: GenericLinksSchema,
  }),
)

export type Space = v.InferOutput<typeof SpaceSchema>

type ContentType = {
  id?: string | undefined
  type: string
  status: string
  title?: string | undefined
  space?: v.InferOutput<typeof SpaceSchema> | undefined
  history?: v.InferOutput<typeof ContentHistorySchema> | undefined
  version?: v.InferOutput<typeof VersionSchema> | undefined
  ancestors?: (ContentType[] | null) | undefined
  operations?: v.InferOutput<typeof OperationCheckResultSchema>[] | undefined
  children?: v.InferOutput<typeof ContentChildrenSchema> | undefined
  childTypes?: v.InferOutput<typeof ContentChildTypeSchema> | undefined
  descendants?: v.InferOutput<typeof ContentChildrenSchema> | undefined
  container?: v.InferOutput<typeof ContainerSchema> | undefined
  body?:
    | {
        view?: v.InferOutput<typeof ContentBodySchema> | undefined
        export_view?: v.InferOutput<typeof ContentBodySchema> | undefined
        styled_view?: v.InferOutput<typeof ContentBodySchema> | undefined
        storage?: v.InferOutput<typeof ContentBodySchema> | undefined
        wiki?: v.InferOutput<typeof ContentBodySchema> | undefined
        editor?: v.InferOutput<typeof ContentBodySchema> | undefined
        editor2?: v.InferOutput<typeof ContentBodySchema> | undefined
        anonymous_export_view?: v.InferOutput<typeof ContentBodySchema> | undefined
        atlas_doc_format?: v.InferOutput<typeof ContentBodySchema> | undefined
        dynamic?: v.InferOutput<typeof ContentBodySchema> | undefined
        raw?: v.InferOutput<typeof ContentBodySchema> | undefined
        _expandable?:
          | {
              editor?: string | undefined
              view?: string | undefined
              export_view?: string | undefined
              styled_view?: string | undefined
              storage?: string | undefined
              editor2?: string | undefined
              anonymous_export_view?: string | undefined
              atlas_doc_format?: string | undefined
              wiki?: string | undefined
              dynamic?: string | undefined
              raw?: string | undefined
            }
          | undefined
      }
    | undefined
  restrictions?:
    | {
        read?: v.InferOutput<typeof ContentRestrictionSchema> | undefined
        update?: v.InferOutput<typeof ContentRestrictionSchema> | undefined
        _expandable?: { read?: string | undefined; update?: string | undefined } | undefined
        _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
      }
    | undefined
  metadata?: v.InferOutput<typeof ContentMetadataSchema> | undefined
  macroRenderedOutput?: { [key: string]: { [key: string]: unknown } } | undefined
  extensions?: { [key: string]: unknown } | undefined
  _expandable?:
    | {
        childTypes?: string | undefined
        container?: string | undefined
        metadata?: string | undefined
        operations?: string | undefined
        children?: string | undefined
        restrictions?: string | undefined
        history?: string | undefined
        ancestors?: string | undefined
        body?: string | undefined
        version?: string | undefined
        descendants?: string | undefined
        space?: string | undefined
        extensions?: string | undefined
        schedulePublishDate?: string | undefined
        schedulePublishInfo?: string | undefined
        macroRenderedOutput?: string | undefined
      }
    | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
} | null

export const ContentSchema: v.GenericSchema<ContentType> = v.pipe(
  v.nullable(
    v.looseObject({
      id: v.optional(v.string()),
      type: v.pipe(
        v.string(),
        v.description('Can be "page", "blogpost", "attachment" or "content"'),
      ),
      status: v.string(),
      title: v.optional(v.string()),
      space: v.optional(v.lazy(() => SpaceSchema)),
      history: v.optional(v.lazy(() => ContentHistorySchema)),
      version: v.optional(v.lazy(() => VersionSchema)),
      ancestors: v.optional(v.nullable(v.array(v.lazy(() => ContentSchema)))),
      operations: v.optional(v.array(OperationCheckResultSchema)),
      children: v.optional(v.lazy(() => ContentChildrenSchema)),
      childTypes: v.optional(ContentChildTypeSchema),
      descendants: v.optional(v.lazy(() => ContentChildrenSchema)),
      container: v.optional(ContainerSchema),
      body: v.optional(
        v.partial(
          v.object({
            view: ContentBodySchema,
            export_view: ContentBodySchema,
            styled_view: ContentBodySchema,
            storage: ContentBodySchema,
            wiki: ContentBodySchema,
            editor: ContentBodySchema,
            editor2: ContentBodySchema,
            anonymous_export_view: ContentBodySchema,
            atlas_doc_format: ContentBodySchema,
            dynamic: ContentBodySchema,
            raw: ContentBodySchema,
            _expandable: v.partial(
              v.object({
                editor: v.string(),
                view: v.string(),
                export_view: v.string(),
                styled_view: v.string(),
                storage: v.string(),
                editor2: v.string(),
                anonymous_export_view: v.string(),
                atlas_doc_format: v.string(),
                wiki: v.string(),
                dynamic: v.string(),
                raw: v.string(),
              }),
            ),
          }),
        ),
      ),
      restrictions: v.optional(
        v.partial(
          v.object({
            read: v.lazy(() => ContentRestrictionSchema),
            update: v.lazy(() => ContentRestrictionSchema),
            _expandable: v.partial(v.object({ read: v.string(), update: v.string() })),
            _links: GenericLinksSchema,
          }),
        ),
      ),
      metadata: v.optional(v.lazy(() => ContentMetadataSchema)),
      macroRenderedOutput: v.optional(v.record(v.string(), v.object({}))),
      extensions: v.optional(v.object({})),
      _expandable: v.optional(
        v.partial(
          v.object({
            childTypes: v.string(),
            container: v.string(),
            metadata: v.string(),
            operations: v.string(),
            children: v.string(),
            restrictions: v.string(),
            history: v.string(),
            ancestors: v.string(),
            body: v.string(),
            version: v.string(),
            descendants: v.string(),
            space: v.string(),
            extensions: v.string(),
            schedulePublishDate: v.string(),
            schedulePublishInfo: v.string(),
            macroRenderedOutput: v.string(),
          }),
        ),
      ),
      _links: v.optional(GenericLinksSchema),
    }),
  ),
  v.description('Base object for all content types.'),
)

export type Content = v.InferOutput<typeof ContentSchema>

type ContentHistoryType = {
  latest: boolean
  createdBy?: v.InferOutput<typeof UserSchema> | undefined
  ownedBy?: v.InferOutput<typeof UserSchema> | undefined
  lastOwnedBy?: v.InferOutput<typeof UserSchema> | undefined
  createdDate?: string | undefined
  lastUpdated?: v.InferOutput<typeof VersionSchema> | undefined
  previousVersion?: v.InferOutput<typeof VersionSchema> | undefined
  contributors?: { publishers?: v.InferOutput<typeof UsersUserKeysSchema> | undefined } | undefined
  nextVersion?: v.InferOutput<typeof VersionSchema> | undefined
  _expandable?:
    | {
        lastUpdated?: string | undefined
        previousVersion?: string | undefined
        contributors?: string | undefined
        nextVersion?: string | undefined
        ownedBy?: string | undefined
        lastOwnedBy?: string | undefined
      }
    | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
} | null

export const ContentHistorySchema: v.GenericSchema<ContentHistoryType> = v.nullable(
  v.object({
    latest: v.boolean(),
    createdBy: v.optional(v.lazy(() => UserSchema)),
    ownedBy: v.optional(v.lazy(() => UserSchema)),
    lastOwnedBy: v.optional(v.lazy(() => UserSchema)),
    createdDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastUpdated: v.optional(v.lazy(() => VersionSchema)),
    previousVersion: v.optional(v.lazy(() => VersionSchema)),
    contributors: v.optional(
      v.partial(v.object({ publishers: v.lazy(() => UsersUserKeysSchema) })),
    ),
    nextVersion: v.optional(v.lazy(() => VersionSchema)),
    _expandable: v.optional(
      v.partial(
        v.object({
          lastUpdated: v.string(),
          previousVersion: v.string(),
          contributors: v.string(),
          nextVersion: v.string(),
          ownedBy: v.string(),
          lastOwnedBy: v.string(),
        }),
      ),
    ),
    _links: v.optional(GenericLinksSchema),
  }),
)

export type ContentHistory = v.InferOutput<typeof ContentHistorySchema>

type UsersUserKeysType = {
  users?: v.InferOutput<typeof UserSchema>[] | undefined
  userKeys?: string[] | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
} | null

export const UsersUserKeysSchema: v.GenericSchema<UsersUserKeysType> = v.nullable(
  v.pipe(
    v.looseObject({
      users: v.optional(v.array(v.lazy(() => UserSchema))),
      userKeys: v.optional(v.array(v.string())),
      _links: v.optional(GenericLinksSchema),
    }),
    v.check((input) => ['userAccountIds'].every((key) => key in input)),
  ),
)

export type UsersUserKeys = v.InferOutput<typeof UsersUserKeysSchema>

type ContentChildrenType = {
  attachment?: v.InferOutput<typeof ContentArraySchema> | undefined
  comment?: v.InferOutput<typeof ContentArraySchema> | undefined
  page?: v.InferOutput<typeof ContentArraySchema> | undefined
  whiteboard?: v.InferOutput<typeof ContentArraySchema> | undefined
  database?: v.InferOutput<typeof ContentArraySchema> | undefined
  embed?: v.InferOutput<typeof ContentArraySchema> | undefined
  folder?: v.InferOutput<typeof ContentArraySchema> | undefined
  _expandable?:
    | {
        attachment?: string | undefined
        comment?: string | undefined
        page?: string | undefined
        whiteboard?: string | undefined
        database?: string | undefined
        embed?: string | undefined
        folder?: string | undefined
      }
    | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
}

export const ContentChildrenSchema: v.GenericSchema<ContentChildrenType> = v.partial(
  v.looseObject({
    attachment: v.lazy(() => ContentArraySchema),
    comment: v.lazy(() => ContentArraySchema),
    page: v.lazy(() => ContentArraySchema),
    whiteboard: v.lazy(() => ContentArraySchema),
    database: v.lazy(() => ContentArraySchema),
    embed: v.lazy(() => ContentArraySchema),
    folder: v.lazy(() => ContentArraySchema),
    _expandable: v.partial(
      v.looseObject({
        attachment: v.string(),
        comment: v.string(),
        page: v.string(),
        whiteboard: v.string(),
        database: v.string(),
        embed: v.string(),
        folder: v.string(),
      }),
    ),
    _links: GenericLinksSchema,
  }),
)

export type ContentChildren = v.InferOutput<typeof ContentChildrenSchema>

type ContentArrayType = {
  results: v.InferOutput<typeof ContentSchema>[]
  start?: number | undefined
  limit?: number | undefined
  size: number
  _links: v.InferOutput<typeof GenericLinksSchema>
}

export const ContentArraySchema: v.GenericSchema<ContentArrayType> = v.object({
  results: v.array(v.lazy(() => ContentSchema)),
  start: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  limit: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type ContentArray = v.InferOutput<typeof ContentArraySchema>

type ContentRestrictionType = {
  operation:
    | 'administer'
    | 'copy'
    | 'create'
    | 'delete'
    | 'export'
    | 'move'
    | 'purge'
    | 'purge_version'
    | 'read'
    | 'restore'
    | 'update'
    | 'use'
  restrictions?:
    | {
        user?: v.InferOutput<typeof UserArraySchema> | undefined
        group?: v.InferOutput<typeof GroupArraySchema> | undefined
        _expandable?: { user?: string | undefined; group?: string | undefined } | undefined
      }
    | undefined
  content?: v.InferOutput<typeof ContentSchema> | undefined
  _expandable: { restrictions?: string | undefined; content?: string | undefined }
  _links: v.InferOutput<typeof GenericLinksSchema>
}

export const ContentRestrictionSchema: v.GenericSchema<ContentRestrictionType> = v.object({
  operation: v.picklist([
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
  ]),
  restrictions: v.optional(
    v.partial(
      v.object({
        user: v.lazy(() => UserArraySchema),
        group: GroupArraySchema,
        _expandable: v.partial(v.object({ user: v.string(), group: v.string() })),
      }),
    ),
  ),
  content: v.optional(v.lazy(() => ContentSchema)),
  _expandable: v.partial(v.object({ restrictions: v.string(), content: v.string() })),
  _links: GenericLinksSchema,
})

export type ContentRestriction = v.InferOutput<typeof ContentRestrictionSchema>

type UserArrayType = {
  results: v.InferOutput<typeof UserSchema>[]
  start?: number | undefined
  limit?: number | undefined
  size?: number | undefined
  totalSize?: number | undefined
  _links?: v.InferOutput<typeof GenericLinksSchema> | undefined
}

export const UserArraySchema: v.GenericSchema<UserArrayType> = v.object({
  results: v.array(v.lazy(() => UserSchema)),
  start: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  limit: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  size: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalSize: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      0n,
    ),
    v.description(
      'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
    ),
  ),
  _links: v.optional(GenericLinksSchema),
})

export type UserArray = v.InferOutput<typeof UserArraySchema>

type ContentMetadataType = {
  currentuser?:
    | {
        favourited?:
          | { isFavourite?: boolean | undefined; favouritedDate?: string | undefined }
          | undefined
        lastmodified?:
          | {
              version?: v.InferOutput<typeof VersionSchema> | undefined
              friendlyLastModified?: string | undefined
            }
          | undefined
        lastcontributed?: { status?: string | undefined; when?: string | undefined } | undefined
        viewed?:
          | { lastSeen?: string | undefined; friendlyLastSeen?: string | undefined }
          | undefined
        scheduled?: { [key: string]: unknown } | undefined
        _expandable?:
          | {
              favourited?: string | undefined
              lastmodified?: string | undefined
              lastcontributed?: string | undefined
              viewed?: string | undefined
              scheduled?: string | undefined
            }
          | undefined
      }
    | undefined
  properties?: v.InferOutput<typeof GenericLinksSchema> | undefined
  frontend?: { [key: string]: unknown } | undefined
  labels?:
    | (v.InferOutput<typeof LabelArraySchema> | v.InferOutput<typeof LabelSchema>[])
    | undefined
}

export const ContentMetadataSchema: v.GenericSchema<ContentMetadataType> = v.pipe(
  v.partial(
    v.looseObject({
      currentuser: v.partial(
        v.object({
          favourited: v.partial(
            v.object({
              isFavourite: v.boolean(),
              favouritedDate: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          lastmodified: v.partial(
            v.object({ version: v.lazy(() => VersionSchema), friendlyLastModified: v.string() }),
          ),
          lastcontributed: v.partial(
            v.object({
              status: v.string(),
              when: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          viewed: v.partial(
            v.object({
              lastSeen: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              friendlyLastSeen: v.string(),
            }),
          ),
          scheduled: v.object({}),
          _expandable: v.partial(
            v.object({
              favourited: v.string(),
              lastmodified: v.string(),
              lastcontributed: v.string(),
              viewed: v.string(),
              scheduled: v.string(),
            }),
          ),
        }),
      ),
      properties: GenericLinksSchema,
      frontend: v.any(),
      labels: v.union([LabelArraySchema, v.array(LabelSchema)]),
    }),
  ),
  v.description('Metadata object for page, blogpost, comment content'),
)

export type ContentMetadata = v.InferOutput<typeof ContentMetadataSchema>

type SpacePermissionType = {
  id?: number | undefined
  subjects?:
    | {
        user?:
          | {
              results: v.InferOutput<typeof UserSchema>[]
              size: number
              start?: number | undefined
              limit?: number | undefined
            }
          | undefined
        group?:
          | {
              results: v.InferOutput<typeof GroupSchema>[]
              size: number
              start?: number | undefined
              limit?: number | undefined
            }
          | undefined
        _expandable?: { user?: string | undefined; group?: string | undefined } | undefined
      }
    | undefined
  operation: v.InferOutput<typeof OperationCheckResultSchema>
  anonymousAccess: boolean
  unlicensedAccess: boolean
}

export const SpacePermissionSchema: v.GenericSchema<SpacePermissionType> = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    subjects: v.optional(
      v.pipe(
        v.partial(
          v.object({
            user: v.object({
              results: v.array(v.lazy(() => UserSchema)),
              size: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              start: v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              limit: v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            }),
            group: v.object({
              results: v.array(GroupSchema),
              size: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              start: v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              limit: v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            }),
            _expandable: v.partial(v.object({ user: v.string(), group: v.string() })),
          }),
        ),
        v.description('The users and/or groups that the permission applies to.'),
      ),
    ),
    operation: OperationCheckResultSchema,
    anonymousAccess: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Grant anonymous users permission to use the operation.'),
    ),
    unlicensedAccess: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ),
    ),
  }),
  v.description(
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ),
)

export type SpacePermission = v.InferOutput<typeof SpacePermissionSchema>

export const AttachmentPropertiesUpdateBodySchema = v.looseObject({
  id: v.string(),
  type: v.pipe(v.string(), v.description('Set this to "attachment"')),
  status: v.optional(v.string()),
  title: v.optional(v.string()),
  container: v.optional(ContainerSchema),
  metadata: v.optional(v.partial(v.object({ mediaType: v.string() }))),
  extensions: v.optional(v.object({})),
  version: VersionSchema,
})

export type AttachmentPropertiesUpdateBody = v.InferOutput<
  typeof AttachmentPropertiesUpdateBodySchema
>

export const ContentBlogpostSchema = v.pipe(
  v.intersect([
    ContentSchema,
    v.object({ metadata: ContentMetadataSchema, _links: GenericLinksSchema }),
  ]),
  v.description('Representation of a blogpost (content)'),
)

export type ContentBlogpost = v.InferOutput<typeof ContentBlogpostSchema>

export const ContentBlueprintDraftSchema = v.looseObject({
  version: v.pipe(
    v.looseObject({
      number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version number. Set this to `1`.'),
      ),
    }),
    v.description('The version for the new content.'),
  ),
  title: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
    ),
  ),
  type: v.pipe(v.literal('page'), v.description('The type of content. Set this to `page`.')),
  status: v.pipe(
    v.optional(v.literal('current'), 'current'),
    v.description('The status of the content. Set this to `current` or omit it altogether.'),
  ),
  space: v.optional(
    v.pipe(
      v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) }),
      v.description('The space for the content.'),
    ),
  ),
  ancestors: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.object({ id: v.pipe(v.string(), v.description('The content ID of the ancestor.')) }),
        ),
      ),
      v.description(
        'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
      ),
    ),
  ),
})

export type ContentBlueprintDraft = v.InferOutput<typeof ContentBlueprintDraftSchema>

export const AsyncContentBodySchema = v.partial(
  v.object({
    value: v.string(),
    representation: v.picklist([
      'view',
      'export_view',
      'styled_view',
      'storage',
      'editor',
      'editor2',
      'anonymous_export_view',
      'wiki',
      'atlas_doc_format',
    ]),
    renderTaskId: v.string(),
    error: v.string(),
    status: v.pipe(
      v.picklist(['WORKING', 'QUEUED', 'FAILED', 'COMPLETED', 'RERUNNING']),
      v.description(
        "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
      ),
    ),
    embeddedContent: v.array(EmbeddedContentSchema),
    webresource: WebResourceDependenciesSchema,
    mediaToken: v.partial(
      v.object({
        collectionIds: v.array(v.string()),
        contentId: v.string(),
        expiryDateTime: v.string(),
        fileIds: v.array(v.string()),
        token: v.string(),
      }),
    ),
    _expandable: v.partial(
      v.object({
        content: v.string(),
        embeddedContent: v.string(),
        webresource: v.string(),
        mediaToken: v.string(),
      }),
    ),
    _links: GenericLinksSchema,
  }),
)

export type AsyncContentBody = v.InferOutput<typeof AsyncContentBodySchema>

export const AsyncContentBodyArraySchema = v.array(AsyncContentBodySchema)

export type AsyncContentBodyArray = v.InferOutput<typeof AsyncContentBodyArraySchema>

export const ContentBodyCreateSchema = v.pipe(
  v.looseObject({
    value: v.pipe(v.string(), v.description('The body of the content in the relevant format.')),
    representation: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      ),
    ),
  }),
  v.description('This object is used when creating or updating content.'),
)

export type ContentBodyCreate = v.InferOutput<typeof ContentBodyCreateSchema>

export const ContentBodyCreateStorageSchema = v.pipe(
  v.looseObject({
    value: v.pipe(v.string(), v.description('The body of the content in the relevant format.')),
    representation: v.pipe(
      v.picklist([
        'storage',
        'view',
        'export_view',
        'styled_view',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
      ]),
      v.description(
        "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      ),
    ),
  }),
  v.description('This object is used when creating or updating content.'),
)

export type ContentBodyCreateStorage = v.InferOutput<typeof ContentBodyCreateStorageSchema>

export const GlobalSpaceIdentifierSchema = v.nullable(v.object({ spaceIdentifier: v.string() }))

export type GlobalSpaceIdentifier = v.InferOutput<typeof GlobalSpaceIdentifierSchema>

export const ContentCreateSchema = v.nullable(
  v.looseObject({
    id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the draft content. Required when publishing a draft.'),
      ),
    ),
    title: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
    type: v.pipe(
      v.string(),
      v.description(
        "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
      ),
    ),
    space: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            id: v.optional(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            name: v.optional(v.nullable(v.string())),
            icon: v.optional(IconSchema),
            identifiers: v.optional(GlobalSpaceIdentifierSchema),
            description: v.optional(
              v.nullable(
                v.partial(
                  v.object({
                    plain: SpaceDescriptionSchema,
                    view: SpaceDescriptionSchema,
                    _expandable: v.partial(v.object({ view: v.string(), plain: v.string() })),
                  }),
                ),
              ),
            ),
            homepage: v.optional(ContentSchema),
            type: v.optional(v.nullable(v.string())),
            metadata: v.optional(
              v.nullable(
                v.partial(v.object({ labels: LabelArraySchema, _expandable: v.object({}) })),
              ),
            ),
            operations: v.optional(v.nullable(v.array(OperationCheckResultSchema))),
            permissions: v.optional(v.nullable(v.array(SpacePermissionSchema))),
            status: v.optional(v.nullable(v.string())),
            settings: v.optional(SpaceSettingsSchema),
            theme: v.optional(ThemeSchema),
            lookAndFeel: v.optional(LookAndFeelSchema),
            history: v.optional(
              v.object({
                createdDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                createdBy: v.optional(UserSchema),
              }),
            ),
            key: v.pipe(v.string(), v.description('The key of the space.')),
            links: v.optional(v.nullable(v.any())),
          }),
        ),
        v.description('The space that the content is being created in.'),
      ),
    ),
    status: v.pipe(
      v.optional(v.picklist(['current', 'deleted', 'historical', 'draft']), 'current'),
      v.description('The status of the new content.'),
    ),
    container: v.optional(
      v.pipe(
        v.nullable(
          v.looseObject({
            id: v.pipe(
              v.union([v.pipe(v.number(), v.integer()), v.string()]),
              v.description('The `id` of the container.'),
            ),
            type: v.pipe(v.string(), v.description('The `type` of the container.')),
          }),
        ),
        v.description(
          'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
        ),
      ),
    ),
    ancestors: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.looseObject({
              id: v.pipe(v.string(), v.description('The `id` of the parent content.')),
            }),
          ),
        ),
        v.description(
          'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
        ),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.partial(
          v.object({
            view: ContentBodyCreateSchema,
            export_view: ContentBodyCreateSchema,
            styled_view: ContentBodyCreateSchema,
            storage: ContentBodyCreateSchema,
            editor: ContentBodyCreateSchema,
            editor2: ContentBodyCreateSchema,
            wiki: ContentBodyCreateSchema,
            anonymous_export_view: ContentBodyCreateSchema,
            plain: ContentBodyCreateSchema,
            atlas_doc_format: ContentBodyCreateSchema,
            raw: ContentBodyCreateSchema,
          }),
        ),
        v.description(
          'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
        ),
      ),
    ),
  }),
)

export type ContentCreate = v.InferOutput<typeof ContentCreateSchema>

export const ContentIdSchema = v.string()

export type ContentId = v.InferOutput<typeof ContentIdSchema>

export const ContentPropertySchema = v.looseObject({
  id: v.string(),
  key: v.string(),
  value: v.pipe(
    v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
    v.description('The value of the content property. This can be empty or a complex object.'),
  ),
  version: v.optional(
    v.looseObject({
      when: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.string(),
      number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      minorEdit: v.boolean(),
      contentTypeModified: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if content type is modifed in this version (e.g. page to blog)'),
        ),
      ),
    }),
  ),
  _links: GenericLinksSchema,
  _expandable: v.optional(
    v.partial(v.object({ content: v.string(), additionalProperties: v.string() })),
  ),
})

export type ContentProperty = v.InferOutput<typeof ContentPropertySchema>

export const ContentPropertyArraySchema = v.object({
  results: v.array(ContentPropertySchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type ContentPropertyArray = v.InferOutput<typeof ContentPropertyArraySchema>

export const ContentPropertyCreateSchema = v.looseObject({
  key: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('The key of the new property.'),
  ),
  value: v.pipe(
    v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
    v.description('The value of the content property. This can be empty or a complex object.'),
  ),
})

export type ContentPropertyCreate = v.InferOutput<typeof ContentPropertyCreateSchema>

export const ContentPropertyCreateNoKeySchema = v.looseObject({
  value: v.pipe(
    v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
    v.description('The value of the content property. This can be empty or a complex object.'),
  ),
})

export type ContentPropertyCreateNoKey = v.InferOutput<typeof ContentPropertyCreateNoKeySchema>

export const ContentPropertyUpdateSchema = v.looseObject({
  value: v.pipe(
    v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
    v.description('The value of the content property. This can be empty or a complex object.'),
  ),
  version: v.pipe(
    v.nullable(
      v.looseObject({
        number: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
          ),
        ),
        minorEdit: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
          ),
        ),
      }),
    ),
    v.description('The version number of the property.'),
  ),
})

export type ContentPropertyUpdate = v.InferOutput<typeof ContentPropertyUpdateSchema>

export const ContentRestrictionArraySchema = v.object({
  results: v.array(ContentRestrictionSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  restrictionsHash: v.pipe(
    v.string(),
    v.description(
      'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
    ),
  ),
  _links: GenericLinksSchema,
})

export type ContentRestrictionArray = v.InferOutput<typeof ContentRestrictionArraySchema>

export const ContentRestrictionUserInputSchema = v.pipe(
  v.object({
    accountId: v.pipe(v.string(), v.description('The Atlassian Account ID of the user.')),
    type: v.optional(
      v.pipe(v.literal('known'), v.description('Optional user type. If supplied, use `known`.')),
    ),
  }),
  v.description('A user to restrict. Only the Atlassian Account ID is required.'),
)

export type ContentRestrictionUserInput = v.InferOutput<typeof ContentRestrictionUserInputSchema>

export const ContentRestrictionGroupInputSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the group.')),
    type: v.optional(
      v.pipe(v.literal('group'), v.description('Optional group type. If supplied, use `group`.')),
    ),
  }),
  v.description('A group to restrict. Only the group ID is required.'),
)

export type ContentRestrictionGroupInput = v.InferOutput<typeof ContentRestrictionGroupInputSchema>

export const ContentRestrictionUpdateSchema = v.object({
  operation: v.pipe(
    v.picklist(['read', 'update']),
    v.description('The operation to restrict. Include each operation at most once per request.'),
  ),
  restrictions: v.pipe(
    v.union([v.any(), v.any()]),
    v.description(
      'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
    ),
  ),
  content: v.optional(
    v.pipe(
      v.object({ id: v.pipe(v.string(), v.description('The ID of the content to restrict.')) }),
      v.description(
        'Optional content reference. If supplied, its ID must match the path parameter.',
      ),
    ),
  ),
})

export type ContentRestrictionUpdate = v.InferOutput<typeof ContentRestrictionUpdateSchema>

export const ContentRestrictionAddOrUpdateArraySchema = v.pipe(
  v.union([
    v.object({ results: v.pipe(v.array(ContentRestrictionUpdateSchema), v.minLength(1)) }),
    v.pipe(v.array(ContentRestrictionUpdateSchema), v.minLength(1)),
  ]),
  v.description(
    'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
  ),
)

export type ContentRestrictionAddOrUpdateArray = v.InferOutput<
  typeof ContentRestrictionAddOrUpdateArraySchema
>

export const AddContentRestrictionSchema = v.object({
  operation: v.pipe(
    v.picklist(['read', 'update']),
    v.description('The restriction operation applied to content.'),
  ),
  restrictions: v.pipe(
    v.partial(
      v.object({
        user: v.pipe(
          v.array(
            v.pipe(
              v.object({
                type: v.pipe(
                  v.picklist(['known', 'unknown', 'anonymous', 'user']),
                  v.description("Set to 'known'."),
                ),
                username: v.optional(GenericUserNameSchema),
                userKey: v.optional(GenericUserKeySchema),
                accountId: GenericAccountIdSchema,
              }),
              v.description(
                'A user that the restriction will be applied to. Either the `username`\nor the `userKey` must be specified to identify the user.',
              ),
            ),
          ),
          v.description(
            'The users that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
          ),
        ),
        group: v.pipe(
          v.array(
            v.pipe(
              v.object({
                type: v.pipe(v.literal('group'), v.description("Set to 'group'.")),
                name: v.pipe(v.string(), v.description('The name of the group.')),
              }),
              v.description('A group that the restriction will be applied to.'),
            ),
          ),
          v.description(
            'The groups that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
          ),
        ),
      }),
    ),
    v.description(
      'The users/groups that the restrictions will be applied to. At least one of\n`user` or `group` must be specified for this object.',
    ),
  ),
})

export type AddContentRestriction = v.InferOutput<typeof AddContentRestrictionSchema>

export const AddContentRestrictionUpdateArraySchema = v.array(AddContentRestrictionSchema)

export type AddContentRestrictionUpdateArray = v.InferOutput<
  typeof AddContentRestrictionUpdateArraySchema
>

export const ContentPageResponseSchema = v.object({
  results: v.array(ContentSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ContentPageResponse = v.InferOutput<typeof ContentPageResponseSchema>

export const ContentStateRestInputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of content state. Maximum 20 characters.')),
    color: v.pipe(
      v.string(),
      v.description(
        'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'id of state. This can be 0,1, or 2 if you wish to specify a default space state.',
      ),
    ),
  }),
)

export type ContentStateRestInput = v.InferOutput<typeof ContentStateRestInputSchema>

export const ContentStateResponseSchema = v.partial(
  v.object({
    contentState: v.pipe(ContentStateSchema, v.description('Null or content state')),
    lastUpdated: v.pipe(
      v.string(),
      v.description('Timestamp of last publish event where content state changed'),
    ),
  }),
)

export type ContentStateResponse = v.InferOutput<typeof ContentStateResponseSchema>

export const ContentStateSettingsSchema = v.object({
  contentStatesAllowed: v.pipe(
    v.boolean(),
    v.description('Whether users can place any content states on content'),
  ),
  customContentStatesAllowed: v.pipe(
    v.boolean(),
    v.description('Whether users can place their custom states on content'),
  ),
  spaceContentStatesAllowed: v.pipe(
    v.boolean(),
    v.description('Whether users can place space suggested states on content'),
  ),
  spaceContentStates: v.optional(
    v.pipe(
      v.array(ContentStateSchema),
      v.description('space suggested content states that users can choose from'),
    ),
  ),
})

export type ContentStateSettings = v.InferOutput<typeof ContentStateSettingsSchema>

export const ContentTemplateSchema = v.object({
  templateId: v.string(),
  originalTemplate: v.optional(
    v.partial(v.object({ pluginKey: v.string(), moduleKey: v.string() })),
  ),
  referencingBlueprint: v.optional(v.string()),
  name: v.string(),
  description: v.string(),
  space: v.optional(v.any()),
  labels: v.array(LabelSchema),
  templateType: v.string(),
  editorVersion: v.optional(v.string()),
  body: v.optional(ContentTemplateBodySchema),
  _expandable: v.optional(v.partial(v.object({ body: v.string() }))),
  _links: GenericLinksSchema,
})

export type ContentTemplate = v.InferOutput<typeof ContentTemplateSchema>

export const ContentTemplateArraySchema = v.object({
  results: v.array(ContentTemplateSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type ContentTemplateArray = v.InferOutput<typeof ContentTemplateArraySchema>

export const ContentTemplateBodyCreateSchema = v.pipe(
  v.partial(
    v.object({
      view: ContentBodyCreateSchema,
      export_view: ContentBodyCreateSchema,
      styled_view: ContentBodyCreateSchema,
      storage: ContentBodyCreateSchema,
      editor: ContentBodyCreateSchema,
      editor2: ContentBodyCreateSchema,
      wiki: ContentBodyCreateSchema,
      atlas_doc_format: ContentBodyCreateSchema,
      anonymous_export_view: ContentBodyCreateSchema,
    }),
  ),
  v.description(
    'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  ),
)

export type ContentTemplateBodyCreate = v.InferOutput<typeof ContentTemplateBodyCreateSchema>

export const ContentTemplateCreateSchema = v.pipe(
  v.looseObject({
    name: v.pipe(v.string(), v.description('The name of the new template.')),
    templateType: v.pipe(v.string(), v.description('The type of the new template. Set to `page`.')),
    body: ContentTemplateBodyCreateSchema,
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A description of the new template.'),
      ),
    ),
    labels: v.optional(v.pipe(v.array(LabelSchema), v.description('Labels for the new template.'))),
    space: v.optional(
      v.pipe(
        v.nullable(v.looseObject({ key: v.string() })),
        v.description(
          'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
        ),
      ),
    ),
  }),
  v.description('This object is used to create content templates.'),
)

export type ContentTemplateCreate = v.InferOutput<typeof ContentTemplateCreateSchema>

export const ContentTemplateUpdateSchema = v.pipe(
  v.looseObject({
    templateId: v.pipe(v.string(), v.description('The ID of the template being updated.')),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the template. Set to the current `name` if this field is\nnot being updated.',
      ),
    ),
    templateType: v.pipe(
      v.literal('page'),
      v.description('The type of the template. Set to `page`.'),
    ),
    body: ContentTemplateBodyCreateSchema,
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('A description of the template.'),
      ),
    ),
    labels: v.optional(v.pipe(v.array(LabelSchema), v.description('Labels for the template.'))),
    space: v.optional(
      v.pipe(
        v.nullable(v.looseObject({ key: v.string() })),
        v.description(
          'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
        ),
      ),
    ),
  }),
  v.description('This object is used to update content templates.'),
)

export type ContentTemplateUpdate = v.InferOutput<typeof ContentTemplateUpdateSchema>

export const ContentUpdateSchema = v.looseObject({
  version: v.pipe(
    v.nullable(
      v.looseObject({
        number: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The version number.'),
        ),
        message: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional message to be stored with the corresponding version.'),
          ),
        ),
      }),
    ),
    v.description(
      "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
    ),
  ),
  title: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
      ),
    ),
  ),
  type: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['current', 'trashed', 'deleted', 'historical', 'draft']),
      v.description(
        "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
      ),
    ),
  ),
  ancestors: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.looseObject({
            id: v.pipe(
              v.union([v.pipe(v.number(), v.integer()), v.string()]),
              v.description('The `id` of the parent content.'),
            ),
          }),
        ),
      ),
      v.description(
        "The new parent for the content. Only one parent content 'id' can be specified.",
      ),
    ),
  ),
  body: v.optional(
    v.pipe(
      v.partial(
        v.object({
          view: ContentBodyCreateSchema,
          export_view: ContentBodyCreateSchema,
          styled_view: ContentBodyCreateSchema,
          storage: ContentBodyCreateStorageSchema,
          editor: ContentBodyCreateSchema,
          editor2: ContentBodyCreateSchema,
          wiki: ContentBodyCreateSchema,
          atlas_doc_format: ContentBodyCreateSchema,
          anonymous_export_view: ContentBodyCreateSchema,
        }),
      ),
      v.description(
        'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
      ),
    ),
  ),
})

export type ContentUpdate = v.InferOutput<typeof ContentUpdateSchema>

export const ContentBodyConversionInputSchema = v.object({
  to: v.pipe(
    v.string(),
    v.description('The name of the target format for the content body conversion.'),
  ),
  allowCache: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
    ),
  ),
  spaceKeyContext: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
      ),
    ),
  ),
  contentIdContext: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
      ),
    ),
  ),
  embeddedContentRender: v.pipe(
    v.optional(v.picklist(['current', 'version-at-save']), 'current'),
    v.description(
      'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
    ),
  ),
  expand: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
      ),
    ),
  ),
  body: ContentBodyCreateSchema,
})

export type ContentBodyConversionInput = v.InferOutput<typeof ContentBodyConversionInputSchema>

export const BulkContentBodyConversionInputSchema = v.partial(
  v.object({ conversionInputs: v.array(ContentBodyConversionInputSchema) }),
)

export type BulkContentBodyConversionInput = v.InferOutput<
  typeof BulkContentBodyConversionInputSchema
>

export const CopyPageHierarchyTitleOptionsSchema = v.pipe(
  v.partial(v.object({ prefix: v.string(), replace: v.string(), search: v.string() })),
  v.description('Required for copying page in the same space.'),
)

export type CopyPageHierarchyTitleOptions = v.InferOutput<
  typeof CopyPageHierarchyTitleOptionsSchema
>

export const CopyPageHierarchyRequestSchema = v.object({
  copyAttachments: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, attachments are copied to the destination page.'),
  ),
  copyPermissions: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, page permissions are copied to the destination page.'),
  ),
  copyProperties: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, content properties are copied to the destination page.'),
  ),
  copyLabels: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, labels are copied to the destination page.'),
  ),
  copyCustomContents: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, custom contents are copied to the destination page.'),
  ),
  copyDescendants: v.pipe(
    v.optional(v.boolean(), true),
    v.description('If set to `true`, descendants are copied to the destination page.'),
  ),
  destinationPageId: ContentIdSchema,
  titleOptions: v.optional(CopyPageHierarchyTitleOptionsSchema),
})

export type CopyPageHierarchyRequest = v.InferOutput<typeof CopyPageHierarchyRequestSchema>

export const CopyPageRequestDestinationSchema = v.pipe(
  v.object({
    type: v.picklist(['space', 'existing_page', 'parent_page', 'parent_content']),
    value: v.pipe(
      v.string(),
      v.description(
        'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
      ),
    ),
  }),
  v.description(
    'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
  ),
)

export type CopyPageRequestDestination = v.InferOutput<typeof CopyPageRequestDestinationSchema>

export const CopyPageRequestSchema = v.object({
  copyAttachments: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, attachments are copied to the destination page.'),
  ),
  copyPermissions: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, page permissions are copied to the destination page.'),
  ),
  copyProperties: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, content properties are copied to the destination page.'),
  ),
  copyLabels: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, labels are copied to the destination page.'),
  ),
  copyCustomContents: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to `true`, custom contents are copied to the destination page.'),
  ),
  destination: CopyPageRequestDestinationSchema,
  pageTitle: v.optional(
    v.pipe(
      v.string(),
      v.description('If defined, this will replace the title of the destination page.'),
    ),
  ),
  body: v.optional(
    v.pipe(
      v.partial(v.object({ storage: ContentBodyCreateSchema, editor2: ContentBodyCreateSchema })),
      v.description('If defined, this will replace the body of the destination page.'),
    ),
  ),
})

export type CopyPageRequest = v.InferOutput<typeof CopyPageRequestSchema>

export const CQLPersonalDataConvertedQueriesSchema = v.pipe(
  v.object({
    queryStrings: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
      ),
    ),
  }),
  v.description('The converted CQL queries.'),
)

export type CQLPersonalDataConvertedQueries = v.InferOutput<
  typeof CQLPersonalDataConvertedQueriesSchema
>

export const CQLPersonalDataMigrationRequestSchema = v.pipe(
  v.object({
    queryStrings: v.pipe(
      v.array(v.string()),
      v.description('A list of queries with user identifiers. Maximum of 100 queries.'),
      v.metadata({ examples: [['type = page and creator != admin and space = DEV']] }),
    ),
  }),
  v.description('The CQL queries to be converted.'),
)

export type CQLPersonalDataMigrationRequest = v.InferOutput<
  typeof CQLPersonalDataMigrationRequestSchema
>

export const DynamicModulesErrorMessageSchema = v.pipe(
  v.object({ message: v.pipe(v.string(), v.description('The error message.')) }),
  v.metadata({ examples: [{ message: 'The request is not from a Connect app.' }] }),
)

export type DynamicModulesErrorMessage = v.InferOutput<typeof DynamicModulesErrorMessageSchema>

export const GroupCreateSchema = v.looseObject({
  type: v.optional(v.literal('group'), 'group'),
  id: v.optional(v.string()),
})

export type GroupCreate = v.InferOutput<typeof GroupCreateSchema>

export const GroupArrayWithLinksSchema = v.pipe(
  v.object({
    results: v.array(GroupSchema),
    start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalSize: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        0n,
      ),
      v.description(
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      ),
    ),
    _links: GenericLinksSchema,
  }),
  v.description('Same as GroupArray but with `_links` property.'),
)

export type GroupArrayWithLinks = v.InferOutput<typeof GroupArrayWithLinksSchema>

export const GroupNameSchema = v.object({ name: v.string() })

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const LabeledContentTypeSchema = v.picklist([
  'page',
  'blogpost',
  'attachment',
  'page_template',
])

export type LabeledContentType = v.InferOutput<typeof LabeledContentTypeSchema>

export const LabeledContentSchema = v.object({
  contentType: LabeledContentTypeSchema,
  contentId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  title: v.pipe(v.string(), v.description('Title of the content.')),
})

export type LabeledContent = v.InferOutput<typeof LabeledContentSchema>

export const LabeledContentPageResponseSchema = v.object({
  results: v.array(LabeledContentSchema),
  start: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  limit: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type LabeledContentPageResponse = v.InferOutput<typeof LabeledContentPageResponseSchema>

export const LabelDetailsSchema = v.object({
  label: LabelSchema,
  associatedContents: v.optional(LabeledContentPageResponseSchema),
})

export type LabelDetails = v.InferOutput<typeof LabelDetailsSchema>

export const LabelCreateSchema = v.looseObject({
  prefix: v.pipe(
    v.string(),
    v.description('The prefix for the label. `global`, `my` `team`, etc.'),
  ),
  name: v.pipe(v.string(), v.description('The name of the label, which will be shown in the UI.')),
})

export type LabelCreate = v.InferOutput<typeof LabelCreateSchema>

export const LabelCreateArraySchema = v.array(LabelCreateSchema)

export type LabelCreateArray = v.InferOutput<typeof LabelCreateArraySchema>

export const LongTaskSchema = v.object({
  ari: v.optional(v.pipe(v.string(), v.description('the ARI for the long task, based on its ID'))),
  id: v.pipe(v.string(), v.description('a unique identifier for the long task')),
  links: v.partial(
    v.looseObject({
      status: v.pipe(v.string(), v.description('The URL to retrive status of long task.')),
    }),
  ),
})

export type LongTask = v.InferOutput<typeof LongTaskSchema>

export const LookAndFeelWithLinksSchema = v.pipe(
  v.intersect([LookAndFeelSchema, v.partial(v.object({ _links: GenericLinksSchema }))]),
  v.description('Look and feel settings returned after an update.'),
)

export type LookAndFeelWithLinks = v.InferOutput<typeof LookAndFeelWithLinksSchema>

export const LookAndFeelSelectionSchema = v.pipe(
  v.object({
    spaceKey: v.pipe(
      v.string(),
      v.description('The key of the space for which the look and feel settings will be\nset.'),
    ),
    lookAndFeelType: v.picklist(['global', 'custom', 'theme']),
  }),
  v.description('Look and feel selection'),
)

export type LookAndFeelSelection = v.InferOutput<typeof LookAndFeelSelectionSchema>

export const LookAndFeelSettingsSchema = v.object({
  selected: v.picklist(['global', 'custom']),
  global: LookAndFeelSchema,
  theme: v.optional(LookAndFeelSchema),
  custom: LookAndFeelSchema,
})

export type LookAndFeelSettings = v.InferOutput<typeof LookAndFeelSettingsSchema>

export const MessageSchema = v.looseObject({
  translation: v.optional(v.string()),
  args: v.array(v.union([v.string(), v.any()])),
})

export type Message = v.InferOutput<typeof MessageSchema>

export const LongTaskStatusSchema = v.pipe(
  v.object({
    ari: v.optional(
      v.pipe(v.string(), v.description('the ARI for the long task, based on its ID')),
    ),
    id: v.string(),
    name: v.object({ key: v.string(), args: v.array(v.partial(v.object({}))) }),
    elapsedTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentageComplete: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    successful: v.boolean(),
    finished: v.boolean(),
    messages: v.array(MessageSchema),
    status: v.optional(v.string()),
    errors: v.optional(v.array(MessageSchema)),
    additionalDetails: v.optional(
      v.partial(
        v.object({
          destinationId: v.string(),
          destinationUrl: v.string(),
          totalPageNeedToCopy: v.pipe(v.number(), v.integer()),
          additionalProperties: v.string(),
        }),
      ),
    ),
  }),
  v.description(
    'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  ),
)

export type LongTaskStatus = v.InferOutput<typeof LongTaskStatusSchema>

export const LongTaskStatusArraySchema = v.object({
  results: v.array(LongTaskStatusSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type LongTaskStatusArray = v.InferOutput<typeof LongTaskStatusArraySchema>

export const LongTaskStatusWithLinksSchema = v.pipe(
  v.object({
    ari: v.optional(
      v.pipe(v.string(), v.description('the ARI for the long task, based on its ID')),
    ),
    id: v.string(),
    name: v.object({ key: v.string(), args: v.array(v.partial(v.object({}))) }),
    elapsedTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentageComplete: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    successful: v.boolean(),
    finished: v.boolean(),
    messages: v.array(MessageSchema),
    _links: GenericLinksSchema,
    status: v.optional(v.string()),
    errors: v.optional(v.array(MessageSchema)),
    additionalDetails: v.optional(
      v.partial(
        v.object({
          destinationId: v.nullable(v.string()),
          destinationUrl: v.string(),
          totalPageNeedToCopy: v.pipe(v.number(), v.integer()),
          additionalProperties: v.string(),
        }),
      ),
    ),
  }),
  v.description(
    'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  ),
)

export type LongTaskStatusWithLinks = v.InferOutput<typeof LongTaskStatusWithLinksSchema>

export const MacroInstanceSchema = v.partial(
  v.object({
    name: v.string(),
    body: v.string(),
    parameters: v.object({}),
    _links: GenericLinksSchema,
  }),
)

export type MacroInstance = v.InferOutput<typeof MacroInstanceSchema>

export const BulkUserLookupSchema = v.object({
  type: v.picklist(['known', 'unknown', 'anonymous', 'user']),
  username: v.optional(GenericUserNameSchema),
  userKey: v.optional(GenericUserKeySchema),
  accountId: GenericAccountIdSchema,
  accountType: v.pipe(
    v.string(),
    v.description('The account type of the user, may return empty string if unavailable.'),
  ),
  email: v.pipe(
    v.string(),
    v.description(
      "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
    ),
  ),
  publicName: v.pipe(
    v.string(),
    v.description('The public name or nickname of the user. Will always contain a value.'),
  ),
  profilePicture: IconSchema,
  displayName: v.pipe(
    v.string(),
    v.description(
      "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      ),
    ),
  ),
  isExternalCollaborator: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      ),
    ),
  ),
  isGuest: v.optional(v.pipe(v.boolean(), v.description('Whether the user is a guest user'))),
  operations: v.optional(v.array(OperationCheckResultSchema)),
  details: v.optional(UserDetailsSchema),
  personalSpace: v.optional(SpaceSchema),
  _expandable: v.partial(
    v.object({ operations: v.string(), details: v.string(), personalSpace: v.string() }),
  ),
  _links: GenericLinksSchema,
})

export type BulkUserLookup = v.InferOutput<typeof BulkUserLookupSchema>

export const BulkUserLookupArraySchema = v.object({
  results: v.array(BulkUserLookupSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type BulkUserLookupArray = v.InferOutput<typeof BulkUserLookupArraySchema>

export const PropertyValueSchema = v.pipe(
  v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
  v.description(
    'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
  ),
)

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const RelationDataSchema = v.partial(
  v.object({
    createdBy: UserSchema,
    createdDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    friendlyCreatedDate: v.string(),
  }),
)

export type RelationData = v.InferOutput<typeof RelationDataSchema>

export const RelationSchema = v.object({
  name: v.string(),
  relationData: v.optional(RelationDataSchema),
  source: v.optional(v.union([ContentSchema, UserSchema, SpaceSchema])),
  target: v.optional(v.union([ContentSchema, UserSchema, SpaceSchema])),
  _expandable: v.optional(
    v.partial(v.object({ relationData: v.string(), source: v.string(), target: v.string() })),
  ),
  _links: GenericLinksSchema,
})

export type Relation = v.InferOutput<typeof RelationSchema>

export const RelationArraySchema = v.object({
  results: v.array(RelationSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type RelationArray = v.InferOutput<typeof RelationArraySchema>

export const RetentionPeriodSchema = v.object({
  number: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of units for the retention period.'),
  ),
  units: v.pipe(
    v.picklist([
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
    ]),
    v.description('The unit of time that the retention period is measured in.'),
  ),
})

export type RetentionPeriod = v.InferOutput<typeof RetentionPeriodSchema>

export const SearchResultSchema = v.object({
  content: v.optional(ContentSchema),
  user: v.optional(UserSchema),
  space: v.optional(SpaceSchema),
  title: v.string(),
  excerpt: v.string(),
  url: v.string(),
  resultParentContainer: v.optional(ContainerSummarySchema),
  resultGlobalContainer: v.optional(ContainerSummarySchema),
  breadcrumbs: v.array(BreadcrumbSchema),
  entityType: v.string(),
  iconCssClass: v.string(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  friendlyLastModified: v.optional(v.string()),
  score: v.optional(v.number()),
})

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const SearchPageResponseSearchResultSchema = v.object({
  results: v.array(SearchResultSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  totalSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  cqlQuery: v.string(),
  searchDuration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  archivedResultCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  _links: GenericLinksSchema,
})

export type SearchPageResponseSearchResult = v.InferOutput<
  typeof SearchPageResponseSearchResultSchema
>

export const SpaceArraySchema = v.object({
  results: v.array(SpaceSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type SpaceArray = v.InferOutput<typeof SpaceArraySchema>

export const SpaceDescriptionCreateSchema = v.pipe(
  v.nullable(
    v.object({
      plain: v.partial(
        v.looseObject({
          value: v.pipe(v.string(), v.description('The space description.')),
          representation: v.pipe(v.string(), v.description("Set to 'plain'.")),
        }),
      ),
    }),
  ),
  v.description(
    "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
  ),
)

export type SpaceDescriptionCreate = v.InferOutput<typeof SpaceDescriptionCreateSchema>

export const SpacePermissionCreateSchema = v.pipe(
  v.looseObject({
    subjects: v.optional(
      v.pipe(
        v.partial(
          v.object({
            user: v.object({
              results: v.array(UserSchema),
              size: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
            group: v.object({
              results: v.array(GroupCreateSchema),
              size: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          }),
        ),
        v.description('The users and/or groups that the permission applies to.'),
      ),
    ),
    operation: OperationCheckResultSchema,
    anonymousAccess: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Grant anonymous users permission to use the operation.'),
    ),
    unlicensedAccess: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      ),
    ),
  }),
  v.description(
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  ),
)

export type SpacePermissionCreate = v.InferOutput<typeof SpacePermissionCreateSchema>

export const SpaceCreateSchema = v.pipe(
  v.looseObject({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(200)),
      v.description('The name of the new space.'),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
        ),
      ),
    ),
    alias: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
        ),
      ),
    ),
    description: v.optional(SpaceDescriptionCreateSchema),
    permissions: v.optional(
      v.pipe(
        v.nullable(v.array(SpacePermissionCreateSchema)),
        v.description(
          'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
        ),
      ),
    ),
  }),
  v.description('This is the request object used when creating a new space.'),
)

export type SpaceCreate = v.InferOutput<typeof SpaceCreateSchema>

export const SpaceUpdateSchema = v.pipe(
  v.partial(
    v.looseObject({
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description('The updated name of the space.'),
      ),
      description: SpaceDescriptionCreateSchema,
      homepage: v.pipe(
        v.nullable(v.object({})),
        v.description('The updated homepage for this space'),
      ),
      type: v.pipe(v.string(), v.description('The updated type for this space.')),
      status: v.pipe(v.nullable(v.string()), v.description('The updated status for this space.')),
    }),
  ),
  v.description('The properties of a space that can be updated.'),
)

export type SpaceUpdate = v.InferOutput<typeof SpaceUpdateSchema>

export const SpacePropertySchema = v.object({
  id: v.string(),
  key: v.string(),
  value: v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
  version: v.optional(VersionSchema),
  space: v.optional(SpaceSchema),
  _links: v.optional(GenericLinksSchema),
  _expandable: v.partial(v.object({ version: v.string(), space: v.string() })),
})

export type SpaceProperty = v.InferOutput<typeof SpacePropertySchema>

export const SpacePropertyArraySchema = v.object({
  results: v.array(SpacePropertySchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type SpacePropertyArray = v.InferOutput<typeof SpacePropertyArraySchema>

export const SpacePropertyCreateSchema = v.object({
  key: v.pipe(v.string(), v.description('The key of the new property.')),
  value: PropertyValueSchema,
  space: v.optional(
    v.partial(v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) })),
  ),
})

export type SpacePropertyCreate = v.InferOutput<typeof SpacePropertyCreateSchema>

export const SpacePropertyCreateNoKeySchema = v.object({ value: PropertyValueSchema })

export type SpacePropertyCreateNoKey = v.InferOutput<typeof SpacePropertyCreateNoKeySchema>

export const SpacePropertyUpdateSchema = v.object({
  key: v.optional(v.string()),
  value: v.union([v.array(v.string()), v.boolean(), v.partial(v.looseObject({})), v.string()]),
  version: VersionSchema,
  space: v.optional(
    v.partial(v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) })),
  ),
})

export type SpacePropertyUpdate = v.InferOutput<typeof SpacePropertyUpdateSchema>

export const SpaceSettingsUpdateSchema = v.partial(
  v.object({
    routeOverrideEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
      ),
    ),
    contentMode: v.pipe(
      v.nullable(v.picklist(['standard', 'compact'])),
      v.description(
        'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
      ),
    ),
  }),
)

export type SpaceSettingsUpdate = v.InferOutput<typeof SpaceSettingsUpdateSchema>

export const WatchUserSchema = v.pipe(
  v.object({
    type: v.string(),
    username: v.optional(GenericUserNameSchema),
    userKey: v.optional(GenericUserKeySchema),
    accountId: GenericAccountIdSchema,
    profilePicture: IconSchema,
    displayName: v.string(),
    timeZone: v.optional(v.nullable(v.string())),
    operations: v.nullable(v.array(OperationCheckResultSchema)),
    externalCollaborator: v.boolean(),
    isGuest: v.nullable(v.boolean()),
    isExternalCollaborator: v.boolean(),
    details: v.optional(UserDetailsSchema),
    accountType: v.string(),
    email: v.string(),
    publicName: v.string(),
    personalSpace: v.nullable(v.object({})),
  }),
  v.description(
    'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
  ),
)

export type WatchUser = v.InferOutput<typeof WatchUserSchema>

export const SpaceWatchSchema = v.object({
  type: v.string(),
  watcher: WatchUserSchema,
  spaceKey: v.optional(v.string()),
  labelName: v.optional(v.string()),
  prefix: v.optional(v.string()),
})

export type SpaceWatch = v.InferOutput<typeof SpaceWatchSchema>

export const SpaceWatchArraySchema = v.object({
  results: v.array(SpaceWatchSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: v.optional(GenericLinksSchema),
})

export type SpaceWatchArray = v.InferOutput<typeof SpaceWatchArraySchema>

export const SystemInfoEntitySchema = v.nullable(
  v.object({
    cloudId: v.string(),
    commitHash: v.string(),
    baseUrl: v.optional(v.string()),
    fallbackBaseUrl: v.optional(v.string()),
    edition: v.optional(v.string()),
    siteTitle: v.optional(v.string()),
    defaultLocale: v.optional(v.string()),
    defaultTimeZone: v.optional(v.string()),
    microsPerimeter: v.optional(v.string()),
  }),
)

export type SystemInfoEntity = v.InferOutput<typeof SystemInfoEntitySchema>

export const TaskStatusUpdateSchema = v.object({ status: v.picklist(['complete', 'incomplete']) })

export type TaskStatusUpdate = v.InferOutput<typeof TaskStatusUpdateSchema>

export const TaskSchema = v.object({
  globalId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  contentId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: v.string(),
  title: v.optional(v.string()),
  description: v.optional(v.string()),
  body: v.optional(v.string()),
  creator: v.string(),
  assignee: v.optional(v.string()),
  completeUser: v.optional(v.string()),
  createDate: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  dueDate: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  updateDate: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  completeDate: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  _links: v.optional(GenericLinksSchema),
})

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskPageResponseSchema = v.object({
  results: v.array(TaskSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type TaskPageResponse = v.InferOutput<typeof TaskPageResponseSchema>

export const ThemeNoLinksSchema = v.pipe(
  v.object({
    themeKey: v.string(),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    icon: v.optional(IconSchema),
  }),
  v.description('Theme object without links. Used in ThemeArray.'),
)

export type ThemeNoLinks = v.InferOutput<typeof ThemeNoLinksSchema>

export const ThemeArraySchema = v.object({
  results: v.array(ThemeNoLinksSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type ThemeArray = v.InferOutput<typeof ThemeArraySchema>

export const ThemeUpdateSchema = v.object({
  themeKey: v.pipe(v.string(), v.description('The key of the theme to be set as the space theme.')),
})

export type ThemeUpdate = v.InferOutput<typeof ThemeUpdateSchema>

export const UserAnonymousSchema = v.object({
  type: v.string(),
  profilePicture: IconSchema,
  displayName: v.string(),
  operations: v.optional(v.array(OperationCheckResultSchema)),
  _expandable: v.optional(v.partial(v.object({ operations: v.string() }))),
  _links: GenericLinksSchema,
})

export type UserAnonymous = v.InferOutput<typeof UserAnonymousSchema>

export const UserPropertySchema = v.object({
  key: v.string(),
  value: v.pipe(v.partial(v.looseObject({})), v.description('The value of the content property.')),
  id: v.pipe(v.string(), v.description('a unique identifier for the user property')),
  lastModifiedDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`',
    ),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('datetime when the property was created such as `2022-01-01T12:00:00.111Z`'),
  ),
  _links: v.optional(GenericLinksSchema),
})

export type UserProperty = v.InferOutput<typeof UserPropertySchema>

export const UserPropertyKeyArraySchema = v.object({
  results: v.array(v.partial(v.object({ key: v.string() }))),
  start: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  limit: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  size: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  _links: v.optional(GenericLinksSchema),
})

export type UserPropertyKeyArray = v.InferOutput<typeof UserPropertyKeyArraySchema>

export const UserPropertyCreateSchema = v.strictObject({
  value: v.pipe(v.partial(v.looseObject({})), v.description('The value of the user property.')),
})

export type UserPropertyCreate = v.InferOutput<typeof UserPropertyCreateSchema>

export const UserPropertyUpdateSchema = v.strictObject({
  value: v.pipe(v.partial(v.looseObject({})), v.description('The value of the user property.')),
})

export type UserPropertyUpdate = v.InferOutput<typeof UserPropertyUpdateSchema>

export const UserWatchSchema = v.object({ watching: v.boolean() })

export type UserWatch = v.InferOutput<typeof UserWatchSchema>

export const VersionArraySchema = v.object({
  results: v.array(VersionSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type VersionArray = v.InferOutput<typeof VersionArraySchema>

export const VersionRestoreSchema = v.object({
  operationKey: v.pipe(v.literal('restore'), v.description("Set to 'restore'.")),
  params: v.object({
    versionNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The version number to be restored.'),
    ),
    message: v.pipe(v.string(), v.description('Description for the version.')),
    restoreTitle: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
      ),
    ),
  }),
})

export type VersionRestore = v.InferOutput<typeof VersionRestoreSchema>

export const WatchSchema = v.object({
  type: v.string(),
  watcher: WatchUserSchema,
  contentId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type Watch = v.InferOutput<typeof WatchSchema>

export const WatchArraySchema = v.object({
  results: v.array(WatchSchema),
  start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  _links: GenericLinksSchema,
})

export type WatchArray = v.InferOutput<typeof WatchArraySchema>

export const PermissionSubjectSchema = v.pipe(
  v.object({
    type: v.picklist(['user', 'group']),
    identifier: v.pipe(
      v.string(),
      v.description(
        "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
      ),
    ),
  }),
  v.description('The user or group that the permission applies to.'),
)

export type PermissionSubject = v.InferOutput<typeof PermissionSubjectSchema>

export const PermissionSubjectWithGroupIdSchema = v.pipe(
  v.object({
    type: v.picklist(['user', 'group']),
    identifier: v.pipe(
      v.string(),
      v.description(
        "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
      ),
    ),
  }),
  v.description('The user or group that the permission applies to.'),
)

export type PermissionSubjectWithGroupId = v.InferOutput<typeof PermissionSubjectWithGroupIdSchema>

export const SpacePermissionV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    subject: PermissionSubjectSchema,
    operation: v.object({
      key: v.picklist([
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
      ]),
      target: v.pipe(
        v.picklist(['page', 'blogpost', 'comment', 'attachment', 'space']),
        v.description('The space or content type that the operation applies to.'),
      ),
    }),
    _links: v.optional(GenericLinksSchema),
  }),
  v.description(
    "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  ),
)

export type SpacePermissionV2 = v.InferOutput<typeof SpacePermissionV2Schema>

export const SpacePermissionRequestSchema = v.pipe(
  v.looseObject({
    subject: PermissionSubjectSchema,
    operation: v.object({
      key: v.picklist([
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
      ]),
      target: v.pipe(
        v.picklist(['page', 'blogpost', 'comment', 'attachment', 'space']),
        v.description('The space or content type that the operation applies to.'),
      ),
    }),
    _links: v.optional(GenericLinksSchema),
  }),
  v.description(
    "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  ),
)

export type SpacePermissionRequest = v.InferOutput<typeof SpacePermissionRequestSchema>

export const SpacePermissionCustomContentSchema = v.pipe(
  v.object({
    subject: PermissionSubjectSchema,
    operations: v.array(
      v.object({
        key: v.pipe(v.picklist(['read', 'create', 'delete']), v.description('The operation type')),
        target: v.pipe(v.string(), v.description('The custom content type')),
        access: v.pipe(v.boolean(), v.description('Grant or restrict access')),
      }),
    ),
  }),
  v.description(
    'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
  ),
)

export type SpacePermissionCustomContent = v.InferOutput<typeof SpacePermissionCustomContentSchema>

export const ContentPermissionRequestSchema = v.pipe(
  v.object({
    subject: PermissionSubjectWithGroupIdSchema,
    operation: v.pipe(
      v.picklist(['read', 'update', 'delete']),
      v.description('The content permission operation to check.'),
    ),
  }),
  v.description('This object represents the request for the content permission check API.'),
)

export type ContentPermissionRequest = v.InferOutput<typeof ContentPermissionRequestSchema>

export const PermissionCheckResponseSchema = v.pipe(
  v.object({
    hasPermission: v.boolean(),
    errors: v.optional(v.array(MessageSchema)),
    _links: v.optional(GenericLinksSchema),
  }),
  v.description(
    'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
  ),
)

export type PermissionCheckResponse = v.InferOutput<typeof PermissionCheckResponseSchema>

export const ContentExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const BodyConversionExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ContentExpandWithSubExpandLimitParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const TemplateExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['body', 'body.storage'])),
)
export const SpaceExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.picklist([
      'settings',
      'metadata',
      'metadata.labels',
      'operations',
      'lookAndFeel',
      'permissions',
      'icon',
      'description',
      'description.plain',
      'description.view',
      'theme',
      'homepage',
      'history',
    ]),
  ),
)
export const UserLookupKeyParamsSchema = v.string()
export const UserLookupUsernameParamsSchema = v.string()
export const UserLookupAccountIdParamsSchema = v.string()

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
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    searchString: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: AuditRecordArraySchema,
})

export const postWikiRestApiAuditHandler = defineHandler({
  json: AuditRecordCreateSchema,
  response: AuditRecordSchema,
})

export const getWikiRestApiAuditExportHandler = defineHandler({
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    searchString: v.optional(v.string()),
    format: v.optional(v.picklist(['csv', 'zip']), 'csv'),
  }),
})

export const getWikiRestApiAuditRetentionHandler = defineHandler({
  response: RetentionPeriodSchema,
})

export const putWikiRestApiAuditRetentionHandler = defineHandler({
  json: RetentionPeriodSchema,
  response: RetentionPeriodSchema,
})

export const getWikiRestApiAuditSinceHandler = defineHandler({
  query: v.object({
    number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '3',
    ),
    units: v.optional(
      v.picklist([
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
      ]),
      'MONTHS',
    ),
    searchString: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: AuditRecordArraySchema,
})

export const postWikiRestApiContentArchiveHandler = defineHandler({
  json: v.partial(
    v.object({
      pages: v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The `id` of the page to be archived.'),
          ),
        }),
      ),
    }),
  ),
  response: LongTaskSchema,
})

export const putWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: v.object({ draftId: v.string() }),
  query: v.object({
    status: v.optional(v.string(), 'draft'),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  json: ContentBlueprintDraftSchema,
  response: ContentSchema,
})

export const postWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: v.object({ draftId: v.string() }),
  query: v.object({
    status: v.optional(v.string(), 'draft'),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  json: ContentBlueprintDraftSchema,
  response: ContentSchema,
})

export const getWikiRestApiContentSearchHandler = defineHandler({
  query: v.object({
    cql: v.string(),
    cqlcontext: v.optional(v.string()),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: ContentArraySchema,
})

export const deleteWikiRestApiContentIdPageTreeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LongTaskSchema,
})

export const putWikiRestApiContentPageIdMovePositionTargetIdHandler = defineHandler({
  param: v.object({
    pageId: v.string(),
    position: v.picklist(['before', 'after', 'append']),
    targetId: v.string(),
  }),
  response: v.partial(v.object({ pageId: ContentIdSchema })),
})

export const putWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ status: v.optional(v.picklist(['current', 'draft']), 'current') }),
  form: v.object({
    file: v.pipe(
      v.file(),
      v.description(
        'The relative location and name of the attachment to be added to\nthe content.',
      ),
    ),
    comment: v.optional(
      v.pipe(
        v.file(),
        v.description(
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        ),
      ),
    ),
    minorEdit: v.pipe(
      v.file(),
      v.description(
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      ),
    ),
  }),
  response: ContentArraySchema,
})

export const postWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ status: v.optional(v.picklist(['current', 'draft']), 'current') }),
  form: v.object({
    file: v.pipe(
      v.file(),
      v.description(
        'The relative location and name of the attachment to be added to\nthe content.',
      ),
    ),
    comment: v.optional(
      v.pipe(
        v.file(),
        v.description(
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        ),
      ),
    ),
    minorEdit: v.pipe(
      v.file(),
      v.description(
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      ),
    ),
  }),
  response: ContentArraySchema,
})

export const putWikiRestApiContentIdChildAttachmentAttachmentIdHandler = defineHandler({
  param: v.object({ id: v.string(), attachmentId: v.string() }),
  json: AttachmentPropertiesUpdateBodySchema,
  response: ContentSchema,
})

export const postWikiRestApiContentIdChildAttachmentAttachmentIdDataHandler = defineHandler({
  param: v.object({ id: v.string(), attachmentId: v.string() }),
  form: v.object({
    file: v.pipe(
      v.file(),
      v.description(
        'The relative location and name of the attachment to be added to\nthe content.',
      ),
    ),
    comment: v.optional(
      v.pipe(
        v.file(),
        v.description(
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        ),
      ),
    ),
    minorEdit: v.pipe(
      v.file(),
      v.description(
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      ),
    ),
  }),
  response: ContentSchema,
})

export const getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadHandler = defineHandler({
  param: v.object({ id: v.string(), attachmentId: v.string() }),
  query: v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getWikiRestApiContentIdDescendantHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['attachment', 'comment', 'page'])),
      ),
    }),
  ),
  response: ContentChildrenSchema,
})

export const getWikiRestApiContentIdDescendantTypeHandler = defineHandler({
  param: v.object({ id: v.string(), type: v.picklist(['page', 'comment', 'attachment']) }),
  query: v.object({
    depth: v.optional(
      v.picklist(['all', 'root', '<any positive integer argument in the range of 1 and 100>']),
      'all',
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: ContentArraySchema,
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdHandler = defineHandler({
  param: v.object({
    id: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    macroId: v.string(),
  }),
  response: MacroInstanceSchema,
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToHandler = defineHandler({
  param: v.object({
    id: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    macroId: v.string(),
    to: v.string(),
  }),
  query: v.object({
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    spaceKeyContext: v.optional(v.string()),
    embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
  }),
  response: ContentBodySchema,
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      macroId: v.string(),
      to: v.picklist(['export_view', 'view', 'styled_view']),
    }),
    query: v.object({
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      allowCache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      spaceKeyContext: v.optional(v.string()),
      embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
    }),
    response: AsyncIdSchema,
  })

export const postWikiRestApiContentIdLabelHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.union([LabelCreateArraySchema, LabelCreateSchema]),
  response: LabelArraySchema,
})

export const deleteWikiRestApiContentIdLabelHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ name: v.string() }),
})

export const deleteWikiRestApiContentIdLabelLabelHandler = defineHandler({
  param: v.object({ id: v.string(), label: v.string() }),
})

export const getWikiRestApiContentIdNotificationChildCreatedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
  }),
  response: WatchArraySchema,
})

export const getWikiRestApiContentIdNotificationCreatedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
  }),
  response: SpaceWatchArraySchema,
})

export const postWikiRestApiContentIdPagehierarchyCopyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CopyPageHierarchyRequestSchema,
  response: LongTaskSchema,
})

export const postWikiRestApiContentIdCopyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: CopyPageRequestSchema,
})

export const postWikiRestApiContentIdPermissionCheckHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ContentPermissionRequestSchema,
  response: PermissionCheckResponseSchema,
})

export const getWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: ContentRestrictionArraySchema,
})

export const putWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      ),
    }),
  ),
  json: ContentRestrictionAddOrUpdateArraySchema,
  response: ContentRestrictionArraySchema,
})

export const postWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      ),
    }),
  ),
  json: ContentRestrictionAddOrUpdateArraySchema,
  response: ContentRestrictionArraySchema,
})

export const deleteWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      ),
    }),
  ),
  response: ContentRestrictionArraySchema,
})

export const getWikiRestApiContentIdRestrictionByOperationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
      ),
    }),
  ),
  response: v.record(
    v.string(),
    v.partial(v.object({ operationType: ContentRestrictionSchema, _links: GenericLinksSchema })),
  ),
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyHandler = defineHandler({
  param: v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']) }),
  query: v.object({
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: ContentRestrictionSchema,
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      operationKey: v.picklist(['read', 'update']),
      groupId: v.string(),
    }),
  })

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      operationKey: v.picklist(['read', 'update']),
      groupId: v.string(),
    }),
  })

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      operationKey: v.picklist(['read', 'update']),
      groupId: v.string(),
    }),
  })

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: v.object({ id: v.string(), operationKey: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
})

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: v.object({ id: v.string(), operationKey: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
})

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler =
  defineHandler({
    param: v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']) }),
    query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  })

export const getWikiRestApiContentIdStateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ status: v.optional(v.picklist(['current', 'draft', 'archived']), 'current') }),
  response: ContentStateResponseSchema,
})

export const putWikiRestApiContentIdStateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ status: v.picklist(['current', 'draft']) }),
  json: ContentStateRestInputSchema,
  response: ContentStateResponseSchema,
})

export const deleteWikiRestApiContentIdStateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ status: v.picklist(['current', 'draft']) })),
  response: ContentStateResponseSchema,
})

export const getWikiRestApiContentIdStateAvailableHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AvailableContentStatesSchema,
})

export const postWikiRestApiContentIdVersionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VersionRestoreSchema,
  response: VersionSchema,
})

export const deleteWikiRestApiContentIdVersionVersionNumberHandler = defineHandler({
  param: v.object({
    id: v.string(),
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getWikiRestApiContentStatesHandler = defineHandler({
  response: v.array(ContentStateSchema),
})

export const postWikiRestApiContentbodyConvertAsyncToHandler = defineHandler({
  param: v.object({ to: v.literal('export_view') }),
  query: v.object({
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    spaceKeyContext: v.optional(v.string()),
    contentIdContext: v.optional(v.string()),
    allowCache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
  }),
  json: ContentBodyCreateSchema,
  response: AsyncIdSchema,
})

export const getWikiRestApiContentbodyConvertAsyncIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AsyncContentBodySchema,
})

export const getWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: AsyncContentBodyArraySchema,
})

export const postWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  json: BulkContentBodyConversionInputSchema,
  response: AsyncIdArraySchema,
})

export const getWikiRestApiLabelHandler = defineHandler({
  query: v.object({
    name: v.string(),
    type: v.optional(v.picklist(['page', 'blogpost', 'attachment', 'page_template'])),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
  }),
  response: LabelDetailsSchema,
})

export const getWikiRestApiGroupHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    accessType: v.optional(v.picklist(['user', 'admin', 'site-admin'])),
  }),
  response: GroupArrayWithLinksSchema,
})

export const postWikiRestApiGroupHandler = defineHandler({
  json: GroupNameSchema,
  response: GroupSchema,
})

export const getWikiRestApiGroupByIdHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: GroupSchema,
})

export const deleteWikiRestApiGroupByIdHandler = defineHandler({
  query: v.object({ id: v.string() }),
})

export const getWikiRestApiGroupPickerHandler = defineHandler({
  query: v.object({
    query: v.string(),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    shouldReturnTotalSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GroupArrayWithLinksSchema,
})

export const getWikiRestApiGroupGroupIdMembersByGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    shouldReturnTotalSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
      ),
    ),
  }),
  response: UserArraySchema,
})

export const postWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: v.object({ groupId: v.string() }),
  json: AccountIdSchema,
})

export const deleteWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: v.object({
    groupId: v.string(),
    accountId: v.string(),
    key: v.optional(v.string()),
    username: v.optional(v.string()),
  }),
})

export const getWikiRestApiLongtaskHandler = defineHandler({
  query: v.object({
    key: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: LongTaskStatusArraySchema,
})

export const getWikiRestApiLongtaskIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LongTaskStatusWithLinksSchema,
})

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeHandler =
  defineHandler({
    param: v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
    }),
    query: v.object({
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['relationData', 'source', 'target'])),
        ),
      ),
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          '25',
        ),
        v.metadata({ default: 25 }),
      ),
    }),
    response: RelationArraySchema,
  })

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
    }),
    query: v.partial(
      v.object({
        sourceStatus: v.string(),
        targetStatus: v.string(),
        sourceVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        targetVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['relationData', 'source', 'target'])),
        ),
      }),
    ),
    response: RelationSchema,
  })

export const putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
    }),
    query: v.partial(
      v.object({
        sourceStatus: v.string(),
        targetStatus: v.string(),
        sourceVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        targetVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    response: RelationSchema,
  })

export const deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
    }),
    query: v.partial(
      v.object({
        sourceStatus: v.string(),
        targetStatus: v.string(),
        sourceVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        targetVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  })

export const getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeHandler =
  defineHandler({
    param: v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
    }),
    query: v.object({
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['relationData', 'source', 'target'])),
        ),
      ),
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          '25',
        ),
        v.metadata({ default: 25 }),
      ),
    }),
    response: RelationArraySchema,
  })

export const getWikiRestApiSearchHandler = defineHandler({
  query: v.object({
    cql: v.string(),
    cqlcontext: v.optional(v.string()),
    cursor: v.optional(v.string()),
    next: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    prev: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    includeArchivedSpaces: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excludeCurrentSpaces: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excerpt: v.optional(
      v.picklist(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped']),
      'highlight',
    ),
    sitePermissionTypeFilter: v.optional(
      v.picklist(['all', 'externalCollaborator', 'none']),
      'none',
    ),
    _: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: SearchPageResponseSearchResultSchema,
})

export const getWikiRestApiSearchUserHandler = defineHandler({
  query: v.object({
    cql: v.string(),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sitePermissionTypeFilter: v.optional(
      v.picklist(['all', 'externalCollaborator', 'none']),
      'none',
    ),
  }),
  response: SearchPageResponseSearchResultSchema,
})

export const getWikiRestApiSettingsLookandfeelHandler = defineHandler({
  query: v.partial(v.object({ spaceKey: v.string() })),
  response: LookAndFeelSettingsSchema,
})

export const putWikiRestApiSettingsLookandfeelHandler = defineHandler({
  json: LookAndFeelSelectionSchema,
  response: LookAndFeelSelectionSchema,
})

export const postWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: v.partial(v.object({ spaceKey: v.string() })),
  json: LookAndFeelSchema,
  response: LookAndFeelWithLinksSchema,
})

export const deleteWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: v.partial(v.object({ spaceKey: v.string() })),
})

export const getWikiRestApiSettingsSystemInfoHandler = defineHandler({
  response: SystemInfoEntitySchema,
})

export const getWikiRestApiSettingsThemeHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: ThemeArraySchema,
})

export const getWikiRestApiSettingsThemeSelectedHandler = defineHandler({ response: ThemeSchema })

export const getWikiRestApiSettingsThemeThemeKeyHandler = defineHandler({
  param: v.object({ themeKey: v.string() }),
  response: ThemeSchema,
})

export const postWikiRestApiSpaceHandler = defineHandler({
  json: SpaceCreateSchema,
  response: SpaceSchema,
})

export const postWikiRestApiSpacePrivateHandler = defineHandler({
  json: SpaceCreateSchema,
  response: SpaceSchema,
})

export const putWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  json: SpaceUpdateSchema,
  response: SpaceSchema,
})

export const deleteWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  response: LongTaskSchema,
})

export const postWikiRestApiSpaceSpaceKeyPermissionHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  json: SpacePermissionRequestSchema,
  response: SpacePermissionV2Schema,
})

export const postWikiRestApiSpaceSpaceKeyPermissionCustomContentHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  json: SpacePermissionCustomContentSchema,
})

export const deleteWikiRestApiSpaceSpaceKeyPermissionIdHandler = defineHandler({
  param: v.object({
    spaceKey: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  response: SpaceSettingsSchema,
})

export const putWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  json: SpaceSettingsUpdateSchema,
  response: SpaceSettingsSchema,
})

export const getWikiRestApiSpaceSpaceKeyStateHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  response: v.pipe(
    v.array(ContentStateSchema),
    v.description('Space suggested content states that users can choose from'),
  ),
})

export const getWikiRestApiSpaceSpaceKeyStateSettingsHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  response: ContentStateSettingsSchema,
})

export const getWikiRestApiSpaceSpaceKeyStateContentHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.object({
    'state-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    ),
  }),
  response: ContentArraySchema,
})

export const getWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  response: ThemeSchema,
})

export const putWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  json: ThemeUpdateSchema,
  response: ThemeSchema,
})

export const deleteWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
})

export const getWikiRestApiSpaceSpaceKeyWatchHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.partial(v.object({ start: v.string(), limit: v.string() })),
  response: SpaceWatchArraySchema,
})

export const getWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.object({
    prefix: v.optional(v.picklist(['global', 'my', 'team'])),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
  }),
  response: LabelArraySchema,
})

export const postWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  json: v.array(LabelCreateSchema),
  response: LabelArraySchema,
})

export const deleteWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.object({ name: v.string(), prefix: v.optional(v.string()) }),
})

export const putWikiRestApiTemplateHandler = defineHandler({
  json: ContentTemplateUpdateSchema,
  response: ContentTemplateSchema,
})

export const postWikiRestApiTemplateHandler = defineHandler({
  json: ContentTemplateCreateSchema,
  response: ContentTemplateSchema,
})

export const getWikiRestApiTemplateBlueprintHandler = defineHandler({
  query: v.object({
    spaceKey: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['body', 'body.storage'])),
      ),
    ),
  }),
  response: BlueprintTemplateArraySchema,
})

export const getWikiRestApiTemplatePageHandler = defineHandler({
  query: v.object({
    spaceKey: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['body', 'body.storage'])),
      ),
    ),
  }),
  response: ContentTemplateArraySchema,
})

export const getWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: v.object({ contentTemplateId: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['body', 'body.storage'])),
      ),
    }),
  ),
  response: ContentTemplateSchema,
})

export const deleteWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: v.object({ contentTemplateId: v.string() }),
})

export const getWikiRestApiUserHandler = defineHandler({
  query: v.object({
    accountId: v.string(),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
      ),
    ),
  }),
  response: UserSchema,
})

export const getWikiRestApiUserAnonymousHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('operations')),
      ),
    }),
  ),
  response: UserAnonymousSchema,
})

export const getWikiRestApiUserCurrentHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
      ),
    }),
  ),
  response: UserSchema,
})

export const getWikiRestApiUserMemberofHandler = defineHandler({
  query: v.object({
    accountId: v.string(),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
  }),
  response: GroupArrayWithLinksSchema,
})

export const getWikiRestApiUserBulkHandler = defineHandler({
  query: v.object({
    accountId: v.string(),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
      ),
    ),
  }),
  response: BulkUserLookupArraySchema,
})

export const getWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  response: UserWatchSchema,
})

export const postWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
})

export const deleteWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  header: v.object({ 'x-atlassian-token': v.optional(v.string(), 'no-check') }),
})

export const getWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: v.object({ labelName: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  response: UserWatchSchema,
})

export const postWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: v.object({ labelName: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  header: v.object({ 'x-atlassian-token': v.optional(v.string(), 'no-check') }),
})

export const deleteWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: v.object({ labelName: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
})

export const getWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  response: UserWatchSchema,
})

export const postWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
  header: v.object({ 'x-atlassian-token': v.optional(v.string(), 'no-check') }),
})

export const deleteWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: v.object({ spaceKey: v.string() }),
  query: v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
})

export const getWikiRestApiUserEmailHandler = defineHandler({
  query: v.object({ accountId: v.string() }),
  response: AccountIdEmailRecordSchema,
})

export const getWikiRestApiUserEmailBulkHandler = defineHandler({
  query: v.object({
    accountId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: AccountIdEmailRecordArraySchema,
})

export const getWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const postWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const deleteWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: v.object({
    moduleKey: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const getWikiRestApiAnalyticsContentContentIdViewsHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  query: v.partial(v.object({ fromDate: v.string() })),
  response: v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The content ID.')),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of views for the content.'),
      ),
    }),
  ),
})

export const getWikiRestApiAnalyticsContentContentIdViewersHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  query: v.partial(v.object({ fromDate: v.string() })),
  response: v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The content ID.')),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of distinct viewers for the content.'),
      ),
    }),
  ),
})

export const getWikiRestApiUserUserIdPropertyHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(25),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
  }),
  response: UserPropertyKeyArraySchema,
})

export const getWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
  response: UserPropertySchema,
})

export const putWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
  json: UserPropertyUpdateSchema,
})

export const postWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
  json: UserPropertyCreateSchema,
})

export const deleteWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
})
