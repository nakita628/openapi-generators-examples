import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CapabilitiesSchema = type({
  dav: type({
    chunking: 'string',
    public_shares_chunking: 'boolean',
    search_supports_creation_time: 'boolean',
    search_supports_upload_time: 'boolean',
    search_supports_last_activity: 'boolean',
    'bulkupload?': 'string',
    'absence-supported?': 'boolean',
    'absence-replacement?': 'boolean',
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const OutOfOfficeDataCommonSchema = type({
  userId: 'string',
  message: 'string',
  replacementUserId: 'string | null',
  replacementUserDisplayName: 'string | null',
})

export type OutOfOfficeDataCommon = typeof OutOfOfficeDataCommonSchema.infer

export const CurrentOutOfOfficeDataSchema = type(OutOfOfficeDataCommonSchema).and(
  type({
    id: 'string',
    startDate: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    endDate: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    shortMessage: 'string',
  }),
)

export type CurrentOutOfOfficeData = typeof CurrentOutOfOfficeDataSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const OutOfOfficeDataSchema = type(OutOfOfficeDataCommonSchema).and(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    firstDay: 'string',
    lastDay: 'string',
    status: 'string',
  }),
)

export type OutOfOfficeData = typeof OutOfOfficeDataSchema.infer

export const PendingFederatedCalendarSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  displayName: 'string',
  color: 'string | null',
  sharedBy: 'string',
  sharedByDisplayName: 'string',
  remoteUrl: 'string',
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  components: 'string',
})

export type PendingFederatedCalendar = typeof PendingFederatedCalendarSchema.infer

export const UpcomingEventSchema = type({
  uri: 'string',
  calendarUri: 'string',
  start: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  summary: 'string | null',
  location: 'string | null',
})

export type UpcomingEvent = typeof UpcomingEventSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsDavApiV1DirectHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      fileId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the file'),
      'expirationTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Duration until the link expires'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(PendingFederatedCalendarSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler = defineHandler({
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

export const deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler = defineHandler({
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

export const getOcsV2PhpAppsDavApiV1EventsUpcomingHandler = defineHandler({
  query: { '~standard': type({ 'location?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ events: type(UpcomingEventSchema).array() }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      firstDay: type('string').describe('First day of the absence in format `YYYY-MM-DD`'),
      lastDay: type('string').describe('Last day of the absence in format `YYYY-MM-DD`'),
      status: type('string').describe('Short text that is set as user status during the absence'),
      message: type('string').describe(
        'Longer multiline message that is shown to others during the absence',
      ),
      'replacementUserId?': type('string | null').describe('User id of the replacement user'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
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

export const postOcsV2PhpCalendarExportHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      target: type('string').describe('calendar id'),
      'type?': type('string | null').describe('data format'),
      'options?': type({
        rangeStart: 'string',
        rangeCount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }).describe('configuration options'),
      'user?': type('string | null').describe('system user id'),
    })['~standard'],
  },
})

export const postOcsV2PhpCalendarImportHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      transaction: type('string').describe('client generated transaction id'),
      target: type('string').describe('calendar id'),
      options: type({
        'format?': 'string',
        'validation?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n'),
        'errors?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'supersede?': 'boolean',
        'showCreated?': 'boolean',
        'showUpdated?': 'boolean',
        'showSkipped?': 'boolean',
        'showErrors?': 'boolean',
      }).describe('configuration options'),
      data: type('string').describe('calendar data'),
      'user?': type('string | null').describe('system user id'),
    })['~standard'],
  },
})

export const postOcsV2PhpContactsImportHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      transaction: type('string').describe('client generated transaction id'),
      target: type('string').describe('address book id'),
      options: type({
        'format?': 'string',
        'validation?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n'),
        'errors?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'supersede?': 'boolean',
      }).describe('configuration options'),
      data: type('string').describe('contacts data'),
      'user?': type('string | null').describe('system user id'),
    })['~standard'],
  },
})
