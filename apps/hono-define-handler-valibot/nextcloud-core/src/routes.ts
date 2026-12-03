import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AutocompleteResultSchema = v.object({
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
})

export type AutocompleteResult = v.InferOutput<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = v.object({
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
    user: v.optional(v.object({ language: v.string(), locale: v.string(), timezone: v.string() })),
    'can-create-app-token': v.optional(v.boolean()),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.nullable(v.string()),
  thumb: v.nullable(v.string()),
  link: v.string(),
})

export type OpenGraphObject = v.InferOutput<typeof OpenGraphObjectSchema>

export const ResourceSchema = v.object({
  richObjectType: v.string(),
  richObject: v.record(v.string(), v.nullable(v.object({}))),
  openGraphObject: OpenGraphObjectSchema,
  accessible: v.boolean(),
})

export type Resource = v.InferOutput<typeof ResourceSchema>

export const CollectionSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  resources: v.array(ResourceSchema),
})

export type Collection = v.InferOutput<typeof CollectionSchema>

export const ContactsActionSchema = v.object({
  title: v.string(),
  icon: v.string(),
  hyperlink: v.string(),
  appId: v.string(),
})

export type ContactsAction = v.InferOutput<typeof ContactsActionSchema>

export const LoginFlowV2Schema = v.object({
  poll: v.object({ token: v.string(), endpoint: v.string() }),
  login: v.string(),
})

export type LoginFlowV2 = v.InferOutput<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = v.object({
  server: v.string(),
  loginName: v.string(),
  appPassword: v.string(),
})

export type LoginFlowV2Credentials = v.InferOutput<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type NavigationEntry = v.InferOutput<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type NavigationSettingsEntry = v.InferOutput<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const ProfileActionSchema = v.object({
  id: v.string(),
  icon: v.string(),
  title: v.string(),
  target: v.nullable(v.string()),
})

export type ProfileAction = v.InferOutput<typeof ProfileActionSchema>

export const ProfileFieldsSchema = v.object({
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
})

export type ProfileFields = v.InferOutput<typeof ProfileFieldsSchema>

export const ProfileDataSchema = v.intersect([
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
])

export type ProfileData = v.InferOutput<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = v.object({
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
})

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = v.object({
  richObjectType: v.string(),
  richObject: v.record(v.string(), v.nullable(v.object({}))),
  openGraphObject: OpenGraphObjectSchema,
  accessible: v.boolean(),
})

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const ReferenceProviderSchema = v.object({
  id: v.string(),
  title: v.string(),
  icon_url: v.string(),
  order: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  search_providers_ids: v.nullable(v.array(v.string())),
})

export type ReferenceProvider = v.InferOutput<typeof ReferenceProviderSchema>

export const StatusSchema = v.object({
  installed: v.boolean(),
  maintenance: v.boolean(),
  needsDbUpgrade: v.boolean(),
  version: v.string(),
  versionstring: v.string(),
  edition: v.string(),
  productname: v.string(),
  extendedSupport: v.boolean(),
})

export type Status = v.InferOutput<typeof StatusSchema>

export const TaskProcessingIOSchema = v.record(
  v.string(),
  v.union([v.number(), v.array(v.number()), v.string(), v.array(v.string())]),
)

export type TaskProcessingIO = v.InferOutput<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = v.object({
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
})

export type TaskProcessingShape = v.InferOutput<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  lastUpdated: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type TaskProcessingTask = v.InferOutput<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = v.object({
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
})

export type TaskProcessingTaskType = v.InferOutput<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = v.object({
  teamId: v.string(),
  displayName: v.string(),
  link: v.nullable(v.string()),
})

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamResourceSchema = v.object({
  id: v.string(),
  label: v.string(),
  url: v.string(),
  iconSvg: v.nullable(v.string()),
  iconURL: v.nullable(v.string()),
  iconEmoji: v.nullable(v.string()),
  provider: v.object({ id: v.string(), name: v.string(), icon: v.string() }),
})

export type TeamResource = v.InferOutput<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = v.intersect([
  TeamSchema,
  v.object({ resources: v.array(TeamResourceSchema) }),
])

export type TeamWithResources = v.InferOutput<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type TextProcessingTask = v.InferOutput<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n), v.literal(4n)]),
  ),
  userId: v.nullable(v.string()),
  appId: v.string(),
  input: v.string(),
  identifier: v.nullable(v.string()),
  numberOfImages: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type TextToImageTask = v.InferOutput<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = v.object({
  id: v.string(),
  appId: v.string(),
  name: v.string(),
  icon: v.string(),
  order: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isExternalProvider: v.boolean(),
  triggers: v.array(v.string()),
  filters: v.record(v.string(), v.string()),
  inAppSearch: v.boolean(),
})

export type UnifiedSearchProvider = v.InferOutput<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = v.object({
  thumbnailUrl: v.string(),
  title: v.string(),
  subline: v.string(),
  resourceUrl: v.string(),
  icon: v.string(),
  rounded: v.boolean(),
  attributes: v.array(v.string()),
})

export type UnifiedSearchResultEntry = v.InferOutput<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = v.object({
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
})

export type UnifiedSearchResult = v.InferOutput<typeof UnifiedSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpCoreGetapppasswordHandler = defineHandler({
  header: v.object({
    'user-agent': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apppassword: v.string() }) }),
  }),
})

export const deleteOcsV2PhpCoreApppasswordHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCoreApppasswordRotateHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apppassword: v.string() }) }),
  }),
})

export const putOcsV2PhpCoreApppasswordConfirmHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The password of the user'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        lastLogin: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    }),
  }),
})

export const getOcsV2PhpCoreGetapppasswordOnetimeHandler = defineHandler({
  header: v.object({
    'user-agent': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ apppassword: v.pipe(v.string(), v.minCodePoints(1)) }),
    }),
  }),
})

export const getOcsV2PhpCoreAutocompleteGetHandler = defineHandler({
  query: v.object({
    search: v.string(),
    itemType: v.optional(v.nullable(v.string())),
    itemId: v.optional(v.nullable(v.string())),
    sorter: v.optional(v.nullable(v.string()), null),
    'shareTypes[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
      ),
      [],
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(AutocompleteResultSchema) }),
  }),
})

export const getOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const putOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ collectionName: v.pipe(v.string(), v.description('New name')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const postOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    resourceType: v.pipe(v.string(), v.description('Name of the resource')),
    resourceId: v.pipe(v.string(), v.description('ID of the resource')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const deleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ resourceType: v.string(), resourceId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const getOcsV2PhpCollaborationResourcesCollectionsSearchFilterHandler = defineHandler({
  param: v.object({ filter: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CollectionSchema) }) }),
})

export const getOcsV2PhpCollaborationResourcesResourceTypeResourceIdHandler = defineHandler({
  param: v.object({ resourceType: v.string(), resourceId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CollectionSchema) }) }),
})

export const postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdHandler =
  defineHandler({
    param: v.object({ baseResourceType: v.string(), baseResourceId: v.string() }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({ name: v.pipe(v.string(), v.description('Name of the collection')) }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
  })

export const getOcsV2PhpHovercardV1UserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        userId: v.string(),
        displayName: v.string(),
        actions: v.array(ContactsActionSchema),
      }),
    }),
  }),
})

export const getOcsV2PhpCoreNavigationAppsHandler = defineHandler({
  query: v.object({
    absolute: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(NavigationEntrySchema) }),
  }),
})

export const getOcsV2PhpCoreNavigationSettingsHandler = defineHandler({
  query: v.object({
    absolute: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(NavigationSettingsEntrySchema) }),
  }),
})

export const getOcsV2PhpCloudCapabilitiesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        version: v.object({
          major: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          minor: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          micro: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          string: v.string(),
          edition: v.string(),
          extendedSupport: v.boolean(),
        }),
        capabilities: v.record(v.string(), v.object({})),
      }),
    }),
  }),
})

export const getOcsV2PhpProfileTargetUserIdHandler = defineHandler({
  param: v.object({ targetUserId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }),
})

export const putOcsV2PhpProfileTargetUserIdHandler = defineHandler({
  param: v.object({ targetUserId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    paramId: v.pipe(v.string(), v.description('ID of the parameter')),
    visibility: v.pipe(v.string(), v.description('New visibility')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpReferencesExtractHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    text: v.pipe(v.string(), v.description('Text to extract from')),
    resolve: v.pipe(v.optional(v.boolean(), false), v.description('Resolve the references')),
    limit: v.pipe(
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
        1n,
      ),
      v.description('Maximum amount of references to extract'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
    }),
  }),
})

export const postOcsV2PhpReferencesExtractPublicHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    text: v.pipe(v.string(), v.description('Text to extract from')),
    sharingToken: v.pipe(v.string(), v.description('Token of the public share')),
    resolve: v.pipe(v.optional(v.boolean(), false), v.description('Resolve the references')),
    limit: v.pipe(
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
        1n,
      ),
      v.description('Maximum amount of references to extract, limited to 15'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
    }),
  }),
})

export const getOcsV2PhpReferencesResolveHandler = defineHandler({
  query: v.object({ reference: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
    }),
  }),
})

export const postOcsV2PhpReferencesResolveHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    references: v.pipe(v.array(v.string()), v.description('References to resolve')),
    limit: v.pipe(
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
        1n,
      ),
      v.description('Maximum amount of references to resolve'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
    }),
  }),
})

export const getOcsV2PhpReferencesResolvePublicHandler = defineHandler({
  query: v.object({ reference: v.string(), sharingToken: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
    }),
  }),
})

export const postOcsV2PhpReferencesResolvePublicHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    references: v.pipe(v.array(v.string()), v.description('References to resolve')),
    sharingToken: v.pipe(v.string(), v.description('Token of the public share')),
    limit: v.pipe(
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
        1n,
      ),
      v.description('Maximum amount of references to resolve, limited to 15'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
    }),
  }),
})

export const getOcsV2PhpReferencesProvidersHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ReferenceProviderSchema) }),
  }),
})

export const putOcsV2PhpReferencesProviderProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    timestamp: v.pipe(
      v.optional(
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
        null,
      ),
      v.description('Timestamp of the last usage'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ success: v.boolean() }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasktypesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ types: v.record(v.string(), TaskProcessingTaskTypeSchema) }),
    }),
  }),
})

export const postOcsV2PhpTaskprocessingScheduleHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    input: v.pipe(v.record(v.string(), v.object({})), v.description("Task's input parameters")),
    type: v.pipe(v.string(), v.description('Type of the task')),
    appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
    customId: v.pipe(
      v.optional(v.string(), ''),
      v.description('An arbitrary identifier for the task'),
    ),
    webhookUri: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('URI to be requested when the task finishes'),
    ),
    webhookMethod: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
      ),
    ),
    includeWatermark: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to include a watermark in the output file or not'),
    ),
    preferStreaming: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to prefer getting a progressive output from the provider or not'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpTaskprocessingTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpTaskprocessingTasksAppAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ customId: v.optional(v.nullable(v.string()), null) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ tasks: v.array(TaskProcessingTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksHandler = defineHandler({
  query: v.object({
    taskType: v.optional(v.nullable(v.string())),
    customId: v.optional(v.nullable(v.string()), null),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ tasks: v.array(TaskProcessingTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fileId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postOcsV2PhpTaskprocessingTasksTaskIdCancelHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.pipe(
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
  }),
})

export const getOcsV2PhpTeamsTeamIdResourcesHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ resources: v.array(TeamResourceSchema) }),
    }),
  }),
})

export const getOcsV2PhpTeamsResourcesProviderIdResourceIdHandler = defineHandler({
  param: v.object({ providerId: v.string(), resourceId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ teams: v.array(TeamWithResourcesSchema) }),
    }),
  }),
})

export const getOcsV2PhpTextprocessingTasktypesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        types: v.array(v.object({ id: v.string(), name: v.string(), description: v.string() })),
      }),
    }),
  }),
})

export const postOcsV2PhpTextprocessingScheduleHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    input: v.pipe(v.string(), v.description('Input text')),
    type: v.pipe(v.string(), v.description('Type of the task')),
    appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
    identifier: v.pipe(
      v.optional(v.string(), ''),
      v.description('An arbitrary identifier for the task'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTextprocessingTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextProcessingTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpTextprocessingTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTextprocessingTasksAppAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ identifier: v.optional(v.nullable(v.string()), null) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ tasks: v.array(TextProcessingTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpText2imageIsAvailableHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ isAvailable: v.boolean() }) }),
  }),
})

export const postOcsV2PhpText2imageScheduleHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    input: v.pipe(v.string(), v.description('Input text')),
    appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
    identifier: v.pipe(
      v.optional(v.string(), ''),
      v.description('An arbitrary identifier for the task'),
    ),
    numberOfImages: v.pipe(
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
        8n,
      ),
      v.description('The number of images to generate'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextToImageTaskSchema }) }),
  }),
})

export const getOcsV2PhpText2imageTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextToImageTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpText2imageTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextToImageTaskSchema }) }),
  }),
})

export const getOcsV2PhpText2imageTaskIdImageIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpText2imageTasksAppAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ identifier: v.optional(v.nullable(v.string()), null) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ tasks: v.array(TextToImageTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpTranslationLanguagesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        languages: v.array(
          v.object({
            from: v.string(),
            fromLabel: v.string(),
            to: v.string(),
            toLabel: v.string(),
          }),
        ),
        languageDetection: v.boolean(),
      }),
    }),
  }),
})

export const postOcsV2PhpTranslationTranslateHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    text: v.pipe(v.string(), v.description('Text to be translated')),
    fromLanguage: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Language to translate from')),
    ),
    toLanguage: v.pipe(v.string(), v.description('Language to translate to')),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ text: v.string(), from: v.nullable(v.string()) }),
    }),
  }),
})

export const getOcsV2PhpSearchProvidersHandler = defineHandler({
  query: v.object({ from: v.optional(v.string(), '') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(UnifiedSearchProviderSchema) }),
  }),
})

export const getOcsV2PhpSearchProvidersProviderIdSearchHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  query: v.object({
    term: v.optional(v.string(), ''),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    cursor: v.optional(
      v.nullable(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      ),
      null,
    ),
    from: v.optional(v.string(), ''),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }),
})

export const getOcsV2PhpTaskprocessingTasksConsumerTasktypesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ types: v.record(v.string(), TaskProcessingTaskTypeSchema) }),
    }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksConsumerScheduleHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    input: v.pipe(v.record(v.string(), v.object({})), v.description("Task's input parameters")),
    type: v.pipe(v.string(), v.description('Type of the task')),
    appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
    customId: v.pipe(
      v.optional(v.string(), ''),
      v.description('An arbitrary identifier for the task'),
    ),
    webhookUri: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('URI to be requested when the task finishes'),
    ),
    webhookMethod: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
      ),
    ),
    includeWatermark: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to include a watermark in the output file or not'),
    ),
    preferStreaming: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to prefer getting a progressive output from the provider or not'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fileId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdFileHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        fileId: v.pipe(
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
    }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdProgressHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ progress: v.pipe(v.number(), v.description('The progress')) }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdResultHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    output: v.pipe(
      v.optional(v.nullable(v.record(v.string(), v.object({}))), null),
      v.description('The resulting task output, files are represented by their IDs'),
    ),
    errorMessage: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('An error message if the task failed'),
    ),
    userFacingErrorMessage: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('An error message that will be shown to the user'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    output: v.pipe(
      v.record(v.string(), v.object({})),
      v.description('The intermediate task output, files are represented by their IDs'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelHandler = defineHandler({
  param: v.object({
    taskId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksProviderNextHandler = defineHandler({
  query: v.object({
    'providerIds[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'taskTypeIds[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ task: TaskProcessingTaskSchema, provider: v.object({ name: v.string() }) }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksProviderNextBatchHandler = defineHandler({
  query: v.object({
    'providerIds[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'taskTypeIds[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    numberOfTasks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '1',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        tasks: v.array(v.object({ task: TaskProcessingTaskSchema, provider: v.string() })),
        has_more: v.boolean(),
      }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingQueueStatsHandler = defineHandler({
  query: v.object({
    'taskTypeIds[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        scheduled_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        running_count: v.pipe(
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
    }),
  }),
})

export const getOcsV2PhpTwofactorStateHandler = defineHandler({
  query: v.object({ user: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }),
  }),
})

export const postOcsV2PhpTwofactorEnableHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    user: v.pipe(v.string(), v.description('system user identifier')),
    providers: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('collection of TFA provider ids'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }),
  }),
})

export const postOcsV2PhpTwofactorDisableHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    user: v.pipe(v.string(), v.description('system user identifier')),
    providers: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('collection of TFA provider ids'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }),
  }),
})

export const getIndexPhpAvatarUserIdSizeDarkHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.minCodePoints(1)),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({
    guestFallback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    v: v.optional(v.string(), ''),
  }),
})

export const getIndexPhpAvatarUserIdSizeHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.minCodePoints(1)),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({
    guestFallback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    v: v.optional(v.string(), ''),
  }),
})

export const getIndexPhpCsrftokenHandler = defineHandler({
  response: v.object({ token: v.string() }),
})

export const postIndexPhpLoginV2PollHandler = defineHandler({
  json: v.object({ token: v.pipe(v.string(), v.description('Token of the flow')) }),
  response: LoginFlowV2CredentialsSchema,
})

export const postIndexPhpLoginV2Handler = defineHandler({
  header: v.partial(v.object({ 'user-agent': v.string() })),
  response: LoginFlowV2Schema,
})

export const getIndexPhpAvatarGuestGuestNameSizeHandler = defineHandler({
  param: v.object({
    guestName: v.string(),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({
    darkTheme: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      'false',
    ),
  }),
})

export const getIndexPhpAvatarGuestGuestNameSizeDarkHandler = defineHandler({
  param: v.object({
    guestName: v.string(),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
})

export const postIndexPhpLoginConfirmHandler = defineHandler({
  json: v.object({ password: v.pipe(v.string(), v.description('The password of the user')) }),
  response: v.object({
    lastLogin: v.pipe(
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
})

export const getIndexPhpOcmProviderHandler = defineHandler({
  response: v.object({
    enabled: v.boolean(),
    apiVersion: v.string(),
    endPoint: v.string(),
    resourceTypes: v.array(
      v.object({
        name: v.string(),
        shareTypes: v.array(v.string()),
        protocols: v.object({ webdav: v.string() }),
      }),
    ),
  }),
})

export const getIndexPhpCorePreviewPngHandler = defineHandler({
  query: v.object({
    file: v.optional(v.string(), ''),
    x: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-1n),
      ),
      '32',
    ),
    y: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-1n),
      ),
      '32',
    ),
    a: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    forceIcon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    mode: v.optional(v.picklist(['fill', 'cover']), 'fill'),
    mimeFallback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getIndexPhpCorePreviewHandler = defineHandler({
  query: v.object({
    fileId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
    x: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-1n),
      ),
      '32',
    ),
    y: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-1n),
      ),
      '32',
    ),
    a: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    forceIcon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    mode: v.optional(v.picklist(['fill', 'cover']), 'fill'),
    mimeFallback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getIndexPhpCoreMimeiconHandler = defineHandler({
  query: v.object({ mime: v.optional(v.string(), 'application/octet-stream') }),
})

export const getIndexPhpCoreReferencesPreviewReferenceIdHandler = defineHandler({
  param: v.object({ referenceId: v.string() }),
})

export const postIndexPhpCoreWipeCheckHandler = defineHandler({
  json: v.object({ token: v.pipe(v.string(), v.description('App password')) }),
  response: v.object({ wipe: v.boolean() }),
})

export const postIndexPhpCoreWipeSuccessHandler = defineHandler({
  json: v.object({ token: v.pipe(v.string(), v.description('App password')) }),
  response: v.any(),
})

export const getStatusPhpHandler = defineHandler({ response: StatusSchema })
