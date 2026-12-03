import * as z from 'zod'

export const AutocompleteResultSchema = z
  .object({
    id: z.string(),
    label: z.string(),
    icon: z.string(),
    source: z.string(),
    status: z.xor([
      z.object({
        status: z.string(),
        message: z.string().nullable(),
        icon: z.string().nullable(),
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable(),
      }),
      z.string(),
    ]),
    subline: z.string(),
    shareWithDisplayNameUnique: z.string(),
  })
  .meta({ ref: 'AutocompleteResult' })

export type AutocompleteResult = z.infer<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = z
  .object({
    core: z.object({
      pollinterval: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      'webdav-root': z.string(),
      'reference-api': z.boolean(),
      'reference-regex': z.string(),
      'mod-rewrite-working': z.boolean(),
      previews: z.object({
        enabled_providers: z.array(z.string()),
        max_width: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        max_height: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
      user: z
        .object({ language: z.string(), locale: z.string(), timezone: z.string() })
        .exactOptional(),
      'can-create-app-token': z.boolean().exactOptional(),
    }),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    thumb: z.string().nullable(),
    link: z.string(),
  })
  .meta({ ref: 'OpenGraphObject' })

export type OpenGraphObject = z.infer<typeof OpenGraphObjectSchema>

export const ResourceSchema = z
  .object({
    richObjectType: z.string(),
    richObject: z.record(z.string(), z.object({}).nullable()),
    openGraphObject: OpenGraphObjectSchema,
    accessible: z.boolean(),
  })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const CollectionSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    resources: z.array(ResourceSchema),
  })
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const ContactsActionSchema = z
  .object({ title: z.string(), icon: z.string(), hyperlink: z.string(), appId: z.string() })
  .meta({ ref: 'ContactsAction' })

export type ContactsAction = z.infer<typeof ContactsActionSchema>

export const LoginFlowV2Schema = z
  .object({ poll: z.object({ token: z.string(), endpoint: z.string() }), login: z.string() })
  .meta({ ref: 'LoginFlowV2' })

export type LoginFlowV2 = z.infer<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = z
  .object({ server: z.string(), loginName: z.string(), appPassword: z.string() })
  .meta({ ref: 'LoginFlowV2Credentials' })

export type LoginFlowV2Credentials = z.infer<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = z
  .object({
    id: z.string(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    href: z.string(),
    icon: z.string(),
    type: z.literal('link'),
    name: z.string(),
    app: z.string().exactOptional(),
    default: z.boolean().exactOptional(),
    active: z.boolean(),
    classes: z.string(),
    unread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'NavigationEntry' })

export type NavigationEntry = z.infer<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = z
  .object({
    id: z.string(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    href: z.string(),
    icon: z.string(),
    type: z.literal('settings'),
    name: z.string(),
    app: z.string().exactOptional(),
    default: z.boolean().exactOptional(),
    active: z.boolean(),
    classes: z.string(),
    unread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'NavigationSettingsEntry' })

export type NavigationSettingsEntry = z.infer<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const ProfileActionSchema = z
  .object({ id: z.string(), icon: z.string(), title: z.string(), target: z.string().nullable() })
  .meta({ ref: 'ProfileAction' })

export type ProfileAction = z.infer<typeof ProfileActionSchema>

export const ProfileFieldsSchema = z
  .object({
    userId: z.string(),
    address: z.string().nullable().exactOptional(),
    biography: z.string().nullable().exactOptional(),
    displayname: z.string().nullable().exactOptional(),
    headline: z.string().nullable().exactOptional(),
    isUserAvatarVisible: z.boolean().exactOptional(),
    organisation: z.string().nullable().exactOptional(),
    pronouns: z.string().nullable().exactOptional(),
    role: z.string().nullable().exactOptional(),
    actions: z.array(ProfileActionSchema),
  })
  .meta({ ref: 'ProfileFields' })

export type ProfileFields = z.infer<typeof ProfileFieldsSchema>

export const ProfileDataSchema = z
  .intersection(
    ProfileFieldsSchema,
    z.object({
      timezone: z
        .string()
        .meta({
          description: 'Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah',
        }),
      timezoneOffset: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Offset in seconds, negative when behind UTC, positive otherwise' }),
    }),
  )
  .meta({ ref: 'ProfileData' })

export type ProfileData = z.infer<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = z
  .object({
    bruteforce: z.object({
      delay: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      'allow-listed': z.boolean(),
    }),
  })
  .meta({ ref: 'PublicCapabilities' })

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = z
  .object({
    richObjectType: z.string(),
    richObject: z.record(z.string(), z.object({}).nullable()),
    openGraphObject: OpenGraphObjectSchema,
    accessible: z.boolean(),
  })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const ReferenceProviderSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    icon_url: z.string(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    search_providers_ids: z.array(z.string()).nullable(),
  })
  .meta({ ref: 'ReferenceProvider' })

export type ReferenceProvider = z.infer<typeof ReferenceProviderSchema>

export const StatusSchema = z
  .object({
    installed: z.boolean(),
    maintenance: z.boolean(),
    needsDbUpgrade: z.boolean(),
    version: z.string(),
    versionstring: z.string(),
    edition: z.string(),
    productname: z.string(),
    extendedSupport: z.boolean(),
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const TaskProcessingIOSchema = z
  .record(z.string(), z.union([z.number(), z.array(z.number()), z.string(), z.array(z.string())]))
  .meta({ ref: 'TaskProcessingIO' })

export type TaskProcessingIO = z.infer<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = z
  .object({
    name: z.string(),
    description: z.string(),
    type: z.enum([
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
    ]),
  })
  .meta({ ref: 'TaskProcessingShape' })

export type TaskProcessingShape = z.infer<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    lastUpdated: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    type: z.string(),
    status: z.enum([
      'STATUS_CANCELLED',
      'STATUS_FAILED',
      'STATUS_SUCCESSFUL',
      'STATUS_RUNNING',
      'STATUS_SCHEDULED',
      'STATUS_UNKNOWN',
    ]),
    userId: z.string().nullable(),
    appId: z.string(),
    input: TaskProcessingIOSchema,
    output: TaskProcessingIOSchema.nullable(),
    customId: z.string().nullable(),
    completionExpectedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    progress: z.number().nullable(),
    scheduledAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    startedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    endedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    allowCleanup: z.boolean(),
    includeWatermark: z.boolean(),
    userFacingErrorMessage: z.string().nullable(),
    preferStreaming: z.boolean(),
  })
  .meta({ ref: 'TaskProcessingTask' })

export type TaskProcessingTask = z.infer<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = z
  .object({
    name: z.string(),
    description: z.string(),
    inputShape: z.record(z.string(), TaskProcessingShapeSchema),
    inputShapeEnumValues: z.record(
      z.string(),
      z.array(z.object({ name: z.string(), value: z.string() })),
    ),
    inputShapeDefaults: z.record(z.string(), z.xor([z.number(), z.string()])),
    optionalInputShape: z.record(z.string(), TaskProcessingShapeSchema),
    optionalInputShapeEnumValues: z.record(
      z.string(),
      z.array(z.object({ name: z.string(), value: z.string() })),
    ),
    optionalInputShapeDefaults: z.record(z.string(), z.xor([z.number(), z.string()])),
    outputShape: z.record(z.string(), TaskProcessingShapeSchema),
    outputShapeEnumValues: z.record(
      z.string(),
      z.array(z.object({ name: z.string(), value: z.string() })),
    ),
    optionalOutputShape: z.record(z.string(), TaskProcessingShapeSchema),
    optionalOutputShapeEnumValues: z.record(
      z.string(),
      z.array(z.object({ name: z.string(), value: z.string() })),
    ),
  })
  .meta({ ref: 'TaskProcessingTaskType' })

export type TaskProcessingTaskType = z.infer<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = z
  .object({ teamId: z.string(), displayName: z.string(), link: z.string().nullable() })
  .meta({ ref: 'Team' })

export type Team = z.infer<typeof TeamSchema>

export const TeamResourceSchema = z
  .object({
    id: z.string(),
    label: z.string(),
    url: z.string(),
    iconSvg: z.string().nullable(),
    iconURL: z.string().nullable(),
    iconEmoji: z.string().nullable(),
    provider: z.object({ id: z.string(), name: z.string(), icon: z.string() }),
  })
  .meta({ ref: 'TeamResource' })

export type TeamResource = z.infer<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = z
  .intersection(TeamSchema, z.object({ resources: z.array(TeamResourceSchema) }))
  .meta({ ref: 'TeamWithResources' })

export type TeamWithResources = z.infer<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    type: z.string(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n), z.literal(4n)])),
    userId: z.string().nullable(),
    appId: z.string(),
    input: z.string(),
    output: z.string().nullable(),
    identifier: z.string(),
    completionExpectedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
  })
  .meta({ ref: 'TextProcessingTask' })

export type TextProcessingTask = z.infer<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n), z.literal(4n)])),
    userId: z.string().nullable(),
    appId: z.string(),
    input: z.string(),
    identifier: z.string().nullable(),
    numberOfImages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    completionExpectedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
  })
  .meta({ ref: 'TextToImageTask' })

export type TextToImageTask = z.infer<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = z
  .object({
    id: z.string(),
    appId: z.string(),
    name: z.string(),
    icon: z.string(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    isExternalProvider: z.boolean(),
    triggers: z.array(z.string()),
    filters: z.record(z.string(), z.string()),
    inAppSearch: z.boolean(),
  })
  .meta({ ref: 'UnifiedSearchProvider' })

export type UnifiedSearchProvider = z.infer<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = z
  .object({
    thumbnailUrl: z.string(),
    title: z.string(),
    subline: z.string(),
    resourceUrl: z.string(),
    icon: z.string(),
    rounded: z.boolean(),
    attributes: z.array(z.string()),
  })
  .meta({ ref: 'UnifiedSearchResultEntry' })

export type UnifiedSearchResultEntry = z.infer<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = z
  .object({
    name: z.string(),
    isPaginated: z.boolean(),
    entries: z.array(UnifiedSearchResultEntrySchema),
    cursor: z
      .xor([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .nullable(),
  })
  .meta({ ref: 'UnifiedSearchResult' })

export type UnifiedSearchResult = z.infer<typeof UnifiedSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
