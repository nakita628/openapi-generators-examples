import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AutocompleteResultSchema = type({
  id: 'string',
  label: 'string',
  icon: 'string',
  source: 'string',
  status: type(
    type({
      status: 'string',
      message: 'string | null',
      icon: 'string | null',
      clearAt: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
    }),
  ).or('string'),
  subline: 'string',
  shareWithDisplayNameUnique: 'string',
})

export type AutocompleteResult = typeof AutocompleteResultSchema.infer

export const CapabilitiesSchema = type({
  core: type({
    pollinterval: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'webdav-root': 'string',
    'reference-api': 'boolean',
    'reference-regex': 'string',
    'mod-rewrite-working': 'boolean',
    previews: type({
      enabled_providers: 'string[]',
      max_width: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      max_height: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
    'user?': type({ language: 'string', locale: 'string', timezone: 'string' }),
    'can-create-app-token?': 'boolean',
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const OpenGraphObjectSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  thumb: 'string | null',
  link: 'string',
})

export type OpenGraphObject = typeof OpenGraphObjectSchema.infer

export const ResourceSchema = type({
  richObjectType: 'string',
  richObject: type({ '[string]': type(type({})).or('null') }),
  openGraphObject: OpenGraphObjectSchema,
  accessible: 'boolean',
})

export type Resource = typeof ResourceSchema.infer

export const CollectionSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  resources: type(ResourceSchema).array(),
})

export type Collection = typeof CollectionSchema.infer

export const ContactsActionSchema = type({
  title: 'string',
  icon: 'string',
  hyperlink: 'string',
  appId: 'string',
})

export type ContactsAction = typeof ContactsActionSchema.infer

export const LoginFlowV2Schema = type({
  poll: type({ token: 'string', endpoint: 'string' }),
  login: 'string',
})

export type LoginFlowV2 = typeof LoginFlowV2Schema.infer

export const LoginFlowV2CredentialsSchema = type({
  server: 'string',
  loginName: 'string',
  appPassword: 'string',
})

export type LoginFlowV2Credentials = typeof LoginFlowV2CredentialsSchema.infer

export const NavigationEntrySchema = type({
  id: 'string',
  'order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  href: 'string',
  icon: 'string',
  type: "'link'",
  name: 'string',
  'app?': 'string',
  'default?': 'boolean',
  active: 'boolean',
  classes: 'string',
  unread: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NavigationEntry = typeof NavigationEntrySchema.infer

export const NavigationSettingsEntrySchema = type({
  id: 'string',
  'order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  href: 'string',
  icon: 'string',
  type: "'settings'",
  name: 'string',
  'app?': 'string',
  'default?': 'boolean',
  active: 'boolean',
  classes: 'string',
  unread: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NavigationSettingsEntry = typeof NavigationSettingsEntrySchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const ProfileActionSchema = type({
  id: 'string',
  icon: 'string',
  title: 'string',
  target: 'string | null',
})

export type ProfileAction = typeof ProfileActionSchema.infer

export const ProfileFieldsSchema = type({
  userId: 'string',
  'address?': 'string | null',
  'biography?': 'string | null',
  'displayname?': 'string | null',
  'headline?': 'string | null',
  'isUserAvatarVisible?': 'boolean',
  'organisation?': 'string | null',
  'pronouns?': 'string | null',
  'role?': 'string | null',
  actions: type(ProfileActionSchema).array(),
})

export type ProfileFields = typeof ProfileFieldsSchema.infer

export const ProfileDataSchema = type(ProfileFieldsSchema).and(
  type({
    timezone: type('string').describe(
      'Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah',
    ),
    timezoneOffset: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Offset in seconds, negative when behind UTC, positive otherwise'),
  }),
)

export type ProfileData = typeof ProfileDataSchema.infer

export const PublicCapabilitiesSchema = type({
  bruteforce: type({
    delay: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'allow-listed': 'boolean',
  }),
})

export type PublicCapabilities = typeof PublicCapabilitiesSchema.infer

export const ReferenceSchema = type({
  richObjectType: 'string',
  richObject: type({ '[string]': type(type({})).or('null') }),
  openGraphObject: OpenGraphObjectSchema,
  accessible: 'boolean',
})

export type Reference = typeof ReferenceSchema.infer

export const ReferenceProviderSchema = type({
  id: 'string',
  title: 'string',
  icon_url: 'string',
  order: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  search_providers_ids: 'string[] | null',
})

export type ReferenceProvider = typeof ReferenceProviderSchema.infer

export const StatusSchema = type({
  installed: 'boolean',
  maintenance: 'boolean',
  needsDbUpgrade: 'boolean',
  version: 'string',
  versionstring: 'string',
  edition: 'string',
  productname: 'string',
  extendedSupport: 'boolean',
})

export type Status = typeof StatusSchema.infer

export const TaskProcessingIOSchema = type({ '[string]': 'number | number[] | string | string[]' })

export type TaskProcessingIO = typeof TaskProcessingIOSchema.infer

export const TaskProcessingShapeSchema = type({
  name: 'string',
  description: 'string',
  type: "'Number' | 'Text' | 'Audio' | 'Image' | 'Video' | 'File' | 'Enum' | 'ListOfNumbers' | 'ListOfTexts' | 'ListOfImages' | 'ListOfAudios' | 'ListOfVideos' | 'ListOfFiles'",
})

export type TaskProcessingShape = typeof TaskProcessingShapeSchema.infer

export const TaskProcessingTaskSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastUpdated: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: 'string',
  status:
    "'STATUS_CANCELLED' | 'STATUS_FAILED' | 'STATUS_SUCCESSFUL' | 'STATUS_RUNNING' | 'STATUS_SCHEDULED' | 'STATUS_UNKNOWN'",
  userId: 'string | null',
  appId: 'string',
  input: TaskProcessingIOSchema,
  output: type(TaskProcessingIOSchema).or('null'),
  customId: 'string | null',
  completionExpectedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  progress: 'number | null',
  scheduledAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  startedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  endedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  allowCleanup: 'boolean',
  includeWatermark: 'boolean',
  userFacingErrorMessage: 'string | null',
  preferStreaming: 'boolean',
})

export type TaskProcessingTask = typeof TaskProcessingTaskSchema.infer

export const TaskProcessingTaskTypeSchema = type({
  name: 'string',
  description: 'string',
  inputShape: type({ '[string]': TaskProcessingShapeSchema }),
  inputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
  inputShapeDefaults: type({ '[string]': 'number | string' }),
  optionalInputShape: type({ '[string]': TaskProcessingShapeSchema }),
  optionalInputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
  optionalInputShapeDefaults: type({ '[string]': 'number | string' }),
  outputShape: type({ '[string]': TaskProcessingShapeSchema }),
  outputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
  optionalOutputShape: type({ '[string]': TaskProcessingShapeSchema }),
  optionalOutputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
})

export type TaskProcessingTaskType = typeof TaskProcessingTaskTypeSchema.infer

export const TeamSchema = type({ teamId: 'string', displayName: 'string', link: 'string | null' })

export type Team = typeof TeamSchema.infer

export const TeamResourceSchema = type({
  id: 'string',
  label: 'string',
  url: 'string',
  iconSvg: 'string | null',
  iconURL: 'string | null',
  iconEmoji: 'string | null',
  provider: type({ id: 'string', name: 'string', icon: 'string' }),
})

export type TeamResource = typeof TeamResourceSchema.infer

export const TeamWithResourcesSchema = type(TeamSchema).and(
  type({ resources: type(TeamResourceSchema).array() }),
)

export type TeamWithResources = typeof TeamWithResourcesSchema.infer

export const TextProcessingTaskSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  type: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n | 4n'),
  userId: 'string | null',
  appId: 'string',
  input: 'string',
  output: 'string | null',
  identifier: 'string',
  completionExpectedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
})

export type TextProcessingTask = typeof TextProcessingTaskSchema.infer

export const TextToImageTaskSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n | 4n'),
  userId: 'string | null',
  appId: 'string',
  input: 'string',
  identifier: 'string | null',
  numberOfImages: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  completionExpectedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
})

export type TextToImageTask = typeof TextToImageTaskSchema.infer

export const UnifiedSearchProviderSchema = type({
  id: 'string',
  appId: 'string',
  name: 'string',
  icon: 'string',
  order: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isExternalProvider: 'boolean',
  triggers: 'string[]',
  filters: type({ '[string]': 'string' }),
  inAppSearch: 'boolean',
})

export type UnifiedSearchProvider = typeof UnifiedSearchProviderSchema.infer

export const UnifiedSearchResultEntrySchema = type({
  thumbnailUrl: 'string',
  title: 'string',
  subline: 'string',
  resourceUrl: 'string',
  icon: 'string',
  rounded: 'boolean',
  attributes: 'string[]',
})

export type UnifiedSearchResultEntry = typeof UnifiedSearchResultEntrySchema.infer

export const UnifiedSearchResultSchema = type({
  name: 'string',
  isPaginated: 'boolean',
  entries: type(UnifiedSearchResultEntrySchema).array(),
  cursor: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  ).or('null'),
})

export type UnifiedSearchResult = typeof UnifiedSearchResultSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpCoreGetapppasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'user-agent?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ apppassword: 'string' }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpCoreApppasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpCoreApppasswordRotateHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ apppassword: 'string' }) }),
    })['~standard'],
  },
})

export const putOcsV2PhpCoreApppasswordConfirmHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      password: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The password of the user'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          lastLogin: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpCoreGetapppasswordOnetimeHandler = defineHandler({
  header: {
    '~standard': type({
      'user-agent?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          apppassword: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpCoreAutocompleteGetHandler = defineHandler({
  query: {
    '~standard': type({
      search: 'string',
      'itemType?': 'string | null',
      'itemId?': 'string | null',
      'sorter?': 'string | null',
      'shareTypes[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(AutocompleteResultSchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })['~standard'],
  },
})

export const putOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ collectionName: type('string').describe('New name') })['~standard'] },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })['~standard'],
  },
})

export const postOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceType: type('string').describe('Name of the resource'),
      resourceId: type('string').describe('ID of the resource'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ resourceType: 'string', resourceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })['~standard'],
  },
})

export const getOcsV2PhpCollaborationResourcesCollectionsSearchFilterHandler = defineHandler({
  param: { '~standard': type({ filter: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(CollectionSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpCollaborationResourcesResourceTypeResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceType: 'string', resourceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(CollectionSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ baseResourceType: 'string', baseResourceId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({ name: type('string').describe('Name of the collection') })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })[
        '~standard'
      ],
    },
  })

export const getOcsV2PhpHovercardV1UserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          userId: 'string',
          displayName: 'string',
          actions: type(ContactsActionSchema).array(),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpCoreNavigationAppsHandler = defineHandler({
  query: {
    '~standard': type({
      'absolute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(NavigationEntrySchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpCoreNavigationSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'absolute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(NavigationSettingsEntrySchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpCloudCapabilitiesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          version: type({
            major: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            minor: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            micro: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            string: 'string',
            edition: 'string',
            extendedSupport: 'boolean',
          }),
          capabilities: type({ '[string]': type({}) }),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpProfileTargetUserIdHandler = defineHandler({
  param: { '~standard': type({ targetUserId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ProfileDataSchema }) })['~standard'],
  },
})

export const putOcsV2PhpProfileTargetUserIdHandler = defineHandler({
  param: { '~standard': type({ targetUserId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      paramId: type('string').describe('ID of the parameter'),
      visibility: type('string').describe('New visibility'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpReferencesExtractHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      text: type('string').describe('Text to extract from'),
      'resolve?': type('boolean').describe('Resolve the references'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum amount of references to extract'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpReferencesExtractPublicHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      text: type('string').describe('Text to extract from'),
      sharingToken: type('string').describe('Token of the public share'),
      'resolve?': type('boolean').describe('Resolve the references'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum amount of references to extract, limited to 15'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpReferencesResolveHandler = defineHandler({
  query: { '~standard': type({ reference: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpReferencesResolveHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      references: type('string[]').describe('References to resolve'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum amount of references to resolve'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpReferencesResolvePublicHandler = defineHandler({
  query: { '~standard': type({ reference: 'string', sharingToken: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpReferencesResolvePublicHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      references: type('string[]').describe('References to resolve'),
      sharingToken: type('string').describe('Token of the public share'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum amount of references to resolve, limited to 15'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpReferencesProvidersHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ReferenceProviderSchema).array() }),
    })['~standard'],
  },
})

export const putOcsV2PhpReferencesProviderProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'timestamp?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Timestamp of the last usage'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ success: 'boolean' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpTaskprocessingTasktypesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ types: type({ '[string]': TaskProcessingTaskTypeSchema }) }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      input: type({ '[string]': type({}) }).describe("Task's input parameters"),
      type: type('string').describe('Type of the task'),
      appId: type('string').describe('ID of the app that will execute the task'),
      'customId?': type('string').describe('An arbitrary identifier for the task'),
      'webhookUri?': type('string | null').describe('URI to be requested when the task finishes'),
      'webhookMethod?': type('string | null').describe(
        'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
      ),
      'includeWatermark?': type('boolean').describe(
        'Whether to include a watermark in the output file or not',
      ),
      'preferStreaming?': type('boolean').describe(
        'Whether to prefer getting a progressive output from the provider or not',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpTaskprocessingTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksAppAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'customId?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ tasks: type(TaskProcessingTaskSchema).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksHandler = defineHandler({
  query: {
    '~standard': type({ 'taskType?': 'string | null', 'customId?': 'string | null' })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ tasks: type(TaskProcessingTaskSchema).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      fileId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksTaskIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTeamsTeamIdResourcesHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ resources: type(TeamResourceSchema).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTeamsResourcesProviderIdResourceIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string', resourceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ teams: type(TeamWithResourcesSchema).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTextprocessingTasktypesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          types: type(type({ id: 'string', name: 'string', description: 'string' })).array(),
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpTextprocessingScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      input: type('string').describe('Input text'),
      type: type('string').describe('Type of the task'),
      appId: type('string').describe('ID of the app that will execute the task'),
      'identifier?': type('string').describe('An arbitrary identifier for the task'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpTextprocessingTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpTextprocessingTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpTextprocessingTasksAppAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'identifier?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ tasks: type(TextProcessingTaskSchema).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpText2imageIsAvailableHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ isAvailable: 'boolean' }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpText2imageScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      input: type('string').describe('Input text'),
      appId: type('string').describe('ID of the app that will execute the task'),
      'identifier?': type('string').describe('An arbitrary identifier for the task'),
      'numberOfImages?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of images to generate'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpText2imageTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpText2imageTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpText2imageTaskIdImageIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      index: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpText2imageTasksAppAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'identifier?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ tasks: type(TextToImageTaskSchema).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTranslationLanguagesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          languages: type(
            type({ from: 'string', fromLabel: 'string', to: 'string', toLabel: 'string' }),
          ).array(),
          languageDetection: 'boolean',
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpTranslationTranslateHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      text: type('string').describe('Text to be translated'),
      'fromLanguage?': type('string | null').describe('Language to translate from'),
      toLanguage: type('string').describe('Language to translate to'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ text: 'string', from: 'string | null' }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpSearchProvidersHandler = defineHandler({
  query: { '~standard': type({ 'from?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(UnifiedSearchProviderSchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpSearchProvidersProviderIdSearchHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'term?': 'string',
      'sortOrder?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'cursor?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).or('null'),
      'from?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpTaskprocessingTasksConsumerTasktypesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ types: type({ '[string]': TaskProcessingTaskTypeSchema }) }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksConsumerScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      input: type({ '[string]': type({}) }).describe("Task's input parameters"),
      type: type('string').describe('Type of the task'),
      appId: type('string').describe('ID of the app that will execute the task'),
      'customId?': type('string').describe('An arbitrary identifier for the task'),
      'webhookUri?': type('string | null').describe('URI to be requested when the task finishes'),
      'webhookMethod?': type('string | null').describe(
        'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
      ),
      'includeWatermark?': type('boolean').describe(
        'Whether to include a watermark in the output file or not',
      ),
      'preferStreaming?': type('boolean').describe(
        'Whether to prefer getting a progressive output from the provider or not',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      fileId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          fileId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdProgressHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ progress: type('number').describe('The progress') })['~standard'] },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdResultHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'output?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('The resulting task output, files are represented by their IDs'),
      'errorMessage?': type('string | null').describe('An error message if the task failed'),
      'userFacingErrorMessage?': type('string | null').describe(
        'An error message that will be shown to the user',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      output: type({ '[string]': type({}) }).describe(
        'The intermediate task output, files are represented by their IDs',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksProviderNextHandler = defineHandler({
  query: {
    '~standard': type({
      'providerIds[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskTypeIds[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ task: TaskProcessingTaskSchema, provider: type({ name: 'string' }) }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingTasksProviderNextBatchHandler = defineHandler({
  query: {
    '~standard': type({
      'providerIds[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskTypeIds[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'numberOfTasks?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          tasks: type(type({ task: TaskProcessingTaskSchema, provider: 'string' })).array(),
          has_more: 'boolean',
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTaskprocessingQueueStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'taskTypeIds[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          scheduled_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          running_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpTwofactorStateHandler = defineHandler({
  query: { '~standard': type({ user: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpTwofactorEnableHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      user: type('string').describe('system user identifier'),
      'providers?': type('string[]').describe('collection of TFA provider ids'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpTwofactorDisableHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      user: type('string').describe('system user identifier'),
      'providers?': type('string[]').describe('collection of TFA provider ids'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }),
    })['~standard'],
  },
})

export const getIndexPhpAvatarUserIdSizeDarkHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'v?': 'string',
    })['~standard'],
  },
})

export const getIndexPhpAvatarUserIdSizeHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'v?': 'string',
    })['~standard'],
  },
})

export const getIndexPhpCsrftokenHandler = defineHandler({
  response: { '~standard': type({ token: 'string' })['~standard'] },
})

export const postIndexPhpLoginV2PollHandler = defineHandler({
  json: { '~standard': type({ token: type('string').describe('Token of the flow') })['~standard'] },
  response: { '~standard': LoginFlowV2CredentialsSchema['~standard'] },
})

export const postIndexPhpLoginV2Handler = defineHandler({
  header: { '~standard': type({ 'user-agent?': 'string' })['~standard'] },
  response: { '~standard': LoginFlowV2Schema['~standard'] },
})

export const getIndexPhpAvatarGuestGuestNameSizeHandler = defineHandler({
  param: {
    '~standard': type({
      guestName: 'string',
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'darkTheme?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
})

export const getIndexPhpAvatarGuestGuestNameSizeDarkHandler = defineHandler({
  param: {
    '~standard': type({
      guestName: 'string',
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
})

export const postIndexPhpLoginConfirmHandler = defineHandler({
  json: {
    '~standard': type({ password: type('string').describe('The password of the user') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      lastLogin: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getIndexPhpOcmProviderHandler = defineHandler({
  response: {
    '~standard': type({
      enabled: 'boolean',
      apiVersion: 'string',
      endPoint: 'string',
      resourceTypes: type(
        type({ name: 'string', shareTypes: 'string[]', protocols: type({ webdav: 'string' }) }),
      ).array(),
    })['~standard'],
  },
})

export const getIndexPhpCorePreviewPngHandler = defineHandler({
  query: {
    '~standard': type({
      'file?': 'string',
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': "'fill' | 'cover'",
      'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getIndexPhpCorePreviewHandler = defineHandler({
  query: {
    '~standard': type({
      fileId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': "'fill' | 'cover'",
      'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getIndexPhpCoreMimeiconHandler = defineHandler({
  query: { '~standard': type({ 'mime?': 'string' })['~standard'] },
})

export const getIndexPhpCoreReferencesPreviewReferenceIdHandler = defineHandler({
  param: { '~standard': type({ referenceId: 'string' })['~standard'] },
})

export const postIndexPhpCoreWipeCheckHandler = defineHandler({
  json: { '~standard': type({ token: type('string').describe('App password') })['~standard'] },
  response: { '~standard': type({ wipe: 'boolean' })['~standard'] },
})

export const postIndexPhpCoreWipeSuccessHandler = defineHandler({
  json: { '~standard': type({ token: type('string').describe('App password') })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getStatusPhpHandler = defineHandler({
  response: { '~standard': StatusSchema['~standard'] },
})
