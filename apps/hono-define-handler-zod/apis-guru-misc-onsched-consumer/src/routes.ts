import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressInputModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type AddressInputModel = z.infer<typeof AddressInputModelSchema>

export const AddressUpdateModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type AddressUpdateModel = z.infer<typeof AddressUpdateModelSchema>

export const AddressViewModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type AddressViewModel = z.infer<typeof AddressViewModelSchema>

export const AppoinmentBookingFormsViewModelSchema = z.strictObject({
  bookingConfirmationPage: z.string().nullable().exactOptional(),
  bookingForm: z.string().nullable().exactOptional(),
})

export type AppoinmentBookingFormsViewModel = z.infer<typeof AppoinmentBookingFormsViewModelSchema>

export const AppointmentAuditViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  modificationType: z.string().nullable().exactOptional(),
  modifiedBy: z.string().nullable().exactOptional(),
  modifiedOn: z.string().nullable().exactOptional(),
  notesAfter: z.string().nullable().exactOptional(),
  notesBefore: z.string().nullable().exactOptional(),
  statusAfter: z.string().nullable().exactOptional(),
  statusBefore: z.string().nullable().exactOptional(),
})

export type AppointmentAuditViewModel = z.infer<typeof AppointmentAuditViewModelSchema>

export const BookingFieldItemSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type BookingFieldItem = z.infer<typeof BookingFieldItemSchema>

export const CustomFieldInputModelSchema = z.strictObject({
  field1: z.string().nullable().exactOptional(),
  field10: z.string().nullable().exactOptional(),
  field2: z.string().nullable().exactOptional(),
  field3: z.string().nullable().exactOptional(),
  field4: z.string().nullable().exactOptional(),
  field5: z.string().nullable().exactOptional(),
  field6: z.string().nullable().exactOptional(),
  field7: z.string().nullable().exactOptional(),
  field8: z.string().nullable().exactOptional(),
  field9: z.string().nullable().exactOptional(),
})

export type CustomFieldInputModel = z.infer<typeof CustomFieldInputModelSchema>

export const AppointmentBookModelSchema = z.strictObject({
  appointmentBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  customerBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
  customerMessage: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupSize: z.int32().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phoneExt: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
})

export type AppointmentBookModel = z.infer<typeof AppointmentBookModelSchema>

export const AppointmentCustomerViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
})

export type AppointmentCustomerViewModel = z.infer<typeof AppointmentCustomerViewModelSchema>

export const AppointmentInitialModelSchema = z.strictObject({
  appointmentBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
  bookedBy: z.string().nullable().exactOptional(),
  bookingWindowId: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  customerBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
  customerMessage: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  endDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  groupSize: z.int32().nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceIds: z.string().nullable().exactOptional(),
  serviceAllocationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  startDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  travelAppointmentId: z.string().nullable().exactOptional(),
  travelTimeMins: z.int32().exactOptional(),
})

export type AppointmentInitialModel = z.infer<typeof AppointmentInitialModelSchema>

export const BookingFieldListItemViewModelSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  leadAnswerScore: z.int32().exactOptional(),
  leadRoutingEntityId: z.int32().exactOptional(),
  leadRoutingEntityType: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type BookingFieldListItemViewModel = z.infer<typeof BookingFieldListItemViewModelSchema>

export const BookingFieldViewModelSchema = z.strictObject({
  businessId: z.string().nullable().exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  fieldLabel: z.string().nullable().exactOptional(),
  fieldLength: z.int32().exactOptional(),
  fieldListItems: z.array(BookingFieldListItemViewModelSchema).nullable().exactOptional(),
  fieldName: z.string().nullable().exactOptional(),
  fieldRequired: z.boolean().exactOptional(),
  fieldType: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  leadQuestion: z.boolean().exactOptional(),
  leadQuestionWeight: z.number().exactOptional(),
  object: z.string().nullable().exactOptional(),
  sortKey: z.int32().exactOptional(),
})

export type BookingFieldViewModel = z.infer<typeof BookingFieldViewModelSchema>

export const CustomFieldViewModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type CustomFieldViewModel = z.infer<typeof CustomFieldViewModelSchema>

export const AppointmentResourceViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  resourceEmail: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
})

export type AppointmentResourceViewModel = z.infer<typeof AppointmentResourceViewModelSchema>

export const AppointmentInitialViewModelSchema = z.strictObject({
  appointmentBookingFields: z.array(BookingFieldViewModelSchema).nullable().exactOptional(),
  auditTrail: z.array(AppointmentAuditViewModelSchema).nullable().exactOptional(),
  bookedBy: z.string().nullable().exactOptional(),
  bookingForms: AppoinmentBookingFormsViewModelSchema.exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  confirmationNumber: z.string().nullable().exactOptional(),
  confirmed: z.boolean().exactOptional(),
  createDate: z.string().nullable().exactOptional(),
  customFields: z.record(z.string(), CustomFieldViewModelSchema).nullable().exactOptional(),
  customerBookingFields: z.array(BookingFieldViewModelSchema).nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
  customerMessage: z.string().nullable().exactOptional(),
  customers: z.array(AppointmentCustomerViewModelSchema).nullable().exactOptional(),
  date: z.string().nullable().exactOptional(),
  dateInternational: z.string().nullable().exactOptional(),
  downloadIcsUrl: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  email: z.string().nullable().exactOptional(),
  emailConfirmationSent: z.string().nullable().exactOptional(),
  emailReminderSent: z.string().nullable().exactOptional(),
  endDateTime: z.string().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  groupSize: z.int32().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  ipAddress: z.string().nullable().exactOptional(),
  lastModifiedBy: z.string().nullable().exactOptional(),
  lastModifiedOn: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  latitude: z.string().nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  longitude: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  onlineBooking: z.boolean().nullable().exactOptional(),
  paymentStatus: z.int32().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phoneExt: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
  rescheduledId: z.string().nullable().exactOptional(),
  resourceEmail: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  resourceGroupName: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resources: z.array(AppointmentResourceViewModelSchema).nullable().exactOptional(),
  serviceAllocationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceImageUrl: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  smsConfirmationSent: z.string().nullable().exactOptional(),
  smsReminderSent: z.string().nullable().exactOptional(),
  startDateTime: z.string().nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  stripeChargeId: z.string().nullable().exactOptional(),
  stripeRefundId: z.string().nullable().exactOptional(),
  time: z.int32().exactOptional(),
  timezone: z.int32().nullable().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type AppointmentInitialViewModel = z.infer<typeof AppointmentInitialViewModelSchema>

export const AppointmentViewModelSchema = z.strictObject({
  auditTrail: z.array(AppointmentAuditViewModelSchema).nullable().exactOptional(),
  bookedBy: z.string().nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  confirmationNumber: z.string().nullable().exactOptional(),
  confirmed: z.boolean().exactOptional(),
  createDate: z.string().nullable().exactOptional(),
  customFields: z.record(z.string(), CustomFieldViewModelSchema).nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
  customerMessage: z.string().nullable().exactOptional(),
  customers: z.array(AppointmentCustomerViewModelSchema).nullable().exactOptional(),
  date: z.string().nullable().exactOptional(),
  dateInternational: z.string().nullable().exactOptional(),
  downloadIcsUrl: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  email: z.string().nullable().exactOptional(),
  emailConfirmationSent: z.string().nullable().exactOptional(),
  emailReminderSent: z.string().nullable().exactOptional(),
  endDateTime: z.string().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  groupSize: z.int32().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  ipAddress: z.string().nullable().exactOptional(),
  lastModifiedBy: z.string().nullable().exactOptional(),
  lastModifiedOn: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  latitude: z.string().nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  longitude: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  onlineBooking: z.boolean().nullable().exactOptional(),
  paymentStatus: z.int32().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phoneExt: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
  rescheduledId: z.string().nullable().exactOptional(),
  resourceEmail: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  resourceGroupName: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resources: z.array(AppointmentResourceViewModelSchema).nullable().exactOptional(),
  serviceAllocationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceImageUrl: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  smsConfirmationSent: z.string().nullable().exactOptional(),
  smsReminderSent: z.string().nullable().exactOptional(),
  startDateTime: z.string().nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  stripeChargeId: z.string().nullable().exactOptional(),
  stripeRefundId: z.string().nullable().exactOptional(),
  time: z.int32().exactOptional(),
  timezone: z.int32().nullable().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type AppointmentViewModel = z.infer<typeof AppointmentViewModelSchema>

export const AppointmentListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(AppointmentViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AppointmentListViewModel = z.infer<typeof AppointmentListViewModelSchema>

export const AppointmentNoShowModelSchema = z.strictObject({})

export type AppointmentNoShowModel = z.infer<typeof AppointmentNoShowModelSchema>

export const AppointmentReminderViewModelSchema = z.strictObject({
  emailFirstReminder: z.int32().exactOptional(),
  emailFirstReminderInterval: z.int32().exactOptional(),
  emailSecondReminder: z.int32().exactOptional(),
  emailSecondReminderInterval: z.int32().exactOptional(),
  smsFirstReminder: z.int32().exactOptional(),
  smsFirstReminderInterval: z.int32().exactOptional(),
  smsSecondReminder: z.int32().exactOptional(),
  smsSecondReminderInterval: z.int32().exactOptional(),
})

export type AppointmentReminderViewModel = z.infer<typeof AppointmentReminderViewModelSchema>

export const AppointmentRescheduleModelSchema = z.strictObject({
  endDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceIds: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  startDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  travelAppointmentId: z.string().nullable().exactOptional(),
  travelTimeMins: z.int32().exactOptional(),
})

export type AppointmentRescheduleModel = z.infer<typeof AppointmentRescheduleModelSchema>

export const AppointmentReserveModelSchema = z.strictObject({
  appointmentBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  customerBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
  customerMessage: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phoneExt: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
})

export type AppointmentReserveModel = z.infer<typeof AppointmentReserveModelSchema>

export const AvailableDayViewModelSchema = z.strictObject({
  available: z.boolean().exactOptional(),
  bookingCount: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  closed: z.boolean().exactOptional(),
  date: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  reasonCode: z.int32().exactOptional(),
})

export type AvailableDayViewModel = z.infer<typeof AvailableDayViewModelSchema>

export const AvailabilityDayViewModelSchema = z.strictObject({
  availableDays: z.array(AvailableDayViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  resourceDescription: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  serviceDescription: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  tzRequested: z.int32().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AvailabilityDayViewModel = z.infer<typeof AvailabilityDayViewModelSchema>

export const AvailableTimeViewModelSchema = z.strictObject({
  allowableBookings: z.int32().exactOptional(),
  allowableCapacity: z.int32().exactOptional(),
  availableBookings: z.int32().exactOptional(),
  availableCapacity: z.int32().exactOptional(),
  date: z.string().nullable().exactOptional(),
  displayTime: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  endDateTime: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  startDateTime: z.string().nullable().exactOptional(),
  time: z.int32().exactOptional(),
  travelAppointmentId: z.string().nullable().exactOptional(),
  travelTimeMins: z.int32().exactOptional(),
})

export type AvailableTimeViewModel = z.infer<typeof AvailableTimeViewModelSchema>

export const AvailabilityViewModelSchema = z.strictObject({
  availableDays: z.array(AvailableDayViewModelSchema).nullable().exactOptional(),
  availableTimes: z.array(AvailableTimeViewModelSchema).nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  calendarResourceGroupId: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  firstAvailableDate: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  resourceDescription: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceIds: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  serviceDescription: z.string().nullable().exactOptional(),
  serviceDuration: z.int32().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  timezoneName: z
    .string()
    .nullable()
    .meta({
      description:
        'Returns the Timezone Name in IANA format if a TimezoneName was passed into an Availability call; otherwise this property is hidden',
    })
    .exactOptional(),
  tzRequested: z
    .int32()
    .nullable()
    .meta({
      description:
        'Returns the timezone offset if a tzOffset was supplied into an Availability call; null if a TimezoneName was passed; otherwise the Business timezone offset is returned',
    })
    .exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AvailabilityViewModel = z.infer<typeof AvailabilityViewModelSchema>

export const BookingFieldListViewModelSchema = z.strictObject({
  bookingFields: z.array(BookingFieldViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
})

export type BookingFieldListViewModel = z.infer<typeof BookingFieldListViewModelSchema>

export const BusinessDefaultsViewModelSchema = z.strictObject({
  autoUpdateCustomer: z.boolean().nullable().exactOptional(),
  businessNotification: z.boolean().nullable().exactOptional(),
  customerCity: z.boolean().nullable().exactOptional(),
  customerState: z.boolean().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  enableUtcTimezone: z.boolean().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type BusinessDefaultsViewModel = z.infer<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = z.strictObject({
  businessClosed: z.boolean().exactOptional(),
  holidayName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  publicHolidayId: z.int32().exactOptional(),
})

export type BusinessHolidayViewModel = z.infer<typeof BusinessHolidayViewModelSchema>

export const BusinessHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  is24Hours: z.boolean().exactOptional(),
  isOpen: z.boolean().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type BusinessHourViewModel = z.infer<typeof BusinessHourViewModelSchema>

export const BusinessHoursViewModelSchema = z.strictObject({
  fri: BusinessHourViewModelSchema.exactOptional(),
  mon: BusinessHourViewModelSchema.exactOptional(),
  sat: BusinessHourViewModelSchema.exactOptional(),
  sun: BusinessHourViewModelSchema.exactOptional(),
  thu: BusinessHourViewModelSchema.exactOptional(),
  tue: BusinessHourViewModelSchema.exactOptional(),
  wed: BusinessHourViewModelSchema.exactOptional(),
})

export type BusinessHoursViewModel = z.infer<typeof BusinessHoursViewModelSchema>

export const BusinessServiceViewModelSchema = z.strictObject({
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type BusinessServiceViewModel = z.infer<typeof BusinessServiceViewModelSchema>

export const ContactInputModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  conferenceInfo: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  preferredPhoneType: z.string().nullable().exactOptional(),
  skypeUsername: z.string().nullable().exactOptional(),
})

export type ContactInputModel = z.infer<typeof ContactInputModelSchema>

export const ContactUpdateModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  conferenceInfo: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  preferredPhoneType: z.string().nullable().exactOptional(),
  skypeUsername: z.string().nullable().exactOptional(),
})

export type ContactUpdateModel = z.infer<typeof ContactUpdateModelSchema>

export const ContactViewModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  conferenceInfo: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
  skypeUsername: z.string().nullable().exactOptional(),
})

export type ContactViewModel = z.infer<typeof ContactViewModelSchema>

export const CountryViewModelSchema = z
  .strictObject({
    code: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    object: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'View model for country objects' })

export type CountryViewModel = z.infer<typeof CountryViewModelSchema>

export const CustomFieldListDefinitionViewModelSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  leadAnswerScore: z.int32().exactOptional(),
  leadRoutingEntityId: z.int32().exactOptional(),
  leadRoutingEntityType: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type CustomFieldListDefinitionViewModel = z.infer<
  typeof CustomFieldListDefinitionViewModelSchema
>

export const CustomFieldDefinitionViewModelSchema = z.strictObject({
  fieldKey: z.string().nullable().exactOptional(),
  fieldLabel: z.string().nullable().exactOptional(),
  fieldLength: z.int32().exactOptional(),
  fieldListItems: z.array(CustomFieldListDefinitionViewModelSchema).nullable().exactOptional(),
  fieldName: z.string().nullable().exactOptional(),
  fieldPublic: z.boolean().exactOptional(),
  fieldRequired: z.boolean().exactOptional(),
  fieldType: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  leadQuestion: z.boolean().exactOptional(),
  leadQuestionWeight: z.number().exactOptional(),
  object: z.string().nullable().exactOptional(),
  sortKey: z.int32().exactOptional(),
})

export type CustomFieldDefinitionViewModel = z.infer<typeof CustomFieldDefinitionViewModelSchema>

export const CustomFieldDefinitionListViewModelSchema = z.strictObject({
  customFields: z.array(CustomFieldDefinitionViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
})

export type CustomFieldDefinitionListViewModel = z.infer<
  typeof CustomFieldDefinitionListViewModelSchema
>

export const CustomFieldUpdateModelSchema = z.strictObject({
  field1: z.string().nullable().exactOptional(),
  field10: z.string().nullable().exactOptional(),
  field2: z.string().nullable().exactOptional(),
  field3: z.string().nullable().exactOptional(),
  field4: z.string().nullable().exactOptional(),
  field5: z.string().nullable().exactOptional(),
  field6: z.string().nullable().exactOptional(),
  field7: z.string().nullable().exactOptional(),
  field8: z.string().nullable().exactOptional(),
  field9: z.string().nullable().exactOptional(),
})

export type CustomFieldUpdateModel = z.infer<typeof CustomFieldUpdateModelSchema>

export const CustomerInputModelSchema = z.strictObject({
  address: AddressInputModelSchema.exactOptional(),
  contact: ContactInputModelSchema.exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().meta({ description: '' }).exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z
    .string()
    .nullable()
    .meta({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' })
    .exactOptional(),
  sendLeadNotification: z.boolean().exactOptional(),
  stripeCustomerId: z.string().nullable().exactOptional(),
  type: z.int32().nullable().exactOptional(),
})

export type CustomerInputModel = z.infer<typeof CustomerInputModelSchema>

export const CustomerViewModelSchema = z.strictObject({
  address: AddressViewModelSchema.exactOptional(),
  birthdate: z.string().nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  companyName: z.string().nullable().exactOptional(),
  contact: ContactViewModelSchema.exactOptional(),
  createdBy: z.string().nullable().exactOptional(),
  createdOn: z.string().nullable().exactOptional(),
  customFields: z.record(z.string(), CustomFieldViewModelSchema).nullable().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  disabled: z.boolean().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  emailPromotion: z.boolean().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  gender: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  inviteEmailSent: z.string().nullable().exactOptional(),
  lastVisitDate: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  latitude: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  longitude: z.string().nullable().exactOptional(),
  modifiedBy: z.string().nullable().exactOptional(),
  modifiedOn: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  registeredBy: z.string().nullable().exactOptional(),
  registrationDate: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  stripeCustomerId: z.string().nullable().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  verificationDate: z.string().nullable().exactOptional(),
  verifiedBy: z.string().nullable().exactOptional(),
  welcomeEmailSent: z.string().nullable().exactOptional(),
})

export type CustomerViewModel = z.infer<typeof CustomerViewModelSchema>

export const CustomerListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(CustomerViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CustomerListViewModel = z.infer<typeof CustomerListViewModelSchema>

export const CustomerUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  contact: ContactUpdateModelSchema.exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z
    .string()
    .nullable()
    .meta({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' })
    .exactOptional(),
  stripeCustomerId: z.string().nullable().exactOptional(),
  type: z.int32().nullable().exactOptional(),
})

export type CustomerUpdateModel = z.infer<typeof CustomerUpdateModelSchema>

export const OnlineSettingsViewModelSchema = z.strictObject({
  availabilityForm: z.int32().exactOptional(),
  bookAheadUnit: z.int32().exactOptional(),
  bookAheadValue: z.int32().exactOptional(),
  bookInAdvance: z.int32().exactOptional(),
  bookWithAccount: z.boolean().exactOptional(),
  bookingConfirmationMessage: z.string().nullable().exactOptional(),
  bookingMessage: z.string().nullable().exactOptional(),
  bookingPolicy: z.string().nullable().exactOptional(),
  bookingTimerMins: z.int32().exactOptional(),
  businessId: z.string().nullable().exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  customerBookingsPerDay: z.int32().exactOptional(),
  customerVerification: z.boolean().exactOptional(),
  defaultService: z.boolean().nullable().exactOptional(),
  defaultToCustomerTimezone: z.boolean().exactOptional(),
  disableAuthorization: z.boolean().nullable().exactOptional(),
  enableWorldTimezones: z.boolean().nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
  familyMembersEnabled: z.boolean().exactOptional(),
  firstAvailable: z.boolean().nullable().exactOptional(),
  formFlow: z.int32().exactOptional(),
  hideBreadCrumbNav: z.boolean().exactOptional(),
  hideContinueBooking: z.boolean().nullable().exactOptional(),
  hideLocationNav: z.boolean().nullable().exactOptional(),
  hideNavBar: z.boolean().nullable().exactOptional(),
  hideServiceGroupsNav: z.boolean().nullable().exactOptional(),
  hideServicesNav: z.boolean().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  lateCancelAction: z.int32().exactOptional(),
  lateCancelHours: z.int32().exactOptional(),
  lateRescheduleAction: z.int32().exactOptional(),
  lateRescheduleHours: z.int32().exactOptional(),
  liveMode: z.boolean().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  resourceAnyLabel: z.string().nullable().exactOptional(),
  resourceLabel: z.string().nullable().exactOptional(),
  resourceSelection: z.boolean().exactOptional(),
  returnToAvailability: z.boolean().exactOptional(),
  returnToService: z.boolean().exactOptional(),
  serviceLabel: z.string().nullable().exactOptional(),
  showBusinessLogo: z.boolean().exactOptional(),
  showOnSchedLogo: z.boolean().exactOptional(),
  showServiceGroups: z.boolean().exactOptional(),
})

export type OnlineSettingsViewModel = z.infer<typeof OnlineSettingsViewModelSchema>

export const TravelViewModelSchema = z.strictObject({
  distance: z.string().nullable().exactOptional(),
  proximity: z.string().nullable().exactOptional(),
  startAddress: z.string().nullable().exactOptional(),
  startLat: z.string().nullable().exactOptional(),
  startLon: z.string().nullable().exactOptional(),
  units: z.string().nullable().exactOptional(),
})

export type TravelViewModel = z.infer<typeof TravelViewModelSchema>

export const LocationViewModelSchema = z.strictObject({
  address: AddressViewModelSchema.exactOptional(),
  adminEmail: z.string().nullable().exactOptional(),
  adminName: z.string().nullable().exactOptional(),
  appointmentReminders: AppointmentReminderViewModelSchema.exactOptional(),
  businessHolidays: z.array(BusinessHolidayViewModelSchema).nullable().exactOptional(),
  businessHours: BusinessHoursViewModelSchema.exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  companyName: z.string().nullable().exactOptional(),
  defaults: BusinessDefaultsViewModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  friendlyId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  latitude: z.number().exactOptional(),
  logo: z.string().nullable().exactOptional(),
  longitude: z.number().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  primaryBusiness: z.boolean().exactOptional(),
  primaryCalendarId: z.string().nullable().exactOptional(),
  regionId: z.string().nullable().exactOptional(),
  services: z.array(BusinessServiceViewModelSchema).nullable().exactOptional(),
  settings: OnlineSettingsViewModelSchema.exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
  timezoneOffset: z.int32().nullable().exactOptional(),
  travel: TravelViewModelSchema.exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type LocationViewModel = z.infer<typeof LocationViewModelSchema>

export const LocationListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(LocationViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type LocationListViewModel = z.infer<typeof LocationListViewModelSchema>

export const PhoneViewModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
})

export type PhoneViewModel = z.infer<typeof PhoneViewModelSchema>

export const RepeatViewModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().exactOptional(),
  monthDay: z.string().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatViewModel = z.infer<typeof RepeatViewModelSchema>

export const ResourceGroupViewModelSchema = z.strictObject({
  bookingNotification: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type ResourceGroupViewModel = z.infer<typeof ResourceGroupViewModelSchema>

export const ResourceGroupListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceGroupViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceGroupListViewModel = z.infer<typeof ResourceGroupListViewModelSchema>

export const ResourceHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ResourceHourViewModel = z.infer<typeof ResourceHourViewModelSchema>

export const ResourceHoursViewModelSchema = z.strictObject({
  fri: ResourceHourViewModelSchema.exactOptional(),
  mon: ResourceHourViewModelSchema.exactOptional(),
  sat: ResourceHourViewModelSchema.exactOptional(),
  sun: ResourceHourViewModelSchema.exactOptional(),
  thu: ResourceHourViewModelSchema.exactOptional(),
  tue: ResourceHourViewModelSchema.exactOptional(),
  wed: ResourceHourViewModelSchema.exactOptional(),
})

export type ResourceHoursViewModel = z.infer<typeof ResourceHoursViewModelSchema>

export const ResourceServiceViewModelSchema = z.strictObject({
  object: z.string().nullable().exactOptional(),
  resourceId: z.int32().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type ResourceServiceViewModel = z.infer<typeof ResourceServiceViewModelSchema>

export const ResourceViewModelSchema = z.strictObject({
  address: AddressViewModelSchema.exactOptional(),
  availability: ResourceHoursViewModelSchema.exactOptional(),
  bioLink: z.string().nullable().exactOptional(),
  bookingNotification: z.int32().exactOptional(),
  calendarAvailability: z.int32().exactOptional(),
  contact: ContactViewModelSchema.exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  effectiveDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  gender: z.string().nullable().exactOptional(),
  googleCalendarId: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  hourly: z.number().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  ignoreBusinessHours: z.boolean().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  outlookCalendarId: z.string().nullable().exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  services: z.array(ResourceServiceViewModelSchema).nullable().exactOptional(),
  skypeName: z.string().nullable().exactOptional(),
  sortKey: z.int32().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
  timezoneOffset: z.int32().nullable().exactOptional(),
})

export type ResourceViewModel = z.infer<typeof ResourceViewModelSchema>

export const ResourceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceListViewModel = z.infer<typeof ResourceListViewModelSchema>

export const ResourceServiceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceServiceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceServiceListViewModel = z.infer<typeof ResourceServiceListViewModelSchema>

export const ServiceAllocationViewModelSchema = z.strictObject({
  bookingCount: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  resourceAddress: AddressViewModelSchema.exactOptional(),
  resourceDescription: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resourcePhone: PhoneViewModelSchema.exactOptional(),
  serviceDescription: z.string().nullable().exactOptional(),
  serviceDuration: z.int32().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceImageUrl: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  timezoneOffset: z.int32().nullable().exactOptional(),
})

export type ServiceAllocationViewModel = z.infer<typeof ServiceAllocationViewModelSchema>

export const ServiceAllocationListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceAllocationViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceAllocationListViewModel = z.infer<typeof ServiceAllocationListViewModelSchema>

export const ServiceGroupViewModelSchema = z.strictObject({
  companyId: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  isDeleted: z.boolean().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  type: z.int32().exactOptional(),
})

export type ServiceGroupViewModel = z.infer<typeof ServiceGroupViewModelSchema>

export const ServiceGroupListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceGroupViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceGroupListViewModel = z.infer<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ServiceHourViewModel = z.infer<typeof ServiceHourViewModelSchema>

export const ServiceHoursViewModelSchema = z.strictObject({
  fri: ServiceHourViewModelSchema.exactOptional(),
  mon: ServiceHourViewModelSchema.exactOptional(),
  sat: ServiceHourViewModelSchema.exactOptional(),
  sun: ServiceHourViewModelSchema.exactOptional(),
  thu: ServiceHourViewModelSchema.exactOptional(),
  tue: ServiceHourViewModelSchema.exactOptional(),
  wed: ServiceHourViewModelSchema.exactOptional(),
})

export type ServiceHoursViewModel = z.infer<typeof ServiceHoursViewModelSchema>

export const ServiceViewModelSchema = z.strictObject({
  availability: ServiceHoursViewModelSchema.exactOptional(),
  bookAheadUnit: z.int32().exactOptional(),
  bookAheadValue: z.int32().exactOptional(),
  bookInAdvance: z.int32().exactOptional(),
  bookingInterval: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  calendarResourceGroupId: z.string().nullable().exactOptional(),
  cancellationFeeAmount: z.number().exactOptional(),
  cancellationFeeTaxable: z.boolean().exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  consumerPadding: z.boolean().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  dailyBookingLimitCount: z.int32().exactOptional(),
  dailyBookingLimitMinutes: z.int32().exactOptional(),
  defaultService: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  durationInterval: z.int32().exactOptional(),
  durationMax: z.int32().exactOptional(),
  durationMin: z.int32().exactOptional(),
  durationSelect: z.boolean().exactOptional(),
  feeAmount: z.number().exactOptional(),
  feeTaxable: z.boolean().exactOptional(),
  id: z.string().nullable().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  maxBookingLimit: z.int32().exactOptional(),
  maxCapacity: z.int32().exactOptional(),
  maxGroupSize: z.int32().exactOptional(),
  maxResourceBookingLimit: z.int32().exactOptional(),
  mediaPageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  nonRefundable: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  padding: z.int32().exactOptional(),
  roundRobin: z.int32().exactOptional(),
  serviceGroupId: z.int32().nullable().exactOptional(),
  serviceGroupName: z.string().nullable().exactOptional(),
  showOnline: z.boolean().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ServiceViewModel = z.infer<typeof ServiceViewModelSchema>

export const ServiceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceListViewModel = z.infer<typeof ServiceListViewModelSchema>

export const ServiceSortOrderSchema = z.enum(['natural', 'name'])

export type ServiceSortOrder = z.infer<typeof ServiceSortOrderSchema>

export const ServicesScopeSchema = z.enum(['company', 'location', 'all'])

export type ServicesScope = z.infer<typeof ServicesScopeSchema>

export const StateViewModelSchema = z
  .strictObject({
    code: z.string().nullable().exactOptional(),
    country: z.string().nullable().exactOptional(),
    countryName: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    object: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'View model for state object' })

export type StateViewModel = z.infer<typeof StateViewModelSchema>

export const UnavailableTimeViewModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
  date: z.string().nullable().exactOptional(),
  endDateTime: z.string().nullable().exactOptional(),
  entityId: z.int32().exactOptional(),
  entityType: z.string().nullable().exactOptional(),
  fromTime: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  objectName: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  reasonCode: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  startDateTime: z.string().nullable().exactOptional(),
  toTime: z.int32().exactOptional(),
  tzOffset: z.int32().exactOptional(),
})

export type UnavailableTimeViewModel = z.infer<typeof UnavailableTimeViewModelSchema>

export const UnavailableTimeListViewModelSchema = z.strictObject({
  object: z.string().nullable().exactOptional(),
  unavailableTimes: z.array(UnavailableTimeViewModelSchema).nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type UnavailableTimeListViewModel = z.infer<typeof UnavailableTimeListViewModelSchema>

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
  query: z.object({
    locationId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    calendarId: z.string().exactOptional(),
    resourceId: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
    serviceAllocationId: z.string().exactOptional(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    bookedBy: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: AppointmentListViewModelSchema,
})

export const postConsumerV1AppointmentsHandler = defineHandler({
  query: z.object({ completeBooking: z.string().exactOptional() }),
  json: AppointmentInitialModelSchema,
  response: AppointmentInitialViewModelSchema,
})

export const getConsumerV1AppointmentsBookingfieldsHandler = defineHandler({
  query: z.object({ locationId: z.string().exactOptional() }),
  response: BookingFieldListViewModelSchema,
})

export const getConsumerV1AppointmentsCustomfieldsHandler = defineHandler({
  query: z.object({ locationId: z.string().exactOptional() }),
  response: CustomFieldDefinitionListViewModelSchema,
})

export const getConsumerV1AppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AppointmentViewModelSchema,
})

export const deleteConsumerV1AppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdBookHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppointmentBookModelSchema,
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdCancelHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdConfirmHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ undo: z.stringbool().exactOptional() }),
})

export const putConsumerV1AppointmentsIdNoshowHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: AppointmentNoShowModelSchema,
})

export const putConsumerV1AppointmentsIdRescheduleHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppointmentRescheduleModelSchema,
  response: AppointmentViewModelSchema,
})

export const putConsumerV1AppointmentsIdReserveHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ sendNotifications: z.stringbool().exactOptional() }),
  json: AppointmentReserveModelSchema,
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateHandler = defineHandler({
  param: z.object({
    serviceId: z.string(),
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
  }),
  query: z.object({
    startTime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    endTime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    locationId: z.string().exactOptional(),
    resourceId: z.string().exactOptional(),
    resourceGroupId: z.string().exactOptional(),
    resourceIds: z.string().exactOptional(),
    roundRobin: z.string().exactOptional(),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    interval: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    timezoneName: z.string().exactOptional(),
    tzOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    destination: z.string().exactOptional(),
    dayAvailabilityStartDate: z.iso.datetime({ offset: true }).exactOptional(),
    dayAvailability: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    firstDayAvailable: z.stringbool().exactOptional(),
  }),
  response: AvailabilityViewModelSchema,
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateDaysHandler = defineHandler({
  param: z.object({
    serviceId: z.string(),
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
  }),
  query: z.object({
    locationId: z.string().exactOptional(),
    resourceId: z.string().exactOptional(),
    tzOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: AvailabilityDayViewModelSchema,
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableHandler = defineHandler({
  param: z.object({
    serviceId: z.string(),
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
  }),
  query: z.object({
    locationId: z.string().exactOptional(),
    resourceId: z.string().exactOptional(),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    tzOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    skipTimePastUnavailability: z.stringbool().exactOptional(),
  }),
  response: UnavailableTimeListViewModelSchema,
})

export const getConsumerV1CustomersHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
    deleted: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: CustomerListViewModelSchema,
})

export const postConsumerV1CustomersHandler = defineHandler({
  json: CustomerInputModelSchema,
  response: CustomerViewModelSchema,
})

export const getConsumerV1CustomersBookingfieldsHandler = defineHandler({
  query: z.object({ locationId: z.string().exactOptional() }),
  response: BookingFieldListViewModelSchema,
})

export const getConsumerV1CustomersCountriesHandler = defineHandler({
  response: z.array(CountryViewModelSchema),
})

export const getConsumerV1CustomersCustomfieldsHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    leadQuestions: z.stringbool().exactOptional(),
  }),
  response: CustomFieldDefinitionListViewModelSchema,
})

export const getConsumerV1CustomersStatesHandler = defineHandler({
  query: z.object({ country: z.string().exactOptional() }),
  response: z.array(StateViewModelSchema),
})

export const getConsumerV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CustomerViewModelSchema,
})

export const putConsumerV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CustomerUpdateModelSchema,
})

export const deleteConsumerV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getConsumerV1LocationsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    nearestTo: z.string().exactOptional(),
    proximity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    units: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    friendlyId: z.string().exactOptional(),
    regionId: z.string().exactOptional(),
    ignorePrimary: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: LocationListViewModelSchema,
})

export const getConsumerV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const getConsumerV1ResourcegroupsHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    deleted: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ResourceGroupListViewModelSchema,
})

export const getConsumerV1ResourcegroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceGroupViewModelSchema,
})

export const getConsumerV1ResourcesHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    resourceGroupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    sortOrder: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ResourceListViewModelSchema,
})

export const getConsumerV1ResourcesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ResourceViewModelSchema,
})

export const getConsumerV1ResourcesIdServicesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ResourceServiceListViewModelSchema,
})

export const getConsumerV1ServicegroupsHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ServiceGroupListViewModelSchema,
})

export const getConsumerV1ServicegroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ServiceGroupViewModelSchema,
})

export const getConsumerV1ServicesHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    serviceGroupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    defaultService: z.stringbool().exactOptional(),
    allLocations: z.stringbool().exactOptional(),
    scope: ServicesScopeSchema.exactOptional(),
    name: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sortOrder: ServiceSortOrderSchema.exactOptional(),
    sortDescending: z.stringbool().exactOptional(),
  }),
  response: ServiceListViewModelSchema,
})

export const getConsumerV1ServicesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceAllocationViewModelSchema,
})

export const getConsumerV1ServicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ServiceViewModelSchema,
})

export const getConsumerV1ServicesIdAllocationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    locationId: z.string().exactOptional(),
    resourceId: z.string().exactOptional(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ServiceAllocationListViewModelSchema,
})

export const getConsumerV1ServicesIdResourcesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    locationId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ResourceListViewModelSchema,
})
