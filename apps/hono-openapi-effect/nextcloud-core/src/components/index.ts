import { Effect, Schema, SchemaTransformation } from 'effect'

export const AutocompleteResultSchema = Schema.Struct({
  id: Schema.String,
  label: Schema.String,
  icon: Schema.String,
  source: Schema.String,
  status: Schema.Union([
    Schema.Struct({
      status: Schema.String,
      message: Schema.NullOr(Schema.String),
      icon: Schema.NullOr(Schema.String),
      clearAt: Schema.NullOr(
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
    }),
    Schema.String,
  ]),
  subline: Schema.String,
  shareWithDisplayNameUnique: Schema.String,
}).annotate({ identifier: 'AutocompleteResult' })

export type AutocompleteResult = Schema.Schema.Type<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = Schema.Struct({
  core: Schema.Struct({
    pollinterval: Schema.Union([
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
    'webdav-root': Schema.String,
    'reference-api': Schema.Boolean,
    'reference-regex': Schema.String,
    'mod-rewrite-working': Schema.Boolean,
    previews: Schema.Struct({
      enabled_providers: Schema.Array(Schema.String),
      max_width: Schema.Union([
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
      max_height: Schema.Union([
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
    }),
    user: Schema.optionalKey(
      Schema.Struct({ language: Schema.String, locale: Schema.String, timezone: Schema.String }),
    ),
    'can-create-app-token': Schema.optionalKey(Schema.Boolean),
  }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.NullOr(Schema.String),
  thumb: Schema.NullOr(Schema.String),
  link: Schema.String,
}).annotate({ identifier: 'OpenGraphObject' })

export type OpenGraphObject = Schema.Schema.Type<typeof OpenGraphObjectSchema>

export const ResourceSchema = Schema.Struct({
  richObjectType: Schema.String,
  richObject: Schema.Record(Schema.String, Schema.NullOr(Schema.Struct({}))),
  openGraphObject: OpenGraphObjectSchema,
  accessible: Schema.Boolean,
}).annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const CollectionSchema = Schema.Struct({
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
  name: Schema.String,
  resources: Schema.Array(ResourceSchema),
}).annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const ContactsActionSchema = Schema.Struct({
  title: Schema.String,
  icon: Schema.String,
  hyperlink: Schema.String,
  appId: Schema.String,
}).annotate({ identifier: 'ContactsAction' })

export type ContactsAction = Schema.Schema.Type<typeof ContactsActionSchema>

export const LoginFlowV2Schema = Schema.Struct({
  poll: Schema.Struct({ token: Schema.String, endpoint: Schema.String }),
  login: Schema.String,
}).annotate({ identifier: 'LoginFlowV2' })

export type LoginFlowV2 = Schema.Schema.Type<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = Schema.Struct({
  server: Schema.String,
  loginName: Schema.String,
  appPassword: Schema.String,
}).annotate({ identifier: 'LoginFlowV2Credentials' })

export type LoginFlowV2Credentials = Schema.Schema.Type<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = Schema.Struct({
  id: Schema.String,
  order: Schema.optionalKey(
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
  href: Schema.String,
  icon: Schema.String,
  type: Schema.Literal('link'),
  name: Schema.String,
  app: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  active: Schema.Boolean,
  classes: Schema.String,
  unread: Schema.Union([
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
}).annotate({ identifier: 'NavigationEntry' })

export type NavigationEntry = Schema.Schema.Type<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = Schema.Struct({
  id: Schema.String,
  order: Schema.optionalKey(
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
  href: Schema.String,
  icon: Schema.String,
  type: Schema.Literal('settings'),
  name: Schema.String,
  app: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  active: Schema.Boolean,
  classes: Schema.String,
  unread: Schema.Union([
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
}).annotate({ identifier: 'NavigationSettingsEntry' })

export type NavigationSettingsEntry = Schema.Schema.Type<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const ProfileActionSchema = Schema.Struct({
  id: Schema.String,
  icon: Schema.String,
  title: Schema.String,
  target: Schema.NullOr(Schema.String),
}).annotate({ identifier: 'ProfileAction' })

export type ProfileAction = Schema.Schema.Type<typeof ProfileActionSchema>

export const ProfileFieldsSchema = Schema.Struct({
  userId: Schema.String,
  address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  biography: Schema.optionalKey(Schema.NullOr(Schema.String)),
  displayname: Schema.optionalKey(Schema.NullOr(Schema.String)),
  headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
  isUserAvatarVisible: Schema.optionalKey(Schema.Boolean),
  organisation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pronouns: Schema.optionalKey(Schema.NullOr(Schema.String)),
  role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  actions: Schema.Array(ProfileActionSchema),
}).annotate({ identifier: 'ProfileFields' })

export type ProfileFields = Schema.Schema.Type<typeof ProfileFieldsSchema>

export const ProfileDataSchema = (() => {
  const M0 = ProfileFieldsSchema
  const M1 = Schema.Struct({
    timezone: Schema.String.annotate({
      description: 'Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah',
    }),
    timezoneOffset: Schema.Union([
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
      .annotate({ description: 'Offset in seconds, negative when behind UTC, positive otherwise' }),
  })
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
})().annotate({ identifier: 'ProfileData' })

export type ProfileData = Schema.Schema.Type<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  bruteforce: Schema.Struct({
    delay: Schema.Union([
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
    'allow-listed': Schema.Boolean,
  }),
}).annotate({ identifier: 'PublicCapabilities' })

export type PublicCapabilities = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = Schema.Struct({
  richObjectType: Schema.String,
  richObject: Schema.Record(Schema.String, Schema.NullOr(Schema.Struct({}))),
  openGraphObject: OpenGraphObjectSchema,
  accessible: Schema.Boolean,
}).annotate({ identifier: 'Reference' })

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const ReferenceProviderSchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  icon_url: Schema.String,
  order: Schema.Union([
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
  search_providers_ids: Schema.NullOr(Schema.Array(Schema.String)),
}).annotate({ identifier: 'ReferenceProvider' })

export type ReferenceProvider = Schema.Schema.Type<typeof ReferenceProviderSchema>

export const StatusSchema = Schema.Struct({
  installed: Schema.Boolean,
  maintenance: Schema.Boolean,
  needsDbUpgrade: Schema.Boolean,
  version: Schema.String,
  versionstring: Schema.String,
  edition: Schema.String,
  productname: Schema.String,
  extendedSupport: Schema.Boolean,
}).annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const TaskProcessingIOSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.Number,
    Schema.Array(Schema.Number),
    Schema.String,
    Schema.Array(Schema.String),
  ]),
).annotate({ identifier: 'TaskProcessingIO' })

export type TaskProcessingIO = Schema.Schema.Type<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.String,
  type: Schema.Literals([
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
}).annotate({ identifier: 'TaskProcessingShape' })

export type TaskProcessingShape = Schema.Schema.Type<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = Schema.Struct({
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
  lastUpdated: Schema.Union([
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
  type: Schema.String,
  status: Schema.Literals([
    'STATUS_CANCELLED',
    'STATUS_FAILED',
    'STATUS_SUCCESSFUL',
    'STATUS_RUNNING',
    'STATUS_SCHEDULED',
    'STATUS_UNKNOWN',
  ]),
  userId: Schema.NullOr(Schema.String),
  appId: Schema.String,
  input: TaskProcessingIOSchema,
  output: Schema.NullOr(TaskProcessingIOSchema),
  customId: Schema.NullOr(Schema.String),
  completionExpectedAt: Schema.NullOr(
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
  progress: Schema.NullOr(Schema.Number),
  scheduledAt: Schema.NullOr(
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
  startedAt: Schema.NullOr(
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
  endedAt: Schema.NullOr(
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
  allowCleanup: Schema.Boolean,
  includeWatermark: Schema.Boolean,
  userFacingErrorMessage: Schema.NullOr(Schema.String),
  preferStreaming: Schema.Boolean,
}).annotate({ identifier: 'TaskProcessingTask' })

export type TaskProcessingTask = Schema.Schema.Type<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.String,
  inputShape: Schema.Record(Schema.String, TaskProcessingShapeSchema),
  inputShapeEnumValues: Schema.Record(
    Schema.String,
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
  inputShapeDefaults: Schema.Record(Schema.String, Schema.Union([Schema.Number, Schema.String])),
  optionalInputShape: Schema.Record(Schema.String, TaskProcessingShapeSchema),
  optionalInputShapeEnumValues: Schema.Record(
    Schema.String,
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
  optionalInputShapeDefaults: Schema.Record(
    Schema.String,
    Schema.Union([Schema.Number, Schema.String]),
  ),
  outputShape: Schema.Record(Schema.String, TaskProcessingShapeSchema),
  outputShapeEnumValues: Schema.Record(
    Schema.String,
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
  optionalOutputShape: Schema.Record(Schema.String, TaskProcessingShapeSchema),
  optionalOutputShapeEnumValues: Schema.Record(
    Schema.String,
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
}).annotate({ identifier: 'TaskProcessingTaskType' })

export type TaskProcessingTaskType = Schema.Schema.Type<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = Schema.Struct({
  teamId: Schema.String,
  displayName: Schema.String,
  link: Schema.NullOr(Schema.String),
}).annotate({ identifier: 'Team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamResourceSchema = Schema.Struct({
  id: Schema.String,
  label: Schema.String,
  url: Schema.String,
  iconSvg: Schema.NullOr(Schema.String),
  iconURL: Schema.NullOr(Schema.String),
  iconEmoji: Schema.NullOr(Schema.String),
  provider: Schema.Struct({ id: Schema.String, name: Schema.String, icon: Schema.String }),
}).annotate({ identifier: 'TeamResource' })

export type TeamResource = Schema.Schema.Type<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = (() => {
  const M0 = TeamSchema
  const M1 = Schema.Struct({ resources: Schema.Array(TeamResourceSchema) })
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
})().annotate({ identifier: 'TeamWithResources' })

export type TeamWithResources = Schema.Schema.Type<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = Schema.Struct({
  id: Schema.NullOr(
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
  type: Schema.String,
  status: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n, 3n, 4n]))),
  userId: Schema.NullOr(Schema.String),
  appId: Schema.String,
  input: Schema.String,
  output: Schema.NullOr(Schema.String),
  identifier: Schema.String,
  completionExpectedAt: Schema.NullOr(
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
}).annotate({ identifier: 'TextProcessingTask' })

export type TextProcessingTask = Schema.Schema.Type<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = Schema.Struct({
  id: Schema.NullOr(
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
  status: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n, 3n, 4n]))),
  userId: Schema.NullOr(Schema.String),
  appId: Schema.String,
  input: Schema.String,
  identifier: Schema.NullOr(Schema.String),
  numberOfImages: Schema.Union([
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
  completionExpectedAt: Schema.NullOr(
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
}).annotate({ identifier: 'TextToImageTask' })

export type TextToImageTask = Schema.Schema.Type<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = Schema.Struct({
  id: Schema.String,
  appId: Schema.String,
  name: Schema.String,
  icon: Schema.String,
  order: Schema.Union([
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
  isExternalProvider: Schema.Boolean,
  triggers: Schema.Array(Schema.String),
  filters: Schema.Record(Schema.String, Schema.String),
  inAppSearch: Schema.Boolean,
}).annotate({ identifier: 'UnifiedSearchProvider' })

export type UnifiedSearchProvider = Schema.Schema.Type<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = Schema.Struct({
  thumbnailUrl: Schema.String,
  title: Schema.String,
  subline: Schema.String,
  resourceUrl: Schema.String,
  icon: Schema.String,
  rounded: Schema.Boolean,
  attributes: Schema.Array(Schema.String),
}).annotate({ identifier: 'UnifiedSearchResultEntry' })

export type UnifiedSearchResultEntry = Schema.Schema.Type<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = Schema.Struct({
  name: Schema.String,
  isPaginated: Schema.Boolean,
  entries: Schema.Array(UnifiedSearchResultEntrySchema),
  cursor: Schema.NullOr(
    Schema.Union([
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
      Schema.String,
    ]),
  ),
}).annotate({ identifier: 'UnifiedSearchResult' })

export type UnifiedSearchResult = Schema.Schema.Type<typeof UnifiedSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
