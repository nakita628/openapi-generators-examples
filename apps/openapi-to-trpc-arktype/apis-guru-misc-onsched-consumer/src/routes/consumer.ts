import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressUpdateModelSchema,
  AppointmentInitialViewModelSchema,
  AppointmentListViewModelSchema,
  AppointmentNoShowModelSchema,
  AppointmentViewModelSchema,
  AvailabilityDayViewModelSchema,
  AvailabilityViewModelSchema,
  BookingFieldItemSchema,
  BookingFieldListViewModelSchema,
  ContactUpdateModelSchema,
  CountryViewModelSchema,
  CustomFieldDefinitionListViewModelSchema,
  CustomFieldInputModelSchema,
  CustomFieldUpdateModelSchema,
  CustomerInputModelSchema,
  CustomerListViewModelSchema,
  CustomerViewModelSchema,
  LocationListViewModelSchema,
  LocationViewModelSchema,
  ResourceGroupListViewModelSchema,
  ResourceGroupViewModelSchema,
  ResourceListViewModelSchema,
  ResourceServiceListViewModelSchema,
  ResourceViewModelSchema,
  ServiceAllocationListViewModelSchema,
  ServiceAllocationViewModelSchema,
  ServiceGroupListViewModelSchema,
  ServiceGroupViewModelSchema,
  ServiceListViewModelSchema,
  ServiceSortOrderSchema,
  ServiceViewModelSchema,
  ServicesScopeSchema,
  StateViewModelSchema,
  UnavailableTimeListViewModelSchema,
} from '../components'

const t = initTRPC.create()

export const consumerRouter = t.router({
  getConsumerV1Appointments: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'email?': 'string',
        'lastname?': 'string',
        'phone?': 'string',
        'serviceId?': 'string',
        'calendarId?': 'string',
        'resourceId?': 'string',
        'customerId?': 'string',
        'serviceAllocationId?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': 'string',
        'bookedBy?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AppointmentListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumerV1Appointments: t.procedure
    .input(
      type({
        'completeBooking?': 'string',
        'appointmentBookingFields?': type(type(BookingFieldItemSchema).array()).or('null'),
        'bookedBy?': 'string | null',
        'bookingWindowId?': 'string | null',
        'calendarId?': 'string | null',
        'customFields?': CustomFieldInputModelSchema,
        'customerBookingFields?': type(type(BookingFieldItemSchema).array()).or('null'),
        'customerId?': 'string | null',
        'customerMessage?': 'string | null',
        'email?': 'string | null',
        'endDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'groupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'location?': 'string | null',
        'locationId?': 'string | null',
        'name?': 'string | null',
        'notes?': 'string | null',
        'phone?': 'string | null',
        'phoneType?': 'string | null',
        'resourceGroupId?': 'string | null',
        'resourceId?': 'string | null',
        'resourceIds?': 'string | null',
        'serviceAllocationId?': 'string | null',
        'serviceId?': 'string | null',
        'startDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'timezoneName?': 'string | null',
        'travelAppointmentId?': 'string | null',
        'travelTimeMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AppointmentInitialViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsBookingfields: t.procedure
    .input(type({ 'locationId?': 'string' }))
    .output(BookingFieldListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsCustomfields: t.procedure
    .input(type({ 'locationId?': 'string' }))
    .output(CustomFieldDefinitionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AppointmentViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1AppointmentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdBook: t.procedure
    .input(
      type({
        id: 'string',
        'appointmentBookingFields?': type(type(BookingFieldItemSchema).array()).or('null'),
        'customFields?': CustomFieldInputModelSchema,
        'customerBookingFields?': type(type(BookingFieldItemSchema).array()).or('null'),
        'customerMessage?': 'string | null',
        'email?': 'string | null',
        'groupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'name?': 'string | null',
        'notes?': 'string | null',
        'phone?': 'string | null',
        'phoneExt?': 'string | null',
        'phoneType?': 'string | null',
      }),
    )
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdCancel: t.procedure
    .input(type({ id: 'string' }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdConfirm: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'undo?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdNoshow: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: AppointmentNoShowModelSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReschedule: t.procedure
    .input(
      type({
        id: 'string',
        'endDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'resourceId?': 'string | null',
        'resourceIds?': 'string | null',
        'serviceId?': 'string | null',
        'startDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'travelAppointmentId?': 'string | null',
        'travelTimeMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReserve: t.procedure
    .input(
      type({
        id: 'string',
        'sendNotifications?': 'boolean',
        'appointmentBookingFields?': type(type(BookingFieldItemSchema).array()).or('null'),
        'customFields?': CustomFieldInputModelSchema,
        'customerBookingFields?': type(type(BookingFieldItemSchema).array()).or('null'),
        'customerMessage?': 'string | null',
        'email?': 'string | null',
        'name?': 'string | null',
        'notes?': 'string | null',
        'phone?': 'string | null',
        'phoneExt?': 'string | null',
        'phoneType?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDate: t.procedure
    .input(
      type({
        serviceId: 'string',
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'locationId?': 'string',
        'resourceId?': 'string',
        'resourceGroupId?': 'string',
        'resourceIds?': 'string',
        'roundRobin?': 'string',
        'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'timezoneName?': 'string',
        'tzOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'destination?': 'string',
        'dayAvailabilityStartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dayAvailability?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'firstDayAvailable?': 'boolean',
      }),
    )
    .output(AvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateDays: t.procedure
    .input(
      type({
        serviceId: 'string',
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'locationId?': 'string',
        'resourceId?': 'string',
        'tzOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AvailabilityDayViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable: t.procedure
    .input(
      type({
        serviceId: 'string',
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'locationId?': 'string',
        'resourceId?': 'string',
        'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tzOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'skipTimePastUnavailability?': 'boolean',
      }),
    )
    .output(UnavailableTimeListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Customers: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'groupId?': 'string',
        'email?': 'string',
        'lastname?': 'string',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CustomerListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumerV1Customers: t.procedure
    .input(CustomerInputModelSchema)
    .output(CustomerViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersBookingfields: t.procedure
    .input(type({ 'locationId?': 'string' }))
    .output(BookingFieldListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersCountries: t.procedure
    .output(type(CountryViewModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersCustomfields: t.procedure
    .input(type({ 'locationId?': 'string', 'leadQuestions?': 'boolean' }))
    .output(CustomFieldDefinitionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersStates: t.procedure
    .input(type({ 'country?': 'string' }))
    .output(type(StateViewModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersId: t.procedure
    .input(type({ id: 'string' }))
    .output(CustomerViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1CustomersId: t.procedure
    .input(
      type({
        id: 'string',
        'address?': AddressUpdateModelSchema,
        'contact?': ContactUpdateModelSchema,
        'customFields?': CustomFieldUpdateModelSchema,
        'email?': 'string | null',
        'firstname?': 'string | null',
        'lastname?': 'string | null',
        'locationId?': 'string | null',
        'name?': 'string | null',
        'notificationType?': type('string | null').describe(
          '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS',
        ),
        'stripeCustomerId?': 'string | null',
        'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1CustomersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConsumerV1Locations: t.procedure
    .input(
      type({
        'name?': 'string',
        'nearestTo?': 'string',
        'proximity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'units?': 'string',
        'serviceId?': 'string',
        'friendlyId?': 'string',
        'regionId?': 'string',
        'ignorePrimary?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(LocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1LocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resourcegroups: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceGroupListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcegroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resources: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'resourceGroupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'email?': 'string',
        'name?': 'string',
        'sortOrder?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ResourceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesIdServices: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Servicegroups: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceGroupListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicegroupsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ServiceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Services: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'serviceGroupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'defaultService?': 'boolean',
        'allLocations?': 'boolean',
        'scope?': ServicesScopeSchema,
        'name?': 'string',
        'serviceId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortOrder?': ServiceSortOrderSchema,
        'sortDescending?': 'boolean',
      }),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesAllocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesIdAllocations: t.procedure
    .input(
      type({
        id: 'string',
        'locationId?': 'string',
        'resourceId?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesIdResources: t.procedure
    .input(
      type({
        id: 'string',
        'locationId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
