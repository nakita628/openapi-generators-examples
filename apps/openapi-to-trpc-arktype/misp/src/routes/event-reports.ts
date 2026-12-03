import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistributionLevelIdSchema,
  EventIdSchema,
  EventReportIdSchema,
  EventReportNameSchema,
  EventReportSchema,
  EventReportValueSchema,
  NullableTimestampSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const eventReportsRouter = t.router({
  getEventReportsViewEventReportId: t.procedure
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
    .output(type({ 'EventReport?': EventReportSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsAddEventId: t.procedure
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        'uuid?': UUIDSchema,
        'event_id?': EventIdSchema,
        'name?': EventReportNameSchema,
        'content?': EventReportValueSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'timestamp?': NullableTimestampSchema,
        'deleted?': SoftDeletedFlagSchema,
      }),
    )
    .output(type({ 'EventReport?': EventReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsEditEventReportId: t.procedure
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
    .output(type({ 'EventReport?': EventReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportId: t.procedure
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportIdHardDelete: t.procedure
    .input(
      type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema), hardDelete: "'0' | '1'" }),
    )
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsRestoreEventReportId: t.procedure
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventReportsIndex: t.procedure
    .output(type(type({ 'EventReport?': EventReportSchema })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsImportReportFromUrlEventId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema), 'url?': 'string' }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the event report was successfully created, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event report was successfully created, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
