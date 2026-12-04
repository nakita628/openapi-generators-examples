import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventProtocolsSchema,
  FsEventActionSchema,
  FsEventSchema,
  FsEventStatusSchema,
  FsProvidersSchema,
  LogEventSchema,
  LogEventTypeSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  ProviderEventSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsFs: t.procedure
    .input(
      type({
        'start_timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end_timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'actions?': type(FsEventActionSchema).array(),
        'username?': 'string',
        'ip?': 'string',
        'ssh_cmd?': 'string',
        'fs_provider?': FsProvidersSchema,
        'bucket?': 'string',
        'endpoint?': 'string',
        'protocols?': type(EventProtocolsSchema).array(),
        'statuses?': type(FsEventStatusSchema).array(),
        'instance_ids?': 'string[]',
        'from_id?': 'string',
        'role?': 'string',
        'csv_export?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(FsEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsProvider: t.procedure
    .input(
      type({
        'start_timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end_timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'actions?': type(ProviderEventActionSchema).array(),
        'username?': 'string',
        'ip?': 'string',
        'object_name?': 'string',
        'object_types?': type(ProviderEventObjectTypeSchema).array(),
        'instance_ids?': 'string[]',
        'from_id?': 'string',
        'role?': 'string',
        'csv_export?': 'boolean',
        'omit_object_data?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(ProviderEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsLogs: t.procedure
    .input(
      type({
        'start_timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end_timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'events?': type(LogEventTypeSchema).array(),
        'username?': 'string',
        'ip?': 'string',
        'protocols?': type(EventProtocolsSchema).array(),
        'instance_ids?': 'string[]',
        'from_id?': 'string',
        'role?': 'string',
        'csv_export?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(LogEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
