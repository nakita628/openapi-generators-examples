import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressInputModelSchema = v.partial(
  v.strictObject({
    addressLine1: v.nullable(v.string()),
    addressLine2: v.nullable(v.string()),
    city: v.nullable(v.string()),
    country: v.nullable(v.string()),
    postalCode: v.nullable(v.string()),
    state: v.nullable(v.string()),
  }),
)

export type AddressInputModel = v.InferOutput<typeof AddressInputModelSchema>

export const AddressUpdateModelSchema = v.partial(
  v.strictObject({
    addressLine1: v.nullable(v.string()),
    addressLine2: v.nullable(v.string()),
    city: v.nullable(v.string()),
    country: v.nullable(v.string()),
    postalCode: v.nullable(v.string()),
    state: v.nullable(v.string()),
  }),
)

export type AddressUpdateModel = v.InferOutput<typeof AddressUpdateModelSchema>

export const AddressViewModelSchema = v.partial(
  v.strictObject({
    addressLine1: v.nullable(v.string()),
    addressLine2: v.nullable(v.string()),
    city: v.nullable(v.string()),
    country: v.nullable(v.string()),
    postalCode: v.nullable(v.string()),
    state: v.nullable(v.string()),
  }),
)

export type AddressViewModel = v.InferOutput<typeof AddressViewModelSchema>

export const AppoinmentBookingFormsViewModelSchema = v.partial(
  v.strictObject({
    bookingConfirmationPage: v.nullable(v.string()),
    bookingForm: v.nullable(v.string()),
  }),
)

export type AppoinmentBookingFormsViewModel = v.InferOutput<
  typeof AppoinmentBookingFormsViewModelSchema
>

export const AppointmentAuditViewModelSchema = v.partial(
  v.strictObject({
    appointmentId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    modificationType: v.nullable(v.string()),
    modifiedBy: v.nullable(v.string()),
    modifiedOn: v.nullable(v.string()),
    notesAfter: v.nullable(v.string()),
    notesBefore: v.nullable(v.string()),
    statusAfter: v.nullable(v.string()),
    statusBefore: v.nullable(v.string()),
  }),
)

export type AppointmentAuditViewModel = v.InferOutput<typeof AppointmentAuditViewModelSchema>

export const BookingFieldItemSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), value: v.nullable(v.string()) }),
)

export type BookingFieldItem = v.InferOutput<typeof BookingFieldItemSchema>

export const CustomFieldInputModelSchema = v.partial(
  v.strictObject({
    field1: v.nullable(v.string()),
    field10: v.nullable(v.string()),
    field2: v.nullable(v.string()),
    field3: v.nullable(v.string()),
    field4: v.nullable(v.string()),
    field5: v.nullable(v.string()),
    field6: v.nullable(v.string()),
    field7: v.nullable(v.string()),
    field8: v.nullable(v.string()),
    field9: v.nullable(v.string()),
  }),
)

export type CustomFieldInputModel = v.InferOutput<typeof CustomFieldInputModelSchema>

export const AppointmentBookModelSchema = v.partial(
  v.strictObject({
    appointmentBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
    customFields: CustomFieldInputModelSchema,
    customerBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
    customerMessage: v.nullable(v.string()),
    email: v.nullable(v.string()),
    groupSize: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    name: v.nullable(v.string()),
    notes: v.nullable(v.string()),
    phone: v.nullable(v.string()),
    phoneExt: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
  }),
)

export type AppointmentBookModel = v.InferOutput<typeof AppointmentBookModelSchema>

export const AppointmentCustomerViewModelSchema = v.partial(
  v.strictObject({ appointmentId: v.nullable(v.string()), customerId: v.nullable(v.string()) }),
)

export type AppointmentCustomerViewModel = v.InferOutput<typeof AppointmentCustomerViewModelSchema>

export const AppointmentInitialModelSchema = v.partial(
  v.strictObject({
    appointmentBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
    bookedBy: v.nullable(v.string()),
    bookingWindowId: v.nullable(v.string()),
    calendarId: v.nullable(v.string()),
    customFields: CustomFieldInputModelSchema,
    customerBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
    customerId: v.nullable(v.string()),
    customerMessage: v.nullable(v.string()),
    email: v.nullable(v.string()),
    endDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    groupSize: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    location: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notes: v.nullable(v.string()),
    phone: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
    resourceGroupId: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceIds: v.nullable(v.string()),
    serviceAllocationId: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    startDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    timezoneName: v.nullable(v.string()),
    travelAppointmentId: v.nullable(v.string()),
    travelTimeMins: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AppointmentInitialModel = v.InferOutput<typeof AppointmentInitialModelSchema>

export const BookingFieldListItemViewModelSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    leadAnswerScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    leadRoutingEntityId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    leadRoutingEntityType: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
    value: v.nullable(v.string()),
  }),
)

export type BookingFieldListItemViewModel = v.InferOutput<
  typeof BookingFieldListItemViewModelSchema
>

export const BookingFieldViewModelSchema = v.partial(
  v.strictObject({
    businessId: v.nullable(v.string()),
    companyId: v.nullable(v.string()),
    fieldLabel: v.nullable(v.string()),
    fieldLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fieldListItems: v.nullable(v.array(BookingFieldListItemViewModelSchema)),
    fieldName: v.nullable(v.string()),
    fieldRequired: v.boolean(),
    fieldType: v.nullable(v.string()),
    id: v.nullable(v.string()),
    leadQuestion: v.boolean(),
    leadQuestionWeight: v.number(),
    object: v.nullable(v.string()),
    sortKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BookingFieldViewModel = v.InferOutput<typeof BookingFieldViewModelSchema>

export const CustomFieldViewModelSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), value: v.nullable(v.string()) }),
)

export type CustomFieldViewModel = v.InferOutput<typeof CustomFieldViewModelSchema>

export const AppointmentResourceViewModelSchema = v.partial(
  v.strictObject({
    appointmentId: v.nullable(v.string()),
    resourceEmail: v.nullable(v.string()),
    resourceGroupId: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceImageUrl: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
  }),
)

export type AppointmentResourceViewModel = v.InferOutput<typeof AppointmentResourceViewModelSchema>

export const AppointmentInitialViewModelSchema = v.partial(
  v.strictObject({
    appointmentBookingFields: v.nullable(v.array(BookingFieldViewModelSchema)),
    auditTrail: v.nullable(v.array(AppointmentAuditViewModelSchema)),
    bookedBy: v.nullable(v.string()),
    bookingForms: AppoinmentBookingFormsViewModelSchema,
    businessName: v.nullable(v.string()),
    calendarId: v.nullable(v.string()),
    confirmationNumber: v.nullable(v.string()),
    confirmed: v.boolean(),
    createDate: v.nullable(v.string()),
    customFields: v.nullable(v.record(v.string(), CustomFieldViewModelSchema)),
    customerBookingFields: v.nullable(v.array(BookingFieldViewModelSchema)),
    customerId: v.nullable(v.string()),
    customerMessage: v.nullable(v.string()),
    customers: v.nullable(v.array(AppointmentCustomerViewModelSchema)),
    date: v.nullable(v.string()),
    dateInternational: v.nullable(v.string()),
    downloadIcsUrl: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    email: v.nullable(v.string()),
    emailConfirmationSent: v.nullable(v.string()),
    emailReminderSent: v.nullable(v.string()),
    endDateTime: v.nullable(v.string()),
    firstname: v.nullable(v.string()),
    groupSize: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    id: v.nullable(v.string()),
    ipAddress: v.nullable(v.string()),
    lastModifiedBy: v.nullable(v.string()),
    lastModifiedOn: v.nullable(v.string()),
    lastname: v.nullable(v.string()),
    latitude: v.nullable(v.string()),
    location: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    longitude: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notes: v.nullable(v.string()),
    object: v.nullable(v.string()),
    onlineBooking: v.nullable(v.boolean()),
    paymentStatus: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    phone: v.nullable(v.string()),
    phoneExt: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
    rescheduledId: v.nullable(v.string()),
    resourceEmail: v.nullable(v.string()),
    resourceGroupId: v.nullable(v.string()),
    resourceGroupName: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceImageUrl: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
    resources: v.nullable(v.array(AppointmentResourceViewModelSchema)),
    serviceAllocationId: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    serviceImageUrl: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
    smsConfirmationSent: v.nullable(v.string()),
    smsReminderSent: v.nullable(v.string()),
    startDateTime: v.nullable(v.string()),
    status: v.nullable(v.string()),
    stripeChargeId: v.nullable(v.string()),
    stripeRefundId: v.nullable(v.string()),
    time: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezone: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    timezoneIana: v.nullable(v.string()),
    timezoneId: v.nullable(v.string()),
  }),
)

export type AppointmentInitialViewModel = v.InferOutput<typeof AppointmentInitialViewModelSchema>

export const AppointmentViewModelSchema = v.partial(
  v.strictObject({
    auditTrail: v.nullable(v.array(AppointmentAuditViewModelSchema)),
    bookedBy: v.nullable(v.string()),
    businessName: v.nullable(v.string()),
    calendarId: v.nullable(v.string()),
    confirmationNumber: v.nullable(v.string()),
    confirmed: v.boolean(),
    createDate: v.nullable(v.string()),
    customFields: v.nullable(v.record(v.string(), CustomFieldViewModelSchema)),
    customerId: v.nullable(v.string()),
    customerMessage: v.nullable(v.string()),
    customers: v.nullable(v.array(AppointmentCustomerViewModelSchema)),
    date: v.nullable(v.string()),
    dateInternational: v.nullable(v.string()),
    downloadIcsUrl: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    email: v.nullable(v.string()),
    emailConfirmationSent: v.nullable(v.string()),
    emailReminderSent: v.nullable(v.string()),
    endDateTime: v.nullable(v.string()),
    firstname: v.nullable(v.string()),
    groupSize: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    id: v.nullable(v.string()),
    ipAddress: v.nullable(v.string()),
    lastModifiedBy: v.nullable(v.string()),
    lastModifiedOn: v.nullable(v.string()),
    lastname: v.nullable(v.string()),
    latitude: v.nullable(v.string()),
    location: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    longitude: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notes: v.nullable(v.string()),
    object: v.nullable(v.string()),
    onlineBooking: v.nullable(v.boolean()),
    paymentStatus: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    phone: v.nullable(v.string()),
    phoneExt: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
    rescheduledId: v.nullable(v.string()),
    resourceEmail: v.nullable(v.string()),
    resourceGroupId: v.nullable(v.string()),
    resourceGroupName: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceImageUrl: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
    resources: v.nullable(v.array(AppointmentResourceViewModelSchema)),
    serviceAllocationId: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    serviceImageUrl: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
    smsConfirmationSent: v.nullable(v.string()),
    smsReminderSent: v.nullable(v.string()),
    startDateTime: v.nullable(v.string()),
    status: v.nullable(v.string()),
    stripeChargeId: v.nullable(v.string()),
    stripeRefundId: v.nullable(v.string()),
    time: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezone: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    timezoneIana: v.nullable(v.string()),
    timezoneId: v.nullable(v.string()),
  }),
)

export type AppointmentViewModel = v.InferOutput<typeof AppointmentViewModelSchema>

export const AppointmentListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(AppointmentViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type AppointmentListViewModel = v.InferOutput<typeof AppointmentListViewModelSchema>

export const AppointmentNoShowModelSchema = v.partial(v.strictObject({}))

export type AppointmentNoShowModel = v.InferOutput<typeof AppointmentNoShowModelSchema>

export const AppointmentReminderViewModelSchema = v.partial(
  v.strictObject({
    emailFirstReminder: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    emailFirstReminderInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    emailSecondReminder: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    emailSecondReminderInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    smsFirstReminder: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    smsFirstReminderInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    smsSecondReminder: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    smsSecondReminderInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AppointmentReminderViewModel = v.InferOutput<typeof AppointmentReminderViewModelSchema>

export const AppointmentRescheduleModelSchema = v.partial(
  v.strictObject({
    endDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    resourceId: v.nullable(v.string()),
    resourceIds: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    startDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    travelAppointmentId: v.nullable(v.string()),
    travelTimeMins: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AppointmentRescheduleModel = v.InferOutput<typeof AppointmentRescheduleModelSchema>

export const AppointmentReserveModelSchema = v.partial(
  v.strictObject({
    appointmentBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
    customFields: CustomFieldInputModelSchema,
    customerBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
    customerMessage: v.nullable(v.string()),
    email: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notes: v.nullable(v.string()),
    phone: v.nullable(v.string()),
    phoneExt: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
  }),
)

export type AppointmentReserveModel = v.InferOutput<typeof AppointmentReserveModelSchema>

export const AvailableDayViewModelSchema = v.partial(
  v.strictObject({
    available: v.boolean(),
    bookingCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookingLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    closed: v.boolean(),
    date: v.nullable(v.string()),
    object: v.nullable(v.string()),
    reason: v.nullable(v.string()),
    reasonCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AvailableDayViewModel = v.InferOutput<typeof AvailableDayViewModelSchema>

export const AvailabilityDayViewModelSchema = v.partial(
  v.strictObject({
    availableDays: v.nullable(v.array(AvailableDayViewModelSchema)),
    object: v.nullable(v.string()),
    resourceDescription: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
    serviceDescription: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
    tzRequested: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    url: v.nullable(v.string()),
  }),
)

export type AvailabilityDayViewModel = v.InferOutput<typeof AvailabilityDayViewModelSchema>

export const AvailableTimeViewModelSchema = v.partial(
  v.strictObject({
    allowableBookings: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    allowableCapacity: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    availableBookings: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    availableCapacity: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    date: v.nullable(v.string()),
    displayTime: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endDateTime: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    startDateTime: v.nullable(v.string()),
    time: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    travelAppointmentId: v.nullable(v.string()),
    travelTimeMins: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AvailableTimeViewModel = v.InferOutput<typeof AvailableTimeViewModelSchema>

export const AvailabilityViewModelSchema = v.partial(
  v.strictObject({
    availableDays: v.nullable(v.array(AvailableDayViewModelSchema)),
    availableTimes: v.nullable(v.array(AvailableTimeViewModelSchema)),
    businessName: v.nullable(v.string()),
    calendarId: v.nullable(v.string()),
    calendarResourceGroupId: v.nullable(v.string()),
    endDate: v.nullable(v.string()),
    firstAvailableDate: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    object: v.nullable(v.string()),
    resourceDescription: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceIds: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
    serviceDescription: v.nullable(v.string()),
    serviceDuration: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    serviceId: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
    startDate: v.nullable(v.string()),
    timezoneName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Returns the Timezone Name in IANA format if a TimezoneName was passed into an Availability call; otherwise this property is hidden',
      ),
    ),
    tzRequested: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Returns the timezone offset if a tzOffset was supplied into an Availability call; null if a TimezoneName was passed; otherwise the Business timezone offset is returned',
      ),
    ),
    url: v.nullable(v.string()),
  }),
)

export type AvailabilityViewModel = v.InferOutput<typeof AvailabilityViewModelSchema>

export const BookingFieldListViewModelSchema = v.partial(
  v.strictObject({
    bookingFields: v.nullable(v.array(BookingFieldViewModelSchema)),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BookingFieldListViewModel = v.InferOutput<typeof BookingFieldListViewModelSchema>

export const BusinessDefaultsViewModelSchema = v.partial(
  v.strictObject({
    autoUpdateCustomer: v.nullable(v.boolean()),
    businessNotification: v.nullable(v.boolean()),
    customerCity: v.nullable(v.boolean()),
    customerState: v.nullable(v.boolean()),
    emailInfo: v.nullable(v.boolean()),
    enableUtcTimezone: v.nullable(v.boolean()),
    object: v.nullable(v.string()),
  }),
)

export type BusinessDefaultsViewModel = v.InferOutput<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = v.partial(
  v.strictObject({
    businessClosed: v.boolean(),
    holidayName: v.nullable(v.string()),
    id: v.nullable(v.string()),
    publicHolidayId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type BusinessHolidayViewModel = v.InferOutput<typeof BusinessHolidayViewModelSchema>

export const BusinessHourViewModelSchema = v.partial(
  v.strictObject({
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    is24Hours: v.boolean(),
    isOpen: v.boolean(),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BusinessHourViewModel = v.InferOutput<typeof BusinessHourViewModelSchema>

export const BusinessHoursViewModelSchema = v.partial(
  v.strictObject({
    fri: BusinessHourViewModelSchema,
    mon: BusinessHourViewModelSchema,
    sat: BusinessHourViewModelSchema,
    sun: BusinessHourViewModelSchema,
    thu: BusinessHourViewModelSchema,
    tue: BusinessHourViewModelSchema,
    wed: BusinessHourViewModelSchema,
  }),
)

export type BusinessHoursViewModel = v.InferOutput<typeof BusinessHoursViewModelSchema>

export const BusinessServiceViewModelSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    object: v.nullable(v.string()),
    serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    serviceName: v.nullable(v.string()),
  }),
)

export type BusinessServiceViewModel = v.InferOutput<typeof BusinessServiceViewModelSchema>

export const ContactInputModelSchema = v.partial(
  v.strictObject({
    businessPhone: v.nullable(v.string()),
    businessPhoneExt: v.nullable(v.string()),
    conferenceInfo: v.nullable(v.string()),
    homePhone: v.nullable(v.string()),
    mobilePhone: v.nullable(v.string()),
    preferredPhoneType: v.nullable(v.string()),
    skypeUsername: v.nullable(v.string()),
  }),
)

export type ContactInputModel = v.InferOutput<typeof ContactInputModelSchema>

export const ContactUpdateModelSchema = v.partial(
  v.strictObject({
    businessPhone: v.nullable(v.string()),
    businessPhoneExt: v.nullable(v.string()),
    conferenceInfo: v.nullable(v.string()),
    homePhone: v.nullable(v.string()),
    mobilePhone: v.nullable(v.string()),
    preferredPhoneType: v.nullable(v.string()),
    skypeUsername: v.nullable(v.string()),
  }),
)

export type ContactUpdateModel = v.InferOutput<typeof ContactUpdateModelSchema>

export const ContactViewModelSchema = v.partial(
  v.strictObject({
    businessPhone: v.nullable(v.string()),
    businessPhoneExt: v.nullable(v.string()),
    conferenceInfo: v.nullable(v.string()),
    homePhone: v.nullable(v.string()),
    mobilePhone: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
    skypeUsername: v.nullable(v.string()),
  }),
)

export type ContactViewModel = v.InferOutput<typeof ContactViewModelSchema>

export const CountryViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.description('View model for country objects'),
)

export type CountryViewModel = v.InferOutput<typeof CountryViewModelSchema>

export const CustomFieldListDefinitionViewModelSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    leadAnswerScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    leadRoutingEntityId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    leadRoutingEntityType: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
    value: v.nullable(v.string()),
  }),
)

export type CustomFieldListDefinitionViewModel = v.InferOutput<
  typeof CustomFieldListDefinitionViewModelSchema
>

export const CustomFieldDefinitionViewModelSchema = v.partial(
  v.strictObject({
    fieldKey: v.nullable(v.string()),
    fieldLabel: v.nullable(v.string()),
    fieldLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fieldListItems: v.nullable(v.array(CustomFieldListDefinitionViewModelSchema)),
    fieldName: v.nullable(v.string()),
    fieldPublic: v.boolean(),
    fieldRequired: v.boolean(),
    fieldType: v.nullable(v.string()),
    id: v.nullable(v.string()),
    leadQuestion: v.boolean(),
    leadQuestionWeight: v.number(),
    object: v.nullable(v.string()),
    sortKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CustomFieldDefinitionViewModel = v.InferOutput<
  typeof CustomFieldDefinitionViewModelSchema
>

export const CustomFieldDefinitionListViewModelSchema = v.partial(
  v.strictObject({
    customFields: v.nullable(v.array(CustomFieldDefinitionViewModelSchema)),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CustomFieldDefinitionListViewModel = v.InferOutput<
  typeof CustomFieldDefinitionListViewModelSchema
>

export const CustomFieldUpdateModelSchema = v.partial(
  v.strictObject({
    field1: v.nullable(v.string()),
    field10: v.nullable(v.string()),
    field2: v.nullable(v.string()),
    field3: v.nullable(v.string()),
    field4: v.nullable(v.string()),
    field5: v.nullable(v.string()),
    field6: v.nullable(v.string()),
    field7: v.nullable(v.string()),
    field8: v.nullable(v.string()),
    field9: v.nullable(v.string()),
  }),
)

export type CustomFieldUpdateModel = v.InferOutput<typeof CustomFieldUpdateModelSchema>

export const CustomerInputModelSchema = v.partial(
  v.strictObject({
    address: AddressInputModelSchema,
    contact: ContactInputModelSchema,
    customFields: CustomFieldInputModelSchema,
    email: v.nullable(v.string()),
    firstname: v.nullable(v.string()),
    lastname: v.nullable(v.string()),
    locationId: v.pipe(v.nullable(v.string()), v.description('')),
    name: v.nullable(v.string()),
    notificationType: v.pipe(
      v.nullable(v.string()),
      v.description('0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS'),
    ),
    sendLeadNotification: v.boolean(),
    stripeCustomerId: v.nullable(v.string()),
    type: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type CustomerInputModel = v.InferOutput<typeof CustomerInputModelSchema>

export const CustomerViewModelSchema = v.partial(
  v.strictObject({
    address: AddressViewModelSchema,
    birthdate: v.nullable(v.string()),
    businessName: v.nullable(v.string()),
    companyName: v.nullable(v.string()),
    contact: ContactViewModelSchema,
    createdBy: v.nullable(v.string()),
    createdOn: v.nullable(v.string()),
    customFields: v.nullable(v.record(v.string(), CustomFieldViewModelSchema)),
    deletedStatus: v.boolean(),
    deletedTime: v.nullable(v.string()),
    disabled: v.nullable(v.boolean()),
    email: v.nullable(v.string()),
    emailInfo: v.nullable(v.boolean()),
    emailPromotion: v.nullable(v.boolean()),
    firstname: v.nullable(v.string()),
    gender: v.nullable(v.string()),
    groupId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    inviteEmailSent: v.nullable(v.string()),
    lastVisitDate: v.nullable(v.string()),
    lastname: v.nullable(v.string()),
    latitude: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    longitude: v.nullable(v.string()),
    modifiedBy: v.nullable(v.string()),
    modifiedOn: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notificationType: v.nullable(v.string()),
    object: v.nullable(v.string()),
    registeredBy: v.nullable(v.string()),
    registrationDate: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    stripeCustomerId: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    verificationDate: v.nullable(v.string()),
    verifiedBy: v.nullable(v.string()),
    welcomeEmailSent: v.nullable(v.string()),
  }),
)

export type CustomerViewModel = v.InferOutput<typeof CustomerViewModelSchema>

export const CustomerListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(CustomerViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type CustomerListViewModel = v.InferOutput<typeof CustomerListViewModelSchema>

export const CustomerUpdateModelSchema = v.partial(
  v.strictObject({
    address: AddressUpdateModelSchema,
    contact: ContactUpdateModelSchema,
    customFields: CustomFieldUpdateModelSchema,
    email: v.nullable(v.string()),
    firstname: v.nullable(v.string()),
    lastname: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notificationType: v.pipe(
      v.nullable(v.string()),
      v.description('0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS'),
    ),
    stripeCustomerId: v.nullable(v.string()),
    type: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type CustomerUpdateModel = v.InferOutput<typeof CustomerUpdateModelSchema>

export const OnlineSettingsViewModelSchema = v.partial(
  v.strictObject({
    availabilityForm: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    bookAheadUnit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookAheadValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    bookInAdvance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookWithAccount: v.boolean(),
    bookingConfirmationMessage: v.nullable(v.string()),
    bookingMessage: v.nullable(v.string()),
    bookingPolicy: v.nullable(v.string()),
    bookingTimerMins: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    businessId: v.nullable(v.string()),
    companyId: v.nullable(v.string()),
    customerBookingsPerDay: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    customerVerification: v.boolean(),
    defaultService: v.nullable(v.boolean()),
    defaultToCustomerTimezone: v.boolean(),
    disableAuthorization: v.nullable(v.boolean()),
    enableWorldTimezones: v.nullable(v.boolean()),
    enabled: v.boolean(),
    familyMembersEnabled: v.boolean(),
    firstAvailable: v.nullable(v.boolean()),
    formFlow: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hideBreadCrumbNav: v.boolean(),
    hideContinueBooking: v.nullable(v.boolean()),
    hideLocationNav: v.nullable(v.boolean()),
    hideNavBar: v.nullable(v.boolean()),
    hideServiceGroupsNav: v.nullable(v.boolean()),
    hideServicesNav: v.nullable(v.boolean()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lateCancelAction: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lateCancelHours: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lateRescheduleAction: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lateRescheduleHours: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    liveMode: v.nullable(v.boolean()),
    locationId: v.nullable(v.string()),
    object: v.nullable(v.string()),
    resourceAnyLabel: v.nullable(v.string()),
    resourceLabel: v.nullable(v.string()),
    resourceSelection: v.boolean(),
    returnToAvailability: v.boolean(),
    returnToService: v.boolean(),
    serviceLabel: v.nullable(v.string()),
    showBusinessLogo: v.boolean(),
    showOnSchedLogo: v.boolean(),
    showServiceGroups: v.boolean(),
  }),
)

export type OnlineSettingsViewModel = v.InferOutput<typeof OnlineSettingsViewModelSchema>

export const TravelViewModelSchema = v.partial(
  v.strictObject({
    distance: v.nullable(v.string()),
    proximity: v.nullable(v.string()),
    startAddress: v.nullable(v.string()),
    startLat: v.nullable(v.string()),
    startLon: v.nullable(v.string()),
    units: v.nullable(v.string()),
  }),
)

export type TravelViewModel = v.InferOutput<typeof TravelViewModelSchema>

export const LocationViewModelSchema = v.partial(
  v.strictObject({
    address: AddressViewModelSchema,
    adminEmail: v.nullable(v.string()),
    adminName: v.nullable(v.string()),
    appointmentReminders: AppointmentReminderViewModelSchema,
    businessHolidays: v.nullable(v.array(BusinessHolidayViewModelSchema)),
    businessHours: BusinessHoursViewModelSchema,
    companyId: v.nullable(v.string()),
    companyName: v.nullable(v.string()),
    defaults: BusinessDefaultsViewModelSchema,
    email: v.nullable(v.string()),
    fax: v.nullable(v.string()),
    friendlyId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    imageUrl: v.nullable(v.string()),
    latitude: v.number(),
    logo: v.nullable(v.string()),
    longitude: v.number(),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
    phone: v.nullable(v.string()),
    primaryBusiness: v.boolean(),
    primaryCalendarId: v.nullable(v.string()),
    regionId: v.nullable(v.string()),
    services: v.nullable(v.array(BusinessServiceViewModelSchema)),
    settings: OnlineSettingsViewModelSchema,
    timezoneIana: v.nullable(v.string()),
    timezoneId: v.nullable(v.string()),
    timezoneOffset: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    travel: TravelViewModelSchema,
    website: v.nullable(v.string()),
  }),
)

export type LocationViewModel = v.InferOutput<typeof LocationViewModelSchema>

export const LocationListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(LocationViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type LocationListViewModel = v.InferOutput<typeof LocationListViewModelSchema>

export const PhoneViewModelSchema = v.partial(
  v.strictObject({
    businessPhone: v.nullable(v.string()),
    businessPhoneExt: v.nullable(v.string()),
    homePhone: v.nullable(v.string()),
    mobilePhone: v.nullable(v.string()),
    phoneType: v.nullable(v.string()),
  }),
)

export type PhoneViewModel = v.InferOutput<typeof PhoneViewModelSchema>

export const RepeatViewModelSchema = v.partial(
  v.strictObject({
    frequency: v.nullable(v.string()),
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    monthDay: v.nullable(v.string()),
    monthType: v.nullable(v.string()),
    weekdays: v.nullable(v.string()),
  }),
)

export type RepeatViewModel = v.InferOutput<typeof RepeatViewModelSchema>

export const ResourceGroupViewModelSchema = v.partial(
  v.strictObject({
    bookingNotification: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    deletedStatus: v.boolean(),
    deletedTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.nullable(v.string()),
    email: v.nullable(v.string()),
    id: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
  }),
)

export type ResourceGroupViewModel = v.InferOutput<typeof ResourceGroupViewModelSchema>

export const ResourceGroupListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ResourceGroupViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ResourceGroupListViewModel = v.InferOutput<typeof ResourceGroupListViewModelSchema>

export const ResourceHourViewModelSchema = v.partial(
  v.strictObject({
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ResourceHourViewModel = v.InferOutput<typeof ResourceHourViewModelSchema>

export const ResourceHoursViewModelSchema = v.partial(
  v.strictObject({
    fri: ResourceHourViewModelSchema,
    mon: ResourceHourViewModelSchema,
    sat: ResourceHourViewModelSchema,
    sun: ResourceHourViewModelSchema,
    thu: ResourceHourViewModelSchema,
    tue: ResourceHourViewModelSchema,
    wed: ResourceHourViewModelSchema,
  }),
)

export type ResourceHoursViewModel = v.InferOutput<typeof ResourceHoursViewModelSchema>

export const ResourceServiceViewModelSchema = v.partial(
  v.strictObject({
    object: v.nullable(v.string()),
    resourceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    resourceName: v.nullable(v.string()),
    serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    serviceName: v.nullable(v.string()),
  }),
)

export type ResourceServiceViewModel = v.InferOutput<typeof ResourceServiceViewModelSchema>

export const ResourceViewModelSchema = v.partial(
  v.strictObject({
    address: AddressViewModelSchema,
    availability: ResourceHoursViewModelSchema,
    bioLink: v.nullable(v.string()),
    bookingNotification: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    calendarAvailability: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    contact: ContactViewModelSchema,
    customFields: CustomFieldInputModelSchema,
    deletedStatus: v.boolean(),
    deletedTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.nullable(v.string()),
    effectiveDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    email: v.nullable(v.string()),
    gender: v.nullable(v.string()),
    googleCalendarId: v.nullable(v.string()),
    groupId: v.nullable(v.string()),
    hourly: v.nullable(v.number()),
    id: v.nullable(v.string()),
    ignoreBusinessHours: v.boolean(),
    imageUrl: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    notificationType: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    object: v.nullable(v.string()),
    outlookCalendarId: v.nullable(v.string()),
    recurringAvailability: v.nullable(v.boolean()),
    services: v.nullable(v.array(ResourceServiceViewModelSchema)),
    skypeName: v.nullable(v.string()),
    sortKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezoneIana: v.nullable(v.string()),
    timezoneId: v.nullable(v.string()),
    timezoneOffset: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ResourceViewModel = v.InferOutput<typeof ResourceViewModelSchema>

export const ResourceListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ResourceViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ResourceListViewModel = v.InferOutput<typeof ResourceListViewModelSchema>

export const ResourceServiceListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ResourceServiceViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ResourceServiceListViewModel = v.InferOutput<typeof ResourceServiceListViewModelSchema>

export const ServiceAllocationViewModelSchema = v.partial(
  v.strictObject({
    bookingCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookingLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    deletedStatus: v.boolean(),
    deletedTime: v.nullable(v.string()),
    endDate: v.nullable(v.string()),
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    object: v.nullable(v.string()),
    reason: v.nullable(v.string()),
    repeat: RepeatViewModelSchema,
    repeats: v.boolean(),
    resourceAddress: AddressViewModelSchema,
    resourceDescription: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceImageUrl: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
    resourcePhone: PhoneViewModelSchema,
    serviceDescription: v.nullable(v.string()),
    serviceDuration: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    serviceId: v.nullable(v.string()),
    serviceImageUrl: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
    startDate: v.nullable(v.string()),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezoneName: v.nullable(v.string()),
    timezoneOffset: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ServiceAllocationViewModel = v.InferOutput<typeof ServiceAllocationViewModelSchema>

export const ServiceAllocationListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ServiceAllocationViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ServiceAllocationListViewModel = v.InferOutput<
  typeof ServiceAllocationListViewModelSchema
>

export const ServiceGroupViewModelSchema = v.partial(
  v.strictObject({
    companyId: v.nullable(v.string()),
    description: v.nullable(v.string()),
    id: v.nullable(v.string()),
    imageUrl: v.nullable(v.string()),
    isDeleted: v.boolean(),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
    type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ServiceGroupViewModel = v.InferOutput<typeof ServiceGroupViewModelSchema>

export const ServiceGroupListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ServiceGroupViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ServiceGroupListViewModel = v.InferOutput<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = v.partial(
  v.strictObject({
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ServiceHourViewModel = v.InferOutput<typeof ServiceHourViewModelSchema>

export const ServiceHoursViewModelSchema = v.partial(
  v.strictObject({
    fri: ServiceHourViewModelSchema,
    mon: ServiceHourViewModelSchema,
    sat: ServiceHourViewModelSchema,
    sun: ServiceHourViewModelSchema,
    thu: ServiceHourViewModelSchema,
    tue: ServiceHourViewModelSchema,
    wed: ServiceHourViewModelSchema,
  }),
)

export type ServiceHoursViewModel = v.InferOutput<typeof ServiceHoursViewModelSchema>

export const ServiceViewModelSchema = v.partial(
  v.strictObject({
    availability: ServiceHoursViewModelSchema,
    bookAheadUnit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookAheadValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    bookInAdvance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookingInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    bookingLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    calendarId: v.nullable(v.string()),
    calendarResourceGroupId: v.nullable(v.string()),
    cancellationFeeAmount: v.number(),
    cancellationFeeTaxable: v.boolean(),
    companyId: v.nullable(v.string()),
    consumerPadding: v.boolean(),
    customFields: CustomFieldInputModelSchema,
    dailyBookingLimitCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dailyBookingLimitMinutes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    defaultService: v.boolean(),
    description: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    durationMax: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationMin: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationSelect: v.boolean(),
    feeAmount: v.number(),
    feeTaxable: v.boolean(),
    id: v.nullable(v.string()),
    imageUrl: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    maxBookingLimit: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxCapacity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxGroupSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxResourceBookingLimit: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    mediaPageUrl: v.nullable(v.string()),
    name: v.nullable(v.string()),
    nonRefundable: v.boolean(),
    object: v.nullable(v.string()),
    padding: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    roundRobin: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    serviceGroupId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    serviceGroupName: v.nullable(v.string()),
    showOnline: v.boolean(),
    type: v.nullable(v.string()),
  }),
)

export type ServiceViewModel = v.InferOutput<typeof ServiceViewModelSchema>

export const ServiceListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ServiceViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ServiceListViewModel = v.InferOutput<typeof ServiceListViewModelSchema>

export const ServiceSortOrderSchema = v.picklist(['natural', 'name'])

export type ServiceSortOrder = v.InferOutput<typeof ServiceSortOrderSchema>

export const ServicesScopeSchema = v.picklist(['company', 'location', 'all'])

export type ServicesScope = v.InferOutput<typeof ServicesScopeSchema>

export const StateViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.nullable(v.string()),
      country: v.nullable(v.string()),
      countryName: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.description('View model for state object'),
)

export type StateViewModel = v.InferOutput<typeof StateViewModelSchema>

export const UnavailableTimeViewModelSchema = v.partial(
  v.strictObject({
    calendarId: v.nullable(v.string()),
    date: v.nullable(v.string()),
    endDateTime: v.nullable(v.string()),
    entityId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    entityType: v.nullable(v.string()),
    fromTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    locationId: v.nullable(v.string()),
    objectName: v.nullable(v.string()),
    reason: v.nullable(v.string()),
    reasonCode: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    resourceName: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
    startDateTime: v.nullable(v.string()),
    toTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tzOffset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UnavailableTimeViewModel = v.InferOutput<typeof UnavailableTimeViewModelSchema>

export const UnavailableTimeListViewModelSchema = v.partial(
  v.strictObject({
    object: v.nullable(v.string()),
    unavailableTimes: v.nullable(v.array(UnavailableTimeViewModelSchema)),
    url: v.nullable(v.string()),
  }),
)

export type UnavailableTimeListViewModel = v.InferOutput<typeof UnavailableTimeListViewModelSchema>

export const Oauth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        OnSchedApi: 'Consumer and Setup Interface',
        distance: 'Travel and Distance calculations',
      },
      tokenUrl: 'https://sandbox-identity.onsched.com/connect/token',
    },
  },
  type: 'oauth2',
}

export const getConsumerV1AppointmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      email: v.string(),
      lastname: v.string(),
      phone: v.string(),
      serviceId: v.string(),
      calendarId: v.string(),
      resourceId: v.string(),
      customerId: v.string(),
      serviceAllocationId: v.string(),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      bookedBy: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: AppointmentListViewModelSchema,
})

export const postConsumerV1AppointmentsHandler = defineHandler({
  query: v.partial(v.object({ completeBooking: v.string() })),
  json: AppointmentInitialModelSchema,
  response: AppointmentInitialViewModelSchema,
})

export const getConsumerV1AppointmentsBookingfieldsHandler = defineHandler({
  query: v.partial(v.object({ locationId: v.string() })),
  response: BookingFieldListViewModelSchema,
})

export const getConsumerV1AppointmentsCustomfieldsHandler = defineHandler({
  query: v.partial(v.object({ locationId: v.string() })),
  response: CustomFieldDefinitionListViewModelSchema,
})

export const getConsumerV1AppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AppointmentViewModelSchema,
})

export const deleteConsumerV1AppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdBookHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppointmentBookModelSchema,
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdCancelHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdConfirmHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      undo: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const putConsumerV1AppointmentsIdNoshowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: AppointmentNoShowModelSchema,
})

export const putConsumerV1AppointmentsIdRescheduleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppointmentRescheduleModelSchema,
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdReserveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      sendNotifications: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AppointmentReserveModelSchema,
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateHandler = defineHandler({
  param: v.object({
    serviceId: v.string(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      locationId: v.string(),
      resourceId: v.string(),
      resourceGroupId: v.string(),
      resourceIds: v.string(),
      roundRobin: v.string(),
      duration: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      timezoneName: v.string(),
      tzOffset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      destination: v.string(),
      dayAvailabilityStartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dayAvailability: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      firstDayAvailable: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AvailabilityViewModelSchema,
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateDaysHandler = defineHandler({
  param: v.object({
    serviceId: v.string(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      locationId: v.string(),
      resourceId: v.string(),
      tzOffset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: AvailabilityDayViewModelSchema,
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableHandler = defineHandler({
  param: v.object({
    serviceId: v.string(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      locationId: v.string(),
      resourceId: v.string(),
      duration: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tzOffset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      skipTimePastUnavailability: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: UnavailableTimeListViewModelSchema,
})

export const getConsumerV1CustomersHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      groupId: v.string(),
      email: v.string(),
      lastname: v.string(),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: CustomerListViewModelSchema,
})

export const postConsumerV1CustomersHandler = defineHandler({
  json: CustomerInputModelSchema,
  response: CustomerViewModelSchema,
})

export const getConsumerV1CustomersBookingfieldsHandler = defineHandler({
  query: v.partial(v.object({ locationId: v.string() })),
  response: BookingFieldListViewModelSchema,
})

export const getConsumerV1CustomersCountriesHandler = defineHandler({
  response: v.array(CountryViewModelSchema),
})

export const getConsumerV1CustomersCustomfieldsHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      leadQuestions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CustomFieldDefinitionListViewModelSchema,
})

export const getConsumerV1CustomersStatesHandler = defineHandler({
  query: v.partial(v.object({ country: v.string() })),
  response: v.array(StateViewModelSchema),
})

export const getConsumerV1CustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CustomerViewModelSchema,
})

export const putConsumerV1CustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CustomerUpdateModelSchema,
})

export const deleteConsumerV1CustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getConsumerV1LocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      nearestTo: v.string(),
      proximity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      units: v.string(),
      serviceId: v.string(),
      friendlyId: v.string(),
      regionId: v.string(),
      ignorePrimary: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: LocationListViewModelSchema,
})

export const getConsumerV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const getConsumerV1ResourcegroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ResourceGroupListViewModelSchema,
})

export const getConsumerV1ResourcegroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceGroupViewModelSchema,
})

export const getConsumerV1ResourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      resourceGroupId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      email: v.string(),
      name: v.string(),
      sortOrder: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ResourceListViewModelSchema,
})

export const getConsumerV1ResourcesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ResourceViewModelSchema,
})

export const getConsumerV1ResourcesIdServicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ResourceServiceListViewModelSchema,
})

export const getConsumerV1ServicegroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ServiceGroupListViewModelSchema,
})

export const getConsumerV1ServicegroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ServiceGroupViewModelSchema,
})

export const getConsumerV1ServicesHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      serviceGroupId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      defaultService: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      allLocations: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scope: ServicesScopeSchema,
      name: v.string(),
      serviceId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sortOrder: ServiceSortOrderSchema,
      sortDescending: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ServiceListViewModelSchema,
})

export const getConsumerV1ServicesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceAllocationViewModelSchema,
})

export const getConsumerV1ServicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ServiceViewModelSchema,
})

export const getConsumerV1ServicesIdAllocationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      locationId: v.string(),
      resourceId: v.string(),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ServiceAllocationListViewModelSchema,
})

export const getConsumerV1ServicesIdResourcesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      locationId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ResourceListViewModelSchema,
})
