import { Type, type Static } from 'typebox'

export const AutocompleteResultSchema = Type.Object(
  {
    id: Type.String(),
    label: Type.String(),
    icon: Type.String(),
    source: Type.String(),
    status: Type.Union([
      Type.Object({
        status: Type.String(),
        message: Type.Union([Type.String(), Type.Null()]),
        icon: Type.Union([Type.String(), Type.Null()]),
        clearAt: Type.Union([Type.Integer(), Type.Null()]),
      }),
      Type.String(),
    ]),
    subline: Type.String(),
    shareWithDisplayNameUnique: Type.String(),
  },
  { ref: 'AutocompleteResult' },
)

export type AutocompleteResult = Static<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = Type.Object(
  {
    core: Type.Object({
      pollinterval: Type.Integer(),
      'webdav-root': Type.String(),
      'reference-api': Type.Boolean(),
      'reference-regex': Type.String(),
      'mod-rewrite-working': Type.Boolean(),
      previews: Type.Object({
        enabled_providers: Type.Array(Type.String()),
        max_width: Type.Integer(),
        max_height: Type.Integer(),
      }),
      user: Type.Optional(
        Type.Object({ language: Type.String(), locale: Type.String(), timezone: Type.String() }),
      ),
      'can-create-app-token': Type.Optional(Type.Boolean()),
    }),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    thumb: Type.Union([Type.String(), Type.Null()]),
    link: Type.String(),
  },
  { ref: 'OpenGraphObject' },
)

export type OpenGraphObject = Static<typeof OpenGraphObjectSchema>

export const ResourceSchema = Type.Object(
  {
    richObjectType: Type.String(),
    richObject: Type.Record(Type.String(), Type.Union([Type.Object({}), Type.Null()])),
    openGraphObject: OpenGraphObjectSchema,
    accessible: Type.Boolean(),
  },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const CollectionSchema = Type.Object(
  { id: Type.Integer(), name: Type.String(), resources: Type.Array(ResourceSchema) },
  { ref: 'Collection' },
)

export type Collection = Static<typeof CollectionSchema>

export const ContactsActionSchema = Type.Object(
  { title: Type.String(), icon: Type.String(), hyperlink: Type.String(), appId: Type.String() },
  { ref: 'ContactsAction' },
)

export type ContactsAction = Static<typeof ContactsActionSchema>

export const LoginFlowV2Schema = Type.Object(
  { poll: Type.Object({ token: Type.String(), endpoint: Type.String() }), login: Type.String() },
  { ref: 'LoginFlowV2' },
)

export type LoginFlowV2 = Static<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = Type.Object(
  { server: Type.String(), loginName: Type.String(), appPassword: Type.String() },
  { ref: 'LoginFlowV2Credentials' },
)

export type LoginFlowV2Credentials = Static<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = Type.Object(
  {
    id: Type.String(),
    order: Type.Optional(Type.Integer()),
    href: Type.String(),
    icon: Type.String(),
    type: Type.Literal('link'),
    name: Type.String(),
    app: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    active: Type.Boolean(),
    classes: Type.String(),
    unread: Type.Integer(),
  },
  { ref: 'NavigationEntry' },
)

export type NavigationEntry = Static<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = Type.Object(
  {
    id: Type.String(),
    order: Type.Optional(Type.Integer()),
    href: Type.String(),
    icon: Type.String(),
    type: Type.Literal('settings'),
    name: Type.String(),
    app: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    active: Type.Boolean(),
    classes: Type.String(),
    unread: Type.Integer(),
  },
  { ref: 'NavigationSettingsEntry' },
)

export type NavigationSettingsEntry = Static<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const ProfileActionSchema = Type.Object(
  {
    id: Type.String(),
    icon: Type.String(),
    title: Type.String(),
    target: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ProfileAction' },
)

export type ProfileAction = Static<typeof ProfileActionSchema>

export const ProfileFieldsSchema = Type.Object(
  {
    userId: Type.String(),
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    biography: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    headline: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isUserAvatarVisible: Type.Optional(Type.Boolean()),
    organisation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pronouns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    actions: Type.Array(ProfileActionSchema),
  },
  { ref: 'ProfileFields' },
)

export type ProfileFields = Static<typeof ProfileFieldsSchema>

export const ProfileDataSchema = Type.Intersect(
  [
    ProfileFieldsSchema,
    Type.Object({
      timezone: Type.String({
        description: 'Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah',
      }),
      timezoneOffset: Type.Integer({
        description: 'Offset in seconds, negative when behind UTC, positive otherwise',
      }),
    }),
  ],
  { ref: 'ProfileData' },
)

export type ProfileData = Static<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = Type.Object(
  { bruteforce: Type.Object({ delay: Type.Integer(), 'allow-listed': Type.Boolean() }) },
  { ref: 'PublicCapabilities' },
)

export type PublicCapabilities = Static<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = Type.Object(
  {
    richObjectType: Type.String(),
    richObject: Type.Record(Type.String(), Type.Union([Type.Object({}), Type.Null()])),
    openGraphObject: OpenGraphObjectSchema,
    accessible: Type.Boolean(),
  },
  { ref: 'Reference' },
)

export type Reference = Static<typeof ReferenceSchema>

export const ReferenceProviderSchema = Type.Object(
  {
    id: Type.String(),
    title: Type.String(),
    icon_url: Type.String(),
    order: Type.Integer(),
    search_providers_ids: Type.Union([Type.Array(Type.String()), Type.Null()]),
  },
  { ref: 'ReferenceProvider' },
)

export type ReferenceProvider = Static<typeof ReferenceProviderSchema>

export const StatusSchema = Type.Object(
  {
    installed: Type.Boolean(),
    maintenance: Type.Boolean(),
    needsDbUpgrade: Type.Boolean(),
    version: Type.String(),
    versionstring: Type.String(),
    edition: Type.String(),
    productname: Type.String(),
    extendedSupport: Type.Boolean(),
  },
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const TaskProcessingIOSchema = Type.Record(
  Type.String(),
  Type.Union([Type.Number(), Type.Array(Type.Number()), Type.String(), Type.Array(Type.String())]),
  { ref: 'TaskProcessingIO' },
)

export type TaskProcessingIO = Static<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.String(),
    type: Type.Union([
      Type.Literal('Number'),
      Type.Literal('Text'),
      Type.Literal('Audio'),
      Type.Literal('Image'),
      Type.Literal('Video'),
      Type.Literal('File'),
      Type.Literal('Enum'),
      Type.Literal('ListOfNumbers'),
      Type.Literal('ListOfTexts'),
      Type.Literal('ListOfImages'),
      Type.Literal('ListOfAudios'),
      Type.Literal('ListOfVideos'),
      Type.Literal('ListOfFiles'),
    ]),
  },
  { ref: 'TaskProcessingShape' },
)

export type TaskProcessingShape = Static<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = Type.Object(
  {
    id: Type.Integer(),
    lastUpdated: Type.Integer(),
    type: Type.String(),
    status: Type.Union([
      Type.Literal('STATUS_CANCELLED'),
      Type.Literal('STATUS_FAILED'),
      Type.Literal('STATUS_SUCCESSFUL'),
      Type.Literal('STATUS_RUNNING'),
      Type.Literal('STATUS_SCHEDULED'),
      Type.Literal('STATUS_UNKNOWN'),
    ]),
    userId: Type.Union([Type.String(), Type.Null()]),
    appId: Type.String(),
    input: TaskProcessingIOSchema,
    output: Type.Union([TaskProcessingIOSchema, Type.Null()]),
    customId: Type.Union([Type.String(), Type.Null()]),
    completionExpectedAt: Type.Union([Type.Integer(), Type.Null()]),
    progress: Type.Union([Type.Number(), Type.Null()]),
    scheduledAt: Type.Union([Type.Integer(), Type.Null()]),
    startedAt: Type.Union([Type.Integer(), Type.Null()]),
    endedAt: Type.Union([Type.Integer(), Type.Null()]),
    allowCleanup: Type.Boolean(),
    includeWatermark: Type.Boolean(),
    userFacingErrorMessage: Type.Union([Type.String(), Type.Null()]),
    preferStreaming: Type.Boolean(),
  },
  { ref: 'TaskProcessingTask' },
)

export type TaskProcessingTask = Static<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.String(),
    inputShape: Type.Record(Type.String(), TaskProcessingShapeSchema),
    inputShapeEnumValues: Type.Record(
      Type.String(),
      Type.Array(Type.Object({ name: Type.String(), value: Type.String() })),
    ),
    inputShapeDefaults: Type.Record(Type.String(), Type.Union([Type.Number(), Type.String()])),
    optionalInputShape: Type.Record(Type.String(), TaskProcessingShapeSchema),
    optionalInputShapeEnumValues: Type.Record(
      Type.String(),
      Type.Array(Type.Object({ name: Type.String(), value: Type.String() })),
    ),
    optionalInputShapeDefaults: Type.Record(
      Type.String(),
      Type.Union([Type.Number(), Type.String()]),
    ),
    outputShape: Type.Record(Type.String(), TaskProcessingShapeSchema),
    outputShapeEnumValues: Type.Record(
      Type.String(),
      Type.Array(Type.Object({ name: Type.String(), value: Type.String() })),
    ),
    optionalOutputShape: Type.Record(Type.String(), TaskProcessingShapeSchema),
    optionalOutputShapeEnumValues: Type.Record(
      Type.String(),
      Type.Array(Type.Object({ name: Type.String(), value: Type.String() })),
    ),
  },
  { ref: 'TaskProcessingTaskType' },
)

export type TaskProcessingTaskType = Static<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = Type.Object(
  {
    teamId: Type.String(),
    displayName: Type.String(),
    link: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const TeamResourceSchema = Type.Object(
  {
    id: Type.String(),
    label: Type.String(),
    url: Type.String(),
    iconSvg: Type.Union([Type.String(), Type.Null()]),
    iconURL: Type.Union([Type.String(), Type.Null()]),
    iconEmoji: Type.Union([Type.String(), Type.Null()]),
    provider: Type.Object({ id: Type.String(), name: Type.String(), icon: Type.String() }),
  },
  { ref: 'TeamResource' },
)

export type TeamResource = Static<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = Type.Intersect(
  [TeamSchema, Type.Object({ resources: Type.Array(TeamResourceSchema) })],
  { ref: 'TeamWithResources' },
)

export type TeamWithResources = Static<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = Type.Object(
  {
    id: Type.Union([Type.Integer(), Type.Null()]),
    type: Type.String(),
    status: Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(2),
      Type.Literal(3),
      Type.Literal(4),
    ]),
    userId: Type.Union([Type.String(), Type.Null()]),
    appId: Type.String(),
    input: Type.String(),
    output: Type.Union([Type.String(), Type.Null()]),
    identifier: Type.String(),
    completionExpectedAt: Type.Union([Type.Integer(), Type.Null()]),
  },
  { ref: 'TextProcessingTask' },
)

export type TextProcessingTask = Static<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = Type.Object(
  {
    id: Type.Union([Type.Integer(), Type.Null()]),
    status: Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(2),
      Type.Literal(3),
      Type.Literal(4),
    ]),
    userId: Type.Union([Type.String(), Type.Null()]),
    appId: Type.String(),
    input: Type.String(),
    identifier: Type.Union([Type.String(), Type.Null()]),
    numberOfImages: Type.Integer(),
    completionExpectedAt: Type.Union([Type.Integer(), Type.Null()]),
  },
  { ref: 'TextToImageTask' },
)

export type TextToImageTask = Static<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = Type.Object(
  {
    id: Type.String(),
    appId: Type.String(),
    name: Type.String(),
    icon: Type.String(),
    order: Type.Integer(),
    isExternalProvider: Type.Boolean(),
    triggers: Type.Array(Type.String()),
    filters: Type.Record(Type.String(), Type.String()),
    inAppSearch: Type.Boolean(),
  },
  { ref: 'UnifiedSearchProvider' },
)

export type UnifiedSearchProvider = Static<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = Type.Object(
  {
    thumbnailUrl: Type.String(),
    title: Type.String(),
    subline: Type.String(),
    resourceUrl: Type.String(),
    icon: Type.String(),
    rounded: Type.Boolean(),
    attributes: Type.Array(Type.String()),
  },
  { ref: 'UnifiedSearchResultEntry' },
)

export type UnifiedSearchResultEntry = Static<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = Type.Object(
  {
    name: Type.String(),
    isPaginated: Type.Boolean(),
    entries: Type.Array(UnifiedSearchResultEntrySchema),
    cursor: Type.Union([Type.Union([Type.Integer(), Type.String()]), Type.Null()]),
  },
  { ref: 'UnifiedSearchResult' },
)

export type UnifiedSearchResult = Static<typeof UnifiedSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
