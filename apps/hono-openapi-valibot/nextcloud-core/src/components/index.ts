import * as v from 'valibot'

export const AutocompleteResultSchema = v.pipe(
  v.object({
    id: v.string(),
    label: v.string(),
    icon: v.string(),
    source: v.string(),
    status: v.union([
      v.object({
        status: v.string(),
        message: v.nullable(v.string()),
        icon: v.nullable(v.string()),
        clearAt: v.nullable(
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
      }),
      v.string(),
    ]),
    subline: v.string(),
    shareWithDisplayNameUnique: v.string(),
  }),
  v.metadata({ ref: 'AutocompleteResult' }),
)

export type AutocompleteResult = v.InferOutput<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = v.pipe(
  v.object({
    core: v.object({
      pollinterval: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'webdav-root': v.string(),
      'reference-api': v.boolean(),
      'reference-regex': v.string(),
      'mod-rewrite-working': v.boolean(),
      previews: v.object({
        enabled_providers: v.array(v.string()),
        max_width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        max_height: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
      user: v.optional(
        v.object({ language: v.string(), locale: v.string(), timezone: v.string() }),
      ),
      'can-create-app-token': v.optional(v.boolean()),
    }),
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.nullable(v.string()),
    thumb: v.nullable(v.string()),
    link: v.string(),
  }),
  v.metadata({ ref: 'OpenGraphObject' }),
)

export type OpenGraphObject = v.InferOutput<typeof OpenGraphObjectSchema>

export const ResourceSchema = v.pipe(
  v.object({
    richObjectType: v.string(),
    richObject: v.record(v.string(), v.nullable(v.object({}))),
    openGraphObject: OpenGraphObjectSchema,
    accessible: v.boolean(),
  }),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const CollectionSchema = v.pipe(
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
    name: v.string(),
    resources: v.array(ResourceSchema),
  }),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const ContactsActionSchema = v.pipe(
  v.object({ title: v.string(), icon: v.string(), hyperlink: v.string(), appId: v.string() }),
  v.metadata({ ref: 'ContactsAction' }),
)

export type ContactsAction = v.InferOutput<typeof ContactsActionSchema>

export const LoginFlowV2Schema = v.pipe(
  v.object({ poll: v.object({ token: v.string(), endpoint: v.string() }), login: v.string() }),
  v.metadata({ ref: 'LoginFlowV2' }),
)

export type LoginFlowV2 = v.InferOutput<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = v.pipe(
  v.object({ server: v.string(), loginName: v.string(), appPassword: v.string() }),
  v.metadata({ ref: 'LoginFlowV2Credentials' }),
)

export type LoginFlowV2Credentials = v.InferOutput<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = v.pipe(
  v.object({
    id: v.string(),
    order: v.optional(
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
    href: v.string(),
    icon: v.string(),
    type: v.literal('link'),
    name: v.string(),
    app: v.optional(v.string()),
    default: v.optional(v.boolean()),
    active: v.boolean(),
    classes: v.string(),
    unread: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'NavigationEntry' }),
)

export type NavigationEntry = v.InferOutput<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = v.pipe(
  v.object({
    id: v.string(),
    order: v.optional(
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
    href: v.string(),
    icon: v.string(),
    type: v.literal('settings'),
    name: v.string(),
    app: v.optional(v.string()),
    default: v.optional(v.boolean()),
    active: v.boolean(),
    classes: v.string(),
    unread: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'NavigationSettingsEntry' }),
)

export type NavigationSettingsEntry = v.InferOutput<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const ProfileActionSchema = v.pipe(
  v.object({ id: v.string(), icon: v.string(), title: v.string(), target: v.nullable(v.string()) }),
  v.metadata({ ref: 'ProfileAction' }),
)

export type ProfileAction = v.InferOutput<typeof ProfileActionSchema>

export const ProfileFieldsSchema = v.pipe(
  v.object({
    userId: v.string(),
    address: v.optional(v.nullable(v.string())),
    biography: v.optional(v.nullable(v.string())),
    displayname: v.optional(v.nullable(v.string())),
    headline: v.optional(v.nullable(v.string())),
    isUserAvatarVisible: v.optional(v.boolean()),
    organisation: v.optional(v.nullable(v.string())),
    pronouns: v.optional(v.nullable(v.string())),
    role: v.optional(v.nullable(v.string())),
    actions: v.array(ProfileActionSchema),
  }),
  v.metadata({ ref: 'ProfileFields' }),
)

export type ProfileFields = v.InferOutput<typeof ProfileFieldsSchema>

export const ProfileDataSchema = v.pipe(
  v.intersect([
    ProfileFieldsSchema,
    v.object({
      timezone: v.pipe(
        v.string(),
        v.description('Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah'),
      ),
      timezoneOffset: v.pipe(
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
        v.description('Offset in seconds, negative when behind UTC, positive otherwise'),
      ),
    }),
  ]),
  v.metadata({ ref: 'ProfileData' }),
)

export type ProfileData = v.InferOutput<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = v.pipe(
  v.object({
    bruteforce: v.object({
      delay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'allow-listed': v.boolean(),
    }),
  }),
  v.metadata({ ref: 'PublicCapabilities' }),
)

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = v.pipe(
  v.object({
    richObjectType: v.string(),
    richObject: v.record(v.string(), v.nullable(v.object({}))),
    openGraphObject: OpenGraphObjectSchema,
    accessible: v.boolean(),
  }),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const ReferenceProviderSchema = v.pipe(
  v.object({
    id: v.string(),
    title: v.string(),
    icon_url: v.string(),
    order: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    search_providers_ids: v.nullable(v.array(v.string())),
  }),
  v.metadata({ ref: 'ReferenceProvider' }),
)

export type ReferenceProvider = v.InferOutput<typeof ReferenceProviderSchema>

export const StatusSchema = v.pipe(
  v.object({
    installed: v.boolean(),
    maintenance: v.boolean(),
    needsDbUpgrade: v.boolean(),
    version: v.string(),
    versionstring: v.string(),
    edition: v.string(),
    productname: v.string(),
    extendedSupport: v.boolean(),
  }),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const TaskProcessingIOSchema = v.pipe(
  v.record(v.string(), v.union([v.number(), v.array(v.number()), v.string(), v.array(v.string())])),
  v.metadata({ ref: 'TaskProcessingIO' }),
)

export type TaskProcessingIO = v.InferOutput<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.string(),
    type: v.picklist([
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
  }),
  v.metadata({ ref: 'TaskProcessingShape' }),
)

export type TaskProcessingShape = v.InferOutput<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = v.pipe(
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
    lastUpdated: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.string(),
    status: v.picklist([
      'STATUS_CANCELLED',
      'STATUS_FAILED',
      'STATUS_SUCCESSFUL',
      'STATUS_RUNNING',
      'STATUS_SCHEDULED',
      'STATUS_UNKNOWN',
    ]),
    userId: v.nullable(v.string()),
    appId: v.string(),
    input: TaskProcessingIOSchema,
    output: v.nullable(TaskProcessingIOSchema),
    customId: v.nullable(v.string()),
    completionExpectedAt: v.nullable(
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
    progress: v.nullable(v.number()),
    scheduledAt: v.nullable(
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
    startedAt: v.nullable(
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
    endedAt: v.nullable(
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
    allowCleanup: v.boolean(),
    includeWatermark: v.boolean(),
    userFacingErrorMessage: v.nullable(v.string()),
    preferStreaming: v.boolean(),
  }),
  v.metadata({ ref: 'TaskProcessingTask' }),
)

export type TaskProcessingTask = v.InferOutput<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.string(),
    inputShape: v.record(v.string(), TaskProcessingShapeSchema),
    inputShapeEnumValues: v.record(
      v.string(),
      v.array(v.object({ name: v.string(), value: v.string() })),
    ),
    inputShapeDefaults: v.record(v.string(), v.union([v.number(), v.string()])),
    optionalInputShape: v.record(v.string(), TaskProcessingShapeSchema),
    optionalInputShapeEnumValues: v.record(
      v.string(),
      v.array(v.object({ name: v.string(), value: v.string() })),
    ),
    optionalInputShapeDefaults: v.record(v.string(), v.union([v.number(), v.string()])),
    outputShape: v.record(v.string(), TaskProcessingShapeSchema),
    outputShapeEnumValues: v.record(
      v.string(),
      v.array(v.object({ name: v.string(), value: v.string() })),
    ),
    optionalOutputShape: v.record(v.string(), TaskProcessingShapeSchema),
    optionalOutputShapeEnumValues: v.record(
      v.string(),
      v.array(v.object({ name: v.string(), value: v.string() })),
    ),
  }),
  v.metadata({ ref: 'TaskProcessingTaskType' }),
)

export type TaskProcessingTaskType = v.InferOutput<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = v.pipe(
  v.object({ teamId: v.string(), displayName: v.string(), link: v.nullable(v.string()) }),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamResourceSchema = v.pipe(
  v.object({
    id: v.string(),
    label: v.string(),
    url: v.string(),
    iconSvg: v.nullable(v.string()),
    iconURL: v.nullable(v.string()),
    iconEmoji: v.nullable(v.string()),
    provider: v.object({ id: v.string(), name: v.string(), icon: v.string() }),
  }),
  v.metadata({ ref: 'TeamResource' }),
)

export type TeamResource = v.InferOutput<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = v.pipe(
  v.intersect([TeamSchema, v.object({ resources: v.array(TeamResourceSchema) })]),
  v.metadata({ ref: 'TeamWithResources' }),
)

export type TeamWithResources = v.InferOutput<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = v.pipe(
  v.object({
    id: v.nullable(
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
    type: v.string(),
    status: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n), v.literal(4n)]),
    ),
    userId: v.nullable(v.string()),
    appId: v.string(),
    input: v.string(),
    output: v.nullable(v.string()),
    identifier: v.string(),
    completionExpectedAt: v.nullable(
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
  }),
  v.metadata({ ref: 'TextProcessingTask' }),
)

export type TextProcessingTask = v.InferOutput<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = v.pipe(
  v.object({
    id: v.nullable(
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
    status: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n), v.literal(4n)]),
    ),
    userId: v.nullable(v.string()),
    appId: v.string(),
    input: v.string(),
    identifier: v.nullable(v.string()),
    numberOfImages: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    completionExpectedAt: v.nullable(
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
  }),
  v.metadata({ ref: 'TextToImageTask' }),
)

export type TextToImageTask = v.InferOutput<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = v.pipe(
  v.object({
    id: v.string(),
    appId: v.string(),
    name: v.string(),
    icon: v.string(),
    order: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isExternalProvider: v.boolean(),
    triggers: v.array(v.string()),
    filters: v.record(v.string(), v.string()),
    inAppSearch: v.boolean(),
  }),
  v.metadata({ ref: 'UnifiedSearchProvider' }),
)

export type UnifiedSearchProvider = v.InferOutput<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = v.pipe(
  v.object({
    thumbnailUrl: v.string(),
    title: v.string(),
    subline: v.string(),
    resourceUrl: v.string(),
    icon: v.string(),
    rounded: v.boolean(),
    attributes: v.array(v.string()),
  }),
  v.metadata({ ref: 'UnifiedSearchResultEntry' }),
)

export type UnifiedSearchResultEntry = v.InferOutput<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = v.pipe(
  v.object({
    name: v.string(),
    isPaginated: v.boolean(),
    entries: v.array(UnifiedSearchResultEntrySchema),
    cursor: v.nullable(
      v.union([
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
        v.string(),
      ]),
    ),
  }),
  v.metadata({ ref: 'UnifiedSearchResult' }),
)

export type UnifiedSearchResult = v.InferOutput<typeof UnifiedSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
