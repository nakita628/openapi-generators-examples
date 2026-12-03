import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AutocompleteResultSchema = z.object({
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

export type AutocompleteResult = z.infer<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = z.object({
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

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  thumb: z.string().nullable(),
  link: z.string(),
})

export type OpenGraphObject = z.infer<typeof OpenGraphObjectSchema>

export const ResourceSchema = z.object({
  richObjectType: z.string(),
  richObject: z.record(z.string(), z.object({}).nullable()),
  openGraphObject: OpenGraphObjectSchema,
  accessible: z.boolean(),
})

export type Resource = z.infer<typeof ResourceSchema>

export const CollectionSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  resources: z.array(ResourceSchema),
})

export type Collection = z.infer<typeof CollectionSchema>

export const ContactsActionSchema = z.object({
  title: z.string(),
  icon: z.string(),
  hyperlink: z.string(),
  appId: z.string(),
})

export type ContactsAction = z.infer<typeof ContactsActionSchema>

export const LoginFlowV2Schema = z.object({
  poll: z.object({ token: z.string(), endpoint: z.string() }),
  login: z.string(),
})

export type LoginFlowV2 = z.infer<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = z.object({
  server: z.string(),
  loginName: z.string(),
  appPassword: z.string(),
})

export type LoginFlowV2Credentials = z.infer<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = z.object({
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

export type NavigationEntry = z.infer<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = z.object({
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

export type NavigationSettingsEntry = z.infer<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const ProfileActionSchema = z.object({
  id: z.string(),
  icon: z.string(),
  title: z.string(),
  target: z.string().nullable(),
})

export type ProfileAction = z.infer<typeof ProfileActionSchema>

export const ProfileFieldsSchema = z.object({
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

export type ProfileFields = z.infer<typeof ProfileFieldsSchema>

export const ProfileDataSchema = z.intersection(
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

export type ProfileData = z.infer<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = z.object({
  bruteforce: z.object({
    delay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    'allow-listed': z.boolean(),
  }),
})

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = z.object({
  richObjectType: z.string(),
  richObject: z.record(z.string(), z.object({}).nullable()),
  openGraphObject: OpenGraphObjectSchema,
  accessible: z.boolean(),
})

export type Reference = z.infer<typeof ReferenceSchema>

export const ReferenceProviderSchema = z.object({
  id: z.string(),
  title: z.string(),
  icon_url: z.string(),
  order: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  search_providers_ids: z.array(z.string()).nullable(),
})

export type ReferenceProvider = z.infer<typeof ReferenceProviderSchema>

export const StatusSchema = z.object({
  installed: z.boolean(),
  maintenance: z.boolean(),
  needsDbUpgrade: z.boolean(),
  version: z.string(),
  versionstring: z.string(),
  edition: z.string(),
  productname: z.string(),
  extendedSupport: z.boolean(),
})

export type Status = z.infer<typeof StatusSchema>

export const TaskProcessingIOSchema = z.record(
  z.string(),
  z.union([z.number(), z.array(z.number()), z.string(), z.array(z.string())]),
)

export type TaskProcessingIO = z.infer<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = z.object({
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

export type TaskProcessingShape = z.infer<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = z.object({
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

export type TaskProcessingTask = z.infer<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = z.object({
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

export type TaskProcessingTaskType = z.infer<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = z.object({
  teamId: z.string(),
  displayName: z.string(),
  link: z.string().nullable(),
})

export type Team = z.infer<typeof TeamSchema>

export const TeamResourceSchema = z.object({
  id: z.string(),
  label: z.string(),
  url: z.string(),
  iconSvg: z.string().nullable(),
  iconURL: z.string().nullable(),
  iconEmoji: z.string().nullable(),
  provider: z.object({ id: z.string(), name: z.string(), icon: z.string() }),
})

export type TeamResource = z.infer<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = z.intersection(
  TeamSchema,
  z.object({ resources: z.array(TeamResourceSchema) }),
)

export type TeamWithResources = z.infer<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = z.object({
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

export type TextProcessingTask = z.infer<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = z.object({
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

export type TextToImageTask = z.infer<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = z.object({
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

export type UnifiedSearchProvider = z.infer<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = z.object({
  thumbnailUrl: z.string(),
  title: z.string(),
  subline: z.string(),
  resourceUrl: z.string(),
  icon: z.string(),
  rounded: z.boolean(),
  attributes: z.array(z.string()),
})

export type UnifiedSearchResultEntry = z.infer<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = z.object({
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

export type UnifiedSearchResult = z.infer<typeof UnifiedSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpCoreGetapppasswordHandler = defineHandler({
  header: z.object({
    'user-agent': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string() }) }),
  }),
})

export const deleteOcsV2PhpCoreApppasswordHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCoreApppasswordRotateHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string() }) }),
  }),
})

export const putOcsV2PhpCoreApppasswordConfirmHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ password: z.string().min(1).meta({ description: 'The password of the user' }) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        lastLogin: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    }),
  }),
})

export const getOcsV2PhpCoreGetapppasswordOnetimeHandler = defineHandler({
  header: z.object({
    'user-agent': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string().min(1) }) }),
  }),
})

export const getOcsV2PhpCoreAutocompleteGetHandler = defineHandler({
  query: z.object({
    search: z.string(),
    itemType: z.string().nullable().exactOptional(),
    itemId: z.string().nullable().exactOptional(),
    sorter: z.string().nullable().default(null).exactOptional(),
    'shareTypes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64().min(0n))),
      )
      .default([])
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(AutocompleteResultSchema) }),
  }),
})

export const getOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const putOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ collectionName: z.string().meta({ description: 'New name' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const postOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    resourceType: z.string().meta({ description: 'Name of the resource' }),
    resourceId: z.string().meta({ description: 'ID of the resource' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const deleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ resourceType: z.string(), resourceId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
})

export const getOcsV2PhpCollaborationResourcesCollectionsSearchFilterHandler = defineHandler({
  param: z.object({ filter: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }) }),
})

export const getOcsV2PhpCollaborationResourcesResourceTypeResourceIdHandler = defineHandler({
  param: z.object({ resourceType: z.string(), resourceId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }) }),
})

export const postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdHandler =
  defineHandler({
    param: z.object({ baseResourceType: z.string(), baseResourceId: z.string() }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({ name: z.string().meta({ description: 'Name of the collection' }) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
  })

export const getOcsV2PhpHovercardV1UserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        userId: z.string(),
        displayName: z.string(),
        actions: z.array(ContactsActionSchema),
      }),
    }),
  }),
})

export const getOcsV2PhpCoreNavigationAppsHandler = defineHandler({
  query: z.object({ absolute: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationEntrySchema) }),
  }),
})

export const getOcsV2PhpCoreNavigationSettingsHandler = defineHandler({
  query: z.object({ absolute: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationSettingsEntrySchema) }),
  }),
})

export const getOcsV2PhpCloudCapabilitiesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        version: z.object({
          major: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          minor: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          micro: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          string: z.string(),
          edition: z.string(),
          extendedSupport: z.boolean(),
        }),
        capabilities: z.record(z.string(), z.object({})),
      }),
    }),
  }),
})

export const getOcsV2PhpProfileTargetUserIdHandler = defineHandler({
  param: z.object({ targetUserId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }),
})

export const putOcsV2PhpProfileTargetUserIdHandler = defineHandler({
  param: z.object({ targetUserId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    paramId: z.string().meta({ description: 'ID of the parameter' }),
    visibility: z.string().meta({ description: 'New visibility' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpReferencesExtractHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    text: z.string().meta({ description: 'Text to extract from' }),
    resolve: z
      .boolean()
      .default(false)
      .meta({ description: 'Resolve the references' })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(1n)
      .meta({ description: 'Maximum amount of references to extract' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
    }),
  }),
})

export const postOcsV2PhpReferencesExtractPublicHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    text: z.string().meta({ description: 'Text to extract from' }),
    sharingToken: z.string().meta({ description: 'Token of the public share' }),
    resolve: z
      .boolean()
      .default(false)
      .meta({ description: 'Resolve the references' })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(1n)
      .meta({ description: 'Maximum amount of references to extract, limited to 15' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
    }),
  }),
})

export const getOcsV2PhpReferencesResolveHandler = defineHandler({
  query: z.object({ reference: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
    }),
  }),
})

export const postOcsV2PhpReferencesResolveHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    references: z.array(z.string()).meta({ description: 'References to resolve' }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(1n)
      .meta({ description: 'Maximum amount of references to resolve' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
    }),
  }),
})

export const getOcsV2PhpReferencesResolvePublicHandler = defineHandler({
  query: z.object({ reference: z.string(), sharingToken: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
    }),
  }),
})

export const postOcsV2PhpReferencesResolvePublicHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    references: z.array(z.string()).meta({ description: 'References to resolve' }),
    sharingToken: z.string().meta({ description: 'Token of the public share' }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(1n)
      .meta({ description: 'Maximum amount of references to resolve, limited to 15' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
    }),
  }),
})

export const getOcsV2PhpReferencesProvidersHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ReferenceProviderSchema) }),
  }),
})

export const putOcsV2PhpReferencesProviderProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({ description: 'Timestamp of the last usage' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ success: z.boolean() }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasktypesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
    }),
  }),
})

export const postOcsV2PhpTaskprocessingScheduleHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
    type: z.string().meta({ description: 'Type of the task' }),
    appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
    customId: z
      .string()
      .default('')
      .meta({ description: 'An arbitrary identifier for the task' })
      .exactOptional(),
    webhookUri: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'URI to be requested when the task finishes' })
      .exactOptional(),
    webhookMethod: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
      })
      .exactOptional(),
    includeWatermark: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to include a watermark in the output file or not' })
      .exactOptional(),
    preferStreaming: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether to prefer getting a progressive output from the provider or not',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpTaskprocessingTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpTaskprocessingTasksAppAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ customId: z.string().nullable().default(null).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksHandler = defineHandler({
  query: z.object({
    taskType: z.string().nullable().exactOptional(),
    customId: z.string().nullable().default(null).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdHandler = defineHandler({
  param: z.object({
    taskId: z.coerce.bigint().pipe(z.int64()),
    fileId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const postOcsV2PhpTaskprocessingTasksTaskIdCancelHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  }),
})

export const getOcsV2PhpTeamsTeamIdResourcesHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ resources: z.array(TeamResourceSchema) }),
    }),
  }),
})

export const getOcsV2PhpTeamsResourcesProviderIdResourceIdHandler = defineHandler({
  param: z.object({ providerId: z.string(), resourceId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ teams: z.array(TeamWithResourcesSchema) }),
    }),
  }),
})

export const getOcsV2PhpTextprocessingTasktypesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        types: z.array(z.object({ id: z.string(), name: z.string(), description: z.string() })),
      }),
    }),
  }),
})

export const postOcsV2PhpTextprocessingScheduleHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    input: z.string().meta({ description: 'Input text' }),
    type: z.string().meta({ description: 'Type of the task' }),
    appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
    identifier: z
      .string()
      .default('')
      .meta({ description: 'An arbitrary identifier for the task' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTextprocessingTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpTextprocessingTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTextprocessingTasksAppAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ identifier: z.string().nullable().default(null).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ tasks: z.array(TextProcessingTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpText2imageIsAvailableHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ isAvailable: z.boolean() }) }),
  }),
})

export const postOcsV2PhpText2imageScheduleHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    input: z.string().meta({ description: 'Input text' }),
    appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
    identifier: z
      .string()
      .default('')
      .meta({ description: 'An arbitrary identifier for the task' })
      .exactOptional(),
    numberOfImages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(8n)
      .meta({ description: 'The number of images to generate' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
  }),
})

export const getOcsV2PhpText2imageTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpText2imageTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
  }),
})

export const getOcsV2PhpText2imageTaskIdImageIndexHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const getOcsV2PhpText2imageTasksAppAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ identifier: z.string().nullable().default(null).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ tasks: z.array(TextToImageTaskSchema) }),
    }),
  }),
})

export const getOcsV2PhpTranslationLanguagesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        languages: z.array(
          z.object({
            from: z.string(),
            fromLabel: z.string(),
            to: z.string(),
            toLabel: z.string(),
          }),
        ),
        languageDetection: z.boolean(),
      }),
    }),
  }),
})

export const postOcsV2PhpTranslationTranslateHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    text: z.string().meta({ description: 'Text to be translated' }),
    fromLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Language to translate from' })
      .exactOptional(),
    toLanguage: z.string().meta({ description: 'Language to translate to' }),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ text: z.string(), from: z.string().nullable() }),
    }),
  }),
})

export const getOcsV2PhpSearchProvidersHandler = defineHandler({
  query: z.object({ from: z.string().default('').exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(UnifiedSearchProviderSchema) }),
  }),
})

export const getOcsV2PhpSearchProvidersProviderIdSearchHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  query: z.object({
    term: z.string().default('').exactOptional(),
    sortOrder: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    cursor: z
      .union([z.coerce.bigint().pipe(z.int64()), z.string()])
      .nullable()
      .default(null)
      .exactOptional(),
    from: z.string().default('').exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }),
})

export const getOcsV2PhpTaskprocessingTasksConsumerTasktypesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
    }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksConsumerScheduleHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
    type: z.string().meta({ description: 'Type of the task' }),
    appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
    customId: z
      .string()
      .default('')
      .meta({ description: 'An arbitrary identifier for the task' })
      .exactOptional(),
    webhookUri: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'URI to be requested when the task finishes' })
      .exactOptional(),
    webhookMethod: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
      })
      .exactOptional(),
    includeWatermark: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to include a watermark in the output file or not' })
      .exactOptional(),
    preferStreaming: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether to prefer getting a progressive output from the provider or not',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const deleteOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdHandler = defineHandler({
  param: z.object({
    taskId: z.coerce.bigint().pipe(z.int64()),
    fileId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdFileHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdProgressHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ progress: z.number().meta({ description: 'The progress' }) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdResultHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    output: z
      .record(z.string(), z.object({}))
      .nullable()
      .default(null)
      .meta({ description: 'The resulting task output, files are represented by their IDs' })
      .exactOptional(),
    errorMessage: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'An error message if the task failed' })
      .exactOptional(),
    userFacingErrorMessage: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'An error message that will be shown to the user' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    output: z
      .record(z.string(), z.object({}))
      .meta({ description: 'The intermediate task output, files are represented by their IDs' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelHandler = defineHandler({
  param: z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksProviderNextHandler = defineHandler({
  query: z.object({
    'providerIds[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'taskTypeIds[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ task: TaskProcessingTaskSchema, provider: z.object({ name: z.string() }) }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingTasksProviderNextBatchHandler = defineHandler({
  query: z.object({
    'providerIds[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'taskTypeIds[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    numberOfTasks: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        tasks: z.array(z.object({ task: TaskProcessingTaskSchema, provider: z.string() })),
        has_more: z.boolean(),
      }),
    }),
  }),
})

export const getOcsV2PhpTaskprocessingQueueStatsHandler = defineHandler({
  query: z.object({
    'taskTypeIds[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        scheduled_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        running_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    }),
  }),
})

export const getOcsV2PhpTwofactorStateHandler = defineHandler({
  query: z.object({ user: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }),
  }),
})

export const postOcsV2PhpTwofactorEnableHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    user: z.string().meta({ description: 'system user identifier' }),
    providers: z
      .array(z.string())
      .default([])
      .meta({ description: 'collection of TFA provider ids' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }),
  }),
})

export const postOcsV2PhpTwofactorDisableHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    user: z.string().meta({ description: 'system user identifier' }),
    providers: z
      .array(z.string())
      .default([])
      .meta({ description: 'collection of TFA provider ids' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }),
  }),
})

export const getIndexPhpAvatarUserIdSizeDarkHandler = defineHandler({
  param: z.object({
    userId: z.string().min(1),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({
    guestFallback: z.stringbool().default(false).exactOptional(),
    v: z.string().default('').exactOptional(),
  }),
})

export const getIndexPhpAvatarUserIdSizeHandler = defineHandler({
  param: z.object({
    userId: z.string().min(1),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({
    guestFallback: z.stringbool().default(false).exactOptional(),
    v: z.string().default('').exactOptional(),
  }),
})

export const getIndexPhpCsrftokenHandler = defineHandler({
  response: z.object({ token: z.string() }),
})

export const postIndexPhpLoginV2PollHandler = defineHandler({
  json: z.object({ token: z.string().meta({ description: 'Token of the flow' }) }),
  response: LoginFlowV2CredentialsSchema,
})

export const postIndexPhpLoginV2Handler = defineHandler({
  header: z.object({ 'user-agent': z.string().exactOptional() }),
  response: LoginFlowV2Schema,
})

export const getIndexPhpAvatarGuestGuestNameSizeHandler = defineHandler({
  param: z.object({
    guestName: z.string(),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({
    darkTheme: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(false))
      .exactOptional(),
  }),
})

export const getIndexPhpAvatarGuestGuestNameSizeDarkHandler = defineHandler({
  param: z.object({
    guestName: z.string(),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
})

export const postIndexPhpLoginConfirmHandler = defineHandler({
  json: z.object({ password: z.string().meta({ description: 'The password of the user' }) }),
  response: z.object({
    lastLogin: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
})

export const getIndexPhpOcmProviderHandler = defineHandler({
  response: z.object({
    enabled: z.boolean(),
    apiVersion: z.string(),
    endPoint: z.string(),
    resourceTypes: z.array(
      z.object({
        name: z.string(),
        shareTypes: z.array(z.string()),
        protocols: z.object({ webdav: z.string() }),
      }),
    ),
  }),
})

export const getIndexPhpCorePreviewPngHandler = defineHandler({
  query: z.object({
    file: z.string().default('').exactOptional(),
    x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
    y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
    a: z.stringbool().default(false).exactOptional(),
    forceIcon: z.stringbool().default(true).exactOptional(),
    mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
    mimeFallback: z.stringbool().default(false).exactOptional(),
  }),
})

export const getIndexPhpCorePreviewHandler = defineHandler({
  query: z.object({
    fileId: z.coerce.bigint().pipe(z.int64().min(1n)),
    x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
    y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
    a: z.stringbool().default(false).exactOptional(),
    forceIcon: z.stringbool().default(true).exactOptional(),
    mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
    mimeFallback: z.stringbool().default(false).exactOptional(),
  }),
})

export const getIndexPhpCoreMimeiconHandler = defineHandler({
  query: z.object({ mime: z.string().default('application/octet-stream').exactOptional() }),
})

export const getIndexPhpCoreReferencesPreviewReferenceIdHandler = defineHandler({
  param: z.object({ referenceId: z.string() }),
})

export const postIndexPhpCoreWipeCheckHandler = defineHandler({
  json: z.object({ token: z.string().meta({ description: 'App password' }) }),
  response: z.object({ wipe: z.boolean() }),
})

export const postIndexPhpCoreWipeSuccessHandler = defineHandler({
  json: z.object({ token: z.string().meta({ description: 'App password' }) }),
  response: z.any(),
})

export const getStatusPhpHandler = defineHandler({ response: StatusSchema })
