import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountIdSchema = z.object({ accountId: z.string() })

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountIdEmailRecordSchema = z.object({ accountId: z.string(), email: z.string() })

export type AccountIdEmailRecord = z.infer<typeof AccountIdEmailRecordSchema>

export const AccountIdEmailRecordArraySchema = z.array(AccountIdEmailRecordSchema)

export type AccountIdEmailRecordArray = z.infer<typeof AccountIdEmailRecordArraySchema>

export const AffectedObjectSchema = z.object({ name: z.string(), objectType: z.string() })

export type AffectedObject = z.infer<typeof AffectedObjectSchema>

export const AsyncIdSchema = z.object({ asyncId: z.string() })

export type AsyncId = z.infer<typeof AsyncIdSchema>

export const AsyncIdArraySchema = z.array(AsyncIdSchema)

export type AsyncIdArray = z.infer<typeof AsyncIdArraySchema>

export const AttachmentUpdateSchema = z.object({
  version: z
    .object({ number: z.int32().meta({ description: 'The version number.' }) })
    .meta({
      description:
        'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
    }),
  id: z.string().meta({ description: 'The ID of the attachment to be updated.' }),
  type: z.literal('attachment').meta({ description: 'Set this to `attachment`.' }),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The updated name of the attachment.' })
    .exactOptional(),
  metadata: z
    .object({
      mediaType: z
        .string()
        .meta({ description: "The media type of the attachment, e.g. 'img/jpg'." })
        .exactOptional(),
      comment: z.string().meta({ description: 'The comment for this update.' }).exactOptional(),
    })
    .exactOptional(),
  container: z
    .object({
      id: z.string().meta({ description: 'The `id` of the parent content.' }),
      type: z
        .string()
        .meta({
          description:
            'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
        }),
    })
    .meta({ description: 'The new content to attach the attachment to.' })
    .exactOptional(),
})

export type AttachmentUpdate = z.infer<typeof AttachmentUpdateSchema>

export const OperationCheckResultSchema = z
  .object({
    operation: z
      .enum([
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
      ])
      .meta({ description: 'The operation itself.' }),
    targetType: z
      .string()
      .meta({
        description:
          'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
      }),
  })
  .meta({ description: 'An operation and the target entity that it applies to, e.g. create page.' })

export type OperationCheckResult = z.infer<typeof OperationCheckResultSchema>

export const GenericUserNameSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  })

export type GenericUserName = z.infer<typeof GenericUserNameSchema>

export const GenericUserKeySchema = z
  .string()
  .nullable()
  .meta({
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  })

export type GenericUserKey = z.infer<typeof GenericUserKeySchema>

export const GenericAccountIdSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
  })

export type GenericAccountId = z.infer<typeof GenericAccountIdSchema>

export const ChangedValueSchema = z.object({
  name: z.string(),
  oldValue: z.string(),
  hiddenOldValue: z.string().exactOptional(),
  newValue: z.string(),
  hiddenNewValue: z.string().exactOptional(),
})

export type ChangedValue = z.infer<typeof ChangedValueSchema>

export const AuditRecordSchema = z.object({
  author: z.object({
    type: z.literal('user').default('user'),
    displayName: z.string(),
    operations: z.array(OperationCheckResultSchema).nullable().exactOptional(),
    username: GenericUserNameSchema.exactOptional(),
    userKey: GenericUserKeySchema.exactOptional(),
    accountId: GenericAccountIdSchema.exactOptional(),
    accountType: z.string().exactOptional(),
    externalCollaborator: z
      .boolean()
      .meta({ description: 'This is deprecated. Use `isGuest` instead.' })
      .exactOptional(),
    isExternalCollaborator: z
      .boolean()
      .meta({
        description:
          'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
      })
      .exactOptional(),
    isGuest: z.boolean().meta({ description: 'Whether the user is a guest user' }).exactOptional(),
    publicName: z
      .string()
      .meta({
        description: 'The public name or nickname of the user. Will always contain a value.',
      })
      .exactOptional(),
  }),
  remoteAddress: z.string(),
  creationDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The creation date-time of the audit record, as a timestamp.' }),
  summary: z.string(),
  description: z.string(),
  category: z.string(),
  sysAdmin: z.boolean(),
  superAdmin: z.boolean().exactOptional(),
  affectedObject: AffectedObjectSchema,
  changedValues: z.array(ChangedValueSchema),
  associatedObjects: z.array(AffectedObjectSchema),
})

export type AuditRecord = z.infer<typeof AuditRecordSchema>

export const GenericLinksSchema = z.record(z.string(), z.xor([z.any(), z.string()]))

export type GenericLinks = z.infer<typeof GenericLinksSchema>

export const AuditRecordArraySchema = z.object({
  results: z.array(AuditRecordSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type AuditRecordArray = z.infer<typeof AuditRecordArraySchema>

export const AuditRecordCreateSchema = z.object({
  author: z
    .object({
      type: z.literal('user').default('user').meta({ description: "Set to 'user'." }),
      displayName: z
        .string()
        .meta({ description: 'The name that is displayed on the audit log in the Confluence UI.' })
        .exactOptional(),
      operations: z
        .array(OperationCheckResultSchema)
        .meta({ description: 'Always defaults to null.' })
        .exactOptional(),
      username: GenericUserNameSchema.exactOptional(),
      userKey: GenericUserKeySchema.exactOptional(),
    })
    .meta({
      description:
        "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
    })
    .exactOptional(),
  remoteAddress: z
    .string()
    .meta({ description: 'The IP address of the computer where the event was initiated from.' }),
  creationDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
    })
    .exactOptional(),
  summary: z
    .string()
    .meta({
      description:
        "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
    })
    .exactOptional(),
  sysAdmin: z
    .boolean()
    .default(false)
    .meta({ description: 'Indicates whether the event was actioned by a system administrator.' })
    .exactOptional(),
  affectedObject: AffectedObjectSchema.exactOptional(),
  changedValues: z
    .array(ChangedValueSchema)
    .meta({ description: 'The values that were changed in the event.' })
    .exactOptional(),
  associatedObjects: z
    .array(AffectedObjectSchema)
    .meta({
      description:
        'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
    })
    .exactOptional(),
})

export type AuditRecordCreate = z.infer<typeof AuditRecordCreateSchema>

export const ContentStateSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'identifier of content state. If 0, 1, or 2, this is a default space state',
    }),
  name: z.string().meta({ description: 'name of content state.' }),
  color: z.string().meta({ description: 'hex string representing color of state' }),
})

export type ContentState = z.infer<typeof ContentStateSchema>

export const AvailableContentStatesSchema = z.object({
  spaceContentStates: z
    .array(ContentStateSchema)
    .meta({
      description:
        'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
    }),
  customContentStates: z
    .array(ContentStateSchema)
    .meta({
      description:
        'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
    }),
})

export type AvailableContentStates = z.infer<typeof AvailableContentStatesSchema>

export const LabelSchema = z.object({
  prefix: z.string(),
  name: z.string(),
  id: z.string(),
  label: z.string(),
})

export type Label = z.infer<typeof LabelSchema>

export const EmbeddableSchema = z.any()

export type Embeddable = z.infer<typeof EmbeddableSchema>

export const EmbeddedContentSchema = z.looseObject({
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  entityType: z.string().exactOptional(),
  entity: EmbeddableSchema.exactOptional(),
})

export type EmbeddedContent = z.infer<typeof EmbeddedContentSchema>

export const SuperBatchWebResourcesSchema = z.object({
  uris: z
    .object({
      all: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      css: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      js: z.xor([z.array(z.string()), z.string()]).exactOptional(),
    })
    .exactOptional(),
  tags: z
    .object({
      all: z.string().exactOptional(),
      css: z.string().exactOptional(),
      data: z.string().exactOptional(),
      js: z.string().exactOptional(),
    })
    .exactOptional(),
  metatags: z.string().exactOptional(),
  _expandable: z.any().exactOptional(),
})

export type SuperBatchWebResources = z.infer<typeof SuperBatchWebResourcesSchema>

export const WebResourceDependenciesSchema = z.object({
  _expandable: z
    .looseObject({ uris: z.xor([z.string(), z.any()]).exactOptional() })
    .exactOptional(),
  keys: z.array(z.string()).exactOptional(),
  contexts: z.array(z.string()).exactOptional(),
  uris: z
    .object({
      all: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      css: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      js: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      _expandable: z
        .looseObject({
          css: z.xor([z.array(z.string()), z.string()]).exactOptional(),
          js: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  tags: z
    .object({
      all: z.string().exactOptional(),
      css: z.string().exactOptional(),
      data: z.string().exactOptional(),
      js: z.string().exactOptional(),
      _expandable: z.any().exactOptional(),
    })
    .exactOptional(),
  superbatch: SuperBatchWebResourcesSchema.exactOptional(),
})

export type WebResourceDependencies = z.infer<typeof WebResourceDependenciesSchema>

export const ContentBodySchema = z.object({
  value: z.string(),
  representation: z.enum([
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
  embeddedContent: z.array(EmbeddedContentSchema).exactOptional(),
  webresource: WebResourceDependenciesSchema.exactOptional(),
  mediaToken: z
    .object({
      collectionIds: z.array(z.string()).exactOptional(),
      contentId: z.string().exactOptional(),
      expiryDateTime: z.string().exactOptional(),
      fileIds: z.array(z.string()).exactOptional(),
      token: z.string().exactOptional(),
    })
    .exactOptional(),
  _expandable: z
    .object({
      content: z.string().exactOptional(),
      embeddedContent: z.string().exactOptional(),
      webresource: z.string().exactOptional(),
      mediaToken: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type ContentBody = z.infer<typeof ContentBodySchema>

export const ContentTemplateBodySchema = z
  .object({
    view: ContentBodySchema.exactOptional(),
    export_view: ContentBodySchema.exactOptional(),
    styled_view: ContentBodySchema.exactOptional(),
    storage: ContentBodySchema.exactOptional(),
    editor: ContentBodySchema.exactOptional(),
    editor2: ContentBodySchema.exactOptional(),
    wiki: ContentBodySchema.exactOptional(),
    atlas_doc_format: ContentBodySchema.exactOptional(),
    anonymous_export_view: ContentBodySchema.exactOptional(),
  })
  .meta({
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  })

export type ContentTemplateBody = z.infer<typeof ContentTemplateBodySchema>

export const BlueprintTemplateSchema = z.object({
  templateId: z.string(),
  originalTemplate: z.object({ pluginKey: z.string(), moduleKey: z.string() }),
  referencingBlueprint: z.string(),
  name: z.string(),
  description: z.string(),
  space: z.any().exactOptional(),
  labels: z.array(LabelSchema),
  templateType: z.string(),
  editorVersion: z.string().exactOptional(),
  body: ContentTemplateBodySchema.exactOptional(),
  _expandable: z.object({ body: z.string().exactOptional() }).exactOptional(),
  _links: GenericLinksSchema,
})

export type BlueprintTemplate = z.infer<typeof BlueprintTemplateSchema>

export const BlueprintTemplateArraySchema = z.object({
  results: z.array(BlueprintTemplateSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type BlueprintTemplateArray = z.infer<typeof BlueprintTemplateArraySchema>

export const ButtonLookAndFeelSchema = z
  .object({ backgroundColor: z.string(), color: z.string() })
  .nullable()

export type ButtonLookAndFeel = z.infer<typeof ButtonLookAndFeelSchema>

export const BreadcrumbSchema = z.object({
  label: z.string(),
  url: z.string(),
  separator: z.string(),
})

export type Breadcrumb = z.infer<typeof BreadcrumbSchema>

export const ConnectModuleSchema = z
  .object({})
  .meta({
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
  })

export type ConnectModule = z.infer<typeof ConnectModuleSchema>

export const ConnectModulesSchema = z
  .object({
    modules: z
      .array(ConnectModuleSchema)
      .meta({
        description:
          'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
      }),
  })
  .meta({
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
  })

export type ConnectModules = z.infer<typeof ConnectModulesSchema>

export const ContainerSchema = z
  .any()
  .nullable()
  .meta({
    description:
      'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
  })

export type Container = z.infer<typeof ContainerSchema>

export const ContainerLookAndFeelSchema = z
  .object({
    background: z.string(),
    backgroundAttachment: z.string().nullable().exactOptional(),
    backgroundBlendMode: z.string().nullable().exactOptional(),
    backgroundClip: z.string().nullable().exactOptional(),
    backgroundColor: z.string().nullable(),
    backgroundImage: z.string().nullable(),
    backgroundOrigin: z.string().nullable().exactOptional(),
    backgroundPosition: z.string().nullable().exactOptional(),
    backgroundRepeat: z.string().nullable().exactOptional(),
    backgroundSize: z.string().nullable(),
    padding: z.string(),
    borderRadius: z.string(),
  })
  .nullable()

export type ContainerLookAndFeel = z.infer<typeof ContainerLookAndFeelSchema>

export const ContainerSummarySchema = z.object({ title: z.string(), displayUrl: z.string() })

export type ContainerSummary = z.infer<typeof ContainerSummarySchema>

export const IconSchema = z
  .object({ path: z.string(), width: z.int32(), height: z.int32(), isDefault: z.boolean() })
  .nullable()
  .meta({
    description:
      "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
  })

export type Icon = z.infer<typeof IconSchema>

export const UserDetailsSchema = z.object({
  business: z
    .object({
      position: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      department: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      location: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  personal: z
    .object({
      phone: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      im: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      website: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const SpaceDescriptionSchema = z.looseObject({
  value: z.string(),
  representation: z.enum(['plain', 'view']),
  embeddedContent: z.array(z.object({})),
})

export type SpaceDescription = z.infer<typeof SpaceDescriptionSchema>

export const ContentChildTypeSchema = z
  .looseObject({
    attachment: z.object({ value: z.boolean(), _links: GenericLinksSchema }).exactOptional(),
    comment: z.object({ value: z.boolean(), _links: GenericLinksSchema }).exactOptional(),
    page: z.object({ value: z.boolean(), _links: GenericLinksSchema }).exactOptional(),
    _expandable: z
      .object({
        all: z.string().exactOptional(),
        attachment: z.string().exactOptional(),
        comment: z.string().exactOptional(),
        page: z.string().exactOptional(),
        whiteboard: z.string().exactOptional(),
        database: z.string().exactOptional(),
        embed: z.string().exactOptional(),
        folder: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
  })

export type ContentChildType = z.infer<typeof ContentChildTypeSchema>

export const GroupSchema = z.object({
  type: z.literal('group').default('group'),
  name: z.string(),
  id: z.string(),
  usageType: z
    .enum(['USERBASE_GROUP', 'TEAM_COLLABORATION'])
    .default('USERBASE_GROUP')
    .meta({
      description:
        'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
    })
    .exactOptional(),
  managedBy: z
    .enum(['ADMINS', 'EXTERNAL', 'TEAM_MEMBERS', 'OPEN'])
    .default('ADMINS')
    .meta({
      description:
        'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const GroupArraySchema = z.object({
  results: z.array(GroupSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
})

export type GroupArray = z.infer<typeof GroupArraySchema>

export const LabelArraySchema = z.object({
  results: z.array(LabelSchema),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32(),
  _links: GenericLinksSchema.exactOptional(),
})

export type LabelArray = z.infer<typeof LabelArraySchema>

export const SpaceSettingsSchema = z
  .object({
    routeOverrideEnabled: z
      .boolean()
      .meta({
        description:
          'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
      }),
    editor: z
      .object({ page: z.string(), blogpost: z.string(), default: z.string() })
      .exactOptional(),
    contentMode: z
      .enum(['standard', 'compact'])
      .nullable()
      .meta({
        description:
          'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
      })
      .exactOptional(),
    spaceKey: z.string().exactOptional(),
    _links: GenericLinksSchema,
  })
  .nullable()

export type SpaceSettings = z.infer<typeof SpaceSettingsSchema>

export const ThemeSchema = z.object({
  themeKey: z.string(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  icon: IconSchema.exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type Theme = z.infer<typeof ThemeSchema>

export const MenusLookAndFeelSchema = z.object({
  hoverOrFocus: z.object({ backgroundColor: z.string() }),
  color: z.string(),
})

export type MenusLookAndFeel = z.infer<typeof MenusLookAndFeelSchema>

export const NavigationLookAndFeelSchema = z
  .object({
    color: z.string(),
    highlightColor: z.string().nullable().exactOptional(),
    hoverOrFocus: z.object({ backgroundColor: z.string(), color: z.string() }),
  })
  .nullable()

export type NavigationLookAndFeel = z.infer<typeof NavigationLookAndFeelSchema>

export const SearchFieldLookAndFeelSchema = z
  .object({ backgroundColor: z.string(), color: z.string() })
  .nullable()

export type SearchFieldLookAndFeel = z.infer<typeof SearchFieldLookAndFeelSchema>

export const HeaderLookAndFeelSchema = z.object({
  backgroundColor: z.string(),
  button: ButtonLookAndFeelSchema,
  primaryNavigation: NavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema,
  search: SearchFieldLookAndFeelSchema,
})

export type HeaderLookAndFeel = z.infer<typeof HeaderLookAndFeelSchema>

export const TopNavigationLookAndFeelSchema = z.object({
  color: z.string().nullable().exactOptional(),
  highlightColor: z.string(),
  hoverOrFocus: z
    .object({ backgroundColor: z.string().exactOptional(), color: z.string().exactOptional() })
    .exactOptional(),
})

export type TopNavigationLookAndFeel = z.infer<typeof TopNavigationLookAndFeelSchema>

export const HorizontalHeaderLookAndFeelSchema = z.object({
  backgroundColor: z.string(),
  button: ButtonLookAndFeelSchema.exactOptional(),
  primaryNavigation: TopNavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema.exactOptional(),
  search: SearchFieldLookAndFeelSchema.exactOptional(),
})

export type HorizontalHeaderLookAndFeel = z.infer<typeof HorizontalHeaderLookAndFeelSchema>

export const ScreenLookAndFeelSchema = z.object({
  background: z.string(),
  backgroundAttachment: z.string().nullable().exactOptional(),
  backgroundBlendMode: z.string().nullable().exactOptional(),
  backgroundClip: z.string().nullable().exactOptional(),
  backgroundColor: z.string().nullable().exactOptional(),
  backgroundImage: z.string().nullable().exactOptional(),
  backgroundOrigin: z.string().nullable().exactOptional(),
  backgroundPosition: z.string().nullable().exactOptional(),
  backgroundRepeat: z.string().nullable().exactOptional(),
  backgroundSize: z.string().nullable().exactOptional(),
  layer: z
    .object({ width: z.string().exactOptional(), height: z.string().exactOptional() })
    .nullable()
    .exactOptional(),
  gutterTop: z.string().nullable().exactOptional(),
  gutterRight: z.string().nullable().exactOptional(),
  gutterBottom: z.string().nullable().exactOptional(),
  gutterLeft: z.string().nullable().exactOptional(),
})

export type ScreenLookAndFeel = z.infer<typeof ScreenLookAndFeelSchema>

export const ContentLookAndFeelSchema = z.object({
  screen: ScreenLookAndFeelSchema.exactOptional(),
  container: ContainerLookAndFeelSchema.exactOptional(),
  header: ContainerLookAndFeelSchema.exactOptional(),
  body: ContainerLookAndFeelSchema.exactOptional(),
})

export type ContentLookAndFeel = z.infer<typeof ContentLookAndFeelSchema>

export const LookAndFeelSchema = z.object({
  headings: z.object({ color: z.string() }),
  links: z.object({ color: z.string() }),
  menus: MenusLookAndFeelSchema,
  header: HeaderLookAndFeelSchema,
  horizontalHeader: HorizontalHeaderLookAndFeelSchema.exactOptional(),
  content: ContentLookAndFeelSchema,
  bordersAndDividers: z.object({ color: z.string() }),
  spaceReference: z.object({}).nullable().exactOptional(),
})

export type LookAndFeel = z.infer<typeof LookAndFeelSchema>

type VersionType = {
  by?: z.infer<typeof UserSchema>
  when: string | null
  friendlyWhen?: string | null
  message?: string | null
  number: number
  minorEdit: boolean
  content?: z.infer<typeof ContentSchema>
  collaborators?: z.infer<typeof UsersUserKeysSchema>
  _expandable?: { content?: string; collaborators?: string }
  _links?: z.infer<typeof GenericLinksSchema>
  contentTypeModified?: boolean
  confRev?: string | null
  syncRev?: string | null
  syncRevSource?: string | null
} | null

export const VersionSchema: z.ZodType<VersionType> = z
  .looseObject({
    by: z.lazy(() => UserSchema).exactOptional(),
    when: z.iso.datetime({ offset: true }).nullable(),
    friendlyWhen: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    number: z
      .int32()
      .meta({ description: 'Set this to the current version number incremented by one' }),
    minorEdit: z
      .boolean()
      .meta({
        description:
          "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      }),
    content: z.lazy(() => ContentSchema).exactOptional(),
    collaborators: z.lazy(() => UsersUserKeysSchema).exactOptional(),
    _expandable: z
      .object({ content: z.string().exactOptional(), collaborators: z.string().exactOptional() })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
    contentTypeModified: z
      .boolean()
      .meta({ description: 'True if content type is modifed in this version (e.g. page to blog)' })
      .exactOptional(),
    confRev: z
      .string()
      .nullable()
      .meta({
        description: 'The revision id provided by confluence to be used as a revision in Synchrony',
      })
      .exactOptional(),
    syncRev: z
      .string()
      .nullable()
      .meta({ description: 'The revision id provided by Synchrony' })
      .exactOptional(),
    syncRevSource: z
      .string()
      .nullable()
      .meta({ description: 'Source of the synchrony revision' })
      .exactOptional(),
  })
  .nullable()

export type Version = z.infer<typeof VersionSchema>

type UserType = {
  type: 'known' | 'unknown' | 'anonymous' | 'user'
  username?: z.infer<typeof GenericUserNameSchema>
  userKey?: z.infer<typeof GenericUserKeySchema>
  accountId?: z.infer<typeof GenericAccountIdSchema>
  accountType?: 'atlassian' | 'app' | ''
  email?: string | null
  publicName?: string
  profilePicture?: z.infer<typeof IconSchema>
  displayName?: string | null
  timeZone?: string | null
  externalCollaborator?: boolean
  isExternalCollaborator?: boolean
  isGuest?: boolean
  operations?: z.infer<typeof OperationCheckResultSchema>[] | null
  details?: z.infer<typeof UserDetailsSchema>
  personalSpace?: z.infer<typeof SpaceSchema>
  _expandable?: { operations?: string; details?: string; personalSpace?: string }
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const UserSchema: z.ZodType<UserType> = z
  .looseObject({
    type: z.enum(['known', 'unknown', 'anonymous', 'user']),
    username: GenericUserNameSchema.exactOptional(),
    userKey: GenericUserKeySchema.exactOptional(),
    accountId: GenericAccountIdSchema.exactOptional(),
    accountType: z
      .enum(['atlassian', 'app', ''])
      .meta({
        description:
          'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description:
          "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      })
      .exactOptional(),
    publicName: z
      .string()
      .meta({
        description: 'The public name or nickname of the user. Will always contain a value.',
      })
      .exactOptional(),
    profilePicture: IconSchema.exactOptional(),
    displayName: z
      .string()
      .nullable()
      .meta({
        description:
          "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      })
      .exactOptional(),
    timeZone: z
      .string()
      .nullable()
      .meta({
        description:
          "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      })
      .exactOptional(),
    externalCollaborator: z
      .boolean()
      .meta({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      })
      .exactOptional(),
    isExternalCollaborator: z
      .boolean()
      .meta({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      })
      .exactOptional(),
    isGuest: z.boolean().meta({ description: 'Whether the user is a guest user' }).exactOptional(),
    operations: z.array(OperationCheckResultSchema).nullable().exactOptional(),
    details: UserDetailsSchema.exactOptional(),
    personalSpace: z.lazy(() => SpaceSchema).exactOptional(),
    _expandable: z
      .object({
        operations: z.string().exactOptional(),
        details: z.string().exactOptional(),
        personalSpace: z.string().exactOptional(),
      })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .nullable()

export type User = z.infer<typeof UserSchema>

type SpaceType = {
  id?: number
  key: string
  alias?: string
  name: string
  icon?: z.infer<typeof IconSchema>
  description?: {
    plain?: z.infer<typeof SpaceDescriptionSchema>
    view?: z.infer<typeof SpaceDescriptionSchema>
    _expandable?: { view?: string; plain?: string }
  }
  homepage?: z.infer<typeof ContentSchema>
  type: string
  metadata?: { labels?: z.infer<typeof LabelArraySchema>; _expandable?: { [key: string]: unknown } }
  operations?: z.infer<typeof OperationCheckResultSchema>[]
  permissions?: z.infer<typeof SpacePermissionSchema>[]
  status: string
  settings?: z.infer<typeof SpaceSettingsSchema>
  theme?: z.infer<typeof ThemeSchema>
  lookAndFeel?: z.infer<typeof LookAndFeelSchema>
  history?: { createdDate: string; createdBy?: z.infer<typeof UserSchema> }
  _expandable: {
    settings?: string
    metadata?: string
    operations?: string
    lookAndFeel?: string
    permissions?: string
    icon?: string
    description?: string
    theme?: string
    history?: string
    homepage?: string
    identifiers?: string
  }
  _links: z.infer<typeof GenericLinksSchema>
} | null

export const SpaceSchema: z.ZodType<SpaceType> = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    key: z.string(),
    alias: z.string().exactOptional(),
    name: z.string(),
    icon: IconSchema.exactOptional(),
    description: z
      .object({
        plain: SpaceDescriptionSchema.exactOptional(),
        view: SpaceDescriptionSchema.exactOptional(),
        _expandable: z
          .object({ view: z.string().exactOptional(), plain: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    homepage: z.lazy(() => ContentSchema).exactOptional(),
    type: z.string(),
    metadata: z
      .object({
        labels: LabelArraySchema.exactOptional(),
        _expandable: z.object({}).exactOptional(),
      })
      .exactOptional(),
    operations: z.array(OperationCheckResultSchema).exactOptional(),
    permissions: z.array(z.lazy(() => SpacePermissionSchema)).exactOptional(),
    status: z.string(),
    settings: SpaceSettingsSchema.exactOptional(),
    theme: ThemeSchema.exactOptional(),
    lookAndFeel: LookAndFeelSchema.exactOptional(),
    history: z
      .object({
        createdDate: z.iso.datetime({ offset: true }),
        createdBy: z.lazy(() => UserSchema).exactOptional(),
      })
      .exactOptional(),
    _expandable: z.object({
      settings: z.string().exactOptional(),
      metadata: z.string().exactOptional(),
      operations: z.string().exactOptional(),
      lookAndFeel: z.string().exactOptional(),
      permissions: z.string().exactOptional(),
      icon: z.string().exactOptional(),
      description: z.string().exactOptional(),
      theme: z.string().exactOptional(),
      history: z.string().exactOptional(),
      homepage: z.string().exactOptional(),
      identifiers: z.string().exactOptional(),
    }),
    _links: GenericLinksSchema,
  })
  .nullable()

export type Space = z.infer<typeof SpaceSchema>

type ContentType = {
  id?: string
  type: string
  status: string
  title?: string
  space?: z.infer<typeof SpaceSchema>
  history?: z.infer<typeof ContentHistorySchema>
  version?: z.infer<typeof VersionSchema>
  ancestors?: ContentType[] | null
  operations?: z.infer<typeof OperationCheckResultSchema>[]
  children?: z.infer<typeof ContentChildrenSchema>
  childTypes?: z.infer<typeof ContentChildTypeSchema>
  descendants?: z.infer<typeof ContentChildrenSchema>
  container?: z.infer<typeof ContainerSchema>
  body?: {
    view?: z.infer<typeof ContentBodySchema>
    export_view?: z.infer<typeof ContentBodySchema>
    styled_view?: z.infer<typeof ContentBodySchema>
    storage?: z.infer<typeof ContentBodySchema>
    wiki?: z.infer<typeof ContentBodySchema>
    editor?: z.infer<typeof ContentBodySchema>
    editor2?: z.infer<typeof ContentBodySchema>
    anonymous_export_view?: z.infer<typeof ContentBodySchema>
    atlas_doc_format?: z.infer<typeof ContentBodySchema>
    dynamic?: z.infer<typeof ContentBodySchema>
    raw?: z.infer<typeof ContentBodySchema>
    _expandable?: {
      editor?: string
      view?: string
      export_view?: string
      styled_view?: string
      storage?: string
      editor2?: string
      anonymous_export_view?: string
      atlas_doc_format?: string
      wiki?: string
      dynamic?: string
      raw?: string
    }
  }
  restrictions?: {
    read?: z.infer<typeof ContentRestrictionSchema>
    update?: z.infer<typeof ContentRestrictionSchema>
    _expandable?: { read?: string; update?: string }
    _links?: z.infer<typeof GenericLinksSchema>
  }
  metadata?: z.infer<typeof ContentMetadataSchema>
  macroRenderedOutput?: { [key: string]: { [key: string]: unknown } }
  extensions?: { [key: string]: unknown }
  _expandable?: {
    childTypes?: string
    container?: string
    metadata?: string
    operations?: string
    children?: string
    restrictions?: string
    history?: string
    ancestors?: string
    body?: string
    version?: string
    descendants?: string
    space?: string
    extensions?: string
    schedulePublishDate?: string
    schedulePublishInfo?: string
    macroRenderedOutput?: string
  }
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const ContentSchema: z.ZodType<ContentType> = z
  .looseObject({
    id: z.string().exactOptional(),
    type: z.string().meta({ description: 'Can be "page", "blogpost", "attachment" or "content"' }),
    status: z.string(),
    title: z.string().exactOptional(),
    space: z.lazy(() => SpaceSchema).exactOptional(),
    history: z.lazy(() => ContentHistorySchema).exactOptional(),
    version: z.lazy(() => VersionSchema).exactOptional(),
    ancestors: z
      .array(z.lazy(() => ContentSchema))
      .nullable()
      .exactOptional(),
    operations: z.array(OperationCheckResultSchema).exactOptional(),
    children: z.lazy(() => ContentChildrenSchema).exactOptional(),
    childTypes: ContentChildTypeSchema.exactOptional(),
    descendants: z.lazy(() => ContentChildrenSchema).exactOptional(),
    container: ContainerSchema.exactOptional(),
    body: z
      .object({
        view: ContentBodySchema.exactOptional(),
        export_view: ContentBodySchema.exactOptional(),
        styled_view: ContentBodySchema.exactOptional(),
        storage: ContentBodySchema.exactOptional(),
        wiki: ContentBodySchema.exactOptional(),
        editor: ContentBodySchema.exactOptional(),
        editor2: ContentBodySchema.exactOptional(),
        anonymous_export_view: ContentBodySchema.exactOptional(),
        atlas_doc_format: ContentBodySchema.exactOptional(),
        dynamic: ContentBodySchema.exactOptional(),
        raw: ContentBodySchema.exactOptional(),
        _expandable: z
          .object({
            editor: z.string().exactOptional(),
            view: z.string().exactOptional(),
            export_view: z.string().exactOptional(),
            styled_view: z.string().exactOptional(),
            storage: z.string().exactOptional(),
            editor2: z.string().exactOptional(),
            anonymous_export_view: z.string().exactOptional(),
            atlas_doc_format: z.string().exactOptional(),
            wiki: z.string().exactOptional(),
            dynamic: z.string().exactOptional(),
            raw: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    restrictions: z
      .object({
        read: z.lazy(() => ContentRestrictionSchema).exactOptional(),
        update: z.lazy(() => ContentRestrictionSchema).exactOptional(),
        _expandable: z
          .object({ read: z.string().exactOptional(), update: z.string().exactOptional() })
          .exactOptional(),
        _links: GenericLinksSchema.exactOptional(),
      })
      .exactOptional(),
    metadata: z.lazy(() => ContentMetadataSchema).exactOptional(),
    macroRenderedOutput: z.record(z.string(), z.object({})).exactOptional(),
    extensions: z.object({}).exactOptional(),
    _expandable: z
      .object({
        childTypes: z.string().exactOptional(),
        container: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        operations: z.string().exactOptional(),
        children: z.string().exactOptional(),
        restrictions: z.string().exactOptional(),
        history: z.string().exactOptional(),
        ancestors: z.string().exactOptional(),
        body: z.string().exactOptional(),
        version: z.string().exactOptional(),
        descendants: z.string().exactOptional(),
        space: z.string().exactOptional(),
        extensions: z.string().exactOptional(),
        schedulePublishDate: z.string().exactOptional(),
        schedulePublishInfo: z.string().exactOptional(),
        macroRenderedOutput: z.string().exactOptional(),
      })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Base object for all content types.' })

export type Content = z.infer<typeof ContentSchema>

type ContentHistoryType = {
  latest: boolean
  createdBy?: z.infer<typeof UserSchema>
  ownedBy?: z.infer<typeof UserSchema>
  lastOwnedBy?: z.infer<typeof UserSchema>
  createdDate?: string
  lastUpdated?: z.infer<typeof VersionSchema>
  previousVersion?: z.infer<typeof VersionSchema>
  contributors?: { publishers?: z.infer<typeof UsersUserKeysSchema> }
  nextVersion?: z.infer<typeof VersionSchema>
  _expandable?: {
    lastUpdated?: string
    previousVersion?: string
    contributors?: string
    nextVersion?: string
    ownedBy?: string
    lastOwnedBy?: string
  }
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const ContentHistorySchema: z.ZodType<ContentHistoryType> = z
  .object({
    latest: z.boolean(),
    createdBy: z.lazy(() => UserSchema).exactOptional(),
    ownedBy: z.lazy(() => UserSchema).exactOptional(),
    lastOwnedBy: z.lazy(() => UserSchema).exactOptional(),
    createdDate: z.iso.datetime({ offset: true }).exactOptional(),
    lastUpdated: z.lazy(() => VersionSchema).exactOptional(),
    previousVersion: z.lazy(() => VersionSchema).exactOptional(),
    contributors: z
      .object({ publishers: z.lazy(() => UsersUserKeysSchema).exactOptional() })
      .exactOptional(),
    nextVersion: z.lazy(() => VersionSchema).exactOptional(),
    _expandable: z
      .object({
        lastUpdated: z.string().exactOptional(),
        previousVersion: z.string().exactOptional(),
        contributors: z.string().exactOptional(),
        nextVersion: z.string().exactOptional(),
        ownedBy: z.string().exactOptional(),
        lastOwnedBy: z.string().exactOptional(),
      })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .nullable()

export type ContentHistory = z.infer<typeof ContentHistorySchema>

type UsersUserKeysType = {
  users?: z.infer<typeof UserSchema>[]
  userKeys?: string[]
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const UsersUserKeysSchema: z.ZodType<UsersUserKeysType> = z
  .looseObject({
    users: z.array(z.lazy(() => UserSchema)).exactOptional(),
    userKeys: z.array(z.string()).exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .refine((val) => ['userAccountIds'].every((key) => key in val))
  .nullable()

export type UsersUserKeys = z.infer<typeof UsersUserKeysSchema>

type ContentChildrenType = {
  attachment?: z.infer<typeof ContentArraySchema>
  comment?: z.infer<typeof ContentArraySchema>
  page?: z.infer<typeof ContentArraySchema>
  whiteboard?: z.infer<typeof ContentArraySchema>
  database?: z.infer<typeof ContentArraySchema>
  embed?: z.infer<typeof ContentArraySchema>
  folder?: z.infer<typeof ContentArraySchema>
  _expandable?: {
    attachment?: string
    comment?: string
    page?: string
    whiteboard?: string
    database?: string
    embed?: string
    folder?: string
  }
  _links?: z.infer<typeof GenericLinksSchema>
}

export const ContentChildrenSchema: z.ZodType<ContentChildrenType> = z.looseObject({
  attachment: z.lazy(() => ContentArraySchema).exactOptional(),
  comment: z.lazy(() => ContentArraySchema).exactOptional(),
  page: z.lazy(() => ContentArraySchema).exactOptional(),
  whiteboard: z.lazy(() => ContentArraySchema).exactOptional(),
  database: z.lazy(() => ContentArraySchema).exactOptional(),
  embed: z.lazy(() => ContentArraySchema).exactOptional(),
  folder: z.lazy(() => ContentArraySchema).exactOptional(),
  _expandable: z
    .looseObject({
      attachment: z.string().exactOptional(),
      comment: z.string().exactOptional(),
      page: z.string().exactOptional(),
      whiteboard: z.string().exactOptional(),
      database: z.string().exactOptional(),
      embed: z.string().exactOptional(),
      folder: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type ContentChildren = z.infer<typeof ContentChildrenSchema>

type ContentArrayType = {
  results: z.infer<typeof ContentSchema>[]
  start?: number
  limit?: number
  size: number
  _links: z.infer<typeof GenericLinksSchema>
}

export const ContentArraySchema: z.ZodType<ContentArrayType> = z.object({
  results: z.array(z.lazy(() => ContentSchema)),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ContentArray = z.infer<typeof ContentArraySchema>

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
  restrictions?: {
    user?: z.infer<typeof UserArraySchema>
    group?: z.infer<typeof GroupArraySchema>
    _expandable?: { user?: string; group?: string }
  }
  content?: z.infer<typeof ContentSchema>
  _expandable: { restrictions?: string; content?: string }
  _links: z.infer<typeof GenericLinksSchema>
}

export const ContentRestrictionSchema: z.ZodType<ContentRestrictionType> = z.object({
  operation: z.enum([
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
  restrictions: z
    .object({
      user: z.lazy(() => UserArraySchema).exactOptional(),
      group: GroupArraySchema.exactOptional(),
      _expandable: z
        .object({ user: z.string().exactOptional(), group: z.string().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  content: z.lazy(() => ContentSchema).exactOptional(),
  _expandable: z.object({
    restrictions: z.string().exactOptional(),
    content: z.string().exactOptional(),
  }),
  _links: GenericLinksSchema,
})

export type ContentRestriction = z.infer<typeof ContentRestrictionSchema>

type UserArrayType = {
  results: z.infer<typeof UserSchema>[]
  start?: number
  limit?: number
  size?: number
  totalSize?: number
  _links?: z.infer<typeof GenericLinksSchema>
}

export const UserArraySchema: z.ZodType<UserArrayType> = z.object({
  results: z.array(z.lazy(() => UserSchema)),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32().exactOptional(),
  totalSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(0n)
    .meta({
      description:
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type UserArray = z.infer<typeof UserArraySchema>

type ContentMetadataType = {
  currentuser?: {
    favourited?: { isFavourite?: boolean; favouritedDate?: string }
    lastmodified?: { version?: z.infer<typeof VersionSchema>; friendlyLastModified?: string }
    lastcontributed?: { status?: string; when?: string }
    viewed?: { lastSeen?: string; friendlyLastSeen?: string }
    scheduled?: { [key: string]: unknown }
    _expandable?: {
      favourited?: string
      lastmodified?: string
      lastcontributed?: string
      viewed?: string
      scheduled?: string
    }
  }
  properties?: z.infer<typeof GenericLinksSchema>
  frontend?: { [key: string]: unknown }
  labels?: z.infer<typeof LabelArraySchema> | z.infer<typeof LabelSchema>[]
}

export const ContentMetadataSchema: z.ZodType<ContentMetadataType> = z
  .looseObject({
    currentuser: z
      .object({
        favourited: z
          .object({
            isFavourite: z.boolean().exactOptional(),
            favouritedDate: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        lastmodified: z
          .object({
            version: z.lazy(() => VersionSchema).exactOptional(),
            friendlyLastModified: z.string().exactOptional(),
          })
          .exactOptional(),
        lastcontributed: z
          .object({
            status: z.string().exactOptional(),
            when: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        viewed: z
          .object({
            lastSeen: z.iso.datetime({ offset: true }).exactOptional(),
            friendlyLastSeen: z.string().exactOptional(),
          })
          .exactOptional(),
        scheduled: z.object({}).exactOptional(),
        _expandable: z
          .object({
            favourited: z.string().exactOptional(),
            lastmodified: z.string().exactOptional(),
            lastcontributed: z.string().exactOptional(),
            viewed: z.string().exactOptional(),
            scheduled: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    properties: GenericLinksSchema.exactOptional(),
    frontend: z.any().exactOptional(),
    labels: z.xor([LabelArraySchema, z.array(LabelSchema)]).exactOptional(),
  })
  .meta({ description: 'Metadata object for page, blogpost, comment content' })

export type ContentMetadata = z.infer<typeof ContentMetadataSchema>

type SpacePermissionType = {
  id?: number
  subjects?: {
    user?: { results: z.infer<typeof UserSchema>[]; size: number; start?: number; limit?: number }
    group?: { results: z.infer<typeof GroupSchema>[]; size: number; start?: number; limit?: number }
    _expandable?: { user?: string; group?: string }
  }
  operation: z.infer<typeof OperationCheckResultSchema>
  anonymousAccess: boolean
  unlicensedAccess: boolean
}

export const SpacePermissionSchema: z.ZodType<SpacePermissionType> = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    subjects: z
      .object({
        user: z
          .object({
            results: z.array(z.lazy(() => UserSchema)),
            size: z.int32(),
            start: z.int32().exactOptional(),
            limit: z.int32().exactOptional(),
          })
          .exactOptional(),
        group: z
          .object({
            results: z.array(GroupSchema),
            size: z.int32(),
            start: z.int32().exactOptional(),
            limit: z.int32().exactOptional(),
          })
          .exactOptional(),
        _expandable: z
          .object({ user: z.string().exactOptional(), group: z.string().exactOptional() })
          .exactOptional(),
      })
      .meta({ description: 'The users and/or groups that the permission applies to.' })
      .exactOptional(),
    operation: OperationCheckResultSchema,
    anonymousAccess: z
      .boolean()
      .default(false)
      .meta({ description: 'Grant anonymous users permission to use the operation.' }),
    unlicensedAccess: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      }),
  })
  .meta({
    description:
      "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  })

export type SpacePermission = z.infer<typeof SpacePermissionSchema>

export const AttachmentPropertiesUpdateBodySchema = z.looseObject({
  id: z.string(),
  type: z.string().meta({ description: 'Set this to "attachment"' }),
  status: z.string().exactOptional(),
  title: z.string().exactOptional(),
  container: ContainerSchema.exactOptional(),
  metadata: z.object({ mediaType: z.string().exactOptional() }).exactOptional(),
  extensions: z.object({}).exactOptional(),
  version: VersionSchema,
})

export type AttachmentPropertiesUpdateBody = z.infer<typeof AttachmentPropertiesUpdateBodySchema>

export const ContentBlogpostSchema = z
  .intersection(
    ContentSchema,
    z.object({ metadata: ContentMetadataSchema, _links: GenericLinksSchema }),
  )
  .meta({ description: 'Representation of a blogpost (content)' })

export type ContentBlogpost = z.infer<typeof ContentBlogpostSchema>

export const ContentBlueprintDraftSchema = z.looseObject({
  version: z
    .looseObject({
      number: z.int32().meta({ description: 'The version number. Set this to `1`.' }),
    })
    .meta({ description: 'The version for the new content.' }),
  title: z
    .string()
    .max(255)
    .meta({
      description:
        "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
    }),
  type: z.literal('page').meta({ description: 'The type of content. Set this to `page`.' }),
  status: z
    .literal('current')
    .default('current')
    .meta({
      description: 'The status of the content. Set this to `current` or omit it altogether.',
    })
    .exactOptional(),
  space: z
    .looseObject({ key: z.string().meta({ description: 'The key of the space' }) })
    .meta({ description: 'The space for the content.' })
    .exactOptional(),
  ancestors: z
    .array(z.object({ id: z.string().meta({ description: 'The content ID of the ancestor.' }) }))
    .nullable()
    .meta({
      description:
        'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
    })
    .exactOptional(),
})

export type ContentBlueprintDraft = z.infer<typeof ContentBlueprintDraftSchema>

export const AsyncContentBodySchema = z.object({
  value: z.string().exactOptional(),
  representation: z
    .enum([
      'view',
      'export_view',
      'styled_view',
      'storage',
      'editor',
      'editor2',
      'anonymous_export_view',
      'wiki',
      'atlas_doc_format',
    ])
    .exactOptional(),
  renderTaskId: z.string().exactOptional(),
  error: z.string().exactOptional(),
  status: z
    .enum(['WORKING', 'QUEUED', 'FAILED', 'COMPLETED', 'RERUNNING'])
    .meta({
      description:
        "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
    })
    .exactOptional(),
  embeddedContent: z.array(EmbeddedContentSchema).exactOptional(),
  webresource: WebResourceDependenciesSchema.exactOptional(),
  mediaToken: z
    .object({
      collectionIds: z.array(z.string()).exactOptional(),
      contentId: z.string().exactOptional(),
      expiryDateTime: z.string().exactOptional(),
      fileIds: z.array(z.string()).exactOptional(),
      token: z.string().exactOptional(),
    })
    .exactOptional(),
  _expandable: z
    .object({
      content: z.string().exactOptional(),
      embeddedContent: z.string().exactOptional(),
      webresource: z.string().exactOptional(),
      mediaToken: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type AsyncContentBody = z.infer<typeof AsyncContentBodySchema>

export const AsyncContentBodyArraySchema = z.array(AsyncContentBodySchema)

export type AsyncContentBodyArray = z.infer<typeof AsyncContentBodyArraySchema>

export const ContentBodyCreateSchema = z
  .looseObject({
    value: z.string().meta({ description: 'The body of the content in the relevant format.' }),
    representation: z
      .enum([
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
      ])
      .meta({
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      }),
  })
  .meta({ description: 'This object is used when creating or updating content.' })

export type ContentBodyCreate = z.infer<typeof ContentBodyCreateSchema>

export const ContentBodyCreateStorageSchema = z
  .looseObject({
    value: z.string().meta({ description: 'The body of the content in the relevant format.' }),
    representation: z
      .enum([
        'storage',
        'view',
        'export_view',
        'styled_view',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
      ])
      .meta({
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      }),
  })
  .meta({ description: 'This object is used when creating or updating content.' })

export type ContentBodyCreateStorage = z.infer<typeof ContentBodyCreateStorageSchema>

export const GlobalSpaceIdentifierSchema = z.object({ spaceIdentifier: z.string() }).nullable()

export type GlobalSpaceIdentifier = z.infer<typeof GlobalSpaceIdentifierSchema>

export const ContentCreateSchema = z
  .looseObject({
    id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the draft content. Required when publishing a draft.' })
      .exactOptional(),
    title: z.string().max(255).nullable().exactOptional(),
    type: z
      .string()
      .meta({
        description:
          "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
      }),
    space: z
      .object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        name: z.string().nullable().exactOptional(),
        icon: IconSchema.exactOptional(),
        identifiers: GlobalSpaceIdentifierSchema.exactOptional(),
        description: z
          .object({
            plain: SpaceDescriptionSchema.exactOptional(),
            view: SpaceDescriptionSchema.exactOptional(),
            _expandable: z
              .object({ view: z.string().exactOptional(), plain: z.string().exactOptional() })
              .exactOptional(),
          })
          .nullable()
          .exactOptional(),
        homepage: ContentSchema.exactOptional(),
        type: z.string().nullable().exactOptional(),
        metadata: z
          .object({
            labels: LabelArraySchema.exactOptional(),
            _expandable: z.object({}).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        operations: z.array(OperationCheckResultSchema).nullable().exactOptional(),
        permissions: z.array(SpacePermissionSchema).nullable().exactOptional(),
        status: z.string().nullable().exactOptional(),
        settings: SpaceSettingsSchema.exactOptional(),
        theme: ThemeSchema.exactOptional(),
        lookAndFeel: LookAndFeelSchema.exactOptional(),
        history: z
          .object({
            createdDate: z.iso.datetime({ offset: true }),
            createdBy: UserSchema.exactOptional(),
          })
          .exactOptional(),
        key: z.string().meta({ description: 'The key of the space.' }),
        links: z.any().nullable().exactOptional(),
      })
      .nullable()
      .meta({ description: 'The space that the content is being created in.' })
      .exactOptional(),
    status: z
      .enum(['current', 'deleted', 'historical', 'draft'])
      .default('current')
      .meta({ description: 'The status of the new content.' })
      .exactOptional(),
    container: z
      .looseObject({
        id: z.xor([z.int(), z.string()]).meta({ description: 'The `id` of the container.' }),
        type: z.string().meta({ description: 'The `type` of the container.' }),
      })
      .nullable()
      .meta({
        description:
          'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
      })
      .exactOptional(),
    ancestors: z
      .array(
        z.looseObject({ id: z.string().meta({ description: 'The `id` of the parent content.' }) }),
      )
      .nullable()
      .meta({
        description:
          'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
      })
      .exactOptional(),
    body: z
      .object({
        view: ContentBodyCreateSchema.exactOptional(),
        export_view: ContentBodyCreateSchema.exactOptional(),
        styled_view: ContentBodyCreateSchema.exactOptional(),
        storage: ContentBodyCreateSchema.exactOptional(),
        editor: ContentBodyCreateSchema.exactOptional(),
        editor2: ContentBodyCreateSchema.exactOptional(),
        wiki: ContentBodyCreateSchema.exactOptional(),
        anonymous_export_view: ContentBodyCreateSchema.exactOptional(),
        plain: ContentBodyCreateSchema.exactOptional(),
        atlas_doc_format: ContentBodyCreateSchema.exactOptional(),
        raw: ContentBodyCreateSchema.exactOptional(),
      })
      .meta({
        description:
          'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
      })
      .exactOptional(),
  })
  .nullable()

export type ContentCreate = z.infer<typeof ContentCreateSchema>

export const ContentIdSchema = z.string()

export type ContentId = z.infer<typeof ContentIdSchema>

export const ContentPropertySchema = z.looseObject({
  id: z.string(),
  key: z.string(),
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
  version: z
    .looseObject({
      when: z.iso.datetime({ offset: true }),
      message: z.string(),
      number: z.int32(),
      minorEdit: z.boolean(),
      contentTypeModified: z
        .boolean()
        .meta({
          description: 'True if content type is modifed in this version (e.g. page to blog)',
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema,
  _expandable: z
    .object({
      content: z.string().exactOptional(),
      additionalProperties: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ContentProperty = z.infer<typeof ContentPropertySchema>

export const ContentPropertyArraySchema = z.object({
  results: z.array(ContentPropertySchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ContentPropertyArray = z.infer<typeof ContentPropertyArraySchema>

export const ContentPropertyCreateSchema = z.looseObject({
  key: z.string().max(255).meta({ description: 'The key of the new property.' }),
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
})

export type ContentPropertyCreate = z.infer<typeof ContentPropertyCreateSchema>

export const ContentPropertyCreateNoKeySchema = z.looseObject({
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
})

export type ContentPropertyCreateNoKey = z.infer<typeof ContentPropertyCreateNoKeySchema>

export const ContentPropertyUpdateSchema = z.looseObject({
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
  version: z
    .looseObject({
      number: z
        .xor([z.int(), z.string()])
        .meta({
          description:
            "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
        }),
      minorEdit: z
        .boolean()
        .default(true)
        .meta({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'The version number of the property.' }),
})

export type ContentPropertyUpdate = z.infer<typeof ContentPropertyUpdateSchema>

export const ContentRestrictionArraySchema = z.object({
  results: z.array(ContentRestrictionSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  restrictionsHash: z
    .string()
    .meta({
      description:
        'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
    }),
  _links: GenericLinksSchema,
})

export type ContentRestrictionArray = z.infer<typeof ContentRestrictionArraySchema>

export const ContentRestrictionUserInputSchema = z
  .object({
    accountId: z.string().meta({ description: 'The Atlassian Account ID of the user.' }),
    type: z
      .literal('known')
      .meta({ description: 'Optional user type. If supplied, use `known`.' })
      .exactOptional(),
  })
  .meta({ description: 'A user to restrict. Only the Atlassian Account ID is required.' })

export type ContentRestrictionUserInput = z.infer<typeof ContentRestrictionUserInputSchema>

export const ContentRestrictionGroupInputSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the group.' }),
    type: z
      .literal('group')
      .meta({ description: 'Optional group type. If supplied, use `group`.' })
      .exactOptional(),
  })
  .meta({ description: 'A group to restrict. Only the group ID is required.' })

export type ContentRestrictionGroupInput = z.infer<typeof ContentRestrictionGroupInputSchema>

export const ContentRestrictionUpdateSchema = z.object({
  operation: z
    .enum(['read', 'update'])
    .meta({
      description: 'The operation to restrict. Include each operation at most once per request.',
    }),
  restrictions: z
    .union([z.any(), z.any()])
    .meta({
      description:
        'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
    }),
  content: z
    .object({ id: z.string().meta({ description: 'The ID of the content to restrict.' }) })
    .meta({
      description: 'Optional content reference. If supplied, its ID must match the path parameter.',
    })
    .exactOptional(),
})

export type ContentRestrictionUpdate = z.infer<typeof ContentRestrictionUpdateSchema>

export const ContentRestrictionAddOrUpdateArraySchema = z
  .xor([
    z.object({ results: z.array(ContentRestrictionUpdateSchema).min(1) }),
    z.array(ContentRestrictionUpdateSchema).min(1),
  ])
  .meta({
    description:
      'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
  })

export type ContentRestrictionAddOrUpdateArray = z.infer<
  typeof ContentRestrictionAddOrUpdateArraySchema
>

export const AddContentRestrictionSchema = z.object({
  operation: z
    .enum(['read', 'update'])
    .meta({ description: 'The restriction operation applied to content.' }),
  restrictions: z
    .object({
      user: z
        .array(
          z
            .object({
              type: z
                .enum(['known', 'unknown', 'anonymous', 'user'])
                .meta({ description: "Set to 'known'." }),
              username: GenericUserNameSchema.exactOptional(),
              userKey: GenericUserKeySchema.exactOptional(),
              accountId: GenericAccountIdSchema,
            })
            .meta({
              description:
                'A user that the restriction will be applied to. Either the `username`\nor the `userKey` must be specified to identify the user.',
            }),
        )
        .meta({
          description:
            'The users that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
        })
        .exactOptional(),
      group: z
        .array(
          z
            .object({
              type: z.literal('group').meta({ description: "Set to 'group'." }),
              name: z.string().meta({ description: 'The name of the group.' }),
            })
            .meta({ description: 'A group that the restriction will be applied to.' }),
        )
        .meta({
          description:
            'The groups that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The users/groups that the restrictions will be applied to. At least one of\n`user` or `group` must be specified for this object.',
    }),
})

export type AddContentRestriction = z.infer<typeof AddContentRestrictionSchema>

export const AddContentRestrictionUpdateArraySchema = z.array(AddContentRestrictionSchema)

export type AddContentRestrictionUpdateArray = z.infer<
  typeof AddContentRestrictionUpdateArraySchema
>

export const ContentPageResponseSchema = z.object({
  results: z.array(ContentSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
})

export type ContentPageResponse = z.infer<typeof ContentPageResponseSchema>

export const ContentStateRestInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of content state. Maximum 20 characters.' })
    .exactOptional(),
  color: z
    .string()
    .meta({
      description:
        'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'id of state. This can be 0,1, or 2 if you wish to specify a default space state.',
    })
    .exactOptional(),
})

export type ContentStateRestInput = z.infer<typeof ContentStateRestInputSchema>

export const ContentStateResponseSchema = z.object({
  contentState: ContentStateSchema.meta({ description: 'Null or content state' }).exactOptional(),
  lastUpdated: z
    .string()
    .meta({ description: 'Timestamp of last publish event where content state changed' })
    .exactOptional(),
})

export type ContentStateResponse = z.infer<typeof ContentStateResponseSchema>

export const ContentStateSettingsSchema = z.object({
  contentStatesAllowed: z
    .boolean()
    .meta({ description: 'Whether users can place any content states on content' }),
  customContentStatesAllowed: z
    .boolean()
    .meta({ description: 'Whether users can place their custom states on content' }),
  spaceContentStatesAllowed: z
    .boolean()
    .meta({ description: 'Whether users can place space suggested states on content' }),
  spaceContentStates: z
    .array(ContentStateSchema)
    .meta({ description: 'space suggested content states that users can choose from' })
    .exactOptional(),
})

export type ContentStateSettings = z.infer<typeof ContentStateSettingsSchema>

export const ContentTemplateSchema = z.object({
  templateId: z.string(),
  originalTemplate: z
    .object({ pluginKey: z.string().exactOptional(), moduleKey: z.string().exactOptional() })
    .exactOptional(),
  referencingBlueprint: z.string().exactOptional(),
  name: z.string(),
  description: z.string(),
  space: z.any().exactOptional(),
  labels: z.array(LabelSchema),
  templateType: z.string(),
  editorVersion: z.string().exactOptional(),
  body: ContentTemplateBodySchema.exactOptional(),
  _expandable: z.object({ body: z.string().exactOptional() }).exactOptional(),
  _links: GenericLinksSchema,
})

export type ContentTemplate = z.infer<typeof ContentTemplateSchema>

export const ContentTemplateArraySchema = z.object({
  results: z.array(ContentTemplateSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ContentTemplateArray = z.infer<typeof ContentTemplateArraySchema>

export const ContentTemplateBodyCreateSchema = z
  .object({
    view: ContentBodyCreateSchema.exactOptional(),
    export_view: ContentBodyCreateSchema.exactOptional(),
    styled_view: ContentBodyCreateSchema.exactOptional(),
    storage: ContentBodyCreateSchema.exactOptional(),
    editor: ContentBodyCreateSchema.exactOptional(),
    editor2: ContentBodyCreateSchema.exactOptional(),
    wiki: ContentBodyCreateSchema.exactOptional(),
    atlas_doc_format: ContentBodyCreateSchema.exactOptional(),
    anonymous_export_view: ContentBodyCreateSchema.exactOptional(),
  })
  .meta({
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  })

export type ContentTemplateBodyCreate = z.infer<typeof ContentTemplateBodyCreateSchema>

export const ContentTemplateCreateSchema = z
  .looseObject({
    name: z.string().meta({ description: 'The name of the new template.' }),
    templateType: z.string().meta({ description: 'The type of the new template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: z
      .string()
      .max(255)
      .meta({ description: 'A description of the new template.' })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({ description: 'Labels for the new template.' })
      .exactOptional(),
    space: z
      .looseObject({ key: z.string() })
      .nullable()
      .meta({
        description:
          'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This object is used to create content templates.' })

export type ContentTemplateCreate = z.infer<typeof ContentTemplateCreateSchema>

export const ContentTemplateUpdateSchema = z
  .looseObject({
    templateId: z.string().meta({ description: 'The ID of the template being updated.' }),
    name: z
      .string()
      .meta({
        description:
          'The name of the template. Set to the current `name` if this field is\nnot being updated.',
      }),
    templateType: z
      .literal('page')
      .meta({ description: 'The type of the template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: z
      .string()
      .max(100)
      .meta({ description: 'A description of the template.' })
      .exactOptional(),
    labels: z.array(LabelSchema).meta({ description: 'Labels for the template.' }).exactOptional(),
    space: z
      .looseObject({ key: z.string() })
      .nullable()
      .meta({
        description:
          'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This object is used to update content templates.' })

export type ContentTemplateUpdate = z.infer<typeof ContentTemplateUpdateSchema>

export const ContentUpdateSchema = z.looseObject({
  version: z
    .looseObject({
      number: z.int32().meta({ description: 'The version number.' }),
      message: z
        .string()
        .nullable()
        .meta({ description: 'An optional message to be stored with the corresponding version.' })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
    }),
  title: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
    })
    .exactOptional(),
  type: z
    .string()
    .nullable()
    .meta({
      description:
        'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
    }),
  status: z
    .enum(['current', 'trashed', 'deleted', 'historical', 'draft'])
    .meta({
      description:
        "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
    })
    .exactOptional(),
  ancestors: z
    .array(
      z.looseObject({
        id: z.xor([z.int(), z.string()]).meta({ description: 'The `id` of the parent content.' }),
      }),
    )
    .nullable()
    .meta({
      description: "The new parent for the content. Only one parent content 'id' can be specified.",
    })
    .exactOptional(),
  body: z
    .object({
      view: ContentBodyCreateSchema.exactOptional(),
      export_view: ContentBodyCreateSchema.exactOptional(),
      styled_view: ContentBodyCreateSchema.exactOptional(),
      storage: ContentBodyCreateStorageSchema.exactOptional(),
      editor: ContentBodyCreateSchema.exactOptional(),
      editor2: ContentBodyCreateSchema.exactOptional(),
      wiki: ContentBodyCreateSchema.exactOptional(),
      atlas_doc_format: ContentBodyCreateSchema.exactOptional(),
      anonymous_export_view: ContentBodyCreateSchema.exactOptional(),
    })
    .meta({
      description:
        'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
    })
    .exactOptional(),
})

export type ContentUpdate = z.infer<typeof ContentUpdateSchema>

export const ContentBodyConversionInputSchema = z.object({
  to: z
    .string()
    .meta({ description: 'The name of the target format for the content body conversion.' }),
  allowCache: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
    })
    .exactOptional(),
  spaceKeyContext: z
    .string()
    .meta({
      description:
        'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
    })
    .exactOptional(),
  contentIdContext: z
    .string()
    .meta({
      description:
        'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
    })
    .exactOptional(),
  embeddedContentRender: z
    .enum(['current', 'version-at-save'])
    .default('current')
    .meta({
      description:
        'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
    })
    .exactOptional(),
  expand: z
    .array(z.string())
    .meta({
      description:
        'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
    })
    .exactOptional(),
  body: ContentBodyCreateSchema,
})

export type ContentBodyConversionInput = z.infer<typeof ContentBodyConversionInputSchema>

export const BulkContentBodyConversionInputSchema = z.object({
  conversionInputs: z.array(ContentBodyConversionInputSchema).exactOptional(),
})

export type BulkContentBodyConversionInput = z.infer<typeof BulkContentBodyConversionInputSchema>

export const CopyPageHierarchyTitleOptionsSchema = z
  .object({
    prefix: z.string().exactOptional(),
    replace: z.string().exactOptional(),
    search: z.string().exactOptional(),
  })
  .meta({ description: 'Required for copying page in the same space.' })

export type CopyPageHierarchyTitleOptions = z.infer<typeof CopyPageHierarchyTitleOptionsSchema>

export const CopyPageHierarchyRequestSchema = z.object({
  copyAttachments: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, attachments are copied to the destination page.' })
    .exactOptional(),
  copyPermissions: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, page permissions are copied to the destination page.' })
    .exactOptional(),
  copyProperties: z
    .boolean()
    .default(false)
    .meta({
      description: 'If set to `true`, content properties are copied to the destination page.',
    })
    .exactOptional(),
  copyLabels: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, labels are copied to the destination page.' })
    .exactOptional(),
  copyCustomContents: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, custom contents are copied to the destination page.' })
    .exactOptional(),
  copyDescendants: z
    .boolean()
    .default(true)
    .meta({ description: 'If set to `true`, descendants are copied to the destination page.' })
    .exactOptional(),
  destinationPageId: ContentIdSchema,
  titleOptions: CopyPageHierarchyTitleOptionsSchema.exactOptional(),
})

export type CopyPageHierarchyRequest = z.infer<typeof CopyPageHierarchyRequestSchema>

export const CopyPageRequestDestinationSchema = z
  .object({
    type: z.enum(['space', 'existing_page', 'parent_page', 'parent_content']),
    value: z
      .string()
      .meta({
        description:
          'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
      }),
  })
  .meta({
    description:
      'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
  })

export type CopyPageRequestDestination = z.infer<typeof CopyPageRequestDestinationSchema>

export const CopyPageRequestSchema = z.object({
  copyAttachments: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, attachments are copied to the destination page.' })
    .exactOptional(),
  copyPermissions: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, page permissions are copied to the destination page.' })
    .exactOptional(),
  copyProperties: z
    .boolean()
    .default(false)
    .meta({
      description: 'If set to `true`, content properties are copied to the destination page.',
    })
    .exactOptional(),
  copyLabels: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, labels are copied to the destination page.' })
    .exactOptional(),
  copyCustomContents: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, custom contents are copied to the destination page.' })
    .exactOptional(),
  destination: CopyPageRequestDestinationSchema,
  pageTitle: z
    .string()
    .meta({ description: 'If defined, this will replace the title of the destination page.' })
    .exactOptional(),
  body: z
    .object({
      storage: ContentBodyCreateSchema.exactOptional(),
      editor2: ContentBodyCreateSchema.exactOptional(),
    })
    .meta({ description: 'If defined, this will replace the body of the destination page.' })
    .exactOptional(),
})

export type CopyPageRequest = z.infer<typeof CopyPageRequestSchema>

export const CQLPersonalDataConvertedQueriesSchema = z
  .object({
    queryStrings: z
      .array(z.string())
      .meta({
        description:
          'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
      }),
  })
  .meta({ description: 'The converted CQL queries.' })

export type CQLPersonalDataConvertedQueries = z.infer<typeof CQLPersonalDataConvertedQueriesSchema>

export const CQLPersonalDataMigrationRequestSchema = z
  .object({
    queryStrings: z
      .array(z.string())
      .meta({
        description: 'A list of queries with user identifiers. Maximum of 100 queries.',
        examples: [['type = page and creator != admin and space = DEV']],
      }),
  })
  .meta({ description: 'The CQL queries to be converted.' })

export type CQLPersonalDataMigrationRequest = z.infer<typeof CQLPersonalDataMigrationRequestSchema>

export const DynamicModulesErrorMessageSchema = z
  .object({ message: z.string().meta({ description: 'The error message.' }) })
  .meta({ examples: [{ message: 'The request is not from a Connect app.' }] })

export type DynamicModulesErrorMessage = z.infer<typeof DynamicModulesErrorMessageSchema>

export const GroupCreateSchema = z.looseObject({
  type: z.literal('group').default('group'),
  id: z.string().exactOptional(),
})

export type GroupCreate = z.infer<typeof GroupCreateSchema>

export const GroupArrayWithLinksSchema = z
  .object({
    results: z.array(GroupSchema),
    start: z.int32(),
    limit: z.int32(),
    size: z.int32(),
    totalSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      })
      .exactOptional(),
    _links: GenericLinksSchema,
  })
  .meta({ description: 'Same as GroupArray but with `_links` property.' })

export type GroupArrayWithLinks = z.infer<typeof GroupArrayWithLinksSchema>

export const GroupNameSchema = z.object({ name: z.string() })

export type GroupName = z.infer<typeof GroupNameSchema>

export const LabeledContentTypeSchema = z.enum(['page', 'blogpost', 'attachment', 'page_template'])

export type LabeledContentType = z.infer<typeof LabeledContentTypeSchema>

export const LabeledContentSchema = z.object({
  contentType: LabeledContentTypeSchema,
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  title: z.string().meta({ description: 'Title of the content.' }),
})

export type LabeledContent = z.infer<typeof LabeledContentSchema>

export const LabeledContentPageResponseSchema = z.object({
  results: z.array(LabeledContentSchema),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32(),
})

export type LabeledContentPageResponse = z.infer<typeof LabeledContentPageResponseSchema>

export const LabelDetailsSchema = z.object({
  label: LabelSchema,
  associatedContents: LabeledContentPageResponseSchema.exactOptional(),
})

export type LabelDetails = z.infer<typeof LabelDetailsSchema>

export const LabelCreateSchema = z.looseObject({
  prefix: z.string().meta({ description: 'The prefix for the label. `global`, `my` `team`, etc.' }),
  name: z.string().meta({ description: 'The name of the label, which will be shown in the UI.' }),
})

export type LabelCreate = z.infer<typeof LabelCreateSchema>

export const LabelCreateArraySchema = z.array(LabelCreateSchema)

export type LabelCreateArray = z.infer<typeof LabelCreateArraySchema>

export const LongTaskSchema = z.object({
  ari: z
    .string()
    .meta({ description: 'the ARI for the long task, based on its ID' })
    .exactOptional(),
  id: z.string().meta({ description: 'a unique identifier for the long task' }),
  links: z.looseObject({
    status: z
      .string()
      .meta({ description: 'The URL to retrive status of long task.' })
      .exactOptional(),
  }),
})

export type LongTask = z.infer<typeof LongTaskSchema>

export const LookAndFeelWithLinksSchema = z
  .intersection(LookAndFeelSchema, z.object({ _links: GenericLinksSchema.exactOptional() }))
  .meta({ description: 'Look and feel settings returned after an update.' })

export type LookAndFeelWithLinks = z.infer<typeof LookAndFeelWithLinksSchema>

export const LookAndFeelSelectionSchema = z
  .object({
    spaceKey: z
      .string()
      .meta({
        description: 'The key of the space for which the look and feel settings will be\nset.',
      }),
    lookAndFeelType: z.enum(['global', 'custom', 'theme']),
  })
  .meta({ description: 'Look and feel selection' })

export type LookAndFeelSelection = z.infer<typeof LookAndFeelSelectionSchema>

export const LookAndFeelSettingsSchema = z.object({
  selected: z.enum(['global', 'custom']),
  global: LookAndFeelSchema,
  theme: LookAndFeelSchema.exactOptional(),
  custom: LookAndFeelSchema,
})

export type LookAndFeelSettings = z.infer<typeof LookAndFeelSettingsSchema>

export const MessageSchema = z.looseObject({
  translation: z.string().exactOptional(),
  args: z.array(z.xor([z.string(), z.any()])),
})

export type Message = z.infer<typeof MessageSchema>

export const LongTaskStatusSchema = z
  .object({
    ari: z
      .string()
      .meta({ description: 'the ARI for the long task, based on its ID' })
      .exactOptional(),
    id: z.string(),
    name: z.object({ key: z.string(), args: z.array(z.object({})) }),
    elapsedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    percentageComplete: z.int32(),
    successful: z.boolean(),
    finished: z.boolean(),
    messages: z.array(MessageSchema),
    status: z.string().exactOptional(),
    errors: z.array(MessageSchema).exactOptional(),
    additionalDetails: z
      .object({
        destinationId: z.string().exactOptional(),
        destinationUrl: z.string().exactOptional(),
        totalPageNeedToCopy: z.int().exactOptional(),
        additionalProperties: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  })

export type LongTaskStatus = z.infer<typeof LongTaskStatusSchema>

export const LongTaskStatusArraySchema = z.object({
  results: z.array(LongTaskStatusSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type LongTaskStatusArray = z.infer<typeof LongTaskStatusArraySchema>

export const LongTaskStatusWithLinksSchema = z
  .object({
    ari: z
      .string()
      .meta({ description: 'the ARI for the long task, based on its ID' })
      .exactOptional(),
    id: z.string(),
    name: z.object({ key: z.string(), args: z.array(z.object({})) }),
    elapsedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    percentageComplete: z.int32(),
    successful: z.boolean(),
    finished: z.boolean(),
    messages: z.array(MessageSchema),
    _links: GenericLinksSchema,
    status: z.string().exactOptional(),
    errors: z.array(MessageSchema).exactOptional(),
    additionalDetails: z
      .object({
        destinationId: z.string().nullable().exactOptional(),
        destinationUrl: z.string().exactOptional(),
        totalPageNeedToCopy: z.int().exactOptional(),
        additionalProperties: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  })

export type LongTaskStatusWithLinks = z.infer<typeof LongTaskStatusWithLinksSchema>

export const MacroInstanceSchema = z.object({
  name: z.string().exactOptional(),
  body: z.string().exactOptional(),
  parameters: z.object({}).exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type MacroInstance = z.infer<typeof MacroInstanceSchema>

export const BulkUserLookupSchema = z.object({
  type: z.enum(['known', 'unknown', 'anonymous', 'user']),
  username: GenericUserNameSchema.exactOptional(),
  userKey: GenericUserKeySchema.exactOptional(),
  accountId: GenericAccountIdSchema,
  accountType: z
    .string()
    .meta({ description: 'The account type of the user, may return empty string if unavailable.' }),
  email: z
    .string()
    .meta({
      description:
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
    }),
  publicName: z
    .string()
    .meta({ description: 'The public name or nickname of the user. Will always contain a value.' }),
  profilePicture: IconSchema,
  displayName: z
    .string()
    .meta({
      description:
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
    }),
  timeZone: z
    .string()
    .nullable()
    .meta({
      description:
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
    })
    .exactOptional(),
  isExternalCollaborator: z
    .boolean()
    .meta({
      description:
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
    })
    .exactOptional(),
  isGuest: z.boolean().meta({ description: 'Whether the user is a guest user' }).exactOptional(),
  operations: z.array(OperationCheckResultSchema).exactOptional(),
  details: UserDetailsSchema.exactOptional(),
  personalSpace: SpaceSchema.exactOptional(),
  _expandable: z.object({
    operations: z.string().exactOptional(),
    details: z.string().exactOptional(),
    personalSpace: z.string().exactOptional(),
  }),
  _links: GenericLinksSchema,
})

export type BulkUserLookup = z.infer<typeof BulkUserLookupSchema>

export const BulkUserLookupArraySchema = z.object({
  results: z.array(BulkUserLookupSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type BulkUserLookupArray = z.infer<typeof BulkUserLookupArraySchema>

export const PropertyValueSchema = z
  .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
  .meta({
    description:
      'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
  })

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const RelationDataSchema = z.object({
  createdBy: UserSchema.exactOptional(),
  createdDate: z.iso.datetime({ offset: true }).exactOptional(),
  friendlyCreatedDate: z.string().exactOptional(),
})

export type RelationData = z.infer<typeof RelationDataSchema>

export const RelationSchema = z.object({
  name: z.string(),
  relationData: RelationDataSchema.exactOptional(),
  source: z.xor([ContentSchema, UserSchema, SpaceSchema]).exactOptional(),
  target: z.xor([ContentSchema, UserSchema, SpaceSchema]).exactOptional(),
  _expandable: z
    .object({
      relationData: z.string().exactOptional(),
      source: z.string().exactOptional(),
      target: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema,
})

export type Relation = z.infer<typeof RelationSchema>

export const RelationArraySchema = z.object({
  results: z.array(RelationSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type RelationArray = z.infer<typeof RelationArraySchema>

export const RetentionPeriodSchema = z.object({
  number: z.int32().meta({ description: 'The number of units for the retention period.' }),
  units: z
    .enum([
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
    ])
    .meta({ description: 'The unit of time that the retention period is measured in.' }),
})

export type RetentionPeriod = z.infer<typeof RetentionPeriodSchema>

export const SearchResultSchema = z.object({
  content: ContentSchema.exactOptional(),
  user: UserSchema.exactOptional(),
  space: SpaceSchema.exactOptional(),
  title: z.string(),
  excerpt: z.string(),
  url: z.string(),
  resultParentContainer: ContainerSummarySchema.exactOptional(),
  resultGlobalContainer: ContainerSummarySchema.exactOptional(),
  breadcrumbs: z.array(BreadcrumbSchema),
  entityType: z.string(),
  iconCssClass: z.string(),
  lastModified: z.iso.datetime({ offset: true }),
  friendlyLastModified: z.string().exactOptional(),
  score: z.number().exactOptional(),
})

export type SearchResult = z.infer<typeof SearchResultSchema>

export const SearchPageResponseSearchResultSchema = z.object({
  results: z.array(SearchResultSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  totalSize: z.int32(),
  cqlQuery: z.string(),
  searchDuration: z.int32(),
  archivedResultCount: z.int32().exactOptional(),
  _links: GenericLinksSchema,
})

export type SearchPageResponseSearchResult = z.infer<typeof SearchPageResponseSearchResultSchema>

export const SpaceArraySchema = z.object({
  results: z.array(SpaceSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type SpaceArray = z.infer<typeof SpaceArraySchema>

export const SpaceDescriptionCreateSchema = z
  .object({
    plain: z.looseObject({
      value: z.string().meta({ description: 'The space description.' }).exactOptional(),
      representation: z.string().meta({ description: "Set to 'plain'." }).exactOptional(),
    }),
  })
  .nullable()
  .meta({
    description:
      "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
  })

export type SpaceDescriptionCreate = z.infer<typeof SpaceDescriptionCreateSchema>

export const SpacePermissionCreateSchema = z
  .looseObject({
    subjects: z
      .object({
        user: z.object({ results: z.array(UserSchema), size: z.int32() }).exactOptional(),
        group: z.object({ results: z.array(GroupCreateSchema), size: z.int32() }).exactOptional(),
      })
      .meta({ description: 'The users and/or groups that the permission applies to.' })
      .exactOptional(),
    operation: OperationCheckResultSchema,
    anonymousAccess: z
      .boolean()
      .default(false)
      .meta({ description: 'Grant anonymous users permission to use the operation.' }),
    unlicensedAccess: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      }),
  })
  .meta({
    description:
      "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  })

export type SpacePermissionCreate = z.infer<typeof SpacePermissionCreateSchema>

export const SpaceCreateSchema = z
  .looseObject({
    name: z.string().max(200).meta({ description: 'The name of the new space.' }),
    key: z
      .string()
      .meta({
        description:
          'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
      })
      .exactOptional(),
    alias: z
      .string()
      .meta({
        description:
          'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
      })
      .exactOptional(),
    description: SpaceDescriptionCreateSchema.exactOptional(),
    permissions: z
      .array(SpacePermissionCreateSchema)
      .nullable()
      .meta({
        description:
          'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This is the request object used when creating a new space.' })

export type SpaceCreate = z.infer<typeof SpaceCreateSchema>

export const SpaceUpdateSchema = z
  .looseObject({
    name: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: 'The updated name of the space.' })
      .exactOptional(),
    description: SpaceDescriptionCreateSchema.exactOptional(),
    homepage: z
      .object({})
      .nullable()
      .meta({ description: 'The updated homepage for this space' })
      .exactOptional(),
    type: z.string().meta({ description: 'The updated type for this space.' }).exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ description: 'The updated status for this space.' })
      .exactOptional(),
  })
  .meta({ description: 'The properties of a space that can be updated.' })

export type SpaceUpdate = z.infer<typeof SpaceUpdateSchema>

export const SpacePropertySchema = z.object({
  id: z.string(),
  key: z.string(),
  value: z.xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()]),
  version: VersionSchema.exactOptional(),
  space: SpaceSchema.exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
  _expandable: z.object({ version: z.string().exactOptional(), space: z.string().exactOptional() }),
})

export type SpaceProperty = z.infer<typeof SpacePropertySchema>

export const SpacePropertyArraySchema = z.object({
  results: z.array(SpacePropertySchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type SpacePropertyArray = z.infer<typeof SpacePropertyArraySchema>

export const SpacePropertyCreateSchema = z.object({
  key: z.string().meta({ description: 'The key of the new property.' }),
  value: PropertyValueSchema,
  space: z
    .looseObject({ key: z.string().meta({ description: 'The key of the space' }).exactOptional() })
    .exactOptional(),
})

export type SpacePropertyCreate = z.infer<typeof SpacePropertyCreateSchema>

export const SpacePropertyCreateNoKeySchema = z.object({ value: PropertyValueSchema })

export type SpacePropertyCreateNoKey = z.infer<typeof SpacePropertyCreateNoKeySchema>

export const SpacePropertyUpdateSchema = z.object({
  key: z.string().exactOptional(),
  value: z.xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()]),
  version: VersionSchema,
  space: z
    .looseObject({ key: z.string().meta({ description: 'The key of the space' }).exactOptional() })
    .exactOptional(),
})

export type SpacePropertyUpdate = z.infer<typeof SpacePropertyUpdateSchema>

export const SpaceSettingsUpdateSchema = z.object({
  routeOverrideEnabled: z
    .boolean()
    .meta({
      description:
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    })
    .exactOptional(),
  contentMode: z
    .enum(['standard', 'compact'])
    .nullable()
    .meta({
      description:
        'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
    })
    .exactOptional(),
})

export type SpaceSettingsUpdate = z.infer<typeof SpaceSettingsUpdateSchema>

export const WatchUserSchema = z
  .object({
    type: z.string(),
    username: GenericUserNameSchema.exactOptional(),
    userKey: GenericUserKeySchema.exactOptional(),
    accountId: GenericAccountIdSchema,
    profilePicture: IconSchema,
    displayName: z.string(),
    timeZone: z.string().nullable().exactOptional(),
    operations: z.array(OperationCheckResultSchema).nullable(),
    externalCollaborator: z.boolean(),
    isGuest: z.boolean().nullable(),
    isExternalCollaborator: z.boolean(),
    details: UserDetailsSchema.exactOptional(),
    accountType: z.string(),
    email: z.string(),
    publicName: z.string(),
    personalSpace: z.object({}).nullable(),
  })
  .meta({
    description:
      'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
  })

export type WatchUser = z.infer<typeof WatchUserSchema>

export const SpaceWatchSchema = z.object({
  type: z.string(),
  watcher: WatchUserSchema,
  spaceKey: z.string().exactOptional(),
  labelName: z.string().exactOptional(),
  prefix: z.string().exactOptional(),
})

export type SpaceWatch = z.infer<typeof SpaceWatchSchema>

export const SpaceWatchArraySchema = z.object({
  results: z.array(SpaceWatchSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema.exactOptional(),
})

export type SpaceWatchArray = z.infer<typeof SpaceWatchArraySchema>

export const SystemInfoEntitySchema = z
  .object({
    cloudId: z.string(),
    commitHash: z.string(),
    baseUrl: z.string().exactOptional(),
    fallbackBaseUrl: z.string().exactOptional(),
    edition: z.string().exactOptional(),
    siteTitle: z.string().exactOptional(),
    defaultLocale: z.string().exactOptional(),
    defaultTimeZone: z.string().exactOptional(),
    microsPerimeter: z.string().exactOptional(),
  })
  .nullable()

export type SystemInfoEntity = z.infer<typeof SystemInfoEntitySchema>

export const TaskStatusUpdateSchema = z.object({ status: z.enum(['complete', 'incomplete']) })

export type TaskStatusUpdate = z.infer<typeof TaskStatusUpdateSchema>

export const TaskSchema = z.object({
  globalId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: z.string(),
  title: z.string().exactOptional(),
  description: z.string().exactOptional(),
  body: z.string().exactOptional(),
  creator: z.string(),
  assignee: z.string().exactOptional(),
  completeUser: z.string().exactOptional(),
  createDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  dueDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  updateDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  completeDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const TaskPageResponseSchema = z.object({
  results: z.array(TaskSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
})

export type TaskPageResponse = z.infer<typeof TaskPageResponseSchema>

export const ThemeNoLinksSchema = z
  .object({
    themeKey: z.string(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    icon: IconSchema.exactOptional(),
  })
  .meta({ description: 'Theme object without links. Used in ThemeArray.' })

export type ThemeNoLinks = z.infer<typeof ThemeNoLinksSchema>

export const ThemeArraySchema = z.object({
  results: z.array(ThemeNoLinksSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ThemeArray = z.infer<typeof ThemeArraySchema>

export const ThemeUpdateSchema = z.object({
  themeKey: z.string().meta({ description: 'The key of the theme to be set as the space theme.' }),
})

export type ThemeUpdate = z.infer<typeof ThemeUpdateSchema>

export const UserAnonymousSchema = z.object({
  type: z.string(),
  profilePicture: IconSchema,
  displayName: z.string(),
  operations: z.array(OperationCheckResultSchema).exactOptional(),
  _expandable: z.object({ operations: z.string().exactOptional() }).exactOptional(),
  _links: GenericLinksSchema,
})

export type UserAnonymous = z.infer<typeof UserAnonymousSchema>

export const UserPropertySchema = z.object({
  key: z.string(),
  value: z.looseObject({}).meta({ description: 'The value of the content property.' }),
  id: z.string().meta({ description: 'a unique identifier for the user property' }),
  lastModifiedDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`',
    }),
  createdDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'datetime when the property was created such as `2022-01-01T12:00:00.111Z`',
    }),
  _links: GenericLinksSchema.exactOptional(),
})

export type UserProperty = z.infer<typeof UserPropertySchema>

export const UserPropertyKeyArraySchema = z.object({
  results: z.array(z.object({ key: z.string().exactOptional() })),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32().exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type UserPropertyKeyArray = z.infer<typeof UserPropertyKeyArraySchema>

export const UserPropertyCreateSchema = z.strictObject({
  value: z.looseObject({}).meta({ description: 'The value of the user property.' }),
})

export type UserPropertyCreate = z.infer<typeof UserPropertyCreateSchema>

export const UserPropertyUpdateSchema = z.strictObject({
  value: z.looseObject({}).meta({ description: 'The value of the user property.' }),
})

export type UserPropertyUpdate = z.infer<typeof UserPropertyUpdateSchema>

export const UserWatchSchema = z.object({ watching: z.boolean() })

export type UserWatch = z.infer<typeof UserWatchSchema>

export const VersionArraySchema = z.object({
  results: z.array(VersionSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type VersionArray = z.infer<typeof VersionArraySchema>

export const VersionRestoreSchema = z.object({
  operationKey: z.literal('restore').meta({ description: "Set to 'restore'." }),
  params: z.object({
    versionNumber: z.int32().meta({ description: 'The version number to be restored.' }),
    message: z.string().meta({ description: 'Description for the version.' }),
    restoreTitle: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
      })
      .exactOptional(),
  }),
})

export type VersionRestore = z.infer<typeof VersionRestoreSchema>

export const WatchSchema = z.object({
  type: z.string(),
  watcher: WatchUserSchema,
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type Watch = z.infer<typeof WatchSchema>

export const WatchArraySchema = z.object({
  results: z.array(WatchSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type WatchArray = z.infer<typeof WatchArraySchema>

export const PermissionSubjectSchema = z
  .object({
    type: z.enum(['user', 'group']),
    identifier: z
      .string()
      .meta({
        description:
          "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
      }),
  })
  .meta({ description: 'The user or group that the permission applies to.' })

export type PermissionSubject = z.infer<typeof PermissionSubjectSchema>

export const PermissionSubjectWithGroupIdSchema = z
  .object({
    type: z.enum(['user', 'group']),
    identifier: z
      .string()
      .meta({
        description:
          "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
      }),
  })
  .meta({ description: 'The user or group that the permission applies to.' })

export type PermissionSubjectWithGroupId = z.infer<typeof PermissionSubjectWithGroupIdSchema>

export const SpacePermissionV2Schema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    subject: PermissionSubjectSchema,
    operation: z.object({
      key: z.enum([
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
      target: z
        .enum(['page', 'blogpost', 'comment', 'attachment', 'space'])
        .meta({ description: 'The space or content type that the operation applies to.' }),
    }),
    _links: GenericLinksSchema.exactOptional(),
  })
  .meta({
    description:
      "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  })

export type SpacePermissionV2 = z.infer<typeof SpacePermissionV2Schema>

export const SpacePermissionRequestSchema = z
  .looseObject({
    subject: PermissionSubjectSchema,
    operation: z.object({
      key: z.enum([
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
      target: z
        .enum(['page', 'blogpost', 'comment', 'attachment', 'space'])
        .meta({ description: 'The space or content type that the operation applies to.' }),
    }),
    _links: GenericLinksSchema.exactOptional(),
  })
  .meta({
    description:
      "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  })

export type SpacePermissionRequest = z.infer<typeof SpacePermissionRequestSchema>

export const SpacePermissionCustomContentSchema = z
  .object({
    subject: PermissionSubjectSchema,
    operations: z.array(
      z.object({
        key: z.enum(['read', 'create', 'delete']).meta({ description: 'The operation type' }),
        target: z.string().meta({ description: 'The custom content type' }),
        access: z.boolean().meta({ description: 'Grant or restrict access' }),
      }),
    ),
  })
  .meta({
    description:
      'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
  })

export type SpacePermissionCustomContent = z.infer<typeof SpacePermissionCustomContentSchema>

export const ContentPermissionRequestSchema = z
  .object({
    subject: PermissionSubjectWithGroupIdSchema,
    operation: z
      .enum(['read', 'update', 'delete'])
      .meta({ description: 'The content permission operation to check.' }),
  })
  .meta({ description: 'This object represents the request for the content permission check API.' })

export type ContentPermissionRequest = z.infer<typeof ContentPermissionRequestSchema>

export const PermissionCheckResponseSchema = z
  .object({
    hasPermission: z.boolean(),
    errors: z.array(MessageSchema).exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .meta({
    description:
      'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
  })

export type PermissionCheckResponse = z.infer<typeof PermissionCheckResponseSchema>

export const ContentExpandParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const BodyConversionExpandParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ContentExpandWithSubExpandLimitParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const TemplateExpandParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['body', 'body.storage'])),
  ),
)
export const SpaceExpandParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.enum([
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
  ),
)
export const UserLookupKeyParamsSchema = z.string()
export const UserLookupUsernameParamsSchema = z.string()
export const UserLookupAccountIdParamsSchema = z.string()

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
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: AuditRecordArraySchema,
})

export const postWikiRestApiAuditHandler = defineHandler({
  json: AuditRecordCreateSchema,
  response: AuditRecordSchema,
})

export const getWikiRestApiAuditExportHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    format: z.enum(['csv', 'zip']).default('csv').exactOptional(),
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
  query: z.object({
    number: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    units: z
      .enum([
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
      ])
      .default('MONTHS')
      .exactOptional(),
    searchString: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: AuditRecordArraySchema,
})

export const postWikiRestApiContentArchiveHandler = defineHandler({
  json: z.object({
    pages: z
      .array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The `id` of the page to be archived.' }),
        }),
      )
      .exactOptional(),
  }),
  response: LongTaskSchema,
})

export const putWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: z.object({ draftId: z.string() }),
  query: z.object({
    status: z.string().default('draft').exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ContentBlueprintDraftSchema,
  response: ContentSchema,
})

export const postWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: z.object({ draftId: z.string() }),
  query: z.object({
    status: z.string().default('draft').exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ContentBlueprintDraftSchema,
  response: ContentSchema,
})

export const getWikiRestApiContentSearchHandler = defineHandler({
  query: z.object({
    cql: z.string(),
    cqlcontext: z.string().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ContentArraySchema,
})

export const deleteWikiRestApiContentIdPageTreeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LongTaskSchema,
})

export const putWikiRestApiContentPageIdMovePositionTargetIdHandler = defineHandler({
  param: z.object({
    pageId: z.string(),
    position: z.enum(['before', 'after', 'append']),
    targetId: z.string(),
  }),
  response: z.object({ pageId: ContentIdSchema.exactOptional() }),
})

export const putWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ status: z.enum(['current', 'draft']).default('current').exactOptional() }),
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The relative location and name of the attachment to be added to\nthe content.',
      }),
    comment: z
      .file()
      .meta({
        description:
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      })
      .exactOptional(),
    minorEdit: z
      .file()
      .meta({
        description:
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      }),
  }),
  response: ContentArraySchema,
})

export const postWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ status: z.enum(['current', 'draft']).default('current').exactOptional() }),
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The relative location and name of the attachment to be added to\nthe content.',
      }),
    comment: z
      .file()
      .meta({
        description:
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      })
      .exactOptional(),
    minorEdit: z
      .file()
      .meta({
        description:
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      }),
  }),
  response: ContentArraySchema,
})

export const putWikiRestApiContentIdChildAttachmentAttachmentIdHandler = defineHandler({
  param: z.object({ id: z.string(), attachmentId: z.string() }),
  json: AttachmentPropertiesUpdateBodySchema,
  response: ContentSchema,
})

export const postWikiRestApiContentIdChildAttachmentAttachmentIdDataHandler = defineHandler({
  param: z.object({ id: z.string(), attachmentId: z.string() }),
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The relative location and name of the attachment to be added to\nthe content.',
      }),
    comment: z
      .file()
      .meta({
        description:
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      })
      .exactOptional(),
    minorEdit: z
      .file()
      .meta({
        description:
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      }),
  }),
  response: ContentSchema,
})

export const getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadHandler = defineHandler({
  param: z.object({ id: z.string(), attachmentId: z.string() }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getWikiRestApiContentIdDescendantHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['attachment', 'comment', 'page'])),
      )
      .exactOptional(),
  }),
  response: ContentChildrenSchema,
})

export const getWikiRestApiContentIdDescendantTypeHandler = defineHandler({
  param: z.object({ id: z.string(), type: z.enum(['page', 'comment', 'attachment']) }),
  query: z.object({
    depth: z
      .enum(['all', 'root', '<any positive integer argument in the range of 1 and 100>'])
      .default('all')
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ContentArraySchema,
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdHandler = defineHandler({
  param: z.object({
    id: z.string(),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    macroId: z.string(),
  }),
  response: MacroInstanceSchema,
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToHandler = defineHandler({
  param: z.object({
    id: z.string(),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    macroId: z.string(),
    to: z.string(),
  }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    spaceKeyContext: z.string().exactOptional(),
    embeddedContentRender: z
      .enum(['current', 'version-at-save'])
      .default('current')
      .exactOptional(),
  }),
  response: ContentBodySchema,
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToHandler =
  defineHandler({
    param: z.object({
      id: z.string(),
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      macroId: z.string(),
      to: z.enum(['export_view', 'view', 'styled_view']),
    }),
    query: z.object({
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      allowCache: z.stringbool().default(false).exactOptional(),
      spaceKeyContext: z.string().exactOptional(),
      embeddedContentRender: z
        .enum(['current', 'version-at-save'])
        .default('current')
        .exactOptional(),
    }),
    response: AsyncIdSchema,
  })

export const postWikiRestApiContentIdLabelHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.xor([LabelCreateArraySchema, LabelCreateSchema]),
  response: LabelArraySchema,
})

export const deleteWikiRestApiContentIdLabelHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ name: z.string() }),
})

export const deleteWikiRestApiContentIdLabelLabelHandler = defineHandler({
  param: z.object({ id: z.string(), label: z.string() }),
})

export const getWikiRestApiContentIdNotificationChildCreatedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
  }),
  response: WatchArraySchema,
})

export const getWikiRestApiContentIdNotificationCreatedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
  }),
  response: SpaceWatchArraySchema,
})

export const postWikiRestApiContentIdPagehierarchyCopyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CopyPageHierarchyRequestSchema,
  response: LongTaskSchema,
})

export const postWikiRestApiContentIdCopyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: CopyPageRequestSchema,
})

export const postWikiRestApiContentIdPermissionCheckHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ContentPermissionRequestSchema,
  response: PermissionCheckResponseSchema,
})

export const getWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(100)
      .exactOptional(),
  }),
  response: ContentRestrictionArraySchema,
})

export const putWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      )
      .exactOptional(),
  }),
  json: ContentRestrictionAddOrUpdateArraySchema,
  response: ContentRestrictionArraySchema,
})

export const postWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      )
      .exactOptional(),
  }),
  json: ContentRestrictionAddOrUpdateArraySchema,
  response: ContentRestrictionArraySchema,
})

export const deleteWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: ContentRestrictionArraySchema,
})

export const getWikiRestApiContentIdRestrictionByOperationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['restrictions.user', 'restrictions.group', 'content'])),
      )
      .exactOptional(),
  }),
  response: z.record(
    z.string(),
    z.object({
      operationType: ContentRestrictionSchema.exactOptional(),
      _links: GenericLinksSchema.exactOptional(),
    }),
  ),
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyHandler = defineHandler({
  param: z.object({ id: z.string(), operationKey: z.enum(['read', 'update']) }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['restrictions.user', 'restrictions.group', 'content'])),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(100)
      .exactOptional(),
  }),
  response: ContentRestrictionSchema,
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: z.object({
      id: z.string(),
      operationKey: z.enum(['read', 'update']),
      groupId: z.string(),
    }),
  })

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: z.object({
      id: z.string(),
      operationKey: z.enum(['read', 'update']),
      groupId: z.string(),
    }),
  })

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: z.object({
      id: z.string(),
      operationKey: z.enum(['read', 'update']),
      groupId: z.string(),
    }),
  })

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: z.object({ id: z.string(), operationKey: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
})

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: z.object({ id: z.string(), operationKey: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
})

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler =
  defineHandler({
    param: z.object({ id: z.string(), operationKey: z.enum(['read', 'update']) }),
    query: z.object({
      key: z.string().exactOptional(),
      username: z.string().exactOptional(),
      accountId: z.string().exactOptional(),
    }),
  })

export const getWikiRestApiContentIdStateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    status: z.enum(['current', 'draft', 'archived']).default('current').exactOptional(),
  }),
  response: ContentStateResponseSchema,
})

export const putWikiRestApiContentIdStateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ status: z.enum(['current', 'draft']) }),
  json: ContentStateRestInputSchema,
  response: ContentStateResponseSchema,
})

export const deleteWikiRestApiContentIdStateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ status: z.enum(['current', 'draft']).exactOptional() }),
  response: ContentStateResponseSchema,
})

export const getWikiRestApiContentIdStateAvailableHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AvailableContentStatesSchema,
})

export const postWikiRestApiContentIdVersionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VersionRestoreSchema,
  response: VersionSchema,
})

export const deleteWikiRestApiContentIdVersionVersionNumberHandler = defineHandler({
  param: z.object({
    id: z.string(),
    versionNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getWikiRestApiContentStatesHandler = defineHandler({
  response: z.array(ContentStateSchema),
})

export const postWikiRestApiContentbodyConvertAsyncToHandler = defineHandler({
  param: z.object({ to: z.literal('export_view') }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    spaceKeyContext: z.string().exactOptional(),
    contentIdContext: z.string().exactOptional(),
    allowCache: z.stringbool().default(false).exactOptional(),
    embeddedContentRender: z
      .enum(['current', 'version-at-save'])
      .default('current')
      .exactOptional(),
  }),
  json: ContentBodyCreateSchema,
  response: AsyncIdSchema,
})

export const getWikiRestApiContentbodyConvertAsyncIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AsyncContentBodySchema,
})

export const getWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: AsyncContentBodyArraySchema,
})

export const postWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  json: BulkContentBodyConversionInputSchema,
  response: AsyncIdArraySchema,
})

export const getWikiRestApiLabelHandler = defineHandler({
  query: z.object({
    name: z.string(),
    type: z.enum(['page', 'blogpost', 'attachment', 'page_template']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(200)
      .exactOptional(),
  }),
  response: LabelDetailsSchema,
})

export const getWikiRestApiGroupHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
    accessType: z.enum(['user', 'admin', 'site-admin']).exactOptional(),
  }),
  response: GroupArrayWithLinksSchema,
})

export const postWikiRestApiGroupHandler = defineHandler({
  json: GroupNameSchema,
  response: GroupSchema,
})

export const getWikiRestApiGroupByIdHandler = defineHandler({
  query: z.object({ id: z.string() }),
  response: GroupSchema,
})

export const deleteWikiRestApiGroupByIdHandler = defineHandler({
  query: z.object({ id: z.string() }),
})

export const getWikiRestApiGroupPickerHandler = defineHandler({
  query: z.object({
    query: z.string(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
    shouldReturnTotalSize: z.stringbool().default(false).exactOptional(),
  }),
  response: GroupArrayWithLinksSchema,
})

export const getWikiRestApiGroupGroupIdMembersByGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
    shouldReturnTotalSize: z.stringbool().default(false).exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
      )
      .exactOptional(),
  }),
  response: UserArraySchema,
})

export const postWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: z.object({ groupId: z.string() }),
  json: AccountIdSchema,
})

export const deleteWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: z.object({
    groupId: z.string(),
    accountId: z.string(),
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
})

export const getWikiRestApiLongtaskHandler = defineHandler({
  query: z.object({
    key: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(100)
      .exactOptional(),
  }),
  response: LongTaskStatusArraySchema,
})

export const getWikiRestApiLongtaskIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LongTaskStatusWithLinksSchema,
})

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeHandler =
  defineHandler({
    param: z.object({
      relationName: z.string(),
      sourceType: z.enum(['user', 'content', 'space']),
      sourceKey: z.string(),
      targetType: z.enum(['user', 'content', 'space']),
    }),
    query: z.object({
      sourceStatus: z.string().exactOptional(),
      targetStatus: z.string().exactOptional(),
      sourceVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      targetVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['relationData', 'source', 'target'])),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(25)
        .exactOptional(),
    }),
    response: RelationArraySchema,
  })

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: z.object({
      relationName: z.string(),
      sourceType: z.enum(['user', 'content', 'space']),
      sourceKey: z.string(),
      targetType: z.enum(['user', 'content', 'space']),
      targetKey: z.string(),
    }),
    query: z.object({
      sourceStatus: z.string().exactOptional(),
      targetStatus: z.string().exactOptional(),
      sourceVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      targetVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['relationData', 'source', 'target'])),
        )
        .exactOptional(),
    }),
    response: RelationSchema,
  })

export const putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: z.object({
      relationName: z.string(),
      sourceType: z.enum(['user', 'content', 'space']),
      sourceKey: z.string(),
      targetType: z.enum(['user', 'content', 'space']),
      targetKey: z.string(),
    }),
    query: z.object({
      sourceStatus: z.string().exactOptional(),
      targetStatus: z.string().exactOptional(),
      sourceVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      targetVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    response: RelationSchema,
  })

export const deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: z.object({
      relationName: z.string(),
      sourceType: z.enum(['user', 'content', 'space']),
      sourceKey: z.string(),
      targetType: z.enum(['user', 'content', 'space']),
      targetKey: z.string(),
    }),
    query: z.object({
      sourceStatus: z.string().exactOptional(),
      targetStatus: z.string().exactOptional(),
      sourceVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      targetVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  })

export const getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeHandler =
  defineHandler({
    param: z.object({
      relationName: z.string(),
      sourceType: z.enum(['user', 'content', 'space']),
      targetType: z.enum(['user', 'content', 'space']),
      targetKey: z.string(),
    }),
    query: z.object({
      sourceStatus: z.string().exactOptional(),
      targetStatus: z.string().exactOptional(),
      sourceVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      targetVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['relationData', 'source', 'target'])),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(25)
        .exactOptional(),
    }),
    response: RelationArraySchema,
  })

export const getWikiRestApiSearchHandler = defineHandler({
  query: z.object({
    cql: z.string(),
    cqlcontext: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    next: z.stringbool().default(false).exactOptional(),
    prev: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(25)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    includeArchivedSpaces: z.stringbool().default(false).exactOptional(),
    excludeCurrentSpaces: z.stringbool().default(false).exactOptional(),
    excerpt: z
      .enum(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped'])
      .default('highlight')
      .exactOptional(),
    sitePermissionTypeFilter: z
      .enum(['all', 'externalCollaborator', 'none'])
      .default('none')
      .exactOptional(),
    _: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SearchPageResponseSearchResultSchema,
})

export const getWikiRestApiSearchUserHandler = defineHandler({
  query: z.object({
    cql: z.string(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(25)
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sitePermissionTypeFilter: z
      .enum(['all', 'externalCollaborator', 'none'])
      .default('none')
      .exactOptional(),
  }),
  response: SearchPageResponseSearchResultSchema,
})

export const getWikiRestApiSettingsLookandfeelHandler = defineHandler({
  query: z.object({ spaceKey: z.string().exactOptional() }),
  response: LookAndFeelSettingsSchema,
})

export const putWikiRestApiSettingsLookandfeelHandler = defineHandler({
  json: LookAndFeelSelectionSchema,
  response: LookAndFeelSelectionSchema,
})

export const postWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: z.object({ spaceKey: z.string().exactOptional() }),
  json: LookAndFeelSchema,
  response: LookAndFeelWithLinksSchema,
})

export const deleteWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: z.object({ spaceKey: z.string().exactOptional() }),
})

export const getWikiRestApiSettingsSystemInfoHandler = defineHandler({
  response: SystemInfoEntitySchema,
})

export const getWikiRestApiSettingsThemeHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(100)
      .exactOptional(),
  }),
  response: ThemeArraySchema,
})

export const getWikiRestApiSettingsThemeSelectedHandler = defineHandler({ response: ThemeSchema })

export const getWikiRestApiSettingsThemeThemeKeyHandler = defineHandler({
  param: z.object({ themeKey: z.string() }),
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
  param: z.object({ spaceKey: z.string() }),
  json: SpaceUpdateSchema,
  response: SpaceSchema,
})

export const deleteWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  response: LongTaskSchema,
})

export const postWikiRestApiSpaceSpaceKeyPermissionHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  json: SpacePermissionRequestSchema,
  response: SpacePermissionV2Schema,
})

export const postWikiRestApiSpaceSpaceKeyPermissionCustomContentHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  json: SpacePermissionCustomContentSchema,
})

export const deleteWikiRestApiSpaceSpaceKeyPermissionIdHandler = defineHandler({
  param: z.object({
    spaceKey: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  response: SpaceSettingsSchema,
})

export const putWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  json: SpaceSettingsUpdateSchema,
  response: SpaceSettingsSchema,
})

export const getWikiRestApiSpaceSpaceKeyStateHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  response: z
    .array(ContentStateSchema)
    .meta({ description: 'Space suggested content states that users can choose from' }),
})

export const getWikiRestApiSpaceSpaceKeyStateSettingsHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  response: ContentStateSettingsSchema,
})

export const getWikiRestApiSpaceSpaceKeyStateContentHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({
    'state-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .default(25)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .exactOptional(),
  }),
  response: ContentArraySchema,
})

export const getWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  response: ThemeSchema,
})

export const putWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  json: ThemeUpdateSchema,
  response: ThemeSchema,
})

export const deleteWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
})

export const getWikiRestApiSpaceSpaceKeyWatchHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({ start: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: SpaceWatchArraySchema,
})

export const getWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({
    prefix: z.enum(['global', 'my', 'team']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
  }),
  response: LabelArraySchema,
})

export const postWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  json: z.array(LabelCreateSchema),
  response: LabelArraySchema,
})

export const deleteWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({ name: z.string(), prefix: z.string().exactOptional() }),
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
  query: z.object({
    spaceKey: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(25)
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['body', 'body.storage'])),
      )
      .exactOptional(),
  }),
  response: BlueprintTemplateArraySchema,
})

export const getWikiRestApiTemplatePageHandler = defineHandler({
  query: z.object({
    spaceKey: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(25)
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['body', 'body.storage'])),
      )
      .exactOptional(),
  }),
  response: ContentTemplateArraySchema,
})

export const getWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: z.object({ contentTemplateId: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['body', 'body.storage'])),
      )
      .exactOptional(),
  }),
  response: ContentTemplateSchema,
})

export const deleteWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: z.object({ contentTemplateId: z.string() }),
})

export const getWikiRestApiUserHandler = defineHandler({
  query: z.object({
    accountId: z.string(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getWikiRestApiUserAnonymousHandler = defineHandler({
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('operations')),
      )
      .exactOptional(),
  }),
  response: UserAnonymousSchema,
})

export const getWikiRestApiUserCurrentHandler = defineHandler({
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getWikiRestApiUserMemberofHandler = defineHandler({
  query: z.object({
    accountId: z.string(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(200)
      .exactOptional(),
  }),
  response: GroupArrayWithLinksSchema,
})

export const getWikiRestApiUserBulkHandler = defineHandler({
  query: z.object({
    accountId: z.string(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
      )
      .exactOptional(),
  }),
  response: BulkUserLookupArraySchema,
})

export const getWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  response: UserWatchSchema,
})

export const postWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
})

export const deleteWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-atlassian-token': z.string().default('no-check') }),
})

export const getWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: z.object({ labelName: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  response: UserWatchSchema,
})

export const postWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: z.object({ labelName: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-atlassian-token': z.string().default('no-check') }),
})

export const deleteWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: z.object({ labelName: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
})

export const getWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  response: UserWatchSchema,
})

export const postWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-atlassian-token': z.string().default('no-check') }),
})

export const deleteWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: z.object({ spaceKey: z.string() }),
  query: z.object({
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
  }),
})

export const getWikiRestApiUserEmailHandler = defineHandler({
  query: z.object({ accountId: z.string() }),
  response: AccountIdEmailRecordSchema,
})

export const getWikiRestApiUserEmailBulkHandler = defineHandler({
  query: z.object({
    accountId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: AccountIdEmailRecordArraySchema,
})

export const getWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const postWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const deleteWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: z.object({
    moduleKey: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getWikiRestApiAnalyticsContentContentIdViewsHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  query: z.object({ fromDate: z.string().exactOptional() }),
  response: z.object({
    id: z.int().meta({ description: 'The content ID.' }).exactOptional(),
    count: z
      .int()
      .meta({ description: 'The total number of views for the content.' })
      .exactOptional(),
  }),
})

export const getWikiRestApiAnalyticsContentContentIdViewersHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  query: z.object({ fromDate: z.string().exactOptional() }),
  response: z.object({
    id: z.int().meta({ description: 'The content ID.' }).exactOptional(),
    count: z
      .int()
      .meta({ description: 'The total number of distinct viewers for the content.' })
      .exactOptional(),
  }),
})

export const getWikiRestApiUserUserIdPropertyHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(25),
      )
      .default(5)
      .exactOptional(),
  }),
  response: UserPropertyKeyArraySchema,
})

export const getWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
  response: UserPropertySchema,
})

export const putWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
  json: UserPropertyUpdateSchema,
})

export const postWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
  json: UserPropertyCreateSchema,
})

export const deleteWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
})
