import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsDavApiV1Direct: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1FederatedCalendarsPending: t.procedure
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(PendingFederatedCalendarSchema).array() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1EventsUpcoming: t.procedure
    .input(type({ 'location?': 'string | null' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ events: type(UpcomingEventSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNow: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(
      type({
        userId: 'string',
        firstDay: type('string').describe('First day of the absence in format `YYYY-MM-DD`'),
        lastDay: type('string').describe('Last day of the absence in format `YYYY-MM-DD`'),
        status: type('string').describe('Short text that is set as user status during the absence'),
        message: type('string').describe(
          'Longer multiline message that is shown to others during the absence',
        ),
        'replacementUserId?': type('string | null').describe('User id of the replacement user'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCalendarExport: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('File'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCalendarImport: t.procedure
    .input(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpContactsImport: t.procedure
    .input(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
