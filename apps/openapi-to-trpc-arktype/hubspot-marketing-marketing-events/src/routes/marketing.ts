import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttendanceCountersSchema,
  BatchInputMarketingEventCreateRequestParamsSchema,
  BatchInputMarketingEventExternalUniqueIdentifierSchema,
  BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
  BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  BatchResponseMarketingEventPublicDefaultResponseSchema,
  BatchResponseMarketingEventPublicDefaultResponseV2Schema,
  BatchResponseSubscriberEmailResponseSchema,
  BatchResponseSubscriberVidResponseSchema,
  CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
  CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
  CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
  CollectionResponseWithTotalParticipationBreakdownSchema,
  CollectionResponseWithTotalPublicListSchema,
  EventDetailSettingsSchema,
  MarketingEventCreateRequestParamsSchema,
  MarketingEventDefaultResponseSchema,
  MarketingEventEmailSubscriberSchema,
  MarketingEventPublicDefaultResponseSchema,
  MarketingEventPublicDefaultResponseV2Schema,
  MarketingEventPublicReadResponseSchema,
  MarketingEventPublicReadResponseV2Schema,
  MarketingEventSubscriberSchema,
  PropertyValueSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingMarketingEvents202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists: t.procedure
    .input(type({ externalAccountId: 'string', externalEventId: 'string' }))
    .output(CollectionResponseWithTotalPublicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(type({ externalAccountId: 'string', externalEventId: 'string', listId: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(type({ externalAccountId: 'string', externalEventId: 'string', listId: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609AssociationsMarketingEventIdLists: t.procedure
    .input(type({ marketingEventId: 'string' }))
    .output(CollectionResponseWithTotalPublicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(type({ listId: 'string', marketingEventId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(type({ listId: 'string', marketingEventId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreate: t.procedure
    .input(
      type({
        externalEventId: 'string',
        subscriberState: 'string',
        'externalAccountId?': 'string',
        inputs: type(MarketingEventSubscriberSchema)
          .array()
          .describe('List of HubSpot contacts to subscribe to the marketing event'),
      }),
    )
    .output(BatchResponseSubscriberVidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreate: t.procedure
    .input(
      type({
        externalEventId: 'string',
        subscriberState: 'string',
        'externalAccountId?': 'string',
        inputs: type(MarketingEventEmailSubscriberSchema)
          .array()
          .describe('List of marketing event details to create or update'),
      }),
    )
    .output(BatchResponseSubscriberEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609BatchArchive: t.procedure
    .input(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609BatchUpdate: t.procedure
    .input(BatchInputMarketingEventPublicUpdateRequestFullV2Schema)
    .output(BatchResponseMarketingEventPublicDefaultResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609Events: t.procedure
    .input(MarketingEventCreateRequestParamsSchema)
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsDelete: t.procedure
    .input(BatchInputMarketingEventExternalUniqueIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609EventsSearch: t.procedure
    .input(type({ q: 'string' }))
    .output(CollectionResponseSearchPublicResponseWrapperNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsUpsert: t.procedure
    .input(BatchInputMarketingEventCreateRequestParamsSchema)
    .output(BatchResponseMarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(type({ externalEventId: 'string', externalAccountId: 'string' }))
    .output(MarketingEventPublicReadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      type({
        externalEventId: 'string',
        customProperties: type(PropertyValueSchema)
          .array()
          .describe(
            "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
          ),
        'endDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date and time of the marketing event.'),
        'eventCancelled?': type('boolean').describe(
          'Indicates if the marketing event has been cancelled.  Defaults to `false`',
        ),
        'eventCompleted?': type('boolean').describe(
          'Indicates if the marketing event has been completed.  Defaults to `false`',
        ),
        'eventDescription?': type('string').describe('The description of the marketing event.'),
        eventName: type('string').describe('The name of the marketing event.'),
        eventOrganizer: type('string').describe(
          'The name of the organizer of the marketing event.',
        ),
        'eventType?': type('string').describe(
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        ),
        'eventUrl?': type('string').describe(
          'A URL in the external event application where the marketing event can be managed.',
        ),
        externalAccountId: type('string').describe(
          'The accountId that is associated with this marketing event in the external event application.',
        ),
        'startDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date and time of the marketing event.'),
      }),
    )
    .output(MarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(type({ externalEventId: 'string', externalAccountId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      type({
        externalEventId: 'string',
        externalAccountId: 'string',
        customProperties: type(PropertyValueSchema)
          .array()
          .describe(
            "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
          ),
        'endDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date and time of the marketing event.'),
        'eventCancelled?': type('boolean').describe(
          'Indicates if the marketing event has been cancelled. Defaults to `false`',
        ),
        'eventCompleted?': type('boolean').describe(
          'Indicates if the marketing event has been completed. Defaults to `false`',
        ),
        'eventDescription?': type('string').describe('The description of the marketing event.'),
        'eventName?': type('string').describe('The name of the marketing event.'),
        'eventOrganizer?': type('string').describe(
          'The name of the organizer of the marketing event.',
        ),
        'eventType?': type('string').describe(
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        ),
        'eventUrl?': type('string').describe(
          'A URL in the external event application where the marketing event can be managed.',
        ),
        'startDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date and time of the marketing event.'),
      }),
    )
    .output(MarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdCancel: t.procedure
    .input(type({ externalEventId: 'string', externalAccountId: 'string' }))
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdComplete: t.procedure
    .input(
      type({
        externalEventId: 'string',
        externalAccountId: 'string',
        endDateTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date and time of the marketing event in ISO 8601 format'),
        startDateTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date and time of the marketing event in ISO 8601 format'),
      }),
    )
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsert: t.procedure
    .input(
      type({
        externalEventId: 'string',
        subscriberState: 'string',
        externalAccountId: 'string',
        inputs: type(MarketingEventEmailSubscriberSchema)
          .array()
          .describe('List of marketing event details to create or update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsert: t.procedure
    .input(
      type({
        externalEventId: 'string',
        subscriberState: 'string',
        externalAccountId: 'string',
        inputs: type(MarketingEventSubscriberSchema)
          .array()
          .describe('List of HubSpot contacts to subscribe to the marketing event'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown: t.procedure
    .input(
      type({
        contactIdentifier: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'state?': 'string',
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId: t.procedure
    .input(type({ externalAccountId: 'string', externalEventId: 'string' }))
    .output(AttendanceCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown:
    t.procedure
      .input(
        type({
          externalAccountId: 'string',
          externalEventId: 'string',
          'after?': 'string',
          'contactIdentifier?': 'string',
          'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'state?': 'string',
        }),
      )
      .output(CollectionResponseWithTotalParticipationBreakdownSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventId: t.procedure
    .input(
      type({
        marketingEventId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AttendanceCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown: t.procedure
    .input(
      type({
        marketingEventId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'after?': 'string',
        'contactIdentifier?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'state?': 'string',
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EventDetailSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        eventDetailsUrl: type('string').describe(
          'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
        ),
      }),
    )
    .output(EventDetailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ExternalEventIdIdentifiers: t.procedure
    .input(type({ externalEventId: 'string' }))
    .output(CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ObjectId: t.procedure
    .input(type({ objectId: 'string' }))
    .output(MarketingEventPublicReadResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609ObjectId: t.procedure
    .input(type({ objectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609ObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        customProperties: type(PropertyValueSchema)
          .array()
          .describe('An array of custom properties associated with the event.'),
        'endDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date and time of the marketing event'),
        'eventCancelled?': type('boolean').describe(
          'Indicates if the marketing event has been cancelled',
        ),
        'eventDescription?': type('string').describe('The description of the marketing event'),
        'eventName?': type('string').describe('The name of the marketing event'),
        'eventOrganizer?': type('string').describe(
          'The name of the organizer of the marketing event',
        ),
        'eventType?': type('string').describe('The type of the marketing event'),
        'eventUrl?': type('string').describe(
          'A URL in the external event application where the marketing event can be managed',
        ),
        'startDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date and time of the marketing event'),
      }),
    )
    .output(MarketingEventPublicDefaultResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreate: t.procedure
    .input(
      type({
        objectId: 'string',
        subscriberState: 'string',
        inputs: type(MarketingEventSubscriberSchema)
          .array()
          .describe('List of HubSpot contacts to subscribe to the marketing event'),
      }),
    )
    .output(BatchResponseSubscriberVidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreate: t.procedure
    .input(
      type({
        objectId: 'string',
        subscriberState: 'string',
        inputs: type(MarketingEventEmailSubscriberSchema)
          .array()
          .describe('List of marketing event details to create or update'),
      }),
    )
    .output(BatchResponseSubscriberEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
