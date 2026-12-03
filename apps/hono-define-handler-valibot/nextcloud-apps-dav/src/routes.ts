import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  dav: v.object({
    chunking: v.string(),
    public_shares_chunking: v.boolean(),
    search_supports_creation_time: v.boolean(),
    search_supports_upload_time: v.boolean(),
    search_supports_last_activity: v.boolean(),
    bulkupload: v.optional(v.string()),
    'absence-supported': v.optional(v.boolean()),
    'absence-replacement': v.optional(v.boolean()),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const OutOfOfficeDataCommonSchema = v.object({
  userId: v.string(),
  message: v.string(),
  replacementUserId: v.nullable(v.string()),
  replacementUserDisplayName: v.nullable(v.string()),
})

export type OutOfOfficeDataCommon = v.InferOutput<typeof OutOfOfficeDataCommonSchema>

export const CurrentOutOfOfficeDataSchema = v.intersect([
  OutOfOfficeDataCommonSchema,
  v.object({
    id: v.string(),
    startDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    endDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    shortMessage: v.string(),
  }),
])

export type CurrentOutOfOfficeData = v.InferOutput<typeof CurrentOutOfOfficeDataSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const OutOfOfficeDataSchema = v.intersect([
  OutOfOfficeDataCommonSchema,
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
    firstDay: v.string(),
    lastDay: v.string(),
    status: v.string(),
  }),
])

export type OutOfOfficeData = v.InferOutput<typeof OutOfOfficeDataSchema>

export const PendingFederatedCalendarSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  displayName: v.string(),
  color: v.nullable(v.string()),
  sharedBy: v.string(),
  sharedByDisplayName: v.string(),
  remoteUrl: v.string(),
  permissions: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  components: v.string(),
})

export type PendingFederatedCalendar = v.InferOutput<typeof PendingFederatedCalendarSchema>

export const UpcomingEventSchema = v.object({
  uri: v.string(),
  calendarUri: v.string(),
  start: v.nullable(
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
  summary: v.nullable(v.string()),
  location: v.nullable(v.string()),
})

export type UpcomingEvent = v.InferOutput<typeof UpcomingEventSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsDavApiV1DirectHandler = defineHandler({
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
    fileId: v.pipe(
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
      v.description('ID of the file'),
    ),
    expirationTime: v.optional(
      v.pipe(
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
        v.description('Duration until the link expires'),
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }),
  }),
})

export const getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingHandler = defineHandler({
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
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(PendingFederatedCalendarSchema) }),
  }),
})

export const postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler = defineHandler({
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

export const deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler = defineHandler({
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

export const getOcsV2PhpAppsDavApiV1EventsUpcomingHandler = defineHandler({
  query: v.object({ location: v.optional(v.nullable(v.string()), null) }),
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
      data: v.object({ events: v.array(UpcomingEventSchema) }),
    }),
  }),
})

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowHandler = defineHandler({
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
    ocs: v.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }),
  }),
})

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
})

export const postOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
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
  json: v.object({
    firstDay: v.pipe(v.string(), v.description('First day of the absence in format `YYYY-MM-DD`')),
    lastDay: v.pipe(v.string(), v.description('Last day of the absence in format `YYYY-MM-DD`')),
    status: v.pipe(
      v.string(),
      v.description('Short text that is set as user status during the absence'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Longer multiline message that is shown to others during the absence'),
    ),
    replacementUserId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('User id of the replacement user')),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
})

export const deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpCalendarExportHandler = defineHandler({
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
    target: v.pipe(v.string(), v.description('calendar id')),
    type: v.pipe(v.optional(v.nullable(v.string()), null), v.description('data format')),
    options: v.optional(
      v.pipe(
        v.object({
          rangeStart: v.string(),
          rangeCount: v.pipe(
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
        v.description('configuration options'),
      ),
    ),
    user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
  }),
})

export const postOcsV2PhpCalendarImportHandler = defineHandler({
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
    transaction: v.pipe(v.string(), v.description('client generated transaction id')),
    target: v.pipe(v.string(), v.description('calendar id')),
    options: v.pipe(
      v.partial(
        v.object({
          format: v.string(),
          validation: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
          ),
          errors: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          supersede: v.boolean(),
          showCreated: v.boolean(),
          showUpdated: v.boolean(),
          showSkipped: v.boolean(),
          showErrors: v.boolean(),
        }),
      ),
      v.description('configuration options'),
    ),
    data: v.pipe(v.string(), v.description('calendar data')),
    user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
  }),
})

export const postOcsV2PhpContactsImportHandler = defineHandler({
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
    transaction: v.pipe(v.string(), v.description('client generated transaction id')),
    target: v.pipe(v.string(), v.description('address book id')),
    options: v.pipe(
      v.partial(
        v.object({
          format: v.string(),
          validation: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
          ),
          errors: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          supersede: v.boolean(),
        }),
      ),
      v.description('configuration options'),
    ),
    data: v.pipe(v.string(), v.description('contacts data')),
    user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
  }),
})
