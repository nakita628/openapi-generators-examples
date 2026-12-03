import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressInputModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'postalCode?': 'string | null',
  'state?': 'string | null',
  '+': 'reject',
})

export type AddressInputModel = typeof AddressInputModelSchema.infer

export const AddressUpdateModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'postalCode?': 'string | null',
  'state?': 'string | null',
  '+': 'reject',
})

export type AddressUpdateModel = typeof AddressUpdateModelSchema.infer

export const AddressViewModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'postalCode?': 'string | null',
  'state?': 'string | null',
  '+': 'reject',
})

export type AddressViewModel = typeof AddressViewModelSchema.infer

export const AppoinmentBookingFormsViewModelSchema = type({
  'bookingConfirmationPage?': 'string | null',
  'bookingForm?': 'string | null',
  '+': 'reject',
})

export type AppoinmentBookingFormsViewModel = typeof AppoinmentBookingFormsViewModelSchema.infer

export const AppointmentAuditViewModelSchema = type({
  'appointmentId?': 'string | null',
  'id?': 'string | null',
  'modificationType?': 'string | null',
  'modifiedBy?': 'string | null',
  'modifiedOn?': 'string | null',
  'notesAfter?': 'string | null',
  'notesBefore?': 'string | null',
  'statusAfter?': 'string | null',
  'statusBefore?': 'string | null',
  '+': 'reject',
})

export type AppointmentAuditViewModel = typeof AppointmentAuditViewModelSchema.infer

export const BookingFieldItemSchema = type({
  'name?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type BookingFieldItem = typeof BookingFieldItemSchema.infer

export const CustomFieldInputModelSchema = type({
  'field1?': 'string | null',
  'field10?': 'string | null',
  'field2?': 'string | null',
  'field3?': 'string | null',
  'field4?': 'string | null',
  'field5?': 'string | null',
  'field6?': 'string | null',
  'field7?': 'string | null',
  'field8?': 'string | null',
  'field9?': 'string | null',
  '+': 'reject',
})

export type CustomFieldInputModel = typeof CustomFieldInputModelSchema.infer

export const AppointmentBookModelSchema = type({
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
  '+': 'reject',
})

export type AppointmentBookModel = typeof AppointmentBookModelSchema.infer

export const AppointmentCustomerViewModelSchema = type({
  'appointmentId?': 'string | null',
  'customerId?': 'string | null',
  '+': 'reject',
})

export type AppointmentCustomerViewModel = typeof AppointmentCustomerViewModelSchema.infer

export const AppointmentInitialModelSchema = type({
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
  '+': 'reject',
})

export type AppointmentInitialModel = typeof AppointmentInitialModelSchema.infer

export const BookingFieldListItemViewModelSchema = type({
  'id?': 'string | null',
  'leadAnswerScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'leadRoutingEntityId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'leadRoutingEntityType?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type BookingFieldListItemViewModel = typeof BookingFieldListItemViewModelSchema.infer

export const BookingFieldViewModelSchema = type({
  'businessId?': 'string | null',
  'companyId?': 'string | null',
  'fieldLabel?': 'string | null',
  'fieldLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fieldListItems?': type(type(BookingFieldListItemViewModelSchema).array()).or('null'),
  'fieldName?': 'string | null',
  'fieldRequired?': 'boolean',
  'fieldType?': 'string | null',
  'id?': 'string | null',
  'leadQuestion?': 'boolean',
  'leadQuestionWeight?': 'number',
  'object?': 'string | null',
  'sortKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BookingFieldViewModel = typeof BookingFieldViewModelSchema.infer

export const CustomFieldViewModelSchema = type({
  'name?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type CustomFieldViewModel = typeof CustomFieldViewModelSchema.infer

export const AppointmentResourceViewModelSchema = type({
  'appointmentId?': 'string | null',
  'resourceEmail?': 'string | null',
  'resourceGroupId?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  '+': 'reject',
})

export type AppointmentResourceViewModel = typeof AppointmentResourceViewModelSchema.infer

export const AppointmentInitialViewModelSchema = type({
  'appointmentBookingFields?': type(type(BookingFieldViewModelSchema).array()).or('null'),
  'auditTrail?': type(type(AppointmentAuditViewModelSchema).array()).or('null'),
  'bookedBy?': 'string | null',
  'bookingForms?': AppoinmentBookingFormsViewModelSchema,
  'businessName?': 'string | null',
  'calendarId?': 'string | null',
  'confirmationNumber?': 'string | null',
  'confirmed?': 'boolean',
  'createDate?': 'string | null',
  'customFields?': type(type({ '[string]': CustomFieldViewModelSchema })).or('null'),
  'customerBookingFields?': type(type(BookingFieldViewModelSchema).array()).or('null'),
  'customerId?': 'string | null',
  'customerMessage?': 'string | null',
  'customers?': type(type(AppointmentCustomerViewModelSchema).array()).or('null'),
  'date?': 'string | null',
  'dateInternational?': 'string | null',
  'downloadIcsUrl?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'email?': 'string | null',
  'emailConfirmationSent?': 'string | null',
  'emailReminderSent?': 'string | null',
  'endDateTime?': 'string | null',
  'firstname?': 'string | null',
  'groupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'ipAddress?': 'string | null',
  'lastModifiedBy?': 'string | null',
  'lastModifiedOn?': 'string | null',
  'lastname?': 'string | null',
  'latitude?': 'string | null',
  'location?': 'string | null',
  'locationId?': 'string | null',
  'longitude?': 'string | null',
  'name?': 'string | null',
  'notes?': 'string | null',
  'object?': 'string | null',
  'onlineBooking?': 'boolean | null',
  'paymentStatus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'phone?': 'string | null',
  'phoneExt?': 'string | null',
  'phoneType?': 'string | null',
  'rescheduledId?': 'string | null',
  'resourceEmail?': 'string | null',
  'resourceGroupId?': 'string | null',
  'resourceGroupName?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  'resources?': type(type(AppointmentResourceViewModelSchema).array()).or('null'),
  'serviceAllocationId?': 'string | null',
  'serviceId?': 'string | null',
  'serviceImageUrl?': 'string | null',
  'serviceName?': 'string | null',
  'smsConfirmationSent?': 'string | null',
  'smsReminderSent?': 'string | null',
  'startDateTime?': 'string | null',
  'status?': 'string | null',
  'stripeChargeId?': 'string | null',
  'stripeRefundId?': 'string | null',
  'time?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezone?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type AppointmentInitialViewModel = typeof AppointmentInitialViewModelSchema.infer

export const AppointmentViewModelSchema = type({
  'auditTrail?': type(type(AppointmentAuditViewModelSchema).array()).or('null'),
  'bookedBy?': 'string | null',
  'businessName?': 'string | null',
  'calendarId?': 'string | null',
  'confirmationNumber?': 'string | null',
  'confirmed?': 'boolean',
  'createDate?': 'string | null',
  'customFields?': type(type({ '[string]': CustomFieldViewModelSchema })).or('null'),
  'customerId?': 'string | null',
  'customerMessage?': 'string | null',
  'customers?': type(type(AppointmentCustomerViewModelSchema).array()).or('null'),
  'date?': 'string | null',
  'dateInternational?': 'string | null',
  'downloadIcsUrl?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'email?': 'string | null',
  'emailConfirmationSent?': 'string | null',
  'emailReminderSent?': 'string | null',
  'endDateTime?': 'string | null',
  'firstname?': 'string | null',
  'groupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'ipAddress?': 'string | null',
  'lastModifiedBy?': 'string | null',
  'lastModifiedOn?': 'string | null',
  'lastname?': 'string | null',
  'latitude?': 'string | null',
  'location?': 'string | null',
  'locationId?': 'string | null',
  'longitude?': 'string | null',
  'name?': 'string | null',
  'notes?': 'string | null',
  'object?': 'string | null',
  'onlineBooking?': 'boolean | null',
  'paymentStatus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'phone?': 'string | null',
  'phoneExt?': 'string | null',
  'phoneType?': 'string | null',
  'rescheduledId?': 'string | null',
  'resourceEmail?': 'string | null',
  'resourceGroupId?': 'string | null',
  'resourceGroupName?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  'resources?': type(type(AppointmentResourceViewModelSchema).array()).or('null'),
  'serviceAllocationId?': 'string | null',
  'serviceId?': 'string | null',
  'serviceImageUrl?': 'string | null',
  'serviceName?': 'string | null',
  'smsConfirmationSent?': 'string | null',
  'smsReminderSent?': 'string | null',
  'startDateTime?': 'string | null',
  'status?': 'string | null',
  'stripeChargeId?': 'string | null',
  'stripeRefundId?': 'string | null',
  'time?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezone?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type AppointmentViewModel = typeof AppointmentViewModelSchema.infer

export const AppointmentListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(AppointmentViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type AppointmentListViewModel = typeof AppointmentListViewModelSchema.infer

export const AppointmentNoShowModelSchema = type({ '+': 'reject' })

export type AppointmentNoShowModel = typeof AppointmentNoShowModelSchema.infer

export const AppointmentReminderViewModelSchema = type({
  'emailFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailSecondReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsSecondReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AppointmentReminderViewModel = typeof AppointmentReminderViewModelSchema.infer

export const AppointmentRescheduleModelSchema = type({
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
  '+': 'reject',
})

export type AppointmentRescheduleModel = typeof AppointmentRescheduleModelSchema.infer

export const AppointmentReserveModelSchema = type({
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
  '+': 'reject',
})

export type AppointmentReserveModel = typeof AppointmentReserveModelSchema.infer

export const AvailableDayViewModelSchema = type({
  'available?': 'boolean',
  'bookingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'closed?': 'boolean',
  'date?': 'string | null',
  'object?': 'string | null',
  'reason?': 'string | null',
  'reasonCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AvailableDayViewModel = typeof AvailableDayViewModelSchema.infer

export const AvailabilityDayViewModelSchema = type({
  'availableDays?': type(type(AvailableDayViewModelSchema).array()).or('null'),
  'object?': 'string | null',
  'resourceDescription?': 'string | null',
  'resourceId?': 'string | null',
  'resourceName?': 'string | null',
  'serviceDescription?': 'string | null',
  'serviceId?': 'string | null',
  'serviceName?': 'string | null',
  'tzRequested?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type AvailabilityDayViewModel = typeof AvailabilityDayViewModelSchema.infer

export const AvailableTimeViewModelSchema = type({
  'allowableBookings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'allowableCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'availableBookings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'availableCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': 'string | null',
  'displayTime?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endDateTime?': 'string | null',
  'resourceId?': 'string | null',
  'startDateTime?': 'string | null',
  'time?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'travelAppointmentId?': 'string | null',
  'travelTimeMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AvailableTimeViewModel = typeof AvailableTimeViewModelSchema.infer

export const AvailabilityViewModelSchema = type({
  'availableDays?': type(type(AvailableDayViewModelSchema).array()).or('null'),
  'availableTimes?': type(type(AvailableTimeViewModelSchema).array()).or('null'),
  'businessName?': 'string | null',
  'calendarId?': 'string | null',
  'calendarResourceGroupId?': 'string | null',
  'endDate?': 'string | null',
  'firstAvailableDate?': 'string | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'resourceDescription?': 'string | null',
  'resourceId?': 'string | null',
  'resourceIds?': 'string | null',
  'resourceName?': 'string | null',
  'serviceDescription?': 'string | null',
  'serviceDuration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceId?': 'string | null',
  'serviceName?': 'string | null',
  'startDate?': 'string | null',
  'timezoneName?': type('string | null').describe(
    'Returns the Timezone Name in IANA format if a TimezoneName was passed into an Availability call; otherwise this property is hidden',
  ),
  'tzRequested?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Returns the timezone offset if a tzOffset was supplied into an Availability call; null if a TimezoneName was passed; otherwise the Business timezone offset is returned',
  ),
  'url?': 'string | null',
  '+': 'reject',
})

export type AvailabilityViewModel = typeof AvailabilityViewModelSchema.infer

export const BookingFieldListViewModelSchema = type({
  'bookingFields?': type(type(BookingFieldViewModelSchema).array()).or('null'),
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BookingFieldListViewModel = typeof BookingFieldListViewModelSchema.infer

export const BusinessDefaultsViewModelSchema = type({
  'autoUpdateCustomer?': 'boolean | null',
  'businessNotification?': 'boolean | null',
  'customerCity?': 'boolean | null',
  'customerState?': 'boolean | null',
  'emailInfo?': 'boolean | null',
  'enableUtcTimezone?': 'boolean | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type BusinessDefaultsViewModel = typeof BusinessDefaultsViewModelSchema.infer

export const BusinessHolidayViewModelSchema = type({
  'businessClosed?': 'boolean',
  'holidayName?': 'string | null',
  'id?': 'string | null',
  'publicHolidayId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BusinessHolidayViewModel = typeof BusinessHolidayViewModelSchema.infer

export const BusinessHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is24Hours?': 'boolean',
  'isOpen?': 'boolean',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BusinessHourViewModel = typeof BusinessHourViewModelSchema.infer

export const BusinessHoursViewModelSchema = type({
  'fri?': BusinessHourViewModelSchema,
  'mon?': BusinessHourViewModelSchema,
  'sat?': BusinessHourViewModelSchema,
  'sun?': BusinessHourViewModelSchema,
  'thu?': BusinessHourViewModelSchema,
  'tue?': BusinessHourViewModelSchema,
  'wed?': BusinessHourViewModelSchema,
  '+': 'reject',
})

export type BusinessHoursViewModel = typeof BusinessHoursViewModelSchema.infer

export const BusinessServiceViewModelSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'object?': 'string | null',
  'serviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceName?': 'string | null',
  '+': 'reject',
})

export type BusinessServiceViewModel = typeof BusinessServiceViewModelSchema.infer

export const ContactInputModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'conferenceInfo?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'preferredPhoneType?': 'string | null',
  'skypeUsername?': 'string | null',
  '+': 'reject',
})

export type ContactInputModel = typeof ContactInputModelSchema.infer

export const ContactUpdateModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'conferenceInfo?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'preferredPhoneType?': 'string | null',
  'skypeUsername?': 'string | null',
  '+': 'reject',
})

export type ContactUpdateModel = typeof ContactUpdateModelSchema.infer

export const ContactViewModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'conferenceInfo?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'phoneType?': 'string | null',
  'skypeUsername?': 'string | null',
  '+': 'reject',
})

export type ContactViewModel = typeof ContactViewModelSchema.infer

export const CountryViewModelSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
}).describe('View model for country objects')

export type CountryViewModel = typeof CountryViewModelSchema.infer

export const CustomFieldListDefinitionViewModelSchema = type({
  'id?': 'string | null',
  'leadAnswerScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'leadRoutingEntityId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'leadRoutingEntityType?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type CustomFieldListDefinitionViewModel =
  typeof CustomFieldListDefinitionViewModelSchema.infer

export const CustomFieldDefinitionViewModelSchema = type({
  'fieldKey?': 'string | null',
  'fieldLabel?': 'string | null',
  'fieldLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fieldListItems?': type(type(CustomFieldListDefinitionViewModelSchema).array()).or('null'),
  'fieldName?': 'string | null',
  'fieldPublic?': 'boolean',
  'fieldRequired?': 'boolean',
  'fieldType?': 'string | null',
  'id?': 'string | null',
  'leadQuestion?': 'boolean',
  'leadQuestionWeight?': 'number',
  'object?': 'string | null',
  'sortKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CustomFieldDefinitionViewModel = typeof CustomFieldDefinitionViewModelSchema.infer

export const CustomFieldDefinitionListViewModelSchema = type({
  'customFields?': type(type(CustomFieldDefinitionViewModelSchema).array()).or('null'),
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CustomFieldDefinitionListViewModel =
  typeof CustomFieldDefinitionListViewModelSchema.infer

export const CustomFieldUpdateModelSchema = type({
  'field1?': 'string | null',
  'field10?': 'string | null',
  'field2?': 'string | null',
  'field3?': 'string | null',
  'field4?': 'string | null',
  'field5?': 'string | null',
  'field6?': 'string | null',
  'field7?': 'string | null',
  'field8?': 'string | null',
  'field9?': 'string | null',
  '+': 'reject',
})

export type CustomFieldUpdateModel = typeof CustomFieldUpdateModelSchema.infer

export const CustomerInputModelSchema = type({
  'address?': AddressInputModelSchema,
  'contact?': ContactInputModelSchema,
  'customFields?': CustomFieldInputModelSchema,
  'email?': 'string | null',
  'firstname?': 'string | null',
  'lastname?': 'string | null',
  'locationId?': type('string | null').describe(''),
  'name?': 'string | null',
  'notificationType?': type('string | null').describe(
    '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS',
  ),
  'sendLeadNotification?': 'boolean',
  'stripeCustomerId?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type CustomerInputModel = typeof CustomerInputModelSchema.infer

export const CustomerViewModelSchema = type({
  'address?': AddressViewModelSchema,
  'birthdate?': 'string | null',
  'businessName?': 'string | null',
  'companyName?': 'string | null',
  'contact?': ContactViewModelSchema,
  'createdBy?': 'string | null',
  'createdOn?': 'string | null',
  'customFields?': type(type({ '[string]': CustomFieldViewModelSchema })).or('null'),
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'disabled?': 'boolean | null',
  'email?': 'string | null',
  'emailInfo?': 'boolean | null',
  'emailPromotion?': 'boolean | null',
  'firstname?': 'string | null',
  'gender?': 'string | null',
  'groupId?': 'string | null',
  'id?': 'string | null',
  'inviteEmailSent?': 'string | null',
  'lastVisitDate?': 'string | null',
  'lastname?': 'string | null',
  'latitude?': 'string | null',
  'locationId?': 'string | null',
  'longitude?': 'string | null',
  'modifiedBy?': 'string | null',
  'modifiedOn?': 'string | null',
  'name?': 'string | null',
  'notificationType?': 'string | null',
  'object?': 'string | null',
  'registeredBy?': 'string | null',
  'registrationDate?': 'string | null',
  'resourceId?': 'string | null',
  'stripeCustomerId?': 'string | null',
  'subscriptionId?': 'string | null',
  'verificationDate?': 'string | null',
  'verifiedBy?': 'string | null',
  'welcomeEmailSent?': 'string | null',
  '+': 'reject',
})

export type CustomerViewModel = typeof CustomerViewModelSchema.infer

export const CustomerListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(CustomerViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type CustomerListViewModel = typeof CustomerListViewModelSchema.infer

export const CustomerUpdateModelSchema = type({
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
  '+': 'reject',
})

export type CustomerUpdateModel = typeof CustomerUpdateModelSchema.infer

export const OnlineSettingsViewModelSchema = type({
  'availabilityForm?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookWithAccount?': 'boolean',
  'bookingConfirmationMessage?': 'string | null',
  'bookingMessage?': 'string | null',
  'bookingPolicy?': 'string | null',
  'bookingTimerMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'businessId?': 'string | null',
  'companyId?': 'string | null',
  'customerBookingsPerDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customerVerification?': 'boolean',
  'defaultService?': 'boolean | null',
  'defaultToCustomerTimezone?': 'boolean',
  'disableAuthorization?': 'boolean | null',
  'enableWorldTimezones?': 'boolean | null',
  'enabled?': 'boolean',
  'familyMembersEnabled?': 'boolean',
  'firstAvailable?': 'boolean | null',
  'formFlow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hideBreadCrumbNav?': 'boolean',
  'hideContinueBooking?': 'boolean | null',
  'hideLocationNav?': 'boolean | null',
  'hideNavBar?': 'boolean | null',
  'hideServiceGroupsNav?': 'boolean | null',
  'hideServicesNav?': 'boolean | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateCancelAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateCancelHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateRescheduleAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateRescheduleHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'liveMode?': 'boolean | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'resourceAnyLabel?': 'string | null',
  'resourceLabel?': 'string | null',
  'resourceSelection?': 'boolean',
  'returnToAvailability?': 'boolean',
  'returnToService?': 'boolean',
  'serviceLabel?': 'string | null',
  'showBusinessLogo?': 'boolean',
  'showOnSchedLogo?': 'boolean',
  'showServiceGroups?': 'boolean',
  '+': 'reject',
})

export type OnlineSettingsViewModel = typeof OnlineSettingsViewModelSchema.infer

export const TravelViewModelSchema = type({
  'distance?': 'string | null',
  'proximity?': 'string | null',
  'startAddress?': 'string | null',
  'startLat?': 'string | null',
  'startLon?': 'string | null',
  'units?': 'string | null',
  '+': 'reject',
})

export type TravelViewModel = typeof TravelViewModelSchema.infer

export const LocationViewModelSchema = type({
  'address?': AddressViewModelSchema,
  'adminEmail?': 'string | null',
  'adminName?': 'string | null',
  'appointmentReminders?': AppointmentReminderViewModelSchema,
  'businessHolidays?': type(type(BusinessHolidayViewModelSchema).array()).or('null'),
  'businessHours?': BusinessHoursViewModelSchema,
  'companyId?': 'string | null',
  'companyName?': 'string | null',
  'defaults?': BusinessDefaultsViewModelSchema,
  'email?': 'string | null',
  'fax?': 'string | null',
  'friendlyId?': 'string | null',
  'id?': 'string | null',
  'imageUrl?': 'string | null',
  'latitude?': 'number',
  'logo?': 'string | null',
  'longitude?': 'number',
  'name?': 'string | null',
  'object?': 'string | null',
  'phone?': 'string | null',
  'primaryBusiness?': 'boolean',
  'primaryCalendarId?': 'string | null',
  'regionId?': 'string | null',
  'services?': type(type(BusinessServiceViewModelSchema).array()).or('null'),
  'settings?': OnlineSettingsViewModelSchema,
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  'timezoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'travel?': TravelViewModelSchema,
  'website?': 'string | null',
  '+': 'reject',
})

export type LocationViewModel = typeof LocationViewModelSchema.infer

export const LocationListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(LocationViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type LocationListViewModel = typeof LocationListViewModelSchema.infer

export const PhoneViewModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'phoneType?': 'string | null',
  '+': 'reject',
})

export type PhoneViewModel = typeof PhoneViewModelSchema.infer

export const RepeatViewModelSchema = type({
  'frequency?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monthDay?': 'string | null',
  'monthType?': 'string | null',
  'weekdays?': 'string | null',
  '+': 'reject',
})

export type RepeatViewModel = typeof RepeatViewModelSchema.infer

export const ResourceGroupViewModelSchema = type({
  'bookingNotification?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'email?': 'string | null',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type ResourceGroupViewModel = typeof ResourceGroupViewModelSchema.infer

export const ResourceGroupListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceGroupViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceGroupListViewModel = typeof ResourceGroupListViewModelSchema.infer

export const ResourceHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ResourceHourViewModel = typeof ResourceHourViewModelSchema.infer

export const ResourceHoursViewModelSchema = type({
  'fri?': ResourceHourViewModelSchema,
  'mon?': ResourceHourViewModelSchema,
  'sat?': ResourceHourViewModelSchema,
  'sun?': ResourceHourViewModelSchema,
  'thu?': ResourceHourViewModelSchema,
  'tue?': ResourceHourViewModelSchema,
  'wed?': ResourceHourViewModelSchema,
  '+': 'reject',
})

export type ResourceHoursViewModel = typeof ResourceHoursViewModelSchema.infer

export const ResourceServiceViewModelSchema = type({
  'object?': 'string | null',
  'resourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'resourceName?': 'string | null',
  'serviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceName?': 'string | null',
  '+': 'reject',
})

export type ResourceServiceViewModel = typeof ResourceServiceViewModelSchema.infer

export const ResourceViewModelSchema = type({
  'address?': AddressViewModelSchema,
  'availability?': ResourceHoursViewModelSchema,
  'bioLink?': 'string | null',
  'bookingNotification?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarAvailability?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'contact?': ContactViewModelSchema,
  'customFields?': CustomFieldInputModelSchema,
  'deletedStatus?': 'boolean',
  'deletedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'effectiveDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': 'string | null',
  'gender?': 'string | null',
  'googleCalendarId?': 'string | null',
  'groupId?': 'string | null',
  'hourly?': 'number | null',
  'id?': 'string | null',
  'ignoreBusinessHours?': 'boolean',
  'imageUrl?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'notificationType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'object?': 'string | null',
  'outlookCalendarId?': 'string | null',
  'recurringAvailability?': 'boolean | null',
  'services?': type(type(ResourceServiceViewModelSchema).array()).or('null'),
  'skypeName?': 'string | null',
  'sortKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  'timezoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceViewModel = typeof ResourceViewModelSchema.infer

export const ResourceListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceListViewModel = typeof ResourceListViewModelSchema.infer

export const ResourceServiceListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceServiceViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceServiceListViewModel = typeof ResourceServiceListViewModelSchema.infer

export const ServiceAllocationViewModelSchema = type({
  'bookingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'endDate?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatViewModelSchema,
  'repeats?': 'boolean',
  'resourceAddress?': AddressViewModelSchema,
  'resourceDescription?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  'resourcePhone?': PhoneViewModelSchema,
  'serviceDescription?': 'string | null',
  'serviceDuration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceId?': 'string | null',
  'serviceImageUrl?': 'string | null',
  'serviceName?': 'string | null',
  'startDate?': 'string | null',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezoneName?': 'string | null',
  'timezoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceAllocationViewModel = typeof ServiceAllocationViewModelSchema.infer

export const ServiceAllocationListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceAllocationViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceAllocationListViewModel = typeof ServiceAllocationListViewModelSchema.infer

export const ServiceGroupViewModelSchema = type({
  'companyId?': 'string | null',
  'description?': 'string | null',
  'id?': 'string | null',
  'imageUrl?': 'string | null',
  'isDeleted?': 'boolean',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ServiceGroupViewModel = typeof ServiceGroupViewModelSchema.infer

export const ServiceGroupListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceGroupViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceGroupListViewModel = typeof ServiceGroupListViewModelSchema.infer

export const ServiceHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ServiceHourViewModel = typeof ServiceHourViewModelSchema.infer

export const ServiceHoursViewModelSchema = type({
  'fri?': ServiceHourViewModelSchema,
  'mon?': ServiceHourViewModelSchema,
  'sat?': ServiceHourViewModelSchema,
  'sun?': ServiceHourViewModelSchema,
  'thu?': ServiceHourViewModelSchema,
  'tue?': ServiceHourViewModelSchema,
  'wed?': ServiceHourViewModelSchema,
  '+': 'reject',
})

export type ServiceHoursViewModel = typeof ServiceHoursViewModelSchema.infer

export const ServiceViewModelSchema = type({
  'availability?': ServiceHoursViewModelSchema,
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarId?': 'string | null',
  'calendarResourceGroupId?': 'string | null',
  'cancellationFeeAmount?': 'number',
  'cancellationFeeTaxable?': 'boolean',
  'companyId?': 'string | null',
  'consumerPadding?': 'boolean',
  'customFields?': CustomFieldInputModelSchema,
  'dailyBookingLimitCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dailyBookingLimitMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultService?': 'boolean',
  'description?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationMax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationMin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationSelect?': 'boolean',
  'feeAmount?': 'number',
  'feeTaxable?': 'boolean',
  'id?': 'string | null',
  'imageUrl?': 'string | null',
  'locationId?': 'string | null',
  'maxBookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxGroupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxResourceBookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediaPageUrl?': 'string | null',
  'name?': 'string | null',
  'nonRefundable?': 'boolean',
  'object?': 'string | null',
  'padding?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'roundRobin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceGroupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'serviceGroupName?': 'string | null',
  'showOnline?': 'boolean',
  'type?': 'string | null',
  '+': 'reject',
})

export type ServiceViewModel = typeof ServiceViewModelSchema.infer

export const ServiceListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceListViewModel = typeof ServiceListViewModelSchema.infer

export const ServiceSortOrderSchema = type("'natural' | 'name'")

export type ServiceSortOrder = typeof ServiceSortOrderSchema.infer

export const ServicesScopeSchema = type("'company' | 'location' | 'all'")

export type ServicesScope = typeof ServicesScopeSchema.infer

export const StateViewModelSchema = type({
  'code?': 'string | null',
  'country?': 'string | null',
  'countryName?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
}).describe('View model for state object')

export type StateViewModel = typeof StateViewModelSchema.infer

export const UnavailableTimeViewModelSchema = type({
  'calendarId?': 'string | null',
  'date?': 'string | null',
  'endDateTime?': 'string | null',
  'entityId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'entityType?': 'string | null',
  'fromTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'locationId?': 'string | null',
  'objectName?': 'string | null',
  'reason?': 'string | null',
  'reasonCode?': 'string | null',
  'resourceId?': 'string | null',
  'resourceName?': 'string | null',
  'serviceId?': 'string | null',
  'serviceName?': 'string | null',
  'startDateTime?': 'string | null',
  'toTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tzOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UnavailableTimeViewModel = typeof UnavailableTimeViewModelSchema.infer

export const UnavailableTimeListViewModelSchema = type({
  'object?': 'string | null',
  'unavailableTimes?': type(type(UnavailableTimeViewModelSchema).array()).or('null'),
  'url?': 'string | null',
  '+': 'reject',
})

export type UnavailableTimeListViewModel = typeof UnavailableTimeListViewModelSchema.infer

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
  query: {
    '~standard': type({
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
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AppointmentListViewModelSchema['~standard'] },
})

export const postConsumerV1AppointmentsHandler = defineHandler({
  query: { '~standard': type({ 'completeBooking?': 'string' })['~standard'] },
  json: { '~standard': AppointmentInitialModelSchema['~standard'] },
  response: { '~standard': AppointmentInitialViewModelSchema['~standard'] },
})

export const getConsumerV1AppointmentsBookingfieldsHandler = defineHandler({
  query: { '~standard': type({ 'locationId?': 'string' })['~standard'] },
  response: { '~standard': BookingFieldListViewModelSchema['~standard'] },
})

export const getConsumerV1AppointmentsCustomfieldsHandler = defineHandler({
  query: { '~standard': type({ 'locationId?': 'string' })['~standard'] },
  response: { '~standard': CustomFieldDefinitionListViewModelSchema['~standard'] },
})

export const getConsumerV1AppointmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AppointmentViewModelSchema['~standard'] },
})

export const deleteConsumerV1AppointmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AppointmentViewModelSchema['~standard'] },
})

export const putConsumerV1AppointmentsIdBookHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppointmentBookModelSchema['~standard'] },
  response: { '~standard': AppointmentViewModelSchema['~standard'] },
})

export const putConsumerV1AppointmentsIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AppointmentViewModelSchema['~standard'] },
})

export const putConsumerV1AppointmentsIdConfirmHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'undo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putConsumerV1AppointmentsIdNoshowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': AppointmentNoShowModelSchema['~standard'] },
})

export const putConsumerV1AppointmentsIdRescheduleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppointmentRescheduleModelSchema['~standard'] },
  response: { '~standard': AppointmentViewModelSchema['~standard'] },
})

export const putConsumerV1AppointmentsIdReserveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': AppointmentReserveModelSchema['~standard'] },
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateHandler = defineHandler({
  param: {
    '~standard': type({
      serviceId: 'string',
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'startTime?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'endTime?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'locationId?': 'string',
      'resourceId?': 'string',
      'resourceGroupId?': 'string',
      'resourceIds?': 'string',
      'roundRobin?': 'string',
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'interval?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timezoneName?': 'string',
      'tzOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'destination?': 'string',
      'dayAvailabilityStartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dayAvailability?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'firstDayAvailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AvailabilityViewModelSchema['~standard'] },
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      serviceId: 'string',
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'locationId?': 'string',
      'resourceId?': 'string',
      'tzOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AvailabilityDayViewModelSchema['~standard'] },
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableHandler = defineHandler({
  param: {
    '~standard': type({
      serviceId: 'string',
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'locationId?': 'string',
      'resourceId?': 'string',
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tzOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skipTimePastUnavailability?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': UnavailableTimeListViewModelSchema['~standard'] },
})

export const getConsumerV1CustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'locationId?': 'string',
      'groupId?': 'string',
      'email?': 'string',
      'lastname?': 'string',
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CustomerListViewModelSchema['~standard'] },
})

export const postConsumerV1CustomersHandler = defineHandler({
  json: { '~standard': CustomerInputModelSchema['~standard'] },
  response: { '~standard': CustomerViewModelSchema['~standard'] },
})

export const getConsumerV1CustomersBookingfieldsHandler = defineHandler({
  query: { '~standard': type({ 'locationId?': 'string' })['~standard'] },
  response: { '~standard': BookingFieldListViewModelSchema['~standard'] },
})

export const getConsumerV1CustomersCountriesHandler = defineHandler({
  response: { '~standard': type(CountryViewModelSchema).array()['~standard'] },
})

export const getConsumerV1CustomersCustomfieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'locationId?': 'string',
      'leadQuestions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CustomFieldDefinitionListViewModelSchema['~standard'] },
})

export const getConsumerV1CustomersStatesHandler = defineHandler({
  query: { '~standard': type({ 'country?': 'string' })['~standard'] },
  response: { '~standard': type(StateViewModelSchema).array()['~standard'] },
})

export const getConsumerV1CustomersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CustomerViewModelSchema['~standard'] },
})

export const putConsumerV1CustomersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CustomerUpdateModelSchema['~standard'] },
})

export const deleteConsumerV1CustomersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getConsumerV1LocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'nearestTo?': 'string',
      'proximity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'units?': 'string',
      'serviceId?': 'string',
      'friendlyId?': 'string',
      'regionId?': 'string',
      'ignorePrimary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LocationListViewModelSchema['~standard'] },
})

export const getConsumerV1LocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LocationViewModelSchema['~standard'] },
})

export const getConsumerV1ResourcegroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'locationId?': 'string',
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ResourceGroupListViewModelSchema['~standard'] },
})

export const getConsumerV1ResourcegroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResourceGroupViewModelSchema['~standard'] },
})

export const getConsumerV1ResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'locationId?': 'string',
      'resourceGroupId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'email?': 'string',
      'name?': 'string',
      'sortOrder?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ResourceListViewModelSchema['~standard'] },
})

export const getConsumerV1ResourcesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ResourceViewModelSchema['~standard'] },
})

export const getConsumerV1ResourcesIdServicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ResourceServiceListViewModelSchema['~standard'] },
})

export const getConsumerV1ServicegroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'locationId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ServiceGroupListViewModelSchema['~standard'] },
})

export const getConsumerV1ServicegroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ServiceGroupViewModelSchema['~standard'] },
})

export const getConsumerV1ServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'locationId?': 'string',
      'serviceGroupId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'defaultService?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allLocations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'scope?': ServicesScopeSchema,
      'name?': 'string',
      'serviceId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortOrder?': ServiceSortOrderSchema,
      'sortDescending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ServiceListViewModelSchema['~standard'] },
})

export const getConsumerV1ServicesAllocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ServiceAllocationViewModelSchema['~standard'] },
})

export const getConsumerV1ServicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ServiceViewModelSchema['~standard'] },
})

export const getConsumerV1ServicesIdAllocationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'locationId?': 'string',
      'resourceId?': 'string',
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ServiceAllocationListViewModelSchema['~standard'] },
})

export const getConsumerV1ServicesIdResourcesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'locationId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ResourceListViewModelSchema['~standard'] },
})
