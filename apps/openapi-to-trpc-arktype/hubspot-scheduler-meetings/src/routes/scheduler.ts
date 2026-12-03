import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponseWithTotalExternalLinkMetadataSchema,
  ExternalAssociationCreateRequestSchema,
  ExternalBookingInfoSchema,
  ExternalCalendarMeetingEventCreatePropertiesSchema,
  ExternalCalenderMeetingEventResponseSchema,
  ExternalEmailReminderScheduleSchema,
  ExternalLinkAvailabilityAndBusyTimesSchema,
  ExternalMeetingBookingResponseSchema,
  ExternalMeetingBookingSchema,
} from '../components'

const t = initTRPC.create()

export const schedulerRouter = t.router({
  postScheduler202609MeetingsCalendar: t.procedure
    .input(
      type({
        organizerUserId: 'string',
        associations: type(ExternalAssociationCreateRequestSchema)
          .array()
          .describe(
            'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
          ),
        emailReminderSchedule: ExternalEmailReminderScheduleSchema,
        properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
        timezone: type('string').describe(
          'A string representing the timezone in which the meeting event is scheduled.',
        ),
      }),
    )
    .output(ExternalCalenderMeetingEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinks: t.procedure
    .input(
      type({
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'organizerUserId?': 'string',
        'type?': "'GROUP_CALENDAR' | 'PERSONAL_LINK' | 'ROUND_ROBIN_CALENDAR'",
      }),
    )
    .output(CollectionResponseWithTotalExternalLinkMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduler202609MeetingsMeetingLinksBook: t.procedure
    .input(ExternalMeetingBookingSchema)
    .output(ExternalMeetingBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug: t.procedure
    .input(
      type({
        slug: 'string',
        timezone: 'string',
        'monthOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ExternalLinkAvailabilityAndBusyTimesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookSlug: t.procedure
    .input(type({ slug: 'string', timezone: 'string' }))
    .output(ExternalBookingInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
