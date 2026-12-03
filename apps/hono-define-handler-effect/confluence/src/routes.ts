import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountIdSchema = Schema.Struct({ accountId: Schema.String })

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const AccountIdEmailRecordSchema = Schema.Struct({
  accountId: Schema.String,
  email: Schema.String,
})

export type AccountIdEmailRecord = Schema.Schema.Type<typeof AccountIdEmailRecordSchema>

export const AccountIdEmailRecordArraySchema = Schema.Array(AccountIdEmailRecordSchema)

export type AccountIdEmailRecordArray = Schema.Schema.Type<typeof AccountIdEmailRecordArraySchema>

export const AffectedObjectSchema = Schema.Struct({
  name: Schema.String,
  objectType: Schema.String,
})

export type AffectedObject = Schema.Schema.Type<typeof AffectedObjectSchema>

export const AsyncIdSchema = Schema.Struct({ asyncId: Schema.String })

export type AsyncId = Schema.Schema.Type<typeof AsyncIdSchema>

export const AsyncIdArraySchema = Schema.Array(AsyncIdSchema)

export type AsyncIdArray = Schema.Schema.Type<typeof AsyncIdArraySchema>

export const AttachmentUpdateSchema = Schema.Struct({
  version: Schema.Struct({
    number: Schema.Number.check(Schema.isInt32()).annotate({ description: 'The version number.' }),
  }).annotate({
    description:
      'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
  }),
  id: Schema.String.annotate({ description: 'The ID of the attachment to be updated.' }),
  type: Schema.Literal('attachment').annotate({ description: 'Set this to `attachment`.' }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The updated name of the attachment.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({
      mediaType: Schema.optionalKey(
        Schema.String.annotate({
          description: "The media type of the attachment, e.g. 'img/jpg'.",
        }),
      ),
      comment: Schema.optionalKey(
        Schema.String.annotate({ description: 'The comment for this update.' }),
      ),
    }),
  ),
  container: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The `id` of the parent content.' }),
      type: Schema.String.annotate({
        description:
          'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
      }),
    }).annotate({ description: 'The new content to attach the attachment to.' }),
  ),
})

export type AttachmentUpdate = Schema.Schema.Type<typeof AttachmentUpdateSchema>

export const OperationCheckResultSchema = Schema.Struct({
  operation: Schema.Literals([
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
  ]).annotate({ description: 'The operation itself.' }),
  targetType: Schema.String.annotate({
    description:
      'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
  }),
}).annotate({
  description: 'An operation and the target entity that it applies to, e.g. create page.',
})

export type OperationCheckResult = Schema.Schema.Type<typeof OperationCheckResultSchema>

export const GenericUserNameSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
})

export type GenericUserName = Schema.Schema.Type<typeof GenericUserNameSchema>

export const GenericUserKeySchema = Schema.NullOr(Schema.String).annotate({
  description:
    'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
})

export type GenericUserKey = Schema.Schema.Type<typeof GenericUserKeySchema>

export const GenericAccountIdSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
})

export type GenericAccountId = Schema.Schema.Type<typeof GenericAccountIdSchema>

export const ChangedValueSchema = Schema.Struct({
  name: Schema.String,
  oldValue: Schema.String,
  hiddenOldValue: Schema.optionalKey(Schema.String),
  newValue: Schema.String,
  hiddenNewValue: Schema.optionalKey(Schema.String),
})

export type ChangedValue = Schema.Schema.Type<typeof ChangedValueSchema>

export const AuditRecordSchema = Schema.Struct({
  author: Schema.Struct({
    type: Schema.Literal('user').pipe(Schema.withDecodingDefault(Effect.succeed('user'))),
    displayName: Schema.String,
    operations: Schema.optionalKey(Schema.NullOr(Schema.Array(OperationCheckResultSchema))),
    username: Schema.optionalKey(GenericUserNameSchema),
    userKey: Schema.optionalKey(GenericUserKeySchema),
    accountId: Schema.optionalKey(GenericAccountIdSchema),
    accountType: Schema.optionalKey(Schema.String),
    externalCollaborator: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'This is deprecated. Use `isGuest` instead.' }),
    ),
    isExternalCollaborator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
      }),
    ),
    isGuest: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user is a guest user' }),
    ),
    publicName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The public name or nickname of the user. Will always contain a value.',
      }),
    ),
  }),
  remoteAddress: Schema.String,
  creationDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The creation date-time of the audit record, as a timestamp.' }),
  summary: Schema.String,
  description: Schema.String,
  category: Schema.String,
  sysAdmin: Schema.Boolean,
  superAdmin: Schema.optionalKey(Schema.Boolean),
  affectedObject: AffectedObjectSchema,
  changedValues: Schema.Array(ChangedValueSchema),
  associatedObjects: Schema.Array(AffectedObjectSchema),
})

export type AuditRecord = Schema.Schema.Type<typeof AuditRecordSchema>

export const GenericLinksSchema = Schema.Record(
  Schema.String,
  Schema.Union([Schema.Unknown, Schema.String]),
)

export type GenericLinks = Schema.Schema.Type<typeof GenericLinksSchema>

export const AuditRecordArraySchema = Schema.Struct({
  results: Schema.Array(AuditRecordSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type AuditRecordArray = Schema.Schema.Type<typeof AuditRecordArraySchema>

export const AuditRecordCreateSchema = Schema.Struct({
  author: Schema.Struct({
    type: Schema.Literal('user')
      .pipe(Schema.withDecodingDefault(Effect.succeed('user')))
      .annotate({ description: "Set to 'user'." }),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name that is displayed on the audit log in the Confluence UI.',
      }),
    ),
    operations: Schema.optionalKey(
      Schema.Array(OperationCheckResultSchema).annotate({
        description: 'Always defaults to null.',
      }),
    ),
    username: Schema.optionalKey(GenericUserNameSchema),
    userKey: Schema.optionalKey(GenericUserKeySchema),
  }).annotate({
    description:
      "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
  }),
  remoteAddress: Schema.String.annotate({
    description: 'The IP address of the computer where the event was initiated from.',
  }),
  creationDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
      }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
    }),
  ),
  sysAdmin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether the event was actioned by a system administrator.',
  }),
  affectedObject: Schema.optionalKey(AffectedObjectSchema),
  changedValues: Schema.optionalKey(
    Schema.Array(ChangedValueSchema).annotate({
      description: 'The values that were changed in the event.',
    }),
  ),
  associatedObjects: Schema.optionalKey(
    Schema.Array(AffectedObjectSchema).annotate({
      description:
        'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
    }),
  ),
})

export type AuditRecordCreate = Schema.Schema.Type<typeof AuditRecordCreateSchema>

export const ContentStateSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'identifier of content state. If 0, 1, or 2, this is a default space state',
    }),
  name: Schema.String.annotate({ description: 'name of content state.' }),
  color: Schema.String.annotate({ description: 'hex string representing color of state' }),
})

export type ContentState = Schema.Schema.Type<typeof ContentStateSchema>

export const AvailableContentStatesSchema = Schema.Struct({
  spaceContentStates: Schema.Array(ContentStateSchema).annotate({
    description:
      'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
  }),
  customContentStates: Schema.Array(ContentStateSchema).annotate({
    description:
      'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
  }),
})

export type AvailableContentStates = Schema.Schema.Type<typeof AvailableContentStatesSchema>

export const LabelSchema = Schema.Struct({
  prefix: Schema.String,
  name: Schema.String,
  id: Schema.String,
  label: Schema.String,
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const EmbeddableSchema = Schema.Unknown

export type Embeddable = Schema.Schema.Type<typeof EmbeddableSchema>

export const EmbeddedContentSchema = Schema.Struct({
  entityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  entityType: Schema.optionalKey(Schema.String),
  entity: Schema.optionalKey(EmbeddableSchema),
})

export type EmbeddedContent = Schema.Schema.Type<typeof EmbeddedContentSchema>

export const SuperBatchWebResourcesSchema = Schema.Struct({
  uris: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
      css: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
      js: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.String),
      css: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.String),
      js: Schema.optionalKey(Schema.String),
    }),
  ),
  metatags: Schema.optionalKey(Schema.String),
  _expandable: Schema.optionalKey(Schema.Unknown),
})

export type SuperBatchWebResources = Schema.Schema.Type<typeof SuperBatchWebResourcesSchema>

export const WebResourceDependenciesSchema = Schema.Struct({
  _expandable: Schema.optionalKey(
    Schema.Struct({ uris: Schema.optionalKey(Schema.Union([Schema.String, Schema.Unknown])) }),
  ),
  keys: Schema.optionalKey(Schema.Array(Schema.String)),
  contexts: Schema.optionalKey(Schema.Array(Schema.String)),
  uris: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
      css: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
      js: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
      _expandable: Schema.optionalKey(
        Schema.Struct({
          css: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          js: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
        }),
      ),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.String),
      css: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.String),
      js: Schema.optionalKey(Schema.String),
      _expandable: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  superbatch: Schema.optionalKey(SuperBatchWebResourcesSchema),
})

export type WebResourceDependencies = Schema.Schema.Type<typeof WebResourceDependenciesSchema>

export const ContentBodySchema = Schema.Struct({
  value: Schema.String,
  representation: Schema.Literals([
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
  embeddedContent: Schema.optionalKey(Schema.Array(EmbeddedContentSchema)),
  webresource: Schema.optionalKey(WebResourceDependenciesSchema),
  mediaToken: Schema.optionalKey(
    Schema.Struct({
      collectionIds: Schema.optionalKey(Schema.Array(Schema.String)),
      contentId: Schema.optionalKey(Schema.String),
      expiryDateTime: Schema.optionalKey(Schema.String),
      fileIds: Schema.optionalKey(Schema.Array(Schema.String)),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  _expandable: Schema.optionalKey(
    Schema.Struct({
      content: Schema.optionalKey(Schema.String),
      embeddedContent: Schema.optionalKey(Schema.String),
      webresource: Schema.optionalKey(Schema.String),
      mediaToken: Schema.optionalKey(Schema.String),
    }),
  ),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type ContentBody = Schema.Schema.Type<typeof ContentBodySchema>

export const ContentTemplateBodySchema = Schema.Struct({
  view: Schema.optionalKey(ContentBodySchema),
  export_view: Schema.optionalKey(ContentBodySchema),
  styled_view: Schema.optionalKey(ContentBodySchema),
  storage: Schema.optionalKey(ContentBodySchema),
  editor: Schema.optionalKey(ContentBodySchema),
  editor2: Schema.optionalKey(ContentBodySchema),
  wiki: Schema.optionalKey(ContentBodySchema),
  atlas_doc_format: Schema.optionalKey(ContentBodySchema),
  anonymous_export_view: Schema.optionalKey(ContentBodySchema),
}).annotate({
  description:
    'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
})

export type ContentTemplateBody = Schema.Schema.Type<typeof ContentTemplateBodySchema>

export const BlueprintTemplateSchema = Schema.Struct({
  templateId: Schema.String,
  originalTemplate: Schema.Struct({ pluginKey: Schema.String, moduleKey: Schema.String }),
  referencingBlueprint: Schema.String,
  name: Schema.String,
  description: Schema.String,
  space: Schema.optionalKey(Schema.Unknown),
  labels: Schema.Array(LabelSchema),
  templateType: Schema.String,
  editorVersion: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(ContentTemplateBodySchema),
  _expandable: Schema.optionalKey(Schema.Struct({ body: Schema.optionalKey(Schema.String) })),
  _links: GenericLinksSchema,
})

export type BlueprintTemplate = Schema.Schema.Type<typeof BlueprintTemplateSchema>

export const BlueprintTemplateArraySchema = Schema.Struct({
  results: Schema.Array(BlueprintTemplateSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type BlueprintTemplateArray = Schema.Schema.Type<typeof BlueprintTemplateArraySchema>

export const ButtonLookAndFeelSchema = Schema.NullOr(
  Schema.Struct({ backgroundColor: Schema.String, color: Schema.String }),
)

export type ButtonLookAndFeel = Schema.Schema.Type<typeof ButtonLookAndFeelSchema>

export const BreadcrumbSchema = Schema.Struct({
  label: Schema.String,
  url: Schema.String,
  separator: Schema.String,
})

export type Breadcrumb = Schema.Schema.Type<typeof BreadcrumbSchema>

export const ConnectModuleSchema = Schema.Struct({}).annotate({
  description:
    'A [Connect module](https://developer.atlassian.com/cloud/confluence/modules/admin-page/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
  jsonSchemaExamples: [
    {
      key: 'my-webitem',
      location: 'system.admin/globalsettings',
      url: '/my-web-item',
      name: { value: 'My Web Item' },
    },
  ],
})

export type ConnectModule = Schema.Schema.Type<typeof ConnectModuleSchema>

export const ConnectModulesSchema = Schema.Struct({
  modules: Schema.Array(ConnectModuleSchema).annotate({
    description:
      'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type ConnectModules = Schema.Schema.Type<typeof ConnectModulesSchema>

export const ContainerSchema = Schema.NullOr(Schema.Unknown).annotate({
  description:
    'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
})

export type Container = Schema.Schema.Type<typeof ContainerSchema>

export const ContainerLookAndFeelSchema = Schema.NullOr(
  Schema.Struct({
    background: Schema.String,
    backgroundAttachment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundBlendMode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundClip: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundColor: Schema.NullOr(Schema.String),
    backgroundImage: Schema.NullOr(Schema.String),
    backgroundOrigin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundRepeat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundSize: Schema.NullOr(Schema.String),
    padding: Schema.String,
    borderRadius: Schema.String,
  }),
)

export type ContainerLookAndFeel = Schema.Schema.Type<typeof ContainerLookAndFeelSchema>

export const ContainerSummarySchema = Schema.Struct({
  title: Schema.String,
  displayUrl: Schema.String,
})

export type ContainerSummary = Schema.Schema.Type<typeof ContainerSummarySchema>

export const IconSchema = Schema.NullOr(
  Schema.Struct({
    path: Schema.String,
    width: Schema.Number.check(Schema.isInt32()),
    height: Schema.Number.check(Schema.isInt32()),
    isDefault: Schema.Boolean,
  }),
).annotate({
  description:
    "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
})

export type Icon = Schema.Schema.Type<typeof IconSchema>

export const UserDetailsSchema = Schema.Struct({
  business: Schema.optionalKey(
    Schema.Struct({
      position: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      department: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      location: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
    }),
  ),
  personal: Schema.optionalKey(
    Schema.Struct({
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      im: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      website: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        }),
      ),
    }),
  ),
})

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const SpaceDescriptionSchema = Schema.Struct({
  value: Schema.String,
  representation: Schema.Literals(['plain', 'view']),
  embeddedContent: Schema.Array(Schema.Struct({})),
})

export type SpaceDescription = Schema.Schema.Type<typeof SpaceDescriptionSchema>

export const ContentChildTypeSchema = Schema.Struct({
  attachment: Schema.optionalKey(
    Schema.Struct({ value: Schema.Boolean, _links: GenericLinksSchema }),
  ),
  comment: Schema.optionalKey(Schema.Struct({ value: Schema.Boolean, _links: GenericLinksSchema })),
  page: Schema.optionalKey(Schema.Struct({ value: Schema.Boolean, _links: GenericLinksSchema })),
  _expandable: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.String),
      attachment: Schema.optionalKey(Schema.String),
      comment: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      whiteboard: Schema.optionalKey(Schema.String),
      database: Schema.optionalKey(Schema.String),
      embed: Schema.optionalKey(Schema.String),
      folder: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({
  description:
    "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
})

export type ContentChildType = Schema.Schema.Type<typeof ContentChildTypeSchema>

export const GroupSchema = Schema.Struct({
  type: Schema.Literal('group').pipe(Schema.withDecodingDefault(Effect.succeed('group'))),
  name: Schema.String,
  id: Schema.String,
  usageType: Schema.Literals(['USERBASE_GROUP', 'TEAM_COLLABORATION'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('USERBASE_GROUP')))
    .annotate({
      description:
        'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
    }),
  managedBy: Schema.Literals(['ADMINS', 'EXTERNAL', 'TEAM_MEMBERS', 'OPEN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ADMINS')))
    .annotate({
      description:
        'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
    }),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupArraySchema = Schema.Struct({
  results: Schema.Array(GroupSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
})

export type GroupArray = Schema.Schema.Type<typeof GroupArraySchema>

export const LabelArraySchema = Schema.Struct({
  results: Schema.Array(LabelSchema),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.Number.check(Schema.isInt32()),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type LabelArray = Schema.Schema.Type<typeof LabelArraySchema>

export const SpaceSettingsSchema = Schema.NullOr(
  Schema.Struct({
    routeOverrideEnabled: Schema.Boolean.annotate({
      description:
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    }),
    editor: Schema.optionalKey(
      Schema.Struct({ page: Schema.String, blogpost: Schema.String, default: Schema.String }),
    ),
    contentMode: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['standard', 'compact'])).annotate({
        description:
          'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
      }),
    ),
    spaceKey: Schema.optionalKey(Schema.String),
    _links: GenericLinksSchema,
  }),
)

export type SpaceSettings = Schema.Schema.Type<typeof SpaceSettingsSchema>

export const ThemeSchema = Schema.Struct({
  themeKey: Schema.String,
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(IconSchema),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type Theme = Schema.Schema.Type<typeof ThemeSchema>

export const MenusLookAndFeelSchema = Schema.Struct({
  hoverOrFocus: Schema.Struct({ backgroundColor: Schema.String }),
  color: Schema.String,
})

export type MenusLookAndFeel = Schema.Schema.Type<typeof MenusLookAndFeelSchema>

export const NavigationLookAndFeelSchema = Schema.NullOr(
  Schema.Struct({
    color: Schema.String,
    highlightColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hoverOrFocus: Schema.Struct({ backgroundColor: Schema.String, color: Schema.String }),
  }),
)

export type NavigationLookAndFeel = Schema.Schema.Type<typeof NavigationLookAndFeelSchema>

export const SearchFieldLookAndFeelSchema = Schema.NullOr(
  Schema.Struct({ backgroundColor: Schema.String, color: Schema.String }),
)

export type SearchFieldLookAndFeel = Schema.Schema.Type<typeof SearchFieldLookAndFeelSchema>

export const HeaderLookAndFeelSchema = Schema.Struct({
  backgroundColor: Schema.String,
  button: ButtonLookAndFeelSchema,
  primaryNavigation: NavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema,
  search: SearchFieldLookAndFeelSchema,
})

export type HeaderLookAndFeel = Schema.Schema.Type<typeof HeaderLookAndFeelSchema>

export const TopNavigationLookAndFeelSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.NullOr(Schema.String)),
  highlightColor: Schema.String,
  hoverOrFocus: Schema.optionalKey(
    Schema.Struct({
      backgroundColor: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type TopNavigationLookAndFeel = Schema.Schema.Type<typeof TopNavigationLookAndFeelSchema>

export const HorizontalHeaderLookAndFeelSchema = Schema.Struct({
  backgroundColor: Schema.String,
  button: Schema.optionalKey(ButtonLookAndFeelSchema),
  primaryNavigation: TopNavigationLookAndFeelSchema,
  secondaryNavigation: Schema.optionalKey(NavigationLookAndFeelSchema),
  search: Schema.optionalKey(SearchFieldLookAndFeelSchema),
})

export type HorizontalHeaderLookAndFeel = Schema.Schema.Type<
  typeof HorizontalHeaderLookAndFeelSchema
>

export const ScreenLookAndFeelSchema = Schema.Struct({
  background: Schema.String,
  backgroundAttachment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundBlendMode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundClip: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundImage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundOrigin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundRepeat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  backgroundSize: Schema.optionalKey(Schema.NullOr(Schema.String)),
  layer: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        width: Schema.optionalKey(Schema.String),
        height: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  gutterTop: Schema.optionalKey(Schema.NullOr(Schema.String)),
  gutterRight: Schema.optionalKey(Schema.NullOr(Schema.String)),
  gutterBottom: Schema.optionalKey(Schema.NullOr(Schema.String)),
  gutterLeft: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ScreenLookAndFeel = Schema.Schema.Type<typeof ScreenLookAndFeelSchema>

export const ContentLookAndFeelSchema = Schema.Struct({
  screen: Schema.optionalKey(ScreenLookAndFeelSchema),
  container: Schema.optionalKey(ContainerLookAndFeelSchema),
  header: Schema.optionalKey(ContainerLookAndFeelSchema),
  body: Schema.optionalKey(ContainerLookAndFeelSchema),
})

export type ContentLookAndFeel = Schema.Schema.Type<typeof ContentLookAndFeelSchema>

export const LookAndFeelSchema = Schema.Struct({
  headings: Schema.Struct({ color: Schema.String }),
  links: Schema.Struct({ color: Schema.String }),
  menus: MenusLookAndFeelSchema,
  header: HeaderLookAndFeelSchema,
  horizontalHeader: Schema.optionalKey(HorizontalHeaderLookAndFeelSchema),
  content: ContentLookAndFeelSchema,
  bordersAndDividers: Schema.Struct({ color: Schema.String }),
  spaceReference: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
})

export type LookAndFeel = Schema.Schema.Type<typeof LookAndFeelSchema>

type VersionType = {
  by?: Schema.Schema.Type<typeof UserSchema>
  when: string | null
  friendlyWhen?: string | null
  message?: string | null
  number: number
  minorEdit: boolean
  content?: Schema.Schema.Type<typeof ContentSchema>
  collaborators?: Schema.Schema.Type<typeof UsersUserKeysSchema>
  _expandable?: { content?: string; collaborators?: string }
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
  contentTypeModified?: boolean
  confRev?: string | null
  syncRev?: string | null
  syncRevSource?: string | null
} | null

export const VersionSchema: Schema.Codec<VersionType, unknown> = Schema.NullOr(
  Schema.Struct({
    by: Schema.optionalKey(Schema.suspend(() => UserSchema)),
    when: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    friendlyWhen: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Set this to the current version number incremented by one',
    }),
    minorEdit: Schema.Boolean.annotate({
      description:
        "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
    }),
    content: Schema.optionalKey(Schema.suspend(() => ContentSchema)),
    collaborators: Schema.optionalKey(Schema.suspend(() => UsersUserKeysSchema)),
    _expandable: Schema.optionalKey(
      Schema.Struct({
        content: Schema.optionalKey(Schema.String),
        collaborators: Schema.optionalKey(Schema.String),
      }),
    ),
    _links: Schema.optionalKey(GenericLinksSchema),
    contentTypeModified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if content type is modifed in this version (e.g. page to blog)',
      }),
    ),
    confRev: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The revision id provided by confluence to be used as a revision in Synchrony',
      }),
    ),
    syncRev: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The revision id provided by Synchrony',
      }),
    ),
    syncRevSource: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Source of the synchrony revision' }),
    ),
  }),
)

export type Version = Schema.Schema.Type<typeof VersionSchema>

type UserType = {
  type: 'known' | 'unknown' | 'anonymous' | 'user'
  username?: Schema.Schema.Type<typeof GenericUserNameSchema>
  userKey?: Schema.Schema.Type<typeof GenericUserKeySchema>
  accountId?: Schema.Schema.Type<typeof GenericAccountIdSchema>
  accountType?: 'atlassian' | 'app' | ''
  email?: string | null
  publicName?: string
  profilePicture?: Schema.Schema.Type<typeof IconSchema>
  displayName?: string | null
  timeZone?: string | null
  externalCollaborator?: boolean
  isExternalCollaborator?: boolean
  isGuest?: boolean
  operations?: readonly Schema.Schema.Type<typeof OperationCheckResultSchema>[] | null
  details?: Schema.Schema.Type<typeof UserDetailsSchema>
  personalSpace?: Schema.Schema.Type<typeof SpaceSchema>
  _expandable?: { operations?: string; details?: string; personalSpace?: string }
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
} | null

export const UserSchema: Schema.Codec<UserType, unknown> = Schema.NullOr(
  Schema.Struct({
    type: Schema.Literals(['known', 'unknown', 'anonymous', 'user']),
    username: Schema.optionalKey(GenericUserNameSchema),
    userKey: Schema.optionalKey(GenericUserKeySchema),
    accountId: Schema.optionalKey(GenericAccountIdSchema),
    accountType: Schema.optionalKey(
      Schema.Literals(['atlassian', 'app', '']).annotate({
        description:
          'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      }),
    ),
    publicName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The public name or nickname of the user. Will always contain a value.',
      }),
    ),
    profilePicture: Schema.optionalKey(IconSchema),
    displayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      }),
    ),
    externalCollaborator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      }),
    ),
    isExternalCollaborator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      }),
    ),
    isGuest: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user is a guest user' }),
    ),
    operations: Schema.optionalKey(Schema.NullOr(Schema.Array(OperationCheckResultSchema))),
    details: Schema.optionalKey(UserDetailsSchema),
    personalSpace: Schema.optionalKey(Schema.suspend(() => SpaceSchema)),
    _expandable: Schema.optionalKey(
      Schema.Struct({
        operations: Schema.optionalKey(Schema.String),
        details: Schema.optionalKey(Schema.String),
        personalSpace: Schema.optionalKey(Schema.String),
      }),
    ),
    _links: Schema.optionalKey(GenericLinksSchema),
  }),
)

export type User = Schema.Schema.Type<typeof UserSchema>

type SpaceType = {
  id?: number
  key: string
  alias?: string
  name: string
  icon?: Schema.Schema.Type<typeof IconSchema>
  description?: {
    plain?: Schema.Schema.Type<typeof SpaceDescriptionSchema>
    view?: Schema.Schema.Type<typeof SpaceDescriptionSchema>
    _expandable?: { view?: string; plain?: string }
  }
  homepage?: Schema.Schema.Type<typeof ContentSchema>
  type: string
  metadata?: {
    labels?: Schema.Schema.Type<typeof LabelArraySchema>
    _expandable?: { [key: string]: unknown }
  }
  operations?: readonly Schema.Schema.Type<typeof OperationCheckResultSchema>[]
  permissions?: readonly Schema.Schema.Type<typeof SpacePermissionSchema>[]
  status: string
  settings?: Schema.Schema.Type<typeof SpaceSettingsSchema>
  theme?: Schema.Schema.Type<typeof ThemeSchema>
  lookAndFeel?: Schema.Schema.Type<typeof LookAndFeelSchema>
  history?: { createdDate: string; createdBy?: Schema.Schema.Type<typeof UserSchema> }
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
  _links: Schema.Schema.Type<typeof GenericLinksSchema>
} | null

export const SpaceSchema: Schema.Codec<SpaceType, unknown> = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    key: Schema.String,
    alias: Schema.optionalKey(Schema.String),
    name: Schema.String,
    icon: Schema.optionalKey(IconSchema),
    description: Schema.optionalKey(
      Schema.Struct({
        plain: Schema.optionalKey(SpaceDescriptionSchema),
        view: Schema.optionalKey(SpaceDescriptionSchema),
        _expandable: Schema.optionalKey(
          Schema.Struct({
            view: Schema.optionalKey(Schema.String),
            plain: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
    homepage: Schema.optionalKey(Schema.suspend(() => ContentSchema)),
    type: Schema.String,
    metadata: Schema.optionalKey(
      Schema.Struct({
        labels: Schema.optionalKey(LabelArraySchema),
        _expandable: Schema.optionalKey(Schema.Struct({})),
      }),
    ),
    operations: Schema.optionalKey(Schema.Array(OperationCheckResultSchema)),
    permissions: Schema.optionalKey(Schema.Array(Schema.suspend(() => SpacePermissionSchema))),
    status: Schema.String,
    settings: Schema.optionalKey(SpaceSettingsSchema),
    theme: Schema.optionalKey(ThemeSchema),
    lookAndFeel: Schema.optionalKey(LookAndFeelSchema),
    history: Schema.optionalKey(
      Schema.Struct({
        createdDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdBy: Schema.optionalKey(Schema.suspend(() => UserSchema)),
      }),
    ),
    _expandable: Schema.Struct({
      settings: Schema.optionalKey(Schema.String),
      metadata: Schema.optionalKey(Schema.String),
      operations: Schema.optionalKey(Schema.String),
      lookAndFeel: Schema.optionalKey(Schema.String),
      permissions: Schema.optionalKey(Schema.String),
      icon: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      theme: Schema.optionalKey(Schema.String),
      history: Schema.optionalKey(Schema.String),
      homepage: Schema.optionalKey(Schema.String),
      identifiers: Schema.optionalKey(Schema.String),
    }),
    _links: GenericLinksSchema,
  }),
)

export type Space = Schema.Schema.Type<typeof SpaceSchema>

type ContentType = {
  id?: string
  type: string
  status: string
  title?: string
  space?: Schema.Schema.Type<typeof SpaceSchema>
  history?: Schema.Schema.Type<typeof ContentHistorySchema>
  version?: Schema.Schema.Type<typeof VersionSchema>
  ancestors?: readonly ContentType[] | null
  operations?: readonly Schema.Schema.Type<typeof OperationCheckResultSchema>[]
  children?: Schema.Schema.Type<typeof ContentChildrenSchema>
  childTypes?: Schema.Schema.Type<typeof ContentChildTypeSchema>
  descendants?: Schema.Schema.Type<typeof ContentChildrenSchema>
  container?: Schema.Schema.Type<typeof ContainerSchema>
  body?: {
    view?: Schema.Schema.Type<typeof ContentBodySchema>
    export_view?: Schema.Schema.Type<typeof ContentBodySchema>
    styled_view?: Schema.Schema.Type<typeof ContentBodySchema>
    storage?: Schema.Schema.Type<typeof ContentBodySchema>
    wiki?: Schema.Schema.Type<typeof ContentBodySchema>
    editor?: Schema.Schema.Type<typeof ContentBodySchema>
    editor2?: Schema.Schema.Type<typeof ContentBodySchema>
    anonymous_export_view?: Schema.Schema.Type<typeof ContentBodySchema>
    atlas_doc_format?: Schema.Schema.Type<typeof ContentBodySchema>
    dynamic?: Schema.Schema.Type<typeof ContentBodySchema>
    raw?: Schema.Schema.Type<typeof ContentBodySchema>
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
    read?: Schema.Schema.Type<typeof ContentRestrictionSchema>
    update?: Schema.Schema.Type<typeof ContentRestrictionSchema>
    _expandable?: { read?: string; update?: string }
    _links?: Schema.Schema.Type<typeof GenericLinksSchema>
  }
  metadata?: Schema.Schema.Type<typeof ContentMetadataSchema>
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
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
} | null

export const ContentSchema: Schema.Codec<ContentType, unknown> = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    type: Schema.String.annotate({
      description: 'Can be "page", "blogpost", "attachment" or "content"',
    }),
    status: Schema.String,
    title: Schema.optionalKey(Schema.String),
    space: Schema.optionalKey(Schema.suspend(() => SpaceSchema)),
    history: Schema.optionalKey(Schema.suspend(() => ContentHistorySchema)),
    version: Schema.optionalKey(Schema.suspend(() => VersionSchema)),
    ancestors: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.suspend(() => ContentSchema)))),
    operations: Schema.optionalKey(Schema.Array(OperationCheckResultSchema)),
    children: Schema.optionalKey(Schema.suspend(() => ContentChildrenSchema)),
    childTypes: Schema.optionalKey(ContentChildTypeSchema),
    descendants: Schema.optionalKey(Schema.suspend(() => ContentChildrenSchema)),
    container: Schema.optionalKey(ContainerSchema),
    body: Schema.optionalKey(
      Schema.Struct({
        view: Schema.optionalKey(ContentBodySchema),
        export_view: Schema.optionalKey(ContentBodySchema),
        styled_view: Schema.optionalKey(ContentBodySchema),
        storage: Schema.optionalKey(ContentBodySchema),
        wiki: Schema.optionalKey(ContentBodySchema),
        editor: Schema.optionalKey(ContentBodySchema),
        editor2: Schema.optionalKey(ContentBodySchema),
        anonymous_export_view: Schema.optionalKey(ContentBodySchema),
        atlas_doc_format: Schema.optionalKey(ContentBodySchema),
        dynamic: Schema.optionalKey(ContentBodySchema),
        raw: Schema.optionalKey(ContentBodySchema),
        _expandable: Schema.optionalKey(
          Schema.Struct({
            editor: Schema.optionalKey(Schema.String),
            view: Schema.optionalKey(Schema.String),
            export_view: Schema.optionalKey(Schema.String),
            styled_view: Schema.optionalKey(Schema.String),
            storage: Schema.optionalKey(Schema.String),
            editor2: Schema.optionalKey(Schema.String),
            anonymous_export_view: Schema.optionalKey(Schema.String),
            atlas_doc_format: Schema.optionalKey(Schema.String),
            wiki: Schema.optionalKey(Schema.String),
            dynamic: Schema.optionalKey(Schema.String),
            raw: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
    restrictions: Schema.optionalKey(
      Schema.Struct({
        read: Schema.optionalKey(Schema.suspend(() => ContentRestrictionSchema)),
        update: Schema.optionalKey(Schema.suspend(() => ContentRestrictionSchema)),
        _expandable: Schema.optionalKey(
          Schema.Struct({
            read: Schema.optionalKey(Schema.String),
            update: Schema.optionalKey(Schema.String),
          }),
        ),
        _links: Schema.optionalKey(GenericLinksSchema),
      }),
    ),
    metadata: Schema.optionalKey(Schema.suspend(() => ContentMetadataSchema)),
    macroRenderedOutput: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    extensions: Schema.optionalKey(Schema.Struct({})),
    _expandable: Schema.optionalKey(
      Schema.Struct({
        childTypes: Schema.optionalKey(Schema.String),
        container: Schema.optionalKey(Schema.String),
        metadata: Schema.optionalKey(Schema.String),
        operations: Schema.optionalKey(Schema.String),
        children: Schema.optionalKey(Schema.String),
        restrictions: Schema.optionalKey(Schema.String),
        history: Schema.optionalKey(Schema.String),
        ancestors: Schema.optionalKey(Schema.String),
        body: Schema.optionalKey(Schema.String),
        version: Schema.optionalKey(Schema.String),
        descendants: Schema.optionalKey(Schema.String),
        space: Schema.optionalKey(Schema.String),
        extensions: Schema.optionalKey(Schema.String),
        schedulePublishDate: Schema.optionalKey(Schema.String),
        schedulePublishInfo: Schema.optionalKey(Schema.String),
        macroRenderedOutput: Schema.optionalKey(Schema.String),
      }),
    ),
    _links: Schema.optionalKey(GenericLinksSchema),
  }),
).annotate({ description: 'Base object for all content types.' })

export type Content = Schema.Schema.Type<typeof ContentSchema>

type ContentHistoryType = {
  latest: boolean
  createdBy?: Schema.Schema.Type<typeof UserSchema>
  ownedBy?: Schema.Schema.Type<typeof UserSchema>
  lastOwnedBy?: Schema.Schema.Type<typeof UserSchema>
  createdDate?: string
  lastUpdated?: Schema.Schema.Type<typeof VersionSchema>
  previousVersion?: Schema.Schema.Type<typeof VersionSchema>
  contributors?: { publishers?: Schema.Schema.Type<typeof UsersUserKeysSchema> }
  nextVersion?: Schema.Schema.Type<typeof VersionSchema>
  _expandable?: {
    lastUpdated?: string
    previousVersion?: string
    contributors?: string
    nextVersion?: string
    ownedBy?: string
    lastOwnedBy?: string
  }
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
} | null

export const ContentHistorySchema: Schema.Codec<ContentHistoryType, unknown> = Schema.NullOr(
  Schema.Struct({
    latest: Schema.Boolean,
    createdBy: Schema.optionalKey(Schema.suspend(() => UserSchema)),
    ownedBy: Schema.optionalKey(Schema.suspend(() => UserSchema)),
    lastOwnedBy: Schema.optionalKey(Schema.suspend(() => UserSchema)),
    createdDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastUpdated: Schema.optionalKey(Schema.suspend(() => VersionSchema)),
    previousVersion: Schema.optionalKey(Schema.suspend(() => VersionSchema)),
    contributors: Schema.optionalKey(
      Schema.Struct({ publishers: Schema.optionalKey(Schema.suspend(() => UsersUserKeysSchema)) }),
    ),
    nextVersion: Schema.optionalKey(Schema.suspend(() => VersionSchema)),
    _expandable: Schema.optionalKey(
      Schema.Struct({
        lastUpdated: Schema.optionalKey(Schema.String),
        previousVersion: Schema.optionalKey(Schema.String),
        contributors: Schema.optionalKey(Schema.String),
        nextVersion: Schema.optionalKey(Schema.String),
        ownedBy: Schema.optionalKey(Schema.String),
        lastOwnedBy: Schema.optionalKey(Schema.String),
      }),
    ),
    _links: Schema.optionalKey(GenericLinksSchema),
  }),
)

export type ContentHistory = Schema.Schema.Type<typeof ContentHistorySchema>

type UsersUserKeysType = {
  users?: readonly Schema.Schema.Type<typeof UserSchema>[]
  userKeys?: readonly string[]
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
} | null

export const UsersUserKeysSchema: Schema.Codec<UsersUserKeysType, unknown> = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      users: Schema.optionalKey(Schema.Array(Schema.suspend(() => UserSchema))),
      userKeys: Schema.optionalKey(Schema.Array(Schema.String)),
      _links: Schema.optionalKey(GenericLinksSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['userAccountIds'].every((key) => key in input))),
)

export type UsersUserKeys = Schema.Schema.Type<typeof UsersUserKeysSchema>

type ContentChildrenType = {
  attachment?: Schema.Schema.Type<typeof ContentArraySchema>
  comment?: Schema.Schema.Type<typeof ContentArraySchema>
  page?: Schema.Schema.Type<typeof ContentArraySchema>
  whiteboard?: Schema.Schema.Type<typeof ContentArraySchema>
  database?: Schema.Schema.Type<typeof ContentArraySchema>
  embed?: Schema.Schema.Type<typeof ContentArraySchema>
  folder?: Schema.Schema.Type<typeof ContentArraySchema>
  _expandable?: {
    attachment?: string
    comment?: string
    page?: string
    whiteboard?: string
    database?: string
    embed?: string
    folder?: string
  }
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
}

export const ContentChildrenSchema: Schema.Codec<ContentChildrenType, unknown> = Schema.Struct({
  attachment: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  comment: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  page: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  whiteboard: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  database: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  embed: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  folder: Schema.optionalKey(Schema.suspend(() => ContentArraySchema)),
  _expandable: Schema.optionalKey(
    Schema.Struct({
      attachment: Schema.optionalKey(Schema.String),
      comment: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      whiteboard: Schema.optionalKey(Schema.String),
      database: Schema.optionalKey(Schema.String),
      embed: Schema.optionalKey(Schema.String),
      folder: Schema.optionalKey(Schema.String),
    }),
  ),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type ContentChildren = Schema.Schema.Type<typeof ContentChildrenSchema>

type ContentArrayType = {
  results: readonly Schema.Schema.Type<typeof ContentSchema>[]
  start?: number
  limit?: number
  size: number
  _links: Schema.Schema.Type<typeof GenericLinksSchema>
}

export const ContentArraySchema: Schema.Codec<ContentArrayType, unknown> = Schema.Struct({
  results: Schema.Array(Schema.suspend(() => ContentSchema)),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type ContentArray = Schema.Schema.Type<typeof ContentArraySchema>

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
    user?: Schema.Schema.Type<typeof UserArraySchema>
    group?: Schema.Schema.Type<typeof GroupArraySchema>
    _expandable?: { user?: string; group?: string }
  }
  content?: Schema.Schema.Type<typeof ContentSchema>
  _expandable: { restrictions?: string; content?: string }
  _links: Schema.Schema.Type<typeof GenericLinksSchema>
}

export const ContentRestrictionSchema: Schema.Codec<ContentRestrictionType, unknown> =
  Schema.Struct({
    operation: Schema.Literals([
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
    restrictions: Schema.optionalKey(
      Schema.Struct({
        user: Schema.optionalKey(Schema.suspend(() => UserArraySchema)),
        group: Schema.optionalKey(GroupArraySchema),
        _expandable: Schema.optionalKey(
          Schema.Struct({
            user: Schema.optionalKey(Schema.String),
            group: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
    content: Schema.optionalKey(Schema.suspend(() => ContentSchema)),
    _expandable: Schema.Struct({
      restrictions: Schema.optionalKey(Schema.String),
      content: Schema.optionalKey(Schema.String),
    }),
    _links: GenericLinksSchema,
  })

export type ContentRestriction = Schema.Schema.Type<typeof ContentRestrictionSchema>

type UserArrayType = {
  results: readonly Schema.Schema.Type<typeof UserSchema>[]
  start?: number
  limit?: number
  size?: number
  totalSize?: number
  _links?: Schema.Schema.Type<typeof GenericLinksSchema>
}

export const UserArraySchema: Schema.Codec<UserArrayType, unknown> = Schema.Struct({
  results: Schema.Array(Schema.suspend(() => UserSchema)),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalSize: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
    }),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type UserArray = Schema.Schema.Type<typeof UserArraySchema>

type ContentMetadataType = {
  currentuser?: {
    favourited?: { isFavourite?: boolean; favouritedDate?: string }
    lastmodified?: {
      version?: Schema.Schema.Type<typeof VersionSchema>
      friendlyLastModified?: string
    }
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
  properties?: Schema.Schema.Type<typeof GenericLinksSchema>
  frontend?: { [key: string]: unknown }
  labels?:
    | Schema.Schema.Type<typeof LabelArraySchema>
    | readonly Schema.Schema.Type<typeof LabelSchema>[]
}

export const ContentMetadataSchema: Schema.Codec<ContentMetadataType, unknown> = Schema.Struct({
  currentuser: Schema.optionalKey(
    Schema.Struct({
      favourited: Schema.optionalKey(
        Schema.Struct({
          isFavourite: Schema.optionalKey(Schema.Boolean),
          favouritedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      lastmodified: Schema.optionalKey(
        Schema.Struct({
          version: Schema.optionalKey(Schema.suspend(() => VersionSchema)),
          friendlyLastModified: Schema.optionalKey(Schema.String),
        }),
      ),
      lastcontributed: Schema.optionalKey(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          when: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      viewed: Schema.optionalKey(
        Schema.Struct({
          lastSeen: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          friendlyLastSeen: Schema.optionalKey(Schema.String),
        }),
      ),
      scheduled: Schema.optionalKey(Schema.Struct({})),
      _expandable: Schema.optionalKey(
        Schema.Struct({
          favourited: Schema.optionalKey(Schema.String),
          lastmodified: Schema.optionalKey(Schema.String),
          lastcontributed: Schema.optionalKey(Schema.String),
          viewed: Schema.optionalKey(Schema.String),
          scheduled: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  properties: Schema.optionalKey(GenericLinksSchema),
  frontend: Schema.optionalKey(Schema.Unknown),
  labels: Schema.optionalKey(Schema.Union([LabelArraySchema, Schema.Array(LabelSchema)])),
}).annotate({ description: 'Metadata object for page, blogpost, comment content' })

export type ContentMetadata = Schema.Schema.Type<typeof ContentMetadataSchema>

type SpacePermissionType = {
  id?: number
  subjects?: {
    user?: {
      results: readonly Schema.Schema.Type<typeof UserSchema>[]
      size: number
      start?: number
      limit?: number
    }
    group?: {
      results: readonly Schema.Schema.Type<typeof GroupSchema>[]
      size: number
      start?: number
      limit?: number
    }
    _expandable?: { user?: string; group?: string }
  }
  operation: Schema.Schema.Type<typeof OperationCheckResultSchema>
  anonymousAccess: boolean
  unlicensedAccess: boolean
}

export const SpacePermissionSchema: Schema.Codec<SpacePermissionType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  subjects: Schema.optionalKey(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          results: Schema.Array(Schema.suspend(() => UserSchema)),
          size: Schema.Number.check(Schema.isInt32()),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
      group: Schema.optionalKey(
        Schema.Struct({
          results: Schema.Array(GroupSchema),
          size: Schema.Number.check(Schema.isInt32()),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
      _expandable: Schema.optionalKey(
        Schema.Struct({
          user: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
        }),
      ),
    }).annotate({ description: 'The users and/or groups that the permission applies to.' }),
  ),
  operation: OperationCheckResultSchema,
  anonymousAccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Grant anonymous users permission to use the operation.',
  }),
  unlicensedAccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
    },
  ),
}).annotate({
  description:
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
})

export type SpacePermission = Schema.Schema.Type<typeof SpacePermissionSchema>

export const AttachmentPropertiesUpdateBodySchema = Schema.Struct({
  id: Schema.String,
  type: Schema.String.annotate({ description: 'Set this to "attachment"' }),
  status: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  container: Schema.optionalKey(ContainerSchema),
  metadata: Schema.optionalKey(Schema.Struct({ mediaType: Schema.optionalKey(Schema.String) })),
  extensions: Schema.optionalKey(Schema.Struct({})),
  version: VersionSchema,
})

export type AttachmentPropertiesUpdateBody = Schema.Schema.Type<
  typeof AttachmentPropertiesUpdateBodySchema
>

export const ContentBlogpostSchema = (() => {
  const M0 = ContentSchema
  const M1 = Schema.Struct({ metadata: ContentMetadataSchema, _links: GenericLinksSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Representation of a blogpost (content)' })

export type ContentBlogpost = Schema.Schema.Type<typeof ContentBlogpostSchema>

export const ContentBlueprintDraftSchema = Schema.Struct({
  version: Schema.Struct({
    number: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The version number. Set this to `1`.',
    }),
  }).annotate({ description: 'The version for the new content.' }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
  }),
  type: Schema.Literal('page').annotate({
    description: 'The type of content. Set this to `page`.',
  }),
  status: Schema.Literal('current')
    .pipe(Schema.withDecodingDefault(Effect.succeed('current')))
    .annotate({
      description: 'The status of the content. Set this to `current` or omit it altogether.',
    }),
  space: Schema.optionalKey(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'The key of the space' }),
    }).annotate({ description: 'The space for the content.' }),
  ),
  ancestors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The content ID of the ancestor.' }),
        }),
      ),
    ).annotate({
      description:
        'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
    }),
  ),
})

export type ContentBlueprintDraft = Schema.Schema.Type<typeof ContentBlueprintDraftSchema>

export const AsyncContentBodySchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
  representation: Schema.optionalKey(
    Schema.Literals([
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
  ),
  renderTaskId: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals(['WORKING', 'QUEUED', 'FAILED', 'COMPLETED', 'RERUNNING']).annotate({
      description:
        "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
    }),
  ),
  embeddedContent: Schema.optionalKey(Schema.Array(EmbeddedContentSchema)),
  webresource: Schema.optionalKey(WebResourceDependenciesSchema),
  mediaToken: Schema.optionalKey(
    Schema.Struct({
      collectionIds: Schema.optionalKey(Schema.Array(Schema.String)),
      contentId: Schema.optionalKey(Schema.String),
      expiryDateTime: Schema.optionalKey(Schema.String),
      fileIds: Schema.optionalKey(Schema.Array(Schema.String)),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  _expandable: Schema.optionalKey(
    Schema.Struct({
      content: Schema.optionalKey(Schema.String),
      embeddedContent: Schema.optionalKey(Schema.String),
      webresource: Schema.optionalKey(Schema.String),
      mediaToken: Schema.optionalKey(Schema.String),
    }),
  ),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type AsyncContentBody = Schema.Schema.Type<typeof AsyncContentBodySchema>

export const AsyncContentBodyArraySchema = Schema.Array(AsyncContentBodySchema)

export type AsyncContentBodyArray = Schema.Schema.Type<typeof AsyncContentBodyArraySchema>

export const ContentBodyCreateSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The body of the content in the relevant format.' }),
  representation: Schema.Literals([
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
  ]).annotate({
    description:
      "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
  }),
}).annotate({ description: 'This object is used when creating or updating content.' })

export type ContentBodyCreate = Schema.Schema.Type<typeof ContentBodyCreateSchema>

export const ContentBodyCreateStorageSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The body of the content in the relevant format.' }),
  representation: Schema.Literals([
    'storage',
    'view',
    'export_view',
    'styled_view',
    'editor',
    'editor2',
    'anonymous_export_view',
    'wiki',
    'atlas_doc_format',
  ]).annotate({
    description:
      "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
  }),
}).annotate({ description: 'This object is used when creating or updating content.' })

export type ContentBodyCreateStorage = Schema.Schema.Type<typeof ContentBodyCreateStorageSchema>

export const GlobalSpaceIdentifierSchema = Schema.NullOr(
  Schema.Struct({ spaceIdentifier: Schema.String }),
)

export type GlobalSpaceIdentifier = Schema.Schema.Type<typeof GlobalSpaceIdentifierSchema>

export const ContentCreateSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the draft content. Required when publishing a draft.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
    type: Schema.String.annotate({
      description:
        "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
    }),
    space: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          icon: Schema.optionalKey(IconSchema),
          identifiers: Schema.optionalKey(GlobalSpaceIdentifierSchema),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                plain: Schema.optionalKey(SpaceDescriptionSchema),
                view: Schema.optionalKey(SpaceDescriptionSchema),
                _expandable: Schema.optionalKey(
                  Schema.Struct({
                    view: Schema.optionalKey(Schema.String),
                    plain: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
          ),
          homepage: Schema.optionalKey(ContentSchema),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          metadata: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                labels: Schema.optionalKey(LabelArraySchema),
                _expandable: Schema.optionalKey(Schema.Struct({})),
              }),
            ),
          ),
          operations: Schema.optionalKey(Schema.NullOr(Schema.Array(OperationCheckResultSchema))),
          permissions: Schema.optionalKey(Schema.NullOr(Schema.Array(SpacePermissionSchema))),
          status: Schema.optionalKey(Schema.NullOr(Schema.String)),
          settings: Schema.optionalKey(SpaceSettingsSchema),
          theme: Schema.optionalKey(ThemeSchema),
          lookAndFeel: Schema.optionalKey(LookAndFeelSchema),
          history: Schema.optionalKey(
            Schema.Struct({
              createdDate: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              createdBy: Schema.optionalKey(UserSchema),
            }),
          ),
          key: Schema.String.annotate({ description: 'The key of the space.' }),
          links: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
        }),
      ).annotate({ description: 'The space that the content is being created in.' }),
    ),
    status: Schema.Literals(['current', 'deleted', 'historical', 'draft'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('current')))
      .annotate({ description: 'The status of the new content.' }),
    container: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description: 'The `id` of the container.',
          }),
          type: Schema.String.annotate({ description: 'The `type` of the container.' }),
        }),
      ).annotate({
        description:
          'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
      }),
    ),
    ancestors: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'The `id` of the parent content.' }),
          }),
        ),
      ).annotate({
        description:
          'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
      }),
    ),
    body: Schema.optionalKey(
      Schema.Struct({
        view: Schema.optionalKey(ContentBodyCreateSchema),
        export_view: Schema.optionalKey(ContentBodyCreateSchema),
        styled_view: Schema.optionalKey(ContentBodyCreateSchema),
        storage: Schema.optionalKey(ContentBodyCreateSchema),
        editor: Schema.optionalKey(ContentBodyCreateSchema),
        editor2: Schema.optionalKey(ContentBodyCreateSchema),
        wiki: Schema.optionalKey(ContentBodyCreateSchema),
        anonymous_export_view: Schema.optionalKey(ContentBodyCreateSchema),
        plain: Schema.optionalKey(ContentBodyCreateSchema),
        atlas_doc_format: Schema.optionalKey(ContentBodyCreateSchema),
        raw: Schema.optionalKey(ContentBodyCreateSchema),
      }).annotate({
        description:
          'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
      }),
    ),
  }),
)

export type ContentCreate = Schema.Schema.Type<typeof ContentCreateSchema>

export const ContentIdSchema = Schema.String

export type ContentId = Schema.Schema.Type<typeof ContentIdSchema>

export const ContentPropertySchema = Schema.Struct({
  id: Schema.String,
  key: Schema.String,
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.Boolean,
    Schema.Struct({}),
    Schema.String,
  ]).annotate({
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
  version: Schema.optionalKey(
    Schema.Struct({
      when: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: Schema.String,
      number: Schema.Number.check(Schema.isInt32()),
      minorEdit: Schema.Boolean,
      contentTypeModified: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'True if content type is modifed in this version (e.g. page to blog)',
        }),
      ),
    }),
  ),
  _links: GenericLinksSchema,
  _expandable: Schema.optionalKey(
    Schema.Struct({
      content: Schema.optionalKey(Schema.String),
      additionalProperties: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type ContentProperty = Schema.Schema.Type<typeof ContentPropertySchema>

export const ContentPropertyArraySchema = Schema.Struct({
  results: Schema.Array(ContentPropertySchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type ContentPropertyArray = Schema.Schema.Type<typeof ContentPropertyArraySchema>

export const ContentPropertyCreateSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The key of the new property.' }),
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.Boolean,
    Schema.Struct({}),
    Schema.String,
  ]).annotate({
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
})

export type ContentPropertyCreate = Schema.Schema.Type<typeof ContentPropertyCreateSchema>

export const ContentPropertyCreateNoKeySchema = Schema.Struct({
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.Boolean,
    Schema.Struct({}),
    Schema.String,
  ]).annotate({
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
})

export type ContentPropertyCreateNoKey = Schema.Schema.Type<typeof ContentPropertyCreateNoKeySchema>

export const ContentPropertyUpdateSchema = Schema.Struct({
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.Boolean,
    Schema.Struct({}),
    Schema.String,
  ]).annotate({
    description: 'The value of the content property. This can be empty or a complex object.',
  }),
  version: Schema.NullOr(
    Schema.Struct({
      number: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
        description:
          "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
      }),
      minorEdit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      }),
    }),
  ).annotate({ description: 'The version number of the property.' }),
})

export type ContentPropertyUpdate = Schema.Schema.Type<typeof ContentPropertyUpdateSchema>

export const ContentRestrictionArraySchema = Schema.Struct({
  results: Schema.Array(ContentRestrictionSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  restrictionsHash: Schema.String.annotate({
    description:
      'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
  }),
  _links: GenericLinksSchema,
})

export type ContentRestrictionArray = Schema.Schema.Type<typeof ContentRestrictionArraySchema>

export const ContentRestrictionUserInputSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'The Atlassian Account ID of the user.' }),
  type: Schema.optionalKey(
    Schema.Literal('known').annotate({
      description: 'Optional user type. If supplied, use `known`.',
    }),
  ),
}).annotate({ description: 'A user to restrict. Only the Atlassian Account ID is required.' })

export type ContentRestrictionUserInput = Schema.Schema.Type<
  typeof ContentRestrictionUserInputSchema
>

export const ContentRestrictionGroupInputSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the group.' }),
  type: Schema.optionalKey(
    Schema.Literal('group').annotate({
      description: 'Optional group type. If supplied, use `group`.',
    }),
  ),
}).annotate({ description: 'A group to restrict. Only the group ID is required.' })

export type ContentRestrictionGroupInput = Schema.Schema.Type<
  typeof ContentRestrictionGroupInputSchema
>

export const ContentRestrictionUpdateSchema = Schema.Struct({
  operation: Schema.Literals(['read', 'update']).annotate({
    description: 'The operation to restrict. Include each operation at most once per request.',
  }),
  restrictions: Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
    description:
      'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
  }),
  content: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the content to restrict.' }),
    }).annotate({
      description: 'Optional content reference. If supplied, its ID must match the path parameter.',
    }),
  ),
})

export type ContentRestrictionUpdate = Schema.Schema.Type<typeof ContentRestrictionUpdateSchema>

export const ContentRestrictionAddOrUpdateArraySchema = Schema.Union([
  Schema.Struct({
    results: Schema.Array(ContentRestrictionUpdateSchema).check(Schema.isMinLength(1)),
  }),
  Schema.Array(ContentRestrictionUpdateSchema).check(Schema.isMinLength(1)),
]).annotate({
  description:
    'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
})

export type ContentRestrictionAddOrUpdateArray = Schema.Schema.Type<
  typeof ContentRestrictionAddOrUpdateArraySchema
>

export const AddContentRestrictionSchema = Schema.Struct({
  operation: Schema.Literals(['read', 'update']).annotate({
    description: 'The restriction operation applied to content.',
  }),
  restrictions: Schema.Struct({
    user: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.Literals(['known', 'unknown', 'anonymous', 'user']).annotate({
            description: "Set to 'known'.",
          }),
          username: Schema.optionalKey(GenericUserNameSchema),
          userKey: Schema.optionalKey(GenericUserKeySchema),
          accountId: GenericAccountIdSchema,
        }).annotate({
          description:
            'A user that the restriction will be applied to. Either the `username`\nor the `userKey` must be specified to identify the user.',
        }),
      ).annotate({
        description:
          'The users that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
      }),
    ),
    group: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.Literal('group').annotate({ description: "Set to 'group'." }),
          name: Schema.String.annotate({ description: 'The name of the group.' }),
        }).annotate({ description: 'A group that the restriction will be applied to.' }),
      ).annotate({
        description:
          'The groups that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
      }),
    ),
  }).annotate({
    description:
      'The users/groups that the restrictions will be applied to. At least one of\n`user` or `group` must be specified for this object.',
  }),
})

export type AddContentRestriction = Schema.Schema.Type<typeof AddContentRestrictionSchema>

export const AddContentRestrictionUpdateArraySchema = Schema.Array(AddContentRestrictionSchema)

export type AddContentRestrictionUpdateArray = Schema.Schema.Type<
  typeof AddContentRestrictionUpdateArraySchema
>

export const ContentPageResponseSchema = Schema.Struct({
  results: Schema.Array(ContentSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
})

export type ContentPageResponse = Schema.Schema.Type<typeof ContentPageResponseSchema>

export const ContentStateRestInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of content state. Maximum 20 characters.' }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'id of state. This can be 0,1, or 2 if you wish to specify a default space state.',
      }),
  ),
})

export type ContentStateRestInput = Schema.Schema.Type<typeof ContentStateRestInputSchema>

export const ContentStateResponseSchema = Schema.Struct({
  contentState: Schema.optionalKey(
    ContentStateSchema.annotate({ description: 'Null or content state' }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of last publish event where content state changed',
    }),
  ),
})

export type ContentStateResponse = Schema.Schema.Type<typeof ContentStateResponseSchema>

export const ContentStateSettingsSchema = Schema.Struct({
  contentStatesAllowed: Schema.Boolean.annotate({
    description: 'Whether users can place any content states on content',
  }),
  customContentStatesAllowed: Schema.Boolean.annotate({
    description: 'Whether users can place their custom states on content',
  }),
  spaceContentStatesAllowed: Schema.Boolean.annotate({
    description: 'Whether users can place space suggested states on content',
  }),
  spaceContentStates: Schema.optionalKey(
    Schema.Array(ContentStateSchema).annotate({
      description: 'space suggested content states that users can choose from',
    }),
  ),
})

export type ContentStateSettings = Schema.Schema.Type<typeof ContentStateSettingsSchema>

export const ContentTemplateSchema = Schema.Struct({
  templateId: Schema.String,
  originalTemplate: Schema.optionalKey(
    Schema.Struct({
      pluginKey: Schema.optionalKey(Schema.String),
      moduleKey: Schema.optionalKey(Schema.String),
    }),
  ),
  referencingBlueprint: Schema.optionalKey(Schema.String),
  name: Schema.String,
  description: Schema.String,
  space: Schema.optionalKey(Schema.Unknown),
  labels: Schema.Array(LabelSchema),
  templateType: Schema.String,
  editorVersion: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(ContentTemplateBodySchema),
  _expandable: Schema.optionalKey(Schema.Struct({ body: Schema.optionalKey(Schema.String) })),
  _links: GenericLinksSchema,
})

export type ContentTemplate = Schema.Schema.Type<typeof ContentTemplateSchema>

export const ContentTemplateArraySchema = Schema.Struct({
  results: Schema.Array(ContentTemplateSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type ContentTemplateArray = Schema.Schema.Type<typeof ContentTemplateArraySchema>

export const ContentTemplateBodyCreateSchema = Schema.Struct({
  view: Schema.optionalKey(ContentBodyCreateSchema),
  export_view: Schema.optionalKey(ContentBodyCreateSchema),
  styled_view: Schema.optionalKey(ContentBodyCreateSchema),
  storage: Schema.optionalKey(ContentBodyCreateSchema),
  editor: Schema.optionalKey(ContentBodyCreateSchema),
  editor2: Schema.optionalKey(ContentBodyCreateSchema),
  wiki: Schema.optionalKey(ContentBodyCreateSchema),
  atlas_doc_format: Schema.optionalKey(ContentBodyCreateSchema),
  anonymous_export_view: Schema.optionalKey(ContentBodyCreateSchema),
}).annotate({
  description:
    'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
})

export type ContentTemplateBodyCreate = Schema.Schema.Type<typeof ContentTemplateBodyCreateSchema>

export const ContentTemplateCreateSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the new template.' }),
  templateType: Schema.String.annotate({
    description: 'The type of the new template. Set to `page`.',
  }),
  body: ContentTemplateBodyCreateSchema,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'A description of the new template.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({ description: 'Labels for the new template.' }),
  ),
  space: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ key: Schema.String })).annotate({
      description:
        'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
    }),
  ),
}).annotate({ description: 'This object is used to create content templates.' })

export type ContentTemplateCreate = Schema.Schema.Type<typeof ContentTemplateCreateSchema>

export const ContentTemplateUpdateSchema = Schema.Struct({
  templateId: Schema.String.annotate({ description: 'The ID of the template being updated.' }),
  name: Schema.String.annotate({
    description:
      'The name of the template. Set to the current `name` if this field is\nnot being updated.',
  }),
  templateType: Schema.Literal('page').annotate({
    description: 'The type of the template. Set to `page`.',
  }),
  body: ContentTemplateBodyCreateSchema,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'A description of the template.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({ description: 'Labels for the template.' }),
  ),
  space: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ key: Schema.String })).annotate({
      description:
        'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
    }),
  ),
}).annotate({ description: 'This object is used to update content templates.' })

export type ContentTemplateUpdate = Schema.Schema.Type<typeof ContentTemplateUpdateSchema>

export const ContentUpdateSchema = Schema.Struct({
  version: Schema.NullOr(
    Schema.Struct({
      number: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The version number.',
      }),
      message: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional message to be stored with the corresponding version.',
        }),
      ),
    }),
  ).annotate({
    description:
      "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
  }),
  title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
    }),
  ),
  type: Schema.NullOr(Schema.String).annotate({
    description:
      'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
  }),
  status: Schema.optionalKey(
    Schema.Literals(['current', 'trashed', 'deleted', 'historical', 'draft']).annotate({
      description:
        "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
    }),
  ),
  ancestors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description: 'The `id` of the parent content.',
          }),
        }),
      ),
    ).annotate({
      description: "The new parent for the content. Only one parent content 'id' can be specified.",
    }),
  ),
  body: Schema.optionalKey(
    Schema.Struct({
      view: Schema.optionalKey(ContentBodyCreateSchema),
      export_view: Schema.optionalKey(ContentBodyCreateSchema),
      styled_view: Schema.optionalKey(ContentBodyCreateSchema),
      storage: Schema.optionalKey(ContentBodyCreateStorageSchema),
      editor: Schema.optionalKey(ContentBodyCreateSchema),
      editor2: Schema.optionalKey(ContentBodyCreateSchema),
      wiki: Schema.optionalKey(ContentBodyCreateSchema),
      atlas_doc_format: Schema.optionalKey(ContentBodyCreateSchema),
      anonymous_export_view: Schema.optionalKey(ContentBodyCreateSchema),
    }).annotate({
      description:
        'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
    }),
  ),
})

export type ContentUpdate = Schema.Schema.Type<typeof ContentUpdateSchema>

export const ContentBodyConversionInputSchema = Schema.Struct({
  to: Schema.String.annotate({
    description: 'The name of the target format for the content body conversion.',
  }),
  allowCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
  }),
  spaceKeyContext: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
    }),
  ),
  contentIdContext: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
    }),
  ),
  embeddedContentRender: Schema.Literals(['current', 'version-at-save'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('current')))
    .annotate({
      description:
        'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
    }),
  expand: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
    }),
  ),
  body: ContentBodyCreateSchema,
})

export type ContentBodyConversionInput = Schema.Schema.Type<typeof ContentBodyConversionInputSchema>

export const BulkContentBodyConversionInputSchema = Schema.Struct({
  conversionInputs: Schema.optionalKey(Schema.Array(ContentBodyConversionInputSchema)),
})

export type BulkContentBodyConversionInput = Schema.Schema.Type<
  typeof BulkContentBodyConversionInputSchema
>

export const CopyPageHierarchyTitleOptionsSchema = Schema.Struct({
  prefix: Schema.optionalKey(Schema.String),
  replace: Schema.optionalKey(Schema.String),
  search: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Required for copying page in the same space.' })

export type CopyPageHierarchyTitleOptions = Schema.Schema.Type<
  typeof CopyPageHierarchyTitleOptionsSchema
>

export const CopyPageHierarchyRequestSchema = Schema.Struct({
  copyAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, attachments are copied to the destination page.',
  }),
  copyPermissions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, page permissions are copied to the destination page.',
  }),
  copyProperties: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, content properties are copied to the destination page.',
  }),
  copyLabels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, labels are copied to the destination page.',
  }),
  copyCustomContents: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If set to `true`, custom contents are copied to the destination page.',
  }),
  copyDescendants: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If set to `true`, descendants are copied to the destination page.',
  }),
  destinationPageId: ContentIdSchema,
  titleOptions: Schema.optionalKey(CopyPageHierarchyTitleOptionsSchema),
})

export type CopyPageHierarchyRequest = Schema.Schema.Type<typeof CopyPageHierarchyRequestSchema>

export const CopyPageRequestDestinationSchema = Schema.Struct({
  type: Schema.Literals(['space', 'existing_page', 'parent_page', 'parent_content']),
  value: Schema.String.annotate({
    description:
      'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
  }),
}).annotate({
  description:
    'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
})

export type CopyPageRequestDestination = Schema.Schema.Type<typeof CopyPageRequestDestinationSchema>

export const CopyPageRequestSchema = Schema.Struct({
  copyAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, attachments are copied to the destination page.',
  }),
  copyPermissions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, page permissions are copied to the destination page.',
  }),
  copyProperties: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, content properties are copied to the destination page.',
  }),
  copyLabels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to `true`, labels are copied to the destination page.',
  }),
  copyCustomContents: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If set to `true`, custom contents are copied to the destination page.',
  }),
  destination: CopyPageRequestDestinationSchema,
  pageTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If defined, this will replace the title of the destination page.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.Struct({
      storage: Schema.optionalKey(ContentBodyCreateSchema),
      editor2: Schema.optionalKey(ContentBodyCreateSchema),
    }).annotate({ description: 'If defined, this will replace the body of the destination page.' }),
  ),
})

export type CopyPageRequest = Schema.Schema.Type<typeof CopyPageRequestSchema>

export const CQLPersonalDataConvertedQueriesSchema = Schema.Struct({
  queryStrings: Schema.Array(Schema.String).annotate({
    description:
      'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
  }),
}).annotate({ description: 'The converted CQL queries.' })

export type CQLPersonalDataConvertedQueries = Schema.Schema.Type<
  typeof CQLPersonalDataConvertedQueriesSchema
>

export const CQLPersonalDataMigrationRequestSchema = Schema.Struct({
  queryStrings: Schema.Array(Schema.String).annotate({
    description: 'A list of queries with user identifiers. Maximum of 100 queries.',
    jsonSchemaExamples: [['type = page and creator != admin and space = DEV']],
  }),
}).annotate({ description: 'The CQL queries to be converted.' })

export type CQLPersonalDataMigrationRequest = Schema.Schema.Type<
  typeof CQLPersonalDataMigrationRequestSchema
>

export const DynamicModulesErrorMessageSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'The error message.' }),
}).annotate({ jsonSchemaExamples: [{ message: 'The request is not from a Connect app.' }] })

export type DynamicModulesErrorMessage = Schema.Schema.Type<typeof DynamicModulesErrorMessageSchema>

export const GroupCreateSchema = Schema.Struct({
  type: Schema.Literal('group').pipe(Schema.withDecodingDefault(Effect.succeed('group'))),
  id: Schema.optionalKey(Schema.String),
})

export type GroupCreate = Schema.Schema.Type<typeof GroupCreateSchema>

export const GroupArrayWithLinksSchema = Schema.Struct({
  results: Schema.Array(GroupSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  totalSize: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
    }),
  _links: GenericLinksSchema,
}).annotate({ description: 'Same as GroupArray but with `_links` property.' })

export type GroupArrayWithLinks = Schema.Schema.Type<typeof GroupArrayWithLinksSchema>

export const GroupNameSchema = Schema.Struct({ name: Schema.String })

export type GroupName = Schema.Schema.Type<typeof GroupNameSchema>

export const LabeledContentTypeSchema = Schema.Literals([
  'page',
  'blogpost',
  'attachment',
  'page_template',
])

export type LabeledContentType = Schema.Schema.Type<typeof LabeledContentTypeSchema>

export const LabeledContentSchema = Schema.Struct({
  contentType: LabeledContentTypeSchema,
  contentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  title: Schema.String.annotate({ description: 'Title of the content.' }),
})

export type LabeledContent = Schema.Schema.Type<typeof LabeledContentSchema>

export const LabeledContentPageResponseSchema = Schema.Struct({
  results: Schema.Array(LabeledContentSchema),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.Number.check(Schema.isInt32()),
})

export type LabeledContentPageResponse = Schema.Schema.Type<typeof LabeledContentPageResponseSchema>

export const LabelDetailsSchema = Schema.Struct({
  label: LabelSchema,
  associatedContents: Schema.optionalKey(LabeledContentPageResponseSchema),
})

export type LabelDetails = Schema.Schema.Type<typeof LabelDetailsSchema>

export const LabelCreateSchema = Schema.Struct({
  prefix: Schema.String.annotate({
    description: 'The prefix for the label. `global`, `my` `team`, etc.',
  }),
  name: Schema.String.annotate({
    description: 'The name of the label, which will be shown in the UI.',
  }),
})

export type LabelCreate = Schema.Schema.Type<typeof LabelCreateSchema>

export const LabelCreateArraySchema = Schema.Array(LabelCreateSchema)

export type LabelCreateArray = Schema.Schema.Type<typeof LabelCreateArraySchema>

export const LongTaskSchema = Schema.Struct({
  ari: Schema.optionalKey(
    Schema.String.annotate({ description: 'the ARI for the long task, based on its ID' }),
  ),
  id: Schema.String.annotate({ description: 'a unique identifier for the long task' }),
  links: Schema.Struct({
    status: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL to retrive status of long task.' }),
    ),
  }),
})

export type LongTask = Schema.Schema.Type<typeof LongTaskSchema>

export const LookAndFeelWithLinksSchema = (() => {
  const M0 = LookAndFeelSchema
  const M1 = Schema.Struct({ _links: Schema.optionalKey(GenericLinksSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Look and feel settings returned after an update.' })

export type LookAndFeelWithLinks = Schema.Schema.Type<typeof LookAndFeelWithLinksSchema>

export const LookAndFeelSelectionSchema = Schema.Struct({
  spaceKey: Schema.String.annotate({
    description: 'The key of the space for which the look and feel settings will be\nset.',
  }),
  lookAndFeelType: Schema.Literals(['global', 'custom', 'theme']),
}).annotate({ description: 'Look and feel selection' })

export type LookAndFeelSelection = Schema.Schema.Type<typeof LookAndFeelSelectionSchema>

export const LookAndFeelSettingsSchema = Schema.Struct({
  selected: Schema.Literals(['global', 'custom']),
  global: LookAndFeelSchema,
  theme: Schema.optionalKey(LookAndFeelSchema),
  custom: LookAndFeelSchema,
})

export type LookAndFeelSettings = Schema.Schema.Type<typeof LookAndFeelSettingsSchema>

export const MessageSchema = Schema.Struct({
  translation: Schema.optionalKey(Schema.String),
  args: Schema.Array(Schema.Union([Schema.String, Schema.Unknown])),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const LongTaskStatusSchema = Schema.Struct({
  ari: Schema.optionalKey(
    Schema.String.annotate({ description: 'the ARI for the long task, based on its ID' }),
  ),
  id: Schema.String,
  name: Schema.Struct({ key: Schema.String, args: Schema.Array(Schema.Struct({})) }),
  elapsedTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  percentageComplete: Schema.Number.check(Schema.isInt32()),
  successful: Schema.Boolean,
  finished: Schema.Boolean,
  messages: Schema.Array(MessageSchema),
  status: Schema.optionalKey(Schema.String),
  errors: Schema.optionalKey(Schema.Array(MessageSchema)),
  additionalDetails: Schema.optionalKey(
    Schema.Struct({
      destinationId: Schema.optionalKey(Schema.String),
      destinationUrl: Schema.optionalKey(Schema.String),
      totalPageNeedToCopy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      additionalProperties: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({
  description:
    'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
})

export type LongTaskStatus = Schema.Schema.Type<typeof LongTaskStatusSchema>

export const LongTaskStatusArraySchema = Schema.Struct({
  results: Schema.Array(LongTaskStatusSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type LongTaskStatusArray = Schema.Schema.Type<typeof LongTaskStatusArraySchema>

export const LongTaskStatusWithLinksSchema = Schema.Struct({
  ari: Schema.optionalKey(
    Schema.String.annotate({ description: 'the ARI for the long task, based on its ID' }),
  ),
  id: Schema.String,
  name: Schema.Struct({ key: Schema.String, args: Schema.Array(Schema.Struct({})) }),
  elapsedTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  percentageComplete: Schema.Number.check(Schema.isInt32()),
  successful: Schema.Boolean,
  finished: Schema.Boolean,
  messages: Schema.Array(MessageSchema),
  _links: GenericLinksSchema,
  status: Schema.optionalKey(Schema.String),
  errors: Schema.optionalKey(Schema.Array(MessageSchema)),
  additionalDetails: Schema.optionalKey(
    Schema.Struct({
      destinationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      destinationUrl: Schema.optionalKey(Schema.String),
      totalPageNeedToCopy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      additionalProperties: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({
  description:
    'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
})

export type LongTaskStatusWithLinks = Schema.Schema.Type<typeof LongTaskStatusWithLinksSchema>

export const MacroInstanceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Struct({})),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type MacroInstance = Schema.Schema.Type<typeof MacroInstanceSchema>

export const BulkUserLookupSchema = Schema.Struct({
  type: Schema.Literals(['known', 'unknown', 'anonymous', 'user']),
  username: Schema.optionalKey(GenericUserNameSchema),
  userKey: Schema.optionalKey(GenericUserKeySchema),
  accountId: GenericAccountIdSchema,
  accountType: Schema.String.annotate({
    description: 'The account type of the user, may return empty string if unavailable.',
  }),
  email: Schema.String.annotate({
    description:
      "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
  }),
  publicName: Schema.String.annotate({
    description: 'The public name or nickname of the user. Will always contain a value.',
  }),
  profilePicture: IconSchema,
  displayName: Schema.String.annotate({
    description:
      "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
  }),
  timeZone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
    }),
  ),
  isExternalCollaborator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
    }),
  ),
  isGuest: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is a guest user' }),
  ),
  operations: Schema.optionalKey(Schema.Array(OperationCheckResultSchema)),
  details: Schema.optionalKey(UserDetailsSchema),
  personalSpace: Schema.optionalKey(SpaceSchema),
  _expandable: Schema.Struct({
    operations: Schema.optionalKey(Schema.String),
    details: Schema.optionalKey(Schema.String),
    personalSpace: Schema.optionalKey(Schema.String),
  }),
  _links: GenericLinksSchema,
})

export type BulkUserLookup = Schema.Schema.Type<typeof BulkUserLookupSchema>

export const BulkUserLookupArraySchema = Schema.Struct({
  results: Schema.Array(BulkUserLookupSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type BulkUserLookupArray = Schema.Schema.Type<typeof BulkUserLookupArraySchema>

export const PropertyValueSchema = Schema.Union([
  Schema.Array(Schema.String),
  Schema.Boolean,
  Schema.Struct({}),
  Schema.String,
]).annotate({
  description:
    'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
})

export type PropertyValue = Schema.Schema.Type<typeof PropertyValueSchema>

export const RelationDataSchema = Schema.Struct({
  createdBy: Schema.optionalKey(UserSchema),
  createdDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  friendlyCreatedDate: Schema.optionalKey(Schema.String),
})

export type RelationData = Schema.Schema.Type<typeof RelationDataSchema>

export const RelationSchema = Schema.Struct({
  name: Schema.String,
  relationData: Schema.optionalKey(RelationDataSchema),
  source: Schema.optionalKey(Schema.Union([ContentSchema, UserSchema, SpaceSchema])),
  target: Schema.optionalKey(Schema.Union([ContentSchema, UserSchema, SpaceSchema])),
  _expandable: Schema.optionalKey(
    Schema.Struct({
      relationData: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      target: Schema.optionalKey(Schema.String),
    }),
  ),
  _links: GenericLinksSchema,
})

export type Relation = Schema.Schema.Type<typeof RelationSchema>

export const RelationArraySchema = Schema.Struct({
  results: Schema.Array(RelationSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type RelationArray = Schema.Schema.Type<typeof RelationArraySchema>

export const RetentionPeriodSchema = Schema.Struct({
  number: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of units for the retention period.',
  }),
  units: Schema.Literals([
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
  ]).annotate({ description: 'The unit of time that the retention period is measured in.' }),
})

export type RetentionPeriod = Schema.Schema.Type<typeof RetentionPeriodSchema>

export const SearchResultSchema = Schema.Struct({
  content: Schema.optionalKey(ContentSchema),
  user: Schema.optionalKey(UserSchema),
  space: Schema.optionalKey(SpaceSchema),
  title: Schema.String,
  excerpt: Schema.String,
  url: Schema.String,
  resultParentContainer: Schema.optionalKey(ContainerSummarySchema),
  resultGlobalContainer: Schema.optionalKey(ContainerSummarySchema),
  breadcrumbs: Schema.Array(BreadcrumbSchema),
  entityType: Schema.String,
  iconCssClass: Schema.String,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  friendlyLastModified: Schema.optionalKey(Schema.String),
  score: Schema.optionalKey(Schema.Number),
})

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const SearchPageResponseSearchResultSchema = Schema.Struct({
  results: Schema.Array(SearchResultSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  totalSize: Schema.Number.check(Schema.isInt32()),
  cqlQuery: Schema.String,
  searchDuration: Schema.Number.check(Schema.isInt32()),
  archivedResultCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  _links: GenericLinksSchema,
})

export type SearchPageResponseSearchResult = Schema.Schema.Type<
  typeof SearchPageResponseSearchResultSchema
>

export const SpaceArraySchema = Schema.Struct({
  results: Schema.Array(SpaceSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type SpaceArray = Schema.Schema.Type<typeof SpaceArraySchema>

export const SpaceDescriptionCreateSchema = Schema.NullOr(
  Schema.Struct({
    plain: Schema.Struct({
      value: Schema.optionalKey(Schema.String.annotate({ description: 'The space description.' })),
      representation: Schema.optionalKey(
        Schema.String.annotate({ description: "Set to 'plain'." }),
      ),
    }),
  }),
).annotate({
  description:
    "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
})

export type SpaceDescriptionCreate = Schema.Schema.Type<typeof SpaceDescriptionCreateSchema>

export const SpacePermissionCreateSchema = Schema.Struct({
  subjects: Schema.optionalKey(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          results: Schema.Array(UserSchema),
          size: Schema.Number.check(Schema.isInt32()),
        }),
      ),
      group: Schema.optionalKey(
        Schema.Struct({
          results: Schema.Array(GroupCreateSchema),
          size: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    }).annotate({ description: 'The users and/or groups that the permission applies to.' }),
  ),
  operation: OperationCheckResultSchema,
  anonymousAccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Grant anonymous users permission to use the operation.',
  }),
  unlicensedAccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
    },
  ),
}).annotate({
  description:
    "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
})

export type SpacePermissionCreate = Schema.Schema.Type<typeof SpacePermissionCreateSchema>

export const SpaceCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the new space.' }),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
    }),
  ),
  description: Schema.optionalKey(SpaceDescriptionCreateSchema),
  permissions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SpacePermissionCreateSchema)).annotate({
      description:
        'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
    }),
  ),
}).annotate({ description: 'This is the request object used when creating a new space.' })

export type SpaceCreate = Schema.Schema.Type<typeof SpaceCreateSchema>

export const SpaceUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({ description: 'The updated name of the space.' }),
  ),
  description: Schema.optionalKey(SpaceDescriptionCreateSchema),
  homepage: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The updated homepage for this space',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The updated type for this space.' }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The updated status for this space.' }),
  ),
}).annotate({ description: 'The properties of a space that can be updated.' })

export type SpaceUpdate = Schema.Schema.Type<typeof SpaceUpdateSchema>

export const SpacePropertySchema = Schema.Struct({
  id: Schema.String,
  key: Schema.String,
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.Boolean,
    Schema.Struct({}),
    Schema.String,
  ]),
  version: Schema.optionalKey(VersionSchema),
  space: Schema.optionalKey(SpaceSchema),
  _links: Schema.optionalKey(GenericLinksSchema),
  _expandable: Schema.Struct({
    version: Schema.optionalKey(Schema.String),
    space: Schema.optionalKey(Schema.String),
  }),
})

export type SpaceProperty = Schema.Schema.Type<typeof SpacePropertySchema>

export const SpacePropertyArraySchema = Schema.Struct({
  results: Schema.Array(SpacePropertySchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type SpacePropertyArray = Schema.Schema.Type<typeof SpacePropertyArraySchema>

export const SpacePropertyCreateSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The key of the new property.' }),
  value: PropertyValueSchema,
  space: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the space' })),
    }),
  ),
})

export type SpacePropertyCreate = Schema.Schema.Type<typeof SpacePropertyCreateSchema>

export const SpacePropertyCreateNoKeySchema = Schema.Struct({ value: PropertyValueSchema })

export type SpacePropertyCreateNoKey = Schema.Schema.Type<typeof SpacePropertyCreateNoKeySchema>

export const SpacePropertyUpdateSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.Boolean,
    Schema.Struct({}),
    Schema.String,
  ]),
  version: VersionSchema,
  space: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the space' })),
    }),
  ),
})

export type SpacePropertyUpdate = Schema.Schema.Type<typeof SpacePropertyUpdateSchema>

export const SpaceSettingsUpdateSchema = Schema.Struct({
  routeOverrideEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    }),
  ),
  contentMode: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['standard', 'compact'])).annotate({
      description:
        'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
    }),
  ),
})

export type SpaceSettingsUpdate = Schema.Schema.Type<typeof SpaceSettingsUpdateSchema>

export const WatchUserSchema = Schema.Struct({
  type: Schema.String,
  username: Schema.optionalKey(GenericUserNameSchema),
  userKey: Schema.optionalKey(GenericUserKeySchema),
  accountId: GenericAccountIdSchema,
  profilePicture: IconSchema,
  displayName: Schema.String,
  timeZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  operations: Schema.NullOr(Schema.Array(OperationCheckResultSchema)),
  externalCollaborator: Schema.Boolean,
  isGuest: Schema.NullOr(Schema.Boolean),
  isExternalCollaborator: Schema.Boolean,
  details: Schema.optionalKey(UserDetailsSchema),
  accountType: Schema.String,
  email: Schema.String,
  publicName: Schema.String,
  personalSpace: Schema.NullOr(Schema.Struct({})),
}).annotate({
  description:
    'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
})

export type WatchUser = Schema.Schema.Type<typeof WatchUserSchema>

export const SpaceWatchSchema = Schema.Struct({
  type: Schema.String,
  watcher: WatchUserSchema,
  spaceKey: Schema.optionalKey(Schema.String),
  labelName: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
})

export type SpaceWatch = Schema.Schema.Type<typeof SpaceWatchSchema>

export const SpaceWatchArraySchema = Schema.Struct({
  results: Schema.Array(SpaceWatchSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type SpaceWatchArray = Schema.Schema.Type<typeof SpaceWatchArraySchema>

export const SystemInfoEntitySchema = Schema.NullOr(
  Schema.Struct({
    cloudId: Schema.String,
    commitHash: Schema.String,
    baseUrl: Schema.optionalKey(Schema.String),
    fallbackBaseUrl: Schema.optionalKey(Schema.String),
    edition: Schema.optionalKey(Schema.String),
    siteTitle: Schema.optionalKey(Schema.String),
    defaultLocale: Schema.optionalKey(Schema.String),
    defaultTimeZone: Schema.optionalKey(Schema.String),
    microsPerimeter: Schema.optionalKey(Schema.String),
  }),
)

export type SystemInfoEntity = Schema.Schema.Type<typeof SystemInfoEntitySchema>

export const TaskStatusUpdateSchema = Schema.Struct({
  status: Schema.Literals(['complete', 'incomplete']),
})

export type TaskStatusUpdate = Schema.Schema.Type<typeof TaskStatusUpdateSchema>

export const TaskSchema = Schema.Struct({
  globalId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  contentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  status: Schema.String,
  title: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  creator: Schema.String,
  assignee: Schema.optionalKey(Schema.String),
  completeUser: Schema.optionalKey(Schema.String),
  createDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  dueDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  updateDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  completeDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskPageResponseSchema = Schema.Struct({
  results: Schema.Array(TaskSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
})

export type TaskPageResponse = Schema.Schema.Type<typeof TaskPageResponseSchema>

export const ThemeNoLinksSchema = Schema.Struct({
  themeKey: Schema.String,
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(IconSchema),
}).annotate({ description: 'Theme object without links. Used in ThemeArray.' })

export type ThemeNoLinks = Schema.Schema.Type<typeof ThemeNoLinksSchema>

export const ThemeArraySchema = Schema.Struct({
  results: Schema.Array(ThemeNoLinksSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type ThemeArray = Schema.Schema.Type<typeof ThemeArraySchema>

export const ThemeUpdateSchema = Schema.Struct({
  themeKey: Schema.String.annotate({
    description: 'The key of the theme to be set as the space theme.',
  }),
})

export type ThemeUpdate = Schema.Schema.Type<typeof ThemeUpdateSchema>

export const UserAnonymousSchema = Schema.Struct({
  type: Schema.String,
  profilePicture: IconSchema,
  displayName: Schema.String,
  operations: Schema.optionalKey(Schema.Array(OperationCheckResultSchema)),
  _expandable: Schema.optionalKey(Schema.Struct({ operations: Schema.optionalKey(Schema.String) })),
  _links: GenericLinksSchema,
})

export type UserAnonymous = Schema.Schema.Type<typeof UserAnonymousSchema>

export const UserPropertySchema = Schema.Struct({
  key: Schema.String,
  value: Schema.Struct({}).annotate({ description: 'The value of the content property.' }),
  id: Schema.String.annotate({ description: 'a unique identifier for the user property' }),
  lastModifiedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`',
  }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'datetime when the property was created such as `2022-01-01T12:00:00.111Z`',
  }),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type UserProperty = Schema.Schema.Type<typeof UserPropertySchema>

export const UserPropertyKeyArraySchema = Schema.Struct({
  results: Schema.Array(Schema.Struct({ key: Schema.optionalKey(Schema.String) })),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  _links: Schema.optionalKey(GenericLinksSchema),
})

export type UserPropertyKeyArray = Schema.Schema.Type<typeof UserPropertyKeyArraySchema>

export const UserPropertyCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.Struct({}).annotate({ description: 'The value of the user property.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type UserPropertyCreate = Schema.Schema.Type<typeof UserPropertyCreateSchema>

export const UserPropertyUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.Struct({}).annotate({ description: 'The value of the user property.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type UserPropertyUpdate = Schema.Schema.Type<typeof UserPropertyUpdateSchema>

export const UserWatchSchema = Schema.Struct({ watching: Schema.Boolean })

export type UserWatch = Schema.Schema.Type<typeof UserWatchSchema>

export const VersionArraySchema = Schema.Struct({
  results: Schema.Array(VersionSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type VersionArray = Schema.Schema.Type<typeof VersionArraySchema>

export const VersionRestoreSchema = Schema.Struct({
  operationKey: Schema.Literal('restore').annotate({ description: "Set to 'restore'." }),
  params: Schema.Struct({
    versionNumber: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The version number to be restored.',
    }),
    message: Schema.String.annotate({ description: 'Description for the version.' }),
    restoreTitle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
    }),
  }),
})

export type VersionRestore = Schema.Schema.Type<typeof VersionRestoreSchema>

export const WatchSchema = Schema.Struct({
  type: Schema.String,
  watcher: WatchUserSchema,
  contentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type Watch = Schema.Schema.Type<typeof WatchSchema>

export const WatchArraySchema = Schema.Struct({
  results: Schema.Array(WatchSchema),
  start: Schema.Number.check(Schema.isInt32()),
  limit: Schema.Number.check(Schema.isInt32()),
  size: Schema.Number.check(Schema.isInt32()),
  _links: GenericLinksSchema,
})

export type WatchArray = Schema.Schema.Type<typeof WatchArraySchema>

export const PermissionSubjectSchema = Schema.Struct({
  type: Schema.Literals(['user', 'group']),
  identifier: Schema.String.annotate({
    description:
      "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
  }),
}).annotate({ description: 'The user or group that the permission applies to.' })

export type PermissionSubject = Schema.Schema.Type<typeof PermissionSubjectSchema>

export const PermissionSubjectWithGroupIdSchema = Schema.Struct({
  type: Schema.Literals(['user', 'group']),
  identifier: Schema.String.annotate({
    description:
      "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
  }),
}).annotate({ description: 'The user or group that the permission applies to.' })

export type PermissionSubjectWithGroupId = Schema.Schema.Type<
  typeof PermissionSubjectWithGroupIdSchema
>

export const SpacePermissionV2Schema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  subject: PermissionSubjectSchema,
  operation: Schema.Struct({
    key: Schema.Literals([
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
    target: Schema.Literals(['page', 'blogpost', 'comment', 'attachment', 'space']).annotate({
      description: 'The space or content type that the operation applies to.',
    }),
  }),
  _links: Schema.optionalKey(GenericLinksSchema),
}).annotate({
  description:
    "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
})

export type SpacePermissionV2 = Schema.Schema.Type<typeof SpacePermissionV2Schema>

export const SpacePermissionRequestSchema = Schema.Struct({
  subject: PermissionSubjectSchema,
  operation: Schema.Struct({
    key: Schema.Literals([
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
    target: Schema.Literals(['page', 'blogpost', 'comment', 'attachment', 'space']).annotate({
      description: 'The space or content type that the operation applies to.',
    }),
  }),
  _links: Schema.optionalKey(GenericLinksSchema),
}).annotate({
  description:
    "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
})

export type SpacePermissionRequest = Schema.Schema.Type<typeof SpacePermissionRequestSchema>

export const SpacePermissionCustomContentSchema = Schema.Struct({
  subject: PermissionSubjectSchema,
  operations: Schema.Array(
    Schema.Struct({
      key: Schema.Literals(['read', 'create', 'delete']).annotate({
        description: 'The operation type',
      }),
      target: Schema.String.annotate({ description: 'The custom content type' }),
      access: Schema.Boolean.annotate({ description: 'Grant or restrict access' }),
    }),
  ),
}).annotate({
  description:
    'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
})

export type SpacePermissionCustomContent = Schema.Schema.Type<
  typeof SpacePermissionCustomContentSchema
>

export const ContentPermissionRequestSchema = Schema.Struct({
  subject: PermissionSubjectWithGroupIdSchema,
  operation: Schema.Literals(['read', 'update', 'delete']).annotate({
    description: 'The content permission operation to check.',
  }),
}).annotate({
  description: 'This object represents the request for the content permission check API.',
})

export type ContentPermissionRequest = Schema.Schema.Type<typeof ContentPermissionRequestSchema>

export const PermissionCheckResponseSchema = Schema.Struct({
  hasPermission: Schema.Boolean,
  errors: Schema.optionalKey(Schema.Array(MessageSchema)),
  _links: Schema.optionalKey(GenericLinksSchema),
}).annotate({
  description:
    'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
})

export type PermissionCheckResponse = Schema.Schema.Type<typeof PermissionCheckResponseSchema>

export const ContentExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const BodyConversionExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ContentExpandWithSubExpandLimitParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const TemplateExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
    ),
  ),
)
export const SpaceExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Literals([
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
    ),
  ),
)
export const UserLookupKeyParamsSchema = Schema.String
export const UserLookupUsernameParamsSchema = Schema.String
export const UserLookupAccountIdParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuditRecordArraySchema),
})

export const postWikiRestApiAuditHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuditRecordCreateSchema),
  response: Schema.toStandardSchemaV1(AuditRecordSchema),
})

export const getWikiRestApiAuditExportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      format: Schema.Literals(['csv', 'zip']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('csv')),
      ),
    }),
  ),
})

export const getWikiRestApiAuditRetentionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RetentionPeriodSchema),
})

export const putWikiRestApiAuditRetentionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RetentionPeriodSchema),
  response: Schema.toStandardSchemaV1(RetentionPeriodSchema),
})

export const getWikiRestApiAuditSinceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(3n))),
      units: Schema.Literals([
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('MONTHS'))),
      searchString: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuditRecordArraySchema),
})

export const postWikiRestApiContentArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      pages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The `id` of the page to be archived.' }),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LongTaskSchema),
})

export const putWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ draftId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('draft'))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentBlueprintDraftSchema),
  response: Schema.toStandardSchemaV1(ContentSchema),
})

export const postWikiRestApiContentBlueprintInstanceDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ draftId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('draft'))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentBlueprintDraftSchema),
  response: Schema.toStandardSchemaV1(ContentSchema),
})

export const getWikiRestApiContentSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cql: Schema.String,
      cqlcontext: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentArraySchema),
})

export const deleteWikiRestApiContentIdPageTreeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LongTaskSchema),
})

export const putWikiRestApiContentPageIdMovePositionTargetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageId: Schema.String,
      position: Schema.Literals(['before', 'after', 'append']),
      targetId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ pageId: Schema.optionalKey(ContentIdSchema) }),
  ),
})

export const putWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literals(['current', 'draft']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description:
          'The relative location and name of the attachment to be added to\nthe content.',
      }),
      comment: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        }),
      ),
      minorEdit: Schema.instanceOf(File).annotate({
        description:
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentArraySchema),
})

export const postWikiRestApiContentIdChildAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literals(['current', 'draft']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description:
          'The relative location and name of the attachment to be added to\nthe content.',
      }),
      comment: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        }),
      ),
      minorEdit: Schema.instanceOf(File).annotate({
        description:
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentArraySchema),
})

export const putWikiRestApiContentIdChildAttachmentAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, attachmentId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AttachmentPropertiesUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ContentSchema),
})

export const postWikiRestApiContentIdChildAttachmentAttachmentIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, attachmentId: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description:
          'The relative location and name of the attachment to be added to\nthe content.',
      }),
      comment: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        }),
      ),
      minorEdit: Schema.instanceOf(File).annotate({
        description:
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentSchema),
})

export const getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, attachmentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getWikiRestApiContentIdDescendantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['attachment', 'comment', 'page']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentChildrenSchema),
})

export const getWikiRestApiContentIdDescendantTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, type: Schema.Literals(['page', 'comment', 'attachment']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      depth: Schema.Literals([
        'all',
        'root',
        '<any positive integer argument in the range of 1 and 100>',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentArraySchema),
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      macroId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(MacroInstanceSchema),
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      macroId: Schema.String,
      to: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      spaceKeyContext: Schema.optionalKey(Schema.String),
      embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentBodySchema),
})

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        macroId: Schema.String,
        to: Schema.Literals(['export_view', 'view', 'styled_view']),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expand: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        allowCache: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        spaceKeyContext: Schema.optionalKey(Schema.String),
        embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('current')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AsyncIdSchema),
  })

export const postWikiRestApiContentIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Union([LabelCreateArraySchema, LabelCreateSchema])),
  response: Schema.toStandardSchemaV1(LabelArraySchema),
})

export const deleteWikiRestApiContentIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const deleteWikiRestApiContentIdLabelLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, label: Schema.String })),
})

export const getWikiRestApiContentIdNotificationChildCreatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchArraySchema),
})

export const getWikiRestApiContentIdNotificationCreatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpaceWatchArraySchema),
})

export const postWikiRestApiContentIdPagehierarchyCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CopyPageHierarchyRequestSchema),
  response: Schema.toStandardSchemaV1(LongTaskSchema),
})

export const postWikiRestApiContentIdCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CopyPageRequestSchema),
})

export const postWikiRestApiContentIdPermissionCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ContentPermissionRequestSchema),
  response: Schema.toStandardSchemaV1(PermissionCheckResponseSchema),
})

export const getWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentRestrictionArraySchema),
})

export const putWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentRestrictionAddOrUpdateArraySchema),
  response: Schema.toStandardSchemaV1(ContentRestrictionArraySchema),
})

export const postWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentRestrictionAddOrUpdateArraySchema),
  response: Schema.toStandardSchemaV1(ContentRestrictionArraySchema),
})

export const deleteWikiRestApiContentIdRestrictionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentRestrictionArraySchema),
})

export const getWikiRestApiContentIdRestrictionByOperationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['restrictions.user', 'restrictions.group', 'content'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        operationType: Schema.optionalKey(ContentRestrictionSchema),
        _links: Schema.optionalKey(GenericLinksSchema),
      }),
    ),
  ),
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, operationKey: Schema.Literals(['read', 'update']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['restrictions.user', 'restrictions.group', 'content'])),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentRestrictionSchema),
})

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        operationKey: Schema.Literals(['read', 'update']),
        groupId: Schema.String,
      }),
    ),
  })

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        operationKey: Schema.Literals(['read', 'update']),
        groupId: Schema.String,
      }),
    ),
  })

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        operationKey: Schema.Literals(['read', 'update']),
        groupId: Schema.String,
      }),
    ),
  })

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, operationKey: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, operationKey: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, operationKey: Schema.Literals(['read', 'update']) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        accountId: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getWikiRestApiContentIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literals(['current', 'draft', 'archived']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentStateResponseSchema),
})

export const putWikiRestApiContentIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.Literals(['current', 'draft']) }),
  ),
  json: Schema.toStandardSchemaV1(ContentStateRestInputSchema),
  response: Schema.toStandardSchemaV1(ContentStateResponseSchema),
})

export const deleteWikiRestApiContentIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['current', 'draft'])) }),
  ),
  response: Schema.toStandardSchemaV1(ContentStateResponseSchema),
})

export const getWikiRestApiContentIdStateAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AvailableContentStatesSchema),
})

export const postWikiRestApiContentIdVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VersionRestoreSchema),
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const deleteWikiRestApiContentIdVersionVersionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getWikiRestApiContentStatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ContentStateSchema)),
})

export const postWikiRestApiContentbodyConvertAsyncToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ to: Schema.Literal('export_view') })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      spaceKeyContext: Schema.optionalKey(Schema.String),
      contentIdContext: Schema.optionalKey(Schema.String),
      allowCache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentBodyCreateSchema),
  response: Schema.toStandardSchemaV1(AsyncIdSchema),
})

export const getWikiRestApiContentbodyConvertAsyncIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AsyncContentBodySchema),
})

export const getWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AsyncContentBodyArraySchema),
})

export const postWikiRestApiContentbodyConvertAsyncBulkTasksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkContentBodyConversionInputSchema),
  response: Schema.toStandardSchemaV1(AsyncIdArraySchema),
})

export const getWikiRestApiLabelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      type: Schema.optionalKey(
        Schema.Literals(['page', 'blogpost', 'attachment', 'page_template']),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelDetailsSchema),
})

export const getWikiRestApiGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      accessType: Schema.optionalKey(Schema.Literals(['user', 'admin', 'site-admin'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupArrayWithLinksSchema),
})

export const postWikiRestApiGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupNameSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getWikiRestApiGroupByIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteWikiRestApiGroupByIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getWikiRestApiGroupPickerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      shouldReturnTotalSize: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupArrayWithLinksSchema),
})

export const getWikiRestApiGroupGroupIdMembersByGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      shouldReturnTotalSize: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserArraySchema),
})

export const postWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  json: Schema.toStandardSchemaV1(AccountIdSchema),
})

export const deleteWikiRestApiGroupUserByGroupIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.String,
      accountId: Schema.String,
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWikiRestApiLongtaskHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LongTaskStatusArraySchema),
})

export const getWikiRestApiLongtaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LongTaskStatusWithLinksSchema),
})

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        relationName: Schema.String,
        sourceType: Schema.Literals(['user', 'content', 'space']),
        sourceKey: Schema.String,
        targetType: Schema.Literals(['user', 'content', 'space']),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceStatus: Schema.optionalKey(Schema.String),
        targetStatus: Schema.optionalKey(Schema.String),
        sourceVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        targetVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        expand: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['relationData', 'source', 'target']))),
          ),
        ),
        start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      }),
    ),
    response: Schema.toStandardSchemaV1(RelationArraySchema),
  })

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        relationName: Schema.String,
        sourceType: Schema.Literals(['user', 'content', 'space']),
        sourceKey: Schema.String,
        targetType: Schema.Literals(['user', 'content', 'space']),
        targetKey: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceStatus: Schema.optionalKey(Schema.String),
        targetStatus: Schema.optionalKey(Schema.String),
        sourceVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        targetVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        expand: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['relationData', 'source', 'target']))),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(RelationSchema),
  })

export const putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        relationName: Schema.String,
        sourceType: Schema.Literals(['user', 'content', 'space']),
        sourceKey: Schema.String,
        targetType: Schema.Literals(['user', 'content', 'space']),
        targetKey: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceStatus: Schema.optionalKey(Schema.String),
        targetStatus: Schema.optionalKey(Schema.String),
        sourceVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        targetVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(RelationSchema),
  })

export const deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        relationName: Schema.String,
        sourceType: Schema.Literals(['user', 'content', 'space']),
        sourceKey: Schema.String,
        targetType: Schema.Literals(['user', 'content', 'space']),
        targetKey: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceStatus: Schema.optionalKey(Schema.String),
        targetStatus: Schema.optionalKey(Schema.String),
        sourceVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        targetVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
      }),
    ),
  })

export const getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        relationName: Schema.String,
        sourceType: Schema.Literals(['user', 'content', 'space']),
        targetType: Schema.Literals(['user', 'content', 'space']),
        targetKey: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceStatus: Schema.optionalKey(Schema.String),
        targetStatus: Schema.optionalKey(Schema.String),
        sourceVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        targetVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        expand: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['relationData', 'source', 'target']))),
          ),
        ),
        start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      }),
    ),
    response: Schema.toStandardSchemaV1(RelationArraySchema),
  })

export const getWikiRestApiSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cql: Schema.String,
      cqlcontext: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      next: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      prev: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      includeArchivedSpaces: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      excludeCurrentSpaces: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      excerpt: Schema.Literals([
        'highlight',
        'indexed',
        'none',
        'highlight_unescaped',
        'indexed_unescaped',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('highlight'))),
      sitePermissionTypeFilter: Schema.Literals(['all', 'externalCollaborator', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      _: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchPageResponseSearchResultSchema),
})

export const getWikiRestApiSearchUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cql: Schema.String,
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sitePermissionTypeFilter: Schema.Literals(['all', 'externalCollaborator', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchPageResponseSearchResultSchema),
})

export const getWikiRestApiSettingsLookandfeelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(LookAndFeelSettingsSchema),
})

export const putWikiRestApiSettingsLookandfeelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LookAndFeelSelectionSchema),
  response: Schema.toStandardSchemaV1(LookAndFeelSelectionSchema),
})

export const postWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(LookAndFeelSchema),
  response: Schema.toStandardSchemaV1(LookAndFeelWithLinksSchema),
})

export const deleteWikiRestApiSettingsLookandfeelCustomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
})

export const getWikiRestApiSettingsSystemInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemInfoEntitySchema),
})

export const getWikiRestApiSettingsThemeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThemeArraySchema),
})

export const getWikiRestApiSettingsThemeSelectedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ThemeSchema),
})

export const getWikiRestApiSettingsThemeThemeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ themeKey: Schema.String })),
  response: Schema.toStandardSchemaV1(ThemeSchema),
})

export const postWikiRestApiSpaceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpaceCreateSchema),
  response: Schema.toStandardSchemaV1(SpaceSchema),
})

export const postWikiRestApiSpacePrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpaceCreateSchema),
  response: Schema.toStandardSchemaV1(SpaceSchema),
})

export const putWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  json: Schema.toStandardSchemaV1(SpaceUpdateSchema),
  response: Schema.toStandardSchemaV1(SpaceSchema),
})

export const deleteWikiRestApiSpaceSpaceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  response: Schema.toStandardSchemaV1(LongTaskSchema),
})

export const postWikiRestApiSpaceSpaceKeyPermissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  json: Schema.toStandardSchemaV1(SpacePermissionRequestSchema),
  response: Schema.toStandardSchemaV1(SpacePermissionV2Schema),
})

export const postWikiRestApiSpaceSpaceKeyPermissionCustomContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  json: Schema.toStandardSchemaV1(SpacePermissionCustomContentSchema),
})

export const deleteWikiRestApiSpaceSpaceKeyPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceKey: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  response: Schema.toStandardSchemaV1(SpaceSettingsSchema),
})

export const putWikiRestApiSpaceSpaceKeySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  json: Schema.toStandardSchemaV1(SpaceSettingsUpdateSchema),
  response: Schema.toStandardSchemaV1(SpaceSettingsSchema),
})

export const getWikiRestApiSpaceSpaceKeyStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(ContentStateSchema).annotate({
      description: 'Space suggested content states that users can choose from',
    }),
  ),
})

export const getWikiRestApiSpaceSpaceKeyStateSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  response: Schema.toStandardSchemaV1(ContentStateSettingsSchema),
})

export const getWikiRestApiSpaceSpaceKeyStateContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'state-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentArraySchema),
})

export const getWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  response: Schema.toStandardSchemaV1(ThemeSchema),
})

export const putWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  json: Schema.toStandardSchemaV1(ThemeUpdateSchema),
  response: Schema.toStandardSchemaV1(ThemeSchema),
})

export const deleteWikiRestApiSpaceSpaceKeyThemeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
})

export const getWikiRestApiSpaceSpaceKeyWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpaceWatchArraySchema),
})

export const getWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.Literals(['global', 'my', 'team'])),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelArraySchema),
})

export const postWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(LabelCreateSchema)),
  response: Schema.toStandardSchemaV1(LabelArraySchema),
})

export const deleteWikiRestApiSpaceSpaceKeyLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, prefix: Schema.optionalKey(Schema.String) }),
  ),
})

export const putWikiRestApiTemplateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ContentTemplateUpdateSchema),
  response: Schema.toStandardSchemaV1(ContentTemplateSchema),
})

export const postWikiRestApiTemplateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ContentTemplateCreateSchema),
  response: Schema.toStandardSchemaV1(ContentTemplateSchema),
})

export const getWikiRestApiTemplateBlueprintHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceKey: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlueprintTemplateArraySchema),
})

export const getWikiRestApiTemplatePageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceKey: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentTemplateArraySchema),
})

export const getWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentTemplateId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentTemplateSchema),
})

export const deleteWikiRestApiTemplateContentTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentTemplateId: Schema.String })),
})

export const getWikiRestApiUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String,
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getWikiRestApiUserAnonymousHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('operations'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserAnonymousSchema),
})

export const getWikiRestApiUserCurrentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getWikiRestApiUserMemberofHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String,
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupArrayWithLinksSchema),
})

export const getWikiRestApiUserBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String,
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkUserLookupArraySchema),
})

export const getWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserWatchSchema),
})

export const postWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteWikiRestApiUserWatchContentContentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-atlassian-token': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no-check')),
      ),
    }),
  ),
})

export const getWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ labelName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserWatchSchema),
})

export const postWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ labelName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-atlassian-token': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no-check')),
      ),
    }),
  ),
})

export const deleteWikiRestApiUserWatchLabelLabelNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ labelName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserWatchSchema),
})

export const postWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-atlassian-token': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no-check')),
      ),
    }),
  ),
})

export const deleteWikiRestApiUserWatchSpaceSpaceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWikiRestApiUserEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountIdEmailRecordSchema),
})

export const getWikiRestApiUserEmailBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountIdEmailRecordArraySchema),
})

export const getWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const postWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({})

export const deleteWikiRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moduleKey: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
})

export const getWikiRestApiAnalyticsContentContentIdViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ fromDate: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The content ID.' }),
      ),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of views for the content.',
        }),
      ),
    }),
  ),
})

export const getWikiRestApiAnalyticsContentContentIdViewersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ fromDate: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The content ID.' }),
      ),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of distinct viewers for the content.',
        }),
      ),
    }),
  ),
})

export const getWikiRestApiUserUserIdPropertyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(25))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserPropertyKeyArraySchema),
})

export const getWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String,
      key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserPropertySchema),
})

export const putWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String,
      key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserPropertyUpdateSchema),
})

export const postWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String,
      key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserPropertyCreateSchema),
})

export const deleteWikiRestApiUserUserIdPropertyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String,
      key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
    }),
  ),
})
