import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphBookingAppointmentCollectionResponseSchema,
  MicrosoftGraphBookingAppointmentSchema,
  MicrosoftGraphBookingBusinessCollectionResponseSchema,
  MicrosoftGraphBookingBusinessSchema,
  MicrosoftGraphBookingCurrencyCollectionResponseSchema,
  MicrosoftGraphBookingCurrencySchema,
  MicrosoftGraphBookingCustomQuestionCollectionResponseSchema,
  MicrosoftGraphBookingCustomQuestionSchema,
  MicrosoftGraphBookingCustomerBaseCollectionResponseSchema,
  MicrosoftGraphBookingCustomerBaseSchema,
  MicrosoftGraphBookingServiceCollectionResponseSchema,
  MicrosoftGraphBookingServiceSchema,
  MicrosoftGraphBookingStaffMemberBaseCollectionResponseSchema,
  MicrosoftGraphBookingStaffMemberBaseSchema,
  MicrosoftGraphDateTimeTimeZoneSchema,
  MicrosoftGraphSolutionsRootSchema,
  MicrosoftGraphStaffAvailabilityItemSchema,
} from '../components'

const t = initTRPC.create()

export const solutionsRouter = t.router({
  getSolutions: t.procedure
    .input(
      type({
        '$select?': type("'bookingBusinesses' | 'bookingCurrencies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'bookingBusinesses' | 'bookingCurrencies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSolutionsRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutions: t.procedure
    .input(MicrosoftGraphSolutionsRootSchema)
    .output(MicrosoftGraphSolutionsRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinesses: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'address',
            'address desc',
            'businessHours',
            'businessHours desc',
            'businessType',
            'businessType desc',
            'defaultCurrencyIso',
            'defaultCurrencyIso desc',
            'displayName',
            'displayName desc',
            'email',
            'email desc',
            'isPublished',
            'isPublished desc',
            'languageTag',
            'languageTag desc',
            'phone',
            'phone desc',
            'publicUrl',
            'publicUrl desc',
            'schedulingPolicy',
            'schedulingPolicy desc',
            'webSiteUrl',
            'webSiteUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'address',
            'businessHours',
            'businessType',
            'defaultCurrencyIso',
            'displayName',
            'email',
            'isPublished',
            'languageTag',
            'phone',
            'publicUrl',
            'schedulingPolicy',
            'webSiteUrl',
            'appointments',
            'calendarView',
            'customers',
            'customQuestions',
            'services',
            'staffMembers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appointments' | 'calendarView' | 'customers' | 'customQuestions' | 'services' | 'staffMembers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphBookingBusinessCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinesses: t.procedure
    .input(MicrosoftGraphBookingBusinessSchema)
    .output(MicrosoftGraphBookingBusinessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'address',
            'businessHours',
            'businessType',
            'defaultCurrencyIso',
            'displayName',
            'email',
            'isPublished',
            'languageTag',
            'phone',
            'publicUrl',
            'schedulingPolicy',
            'webSiteUrl',
            'appointments',
            'calendarView',
            'customers',
            'customQuestions',
            'services',
            'staffMembers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appointments' | 'calendarView' | 'customers' | 'customQuestions' | 'services' | 'staffMembers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphBookingBusinessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingBusinessSchema }))
    .output(MicrosoftGraphBookingBusinessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'additionalInformation',
            'additionalInformation desc',
            'anonymousJoinWebUrl',
            'anonymousJoinWebUrl desc',
            'customers',
            'customers desc',
            'customerTimeZone',
            'customerTimeZone desc',
            'duration',
            'duration desc',
            'endDateTime',
            'endDateTime desc',
            'filledAttendeesCount',
            'filledAttendeesCount desc',
            'isLocationOnline',
            'isLocationOnline desc',
            'joinWebUrl',
            'joinWebUrl desc',
            'maximumAttendeesCount',
            'maximumAttendeesCount desc',
            'optOutOfCustomerEmail',
            'optOutOfCustomerEmail desc',
            'postBuffer',
            'postBuffer desc',
            'preBuffer',
            'preBuffer desc',
            'price',
            'price desc',
            'priceType',
            'priceType desc',
            'reminders',
            'reminders desc',
            'selfServiceAppointmentId',
            'selfServiceAppointmentId desc',
            'serviceId',
            'serviceId desc',
            'serviceLocation',
            'serviceLocation desc',
            'serviceName',
            'serviceName desc',
            'serviceNotes',
            'serviceNotes desc',
            'smsNotificationsEnabled',
            'smsNotificationsEnabled desc',
            'staffMemberIds',
            'staffMemberIds desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'additionalInformation',
            'anonymousJoinWebUrl',
            'customers',
            'customerTimeZone',
            'duration',
            'endDateTime',
            'filledAttendeesCount',
            'isLocationOnline',
            'joinWebUrl',
            'maximumAttendeesCount',
            'optOutOfCustomerEmail',
            'postBuffer',
            'preBuffer',
            'price',
            'priceType',
            'reminders',
            'selfServiceAppointmentId',
            'serviceId',
            'serviceLocation',
            'serviceName',
            'serviceNotes',
            'smsNotificationsEnabled',
            'staffMemberIds',
            'startDateTime',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingAppointmentSchema }))
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsCount: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingAppointment-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'additionalInformation',
            'anonymousJoinWebUrl',
            'customers',
            'customerTimeZone',
            'duration',
            'endDateTime',
            'filledAttendeesCount',
            'isLocationOnline',
            'joinWebUrl',
            'maximumAttendeesCount',
            'optOutOfCustomerEmail',
            'postBuffer',
            'preBuffer',
            'price',
            'priceType',
            'reminders',
            'selfServiceAppointmentId',
            'serviceId',
            'serviceLocation',
            'serviceName',
            'serviceNotes',
            'smsNotificationsEnabled',
            'staffMemberIds',
            'startDateTime',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', 'bookingAppointment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingAppointment-id': 'string',
        body: MicrosoftGraphBookingAppointmentSchema,
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentIdMicrosoftGraphCancel:
    t.procedure
      .input(
        type({
          'bookingBusiness-id': 'string',
          'bookingAppointment-id': 'string',
          'cancellationMessage?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'additionalInformation',
            'additionalInformation desc',
            'anonymousJoinWebUrl',
            'anonymousJoinWebUrl desc',
            'customers',
            'customers desc',
            'customerTimeZone',
            'customerTimeZone desc',
            'duration',
            'duration desc',
            'endDateTime',
            'endDateTime desc',
            'filledAttendeesCount',
            'filledAttendeesCount desc',
            'isLocationOnline',
            'isLocationOnline desc',
            'joinWebUrl',
            'joinWebUrl desc',
            'maximumAttendeesCount',
            'maximumAttendeesCount desc',
            'optOutOfCustomerEmail',
            'optOutOfCustomerEmail desc',
            'postBuffer',
            'postBuffer desc',
            'preBuffer',
            'preBuffer desc',
            'price',
            'price desc',
            'priceType',
            'priceType desc',
            'reminders',
            'reminders desc',
            'selfServiceAppointmentId',
            'selfServiceAppointmentId desc',
            'serviceId',
            'serviceId desc',
            'serviceLocation',
            'serviceLocation desc',
            'serviceName',
            'serviceName desc',
            'serviceNotes',
            'serviceNotes desc',
            'smsNotificationsEnabled',
            'smsNotificationsEnabled desc',
            'staffMemberIds',
            'staffMemberIds desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'additionalInformation',
            'anonymousJoinWebUrl',
            'customers',
            'customerTimeZone',
            'duration',
            'endDateTime',
            'filledAttendeesCount',
            'isLocationOnline',
            'joinWebUrl',
            'maximumAttendeesCount',
            'optOutOfCustomerEmail',
            'postBuffer',
            'preBuffer',
            'price',
            'priceType',
            'reminders',
            'selfServiceAppointmentId',
            'serviceId',
            'serviceLocation',
            'serviceName',
            'serviceNotes',
            'smsNotificationsEnabled',
            'staffMemberIds',
            'startDateTime',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingAppointmentSchema }))
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewCount: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingAppointment-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'additionalInformation',
            'anonymousJoinWebUrl',
            'customers',
            'customerTimeZone',
            'duration',
            'endDateTime',
            'filledAttendeesCount',
            'isLocationOnline',
            'joinWebUrl',
            'maximumAttendeesCount',
            'optOutOfCustomerEmail',
            'postBuffer',
            'preBuffer',
            'price',
            'priceType',
            'reminders',
            'selfServiceAppointmentId',
            'serviceId',
            'serviceLocation',
            'serviceName',
            'serviceNotes',
            'smsNotificationsEnabled',
            'staffMemberIds',
            'startDateTime',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', 'bookingAppointment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingAppointment-id': 'string',
        body: MicrosoftGraphBookingAppointmentSchema,
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentIdMicrosoftGraphCancel:
    t.procedure
      .input(
        type({
          'bookingBusiness-id': 'string',
          'bookingAppointment-id': 'string',
          'cancellationMessage?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'answerInputType' | 'answerInputType desc' | 'answerOptions' | 'answerOptions desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'answerInputType' | 'answerOptions' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingCustomQuestionSchema }),
    )
    .output(MicrosoftGraphBookingCustomQuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsCount: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingCustomQuestion-id': 'string',
        '$select?': type("'id' | 'answerInputType' | 'answerOptions' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(type({ 'bookingBusiness-id': 'string', 'bookingCustomQuestion-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(
        type({
          'bookingBusiness-id': 'string',
          'bookingCustomQuestion-id': 'string',
          body: MicrosoftGraphBookingCustomQuestionSchema,
        }),
      )
      .output(MicrosoftGraphBookingCustomQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingCustomerBaseSchema }))
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersCount: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingCustomerBase-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', 'bookingCustomerBase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingCustomerBase-id': 'string',
        body: MicrosoftGraphBookingCustomerBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphGetStaffAvailability: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'endDateTime?': MicrosoftGraphDateTimeTimeZoneSchema,
        'staffIds?': 'string[]',
        'startDateTime?': MicrosoftGraphDateTimeTimeZoneSchema,
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphStaffAvailabilityItemSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphPublish: t.procedure
    .input(type({ 'bookingBusiness-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphUnpublish: t.procedure
    .input(type({ 'bookingBusiness-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'additionalInformation',
            'additionalInformation desc',
            'customQuestions',
            'customQuestions desc',
            'defaultDuration',
            'defaultDuration desc',
            'defaultLocation',
            'defaultLocation desc',
            'defaultPrice',
            'defaultPrice desc',
            'defaultPriceType',
            'defaultPriceType desc',
            'defaultReminders',
            'defaultReminders desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'isAnonymousJoinEnabled',
            'isAnonymousJoinEnabled desc',
            'isHiddenFromCustomers',
            'isHiddenFromCustomers desc',
            'isLocationOnline',
            'isLocationOnline desc',
            'languageTag',
            'languageTag desc',
            'maximumAttendeesCount',
            'maximumAttendeesCount desc',
            'notes',
            'notes desc',
            'postBuffer',
            'postBuffer desc',
            'preBuffer',
            'preBuffer desc',
            'schedulingPolicy',
            'schedulingPolicy desc',
            'smsNotificationsEnabled',
            'smsNotificationsEnabled desc',
            'staffMemberIds',
            'staffMemberIds desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'additionalInformation',
            'customQuestions',
            'defaultDuration',
            'defaultLocation',
            'defaultPrice',
            'defaultPriceType',
            'defaultReminders',
            'description',
            'displayName',
            'isAnonymousJoinEnabled',
            'isHiddenFromCustomers',
            'isLocationOnline',
            'languageTag',
            'maximumAttendeesCount',
            'notes',
            'postBuffer',
            'preBuffer',
            'schedulingPolicy',
            'smsNotificationsEnabled',
            'staffMemberIds',
            'webUrl',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingServiceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingServiceSchema }))
    .output(MicrosoftGraphBookingServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesCount: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingService-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'additionalInformation',
            'customQuestions',
            'defaultDuration',
            'defaultLocation',
            'defaultPrice',
            'defaultPriceType',
            'defaultReminders',
            'description',
            'displayName',
            'isAnonymousJoinEnabled',
            'isHiddenFromCustomers',
            'isLocationOnline',
            'languageTag',
            'maximumAttendeesCount',
            'notes',
            'postBuffer',
            'preBuffer',
            'schedulingPolicy',
            'smsNotificationsEnabled',
            'staffMemberIds',
            'webUrl',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', 'bookingService-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingService-id': 'string',
        body: MicrosoftGraphBookingServiceSchema,
      }),
    )
    .output(MicrosoftGraphBookingServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      type({ 'bookingBusiness-id': 'string', body: MicrosoftGraphBookingStaffMemberBaseSchema }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersCount: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingStaffMemberBase-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(type({ 'bookingBusiness-id': 'string', 'bookingStaffMemberBase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      type({
        'bookingBusiness-id': 'string',
        'bookingStaffMemberBase-id': 'string',
        body: MicrosoftGraphBookingStaffMemberBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrencies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'symbol' | 'symbol desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'symbol'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingCurrencyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingCurrencies: t.procedure
    .input(MicrosoftGraphBookingCurrencySchema)
    .output(MicrosoftGraphBookingCurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      type({
        'bookingCurrency-id': 'string',
        '$select?': type("'id' | 'symbol'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBookingCurrencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(type({ 'bookingCurrency-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(type({ 'bookingCurrency-id': 'string', body: MicrosoftGraphBookingCurrencySchema }))
    .output(MicrosoftGraphBookingCurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
