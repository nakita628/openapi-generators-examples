import { t } from 'elysia'

export const AutocompleteResultSchema = t.Object({
  id: t.String(),
  label: t.String(),
  icon: t.String(),
  source: t.String(),
  status: t.Union([
    t.Object({
      status: t.String(),
      message: t.Union([t.String(), t.Null()]),
      icon: t.Union([t.String(), t.Null()]),
      clearAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    }),
    t.String(),
  ]),
  subline: t.String(),
  shareWithDisplayNameUnique: t.String(),
})

export const CapabilitiesSchema = t.Object({
  core: t.Object({
    pollinterval: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    'webdav-root': t.String(),
    'reference-api': t.Boolean(),
    'reference-regex': t.String(),
    'mod-rewrite-working': t.Boolean(),
    previews: t.Object({
      enabled_providers: t.Array(t.String()),
      max_width: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      max_height: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
    user: t.Optional(t.Object({ language: t.String(), locale: t.String(), timezone: t.String() })),
    'can-create-app-token': t.Optional(t.Boolean()),
  }),
})

export const OpenGraphObjectSchema = t.Object({
  id: t.String(),
  name: t.String(),
  description: t.Union([t.String(), t.Null()]),
  thumb: t.Union([t.String(), t.Null()]),
  link: t.String(),
})

export const ResourceSchema = t.Object({
  richObjectType: t.String(),
  richObject: t.Record(t.String(), t.Union([t.Object({}), t.Null()])),
  openGraphObject: OpenGraphObjectSchema,
  accessible: t.Boolean(),
})

export const CollectionSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  resources: t.Array(ResourceSchema),
})

export const ContactsActionSchema = t.Object({
  title: t.String(),
  icon: t.String(),
  hyperlink: t.String(),
  appId: t.String(),
})

export const LoginFlowV2Schema = t.Object({
  poll: t.Object({ token: t.String(), endpoint: t.String() }),
  login: t.String(),
})

export const LoginFlowV2CredentialsSchema = t.Object({
  server: t.String(),
  loginName: t.String(),
  appPassword: t.String(),
})

export const NavigationEntrySchema = t.Object({
  id: t.String(),
  order: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  href: t.String(),
  icon: t.String(),
  type: t.Literal('link'),
  name: t.String(),
  app: t.Optional(t.String()),
  default: t.Optional(t.Boolean()),
  active: t.Boolean(),
  classes: t.String(),
  unread: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const NavigationSettingsEntrySchema = t.Object({
  id: t.String(),
  order: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  href: t.String(),
  icon: t.String(),
  type: t.Literal('settings'),
  name: t.String(),
  app: t.Optional(t.String()),
  default: t.Optional(t.Boolean()),
  active: t.Boolean(),
  classes: t.String(),
  unread: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const ProfileActionSchema = t.Object({
  id: t.String(),
  icon: t.String(),
  title: t.String(),
  target: t.Union([t.String(), t.Null()]),
})

export const ProfileFieldsSchema = t.Object({
  userId: t.String(),
  address: t.Optional(t.Union([t.String(), t.Null()])),
  biography: t.Optional(t.Union([t.String(), t.Null()])),
  displayname: t.Optional(t.Union([t.String(), t.Null()])),
  headline: t.Optional(t.Union([t.String(), t.Null()])),
  isUserAvatarVisible: t.Optional(t.Boolean()),
  organisation: t.Optional(t.Union([t.String(), t.Null()])),
  pronouns: t.Optional(t.Union([t.String(), t.Null()])),
  role: t.Optional(t.Union([t.String(), t.Null()])),
  actions: t.Array(ProfileActionSchema),
})

export const ProfileDataSchema = t.Intersect([
  ProfileFieldsSchema,
  t.Object({
    timezone: t.String({
      description: 'Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah',
    }),
    timezoneOffset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Offset in seconds, negative when behind UTC, positive otherwise',
    }),
  }),
])

export const PublicCapabilitiesSchema = t.Object({
  bruteforce: t.Object({
    delay: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    'allow-listed': t.Boolean(),
  }),
})

export const ReferenceSchema = t.Object({
  richObjectType: t.String(),
  richObject: t.Record(t.String(), t.Union([t.Object({}), t.Null()])),
  openGraphObject: OpenGraphObjectSchema,
  accessible: t.Boolean(),
})

export const ReferenceProviderSchema = t.Object({
  id: t.String(),
  title: t.String(),
  icon_url: t.String(),
  order: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  search_providers_ids: t.Union([t.Array(t.String()), t.Null()]),
})

export const StatusSchema = t.Object({
  installed: t.Boolean(),
  maintenance: t.Boolean(),
  needsDbUpgrade: t.Boolean(),
  version: t.String(),
  versionstring: t.String(),
  edition: t.String(),
  productname: t.String(),
  extendedSupport: t.Boolean(),
})

export const TaskProcessingIOSchema = t.Record(
  t.String(),
  t.Union([t.Number(), t.Array(t.Number()), t.String(), t.Array(t.String())]),
)

export const TaskProcessingShapeSchema = t.Object({
  name: t.String(),
  description: t.String(),
  type: t.UnionEnum(
    [
      'Number',
      'Text',
      'Audio',
      'Image',
      'Video',
      'File',
      'Enum',
      'ListOfNumbers',
      'ListOfTexts',
      'ListOfImages',
      'ListOfAudios',
      'ListOfVideos',
      'ListOfFiles',
    ],
    { default: undefined },
  ),
})

export const TaskProcessingTaskSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastUpdated: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  type: t.String(),
  status: t.UnionEnum(
    [
      'STATUS_CANCELLED',
      'STATUS_FAILED',
      'STATUS_SUCCESSFUL',
      'STATUS_RUNNING',
      'STATUS_SCHEDULED',
      'STATUS_UNKNOWN',
    ],
    { default: undefined },
  ),
  userId: t.Union([t.String(), t.Null()]),
  appId: t.String(),
  input: TaskProcessingIOSchema,
  output: t.Union([TaskProcessingIOSchema, t.Null()]),
  customId: t.Union([t.String(), t.Null()]),
  completionExpectedAt: t.Union([
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Null(),
  ]),
  progress: t.Union([t.Number({ format: 'double' }), t.Null()]),
  scheduledAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  startedAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  endedAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  allowCleanup: t.Boolean(),
  includeWatermark: t.Boolean(),
  userFacingErrorMessage: t.Union([t.String(), t.Null()]),
  preferStreaming: t.Boolean(),
})

export const TaskProcessingTaskTypeSchema = t.Object({
  name: t.String(),
  description: t.String(),
  inputShape: t.Record(t.String(), TaskProcessingShapeSchema),
  inputShapeEnumValues: t.Record(
    t.String(),
    t.Array(t.Object({ name: t.String(), value: t.String() })),
  ),
  inputShapeDefaults: t.Record(t.String(), t.Union([t.Number(), t.String()])),
  optionalInputShape: t.Record(t.String(), TaskProcessingShapeSchema),
  optionalInputShapeEnumValues: t.Record(
    t.String(),
    t.Array(t.Object({ name: t.String(), value: t.String() })),
  ),
  optionalInputShapeDefaults: t.Record(t.String(), t.Union([t.Number(), t.String()])),
  outputShape: t.Record(t.String(), TaskProcessingShapeSchema),
  outputShapeEnumValues: t.Record(
    t.String(),
    t.Array(t.Object({ name: t.String(), value: t.String() })),
  ),
  optionalOutputShape: t.Record(t.String(), TaskProcessingShapeSchema),
  optionalOutputShapeEnumValues: t.Record(
    t.String(),
    t.Array(t.Object({ name: t.String(), value: t.String() })),
  ),
})

export const TeamSchema = t.Object({
  teamId: t.String(),
  displayName: t.String(),
  link: t.Union([t.String(), t.Null()]),
})

export const TeamResourceSchema = t.Object({
  id: t.String(),
  label: t.String(),
  url: t.String(),
  iconSvg: t.Union([t.String(), t.Null()]),
  iconURL: t.Union([t.String(), t.Null()]),
  iconEmoji: t.Union([t.String(), t.Null()]),
  provider: t.Object({ id: t.String(), name: t.String(), icon: t.String() }),
})

export const TeamWithResourcesSchema = t.Intersect([
  TeamSchema,
  t.Object({ resources: t.Array(TeamResourceSchema) }),
])

export const TextProcessingTaskSchema = t.Object({
  id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  type: t.String(),
  status: t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
  userId: t.Union([t.String(), t.Null()]),
  appId: t.String(),
  input: t.String(),
  output: t.Union([t.String(), t.Null()]),
  identifier: t.String(),
  completionExpectedAt: t.Union([
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Null(),
  ]),
})

export const TextToImageTaskSchema = t.Object({
  id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  status: t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
  userId: t.Union([t.String(), t.Null()]),
  appId: t.String(),
  input: t.String(),
  identifier: t.Union([t.String(), t.Null()]),
  numberOfImages: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  completionExpectedAt: t.Union([
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Null(),
  ]),
})

export const UnifiedSearchProviderSchema = t.Object({
  id: t.String(),
  appId: t.String(),
  name: t.String(),
  icon: t.String(),
  order: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  isExternalProvider: t.Boolean(),
  triggers: t.Array(t.String()),
  filters: t.Record(t.String(), t.String()),
  inAppSearch: t.Boolean(),
})

export const UnifiedSearchResultEntrySchema = t.Object({
  thumbnailUrl: t.String(),
  title: t.String(),
  subline: t.String(),
  resourceUrl: t.String(),
  icon: t.String(),
  rounded: t.Boolean(),
  attributes: t.Array(t.String()),
})

export const UnifiedSearchResultSchema = t.Object({
  name: t.String(),
  isPaginated: t.Boolean(),
  entries: t.Array(UnifiedSearchResultEntrySchema),
  cursor: t.Union([
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
    t.Null(),
  ]),
})
