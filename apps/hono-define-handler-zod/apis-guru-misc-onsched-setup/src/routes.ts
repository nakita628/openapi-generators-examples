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

export const AppointmentCustomerViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
})

export type AppointmentCustomerViewModel = z.infer<typeof AppointmentCustomerViewModelSchema>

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

export const AppointmentRemindersInputModelSchema = z.strictObject({
  emailFirstReminder: z.int32().nullable().exactOptional(),
  emailFirstReminderInterval: z.int32().exactOptional(),
  emailSecondReminder: z.int32().nullable().exactOptional(),
  emailSecondReminderInterval: z.int32().exactOptional(),
  smsFirstReminder: z.int32().nullable().exactOptional(),
  smsFirstReminderInterval: z.int32().exactOptional(),
  smsSecondReminder: z.int32().nullable().exactOptional(),
  smsSecondReminderInterval: z.int32().exactOptional(),
})

export type AppointmentRemindersInputModel = z.infer<typeof AppointmentRemindersInputModelSchema>

export const AuthorizedCompanyViewModelSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type AuthorizedCompanyViewModel = z.infer<typeof AuthorizedCompanyViewModelSchema>

export const AuthorizedCompanyListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(AuthorizedCompanyViewModelSchema).nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AuthorizedCompanyListViewModel = z.infer<typeof AuthorizedCompanyListViewModelSchema>

export const WeekDayInputModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type WeekDayInputModel = z.infer<typeof WeekDayInputModelSchema>

export const AvailabilityInputModelSchema = z.strictObject({
  fri: WeekDayInputModelSchema.exactOptional(),
  mon: WeekDayInputModelSchema.exactOptional(),
  sat: WeekDayInputModelSchema.exactOptional(),
  sun: WeekDayInputModelSchema.exactOptional(),
  thu: WeekDayInputModelSchema.exactOptional(),
  tue: WeekDayInputModelSchema.exactOptional(),
  wed: WeekDayInputModelSchema.exactOptional(),
})

export type AvailabilityInputModel = z.infer<typeof AvailabilityInputModelSchema>

export const WeekDayViewModel2Schema = z.strictObject({
  displayEndTime: z.string().nullable().exactOptional(),
  displayStartTime: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type WeekDayViewModel2 = z.infer<typeof WeekDayViewModel2Schema>

export const AvailabilityViewModel2Schema = z.strictObject({
  fri: WeekDayViewModel2Schema.exactOptional(),
  mon: WeekDayViewModel2Schema.exactOptional(),
  sat: WeekDayViewModel2Schema.exactOptional(),
  sun: WeekDayViewModel2Schema.exactOptional(),
  thu: WeekDayViewModel2Schema.exactOptional(),
  tue: WeekDayViewModel2Schema.exactOptional(),
  wed: WeekDayViewModel2Schema.exactOptional(),
})

export type AvailabilityViewModel2 = z.infer<typeof AvailabilityViewModel2Schema>

export const BusinessDefaultsInputModelSchema = z.strictObject({
  autoUpdateCustomer: z.boolean().nullable().exactOptional(),
  businessNotification: z.boolean().nullable().exactOptional(),
  customerCity: z.boolean().nullable().exactOptional(),
  customerState: z.boolean().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  enableUtcTimezone: z.boolean().nullable().exactOptional(),
})

export type BusinessDefaultsInputModel = z.infer<typeof BusinessDefaultsInputModelSchema>

export const BusinessDefaultsUpdateModelSchema = z.strictObject({
  autoUpdateCustomer: z.boolean().nullable().exactOptional(),
  businessNotification: z.boolean().nullable().exactOptional(),
  customerCity: z.boolean().nullable().exactOptional(),
  customerState: z.boolean().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  enableUtcTimezone: z.boolean().nullable().exactOptional(),
})

export type BusinessDefaultsUpdateModel = z.infer<typeof BusinessDefaultsUpdateModelSchema>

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

export const BusinessHourInputModelSchema = z.strictObject({
  endTime: z
    .int32()
    .meta({
      description:
        'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
    })
    .exactOptional(),
  is24Hours: z
    .boolean()
    .meta({
      description:
        'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
    })
    .exactOptional(),
  isOpen: z
    .boolean()
    .meta({
      description:
        'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
    })
    .exactOptional(),
  startTime: z
    .int32()
    .meta({
      description:
        'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
    })
    .exactOptional(),
})

export type BusinessHourInputModel = z.infer<typeof BusinessHourInputModelSchema>

export const BusinessHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  is24Hours: z.boolean().exactOptional(),
  isOpen: z.boolean().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type BusinessHourViewModel = z.infer<typeof BusinessHourViewModelSchema>

export const BusinessHoursInputModelSchema = z.strictObject({
  fri: BusinessHourInputModelSchema.exactOptional(),
  mon: BusinessHourInputModelSchema.exactOptional(),
  sat: BusinessHourInputModelSchema.exactOptional(),
  sun: BusinessHourInputModelSchema.exactOptional(),
  thu: BusinessHourInputModelSchema.exactOptional(),
  tue: BusinessHourInputModelSchema.exactOptional(),
  wed: BusinessHourInputModelSchema.exactOptional(),
})

export type BusinessHoursInputModel = z.infer<typeof BusinessHoursInputModelSchema>

export const BusinessHoursUpdateModelSchema = z.strictObject({
  fri: BusinessHourInputModelSchema.exactOptional(),
  mon: BusinessHourInputModelSchema.exactOptional(),
  sat: BusinessHourInputModelSchema.exactOptional(),
  sun: BusinessHourInputModelSchema.exactOptional(),
  thu: BusinessHourInputModelSchema.exactOptional(),
  tue: BusinessHourInputModelSchema.exactOptional(),
  wed: BusinessHourInputModelSchema.exactOptional(),
})

export type BusinessHoursUpdateModel = z.infer<typeof BusinessHoursUpdateModelSchema>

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

export const BusinessPermissionViewModelSchema = z.strictObject({
  access: z.string().nullable().exactOptional(),
  function: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
})

export type BusinessPermissionViewModel = z.infer<typeof BusinessPermissionViewModelSchema>

export const BusinessPermissionListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(BusinessPermissionViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type BusinessPermissionListViewModel = z.infer<typeof BusinessPermissionListViewModelSchema>

export const BusinessServiceViewModelSchema = z.strictObject({
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type BusinessServiceViewModel = z.infer<typeof BusinessServiceViewModelSchema>

export const BusinessServiceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(BusinessServiceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type BusinessServiceListViewModel = z.infer<typeof BusinessServiceListViewModelSchema>

export const BusinessUserInputModelSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
  sendRegistrationInvite: z.boolean().exactOptional(),
})

export type BusinessUserInputModel = z.infer<typeof BusinessUserInputModelSchema>

export const BusinessUserPermissionViewModelSchema = z.strictObject({
  access: z.string().nullable().exactOptional(),
  function: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type BusinessUserPermissionViewModel = z.infer<typeof BusinessUserPermissionViewModelSchema>

export const BusinessUserViewModelSchema = z.strictObject({
  accountId: z.uuid().nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  identityAccount: z.boolean().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  permissions: z.array(BusinessUserPermissionViewModelSchema).nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
})

export type BusinessUserViewModel = z.infer<typeof BusinessUserViewModelSchema>

export const BusinessUserListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(BusinessUserViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type BusinessUserListViewModel = z.infer<typeof BusinessUserListViewModelSchema>

export const BusinessUserUpdateModelSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
  sendRegistrationInvite: z.boolean().exactOptional(),
})

export type BusinessUserUpdateModel = z.infer<typeof BusinessUserUpdateModelSchema>

export const CalendarAuthViewModelSchema = z.strictObject({
  calendarAuthUrl: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type CalendarAuthViewModel = z.infer<typeof CalendarAuthViewModelSchema>

export const RepeatInputModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().nullable().exactOptional(),
  monthDay: z.int32().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatInputModel = z.infer<typeof RepeatInputModelSchema>

export const CalendarBlockInputModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type CalendarBlockInputModel = z.infer<typeof CalendarBlockInputModelSchema>

export const RepeatViewModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().exactOptional(),
  monthDay: z.string().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatViewModel = z.infer<typeof RepeatViewModelSchema>

export const CalendarBlockViewModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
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
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type CalendarBlockViewModel = z.infer<typeof CalendarBlockViewModelSchema>

export const CalendarBlockListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(CalendarBlockViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CalendarBlockListViewModel = z.infer<typeof CalendarBlockListViewModelSchema>

export const CalendarBlockUpdateModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type CalendarBlockUpdateModel = z.infer<typeof CalendarBlockUpdateModelSchema>

export const CalendarHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type CalendarHourViewModel = z.infer<typeof CalendarHourViewModelSchema>

export const CalendarHoursViewModelSchema = z.strictObject({
  fri: CalendarHourViewModelSchema.exactOptional(),
  mon: CalendarHourViewModelSchema.exactOptional(),
  sat: CalendarHourViewModelSchema.exactOptional(),
  sun: CalendarHourViewModelSchema.exactOptional(),
  thu: CalendarHourViewModelSchema.exactOptional(),
  tue: CalendarHourViewModelSchema.exactOptional(),
  wed: CalendarHourViewModelSchema.exactOptional(),
})

export type CalendarHoursViewModel = z.infer<typeof CalendarHoursViewModelSchema>

export const CompanyDomainInputModelSchema = z.strictObject({
  domain: z.string().nullable().exactOptional(),
})

export type CompanyDomainInputModel = z.infer<typeof CompanyDomainInputModelSchema>

export const CompanyDomainViewModelSchema = z.strictObject({
  domain: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type CompanyDomainViewModel = z.infer<typeof CompanyDomainViewModelSchema>

export const CompanyDomainListViewModelSchema = z.strictObject({
  data: z.array(CompanyDomainViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CompanyDomainListViewModel = z.infer<typeof CompanyDomainListViewModelSchema>

export const CompanyDomainUpdateModelSchema = z.strictObject({
  domain: z.string().nullable().exactOptional(),
})

export type CompanyDomainUpdateModel = z.infer<typeof CompanyDomainUpdateModelSchema>

export const CompanyInputModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  bookingWebhookUrl: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  customerWebhookUrl: z.string().nullable().exactOptional(),
  disableEmailAndSmsNotifications: z.boolean().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationFromEmailAddress: z.string().nullable().exactOptional(),
  notificationFromName: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  registrationEmail: z.string().nullable().exactOptional(),
  reminderWebhookUrl: z.string().nullable().exactOptional(),
  resourceWebhookUrl: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  webhookSignatureHash: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type CompanyInputModel = z.infer<typeof CompanyInputModelSchema>

export const CompanyUpdateModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  bookingWebhookUrl: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  customerWebhookUrl: z.string().nullable().exactOptional(),
  disableEmailAndSmsNotifications: z.boolean().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationFromEmailAddress: z.string().nullable().exactOptional(),
  notificationFromName: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  registrationEmail: z.string().nullable().exactOptional(),
  reminderWebhookUrl: z.string().nullable().exactOptional(),
  resourceWebhookUrl: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  webhookSignatureHash: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type CompanyUpdateModel = z.infer<typeof CompanyUpdateModelSchema>

export const CompanyViewModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  bookingWebhookUrl: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  clientId: z.string().nullable().exactOptional(),
  clientSecret: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  customerWebhookUrl: z.string().nullable().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  disableEmailAndSmsNotifications: z.boolean().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationFromEmailAddress: z.string().nullable().exactOptional(),
  notificationFromName: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  registrationDate: z.string().nullable().exactOptional(),
  registrationEmail: z.string().nullable().exactOptional(),
  reminderWebhookUrl: z.string().nullable().exactOptional(),
  resourceWebhookUrl: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  webhookSignatureHash: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type CompanyViewModel = z.infer<typeof CompanyViewModelSchema>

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

export const ContentResultSchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  contentType: z.string().nullable().exactOptional(),
  statusCode: z.int32().nullable().exactOptional(),
})

export type ContentResult = z.infer<typeof ContentResultSchema>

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

export const CustomerPrivacyViewModelSchema = z.strictObject({
  appointments: z.array(AppointmentViewModelSchema).nullable().exactOptional(),
  customer: CustomerViewModelSchema.exactOptional(),
})

export type CustomerPrivacyViewModel = z.infer<typeof CustomerPrivacyViewModelSchema>

export const EmailTemplateInputModelSchema = z.strictObject({
  templateContent: z.string().nullable().exactOptional(),
  templateName: z.string().nullable().exactOptional(),
})

export type EmailTemplateInputModel = z.infer<typeof EmailTemplateInputModelSchema>

export const EmailTemplateViewModelSchema = z.strictObject({
  customized: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  scope: z.string().nullable().exactOptional(),
})

export type EmailTemplateViewModel = z.infer<typeof EmailTemplateViewModelSchema>

export const EmailTemplateListViewModelSchema = z.strictObject({
  data: z.array(EmailTemplateViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type EmailTemplateListViewModel = z.infer<typeof EmailTemplateListViewModelSchema>

export const GoogleServiceAccountCredsSchema = z.strictObject({
  auth_provider_x509_cert_url: z.string().nullable().exactOptional(),
  auth_uri: z.string().nullable().exactOptional(),
  client_email: z.string().nullable().exactOptional(),
  client_id: z.string().nullable().exactOptional(),
  client_x509_cert_url: z.string().nullable().exactOptional(),
  private_key: z.string().nullable().exactOptional(),
  private_key_id: z.string().nullable().exactOptional(),
  project_id: z.string().nullable().exactOptional(),
  token_uri: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type GoogleServiceAccountCreds = z.infer<typeof GoogleServiceAccountCredsSchema>

export const OnlineSettingsInputModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
  bookingTimerMins: z.int32().nullable().exactOptional(),
  customerBookingsPerDay: z.int32().nullable().exactOptional(),
  enableWorldTimezones: z.boolean().nullable().exactOptional(),
})

export type OnlineSettingsInputModel = z.infer<typeof OnlineSettingsInputModelSchema>

export const LocationInputModelSchema = z.strictObject({
  address: AddressInputModelSchema.exactOptional(),
  adminEmail: z.string().nullable().meta({ description: 'Field is required.' }).exactOptional(),
  adminName: z
    .string()
    .nullable()
    .meta({ description: 'This field is no longer required and has been deprecated.' })
    .exactOptional(),
  appointmentReminders: AppointmentRemindersInputModelSchema.exactOptional(),
  businessHours: BusinessHoursInputModelSchema.exactOptional(),
  defaults: BusinessDefaultsInputModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  friendlyId: z
    .string()
    .nullable()
    .meta({
      description:
        "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
    })
    .exactOptional(),
  name: z.string().nullable().exactOptional(),
  phone: z
    .string()
    .nullable()
    .meta({
      description:
        'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
    })
    .exactOptional(),
  regionId: z.string().nullable().exactOptional(),
  settings: OnlineSettingsInputModelSchema.exactOptional(),
  timezoneName: z
    .string()
    .nullable()
    .meta({
      description:
        'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
    })
    .exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type LocationInputModel = z.infer<typeof LocationInputModelSchema>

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

export const OnlineSettingsUpdateModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
  bookingTimerMins: z.int32().nullable().exactOptional(),
  customerBookingsPerDay: z.int32().nullable().exactOptional(),
  enableWorldTimezones: z.boolean().nullable().exactOptional(),
})

export type OnlineSettingsUpdateModel = z.infer<typeof OnlineSettingsUpdateModelSchema>

export const LocationUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  adminEmail: z.string().nullable().exactOptional(),
  adminName: z.string().nullable().exactOptional(),
  appointmentReminders: AppointmentRemindersInputModelSchema.exactOptional(),
  businessHours: BusinessHoursUpdateModelSchema.exactOptional(),
  defaults: BusinessDefaultsUpdateModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  friendlyId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  regionId: z.string().nullable().exactOptional(),
  settings: OnlineSettingsUpdateModelSchema.exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type LocationUpdateModel = z.infer<typeof LocationUpdateModelSchema>

export const LocationsInputModelSchema = z.strictObject({
  locations: z.array(LocationInputModelSchema).nullable().exactOptional(),
})

export type LocationsInputModel = z.infer<typeof LocationsInputModelSchema>

export const MasterEmailTemplateSettingsViewModelSchema = z.strictObject({
  centerEmailContent: z.boolean().exactOptional(),
  centerEmailContentPanel: z.boolean().exactOptional(),
  centerEmailFooter: z.boolean().exactOptional(),
  contentBackgroundColor: z.string().nullable().exactOptional(),
  contentColor: z.string().nullable().exactOptional(),
  contentLinkColor: z.string().nullable().exactOptional(),
  emailBackgroundColor: z.string().nullable().exactOptional(),
  emailColor: z.string().nullable().exactOptional(),
  emailLinkColor: z.string().nullable().exactOptional(),
  footerFontSize: z.string().nullable().exactOptional(),
  footerLogoHeight: z.string().nullable().exactOptional(),
  footerLogoPadding: z.string().nullable().exactOptional(),
  footerPanelEmailContact: z.boolean().exactOptional(),
  footerPanelPhoneContact: z.boolean().exactOptional(),
  footerPanelWebsiteContact: z.boolean().exactOptional(),
  headerLogoHeight: z.string().nullable().exactOptional(),
  headerLogoPadding: z.string().nullable().exactOptional(),
  panelBackgroundColor: z.string().nullable().exactOptional(),
  panelColor: z.string().nullable().exactOptional(),
  panelLinkColor: z.string().nullable().exactOptional(),
  privacyPolicyLink: z.string().nullable().exactOptional(),
  showContentPanel: z.boolean().exactOptional(),
  showFooterLogo: z.boolean().exactOptional(),
  showFooterPanel: z.boolean().exactOptional(),
  showHeaderLogo: z.boolean().exactOptional(),
  showHeaderPanel: z.boolean().exactOptional(),
  version: z.string().nullable().exactOptional(),
})

export type MasterEmailTemplateSettingsViewModel = z.infer<
  typeof MasterEmailTemplateSettingsViewModelSchema
>

export const MasterTemplateSettingsInputModelSchema = z.strictObject({
  centerEmailContent: z.boolean().nullable().exactOptional(),
  centerEmailContentPanel: z.boolean().nullable().exactOptional(),
  centerEmailFooter: z.boolean().nullable().exactOptional(),
  contentBackgroundColor: z.string().nullable().exactOptional(),
  contentColor: z.string().nullable().exactOptional(),
  contentLinkColor: z.string().nullable().exactOptional(),
  emailBackgroundColor: z.string().nullable().exactOptional(),
  emailColor: z.string().nullable().exactOptional(),
  emailLinkColor: z.string().nullable().exactOptional(),
  footerFontSize: z.string().nullable().exactOptional(),
  footerLogoHeight: z.string().nullable().exactOptional(),
  footerLogoPadding: z.string().nullable().exactOptional(),
  footerPanelEmailContact: z.boolean().nullable().exactOptional(),
  footerPanelPhoneContact: z.boolean().nullable().exactOptional(),
  footerPanelWebsiteContact: z.boolean().nullable().exactOptional(),
  headerLogoHeight: z.string().nullable().exactOptional(),
  headerLogoPadding: z.string().nullable().exactOptional(),
  panelBackgroundColor: z.string().nullable().exactOptional(),
  panelColor: z.string().nullable().exactOptional(),
  panelLinkColor: z.string().nullable().exactOptional(),
  privacyPolicyLink: z.string().nullable().exactOptional(),
  showContentPanel: z.boolean().nullable().exactOptional(),
  showFooterLogo: z.boolean().nullable().exactOptional(),
  showFooterPanel: z.boolean().nullable().exactOptional(),
  showHeaderLogo: z.boolean().nullable().exactOptional(),
  showHeaderPanel: z.boolean().nullable().exactOptional(),
})

export type MasterTemplateSettingsInputModel = z.infer<
  typeof MasterTemplateSettingsInputModelSchema
>

export const PhoneViewModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
})

export type PhoneViewModel = z.infer<typeof PhoneViewModelSchema>

export const RegionInputModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
})

export type RegionInputModel = z.infer<typeof RegionInputModelSchema>

export const RegionViewModelSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type RegionViewModel = z.infer<typeof RegionViewModelSchema>

export const RegionListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(RegionViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type RegionListViewModel = z.infer<typeof RegionListViewModelSchema>

export const RegionUpdateModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
})

export type RegionUpdateModel = z.infer<typeof RegionUpdateModelSchema>

export const RepeatUpdateModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().nullable().exactOptional(),
  monthDay: z.int32().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatUpdateModel = z.infer<typeof RepeatUpdateModelSchema>

export const ResourceAllocationInputModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceAllocationInputModel = z.infer<typeof ResourceAllocationInputModelSchema>

export const ResourceAllocationViewModelSchema = z.strictObject({
  businessId: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  resourceId: z.int32().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ResourceAllocationViewModel = z.infer<typeof ResourceAllocationViewModelSchema>

export const ResourceAllocationListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceAllocationViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceAllocationListViewModel = z.infer<typeof ResourceAllocationListViewModelSchema>

export const ResourceAllocationUpdateModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceAllocationUpdateModel = z.infer<typeof ResourceAllocationUpdateModelSchema>

export const ResourceAvailabilityViewModelSchema = z.strictObject({
  businessId: z.int32().exactOptional(),
  ignoreBusinessHours: z.boolean().exactOptional(),
  resourceId: z.int32().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resourceTzo: z.int32().exactOptional(),
  weekdays: AvailabilityViewModel2Schema.exactOptional(),
})

export type ResourceAvailabilityViewModel = z.infer<typeof ResourceAvailabilityViewModelSchema>

export const ResourceBlockInputModelSchema = z.strictObject({
  allDay: z.boolean().nullable().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceBlockInputModel = z.infer<typeof ResourceBlockInputModelSchema>

export const ResourceBlockViewModelSchema = z.strictObject({
  businessId: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  resourceId: z.int32().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ResourceBlockViewModel = z.infer<typeof ResourceBlockViewModelSchema>

export const ResourceBlockListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceBlockViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceBlockListViewModel = z.infer<typeof ResourceBlockListViewModelSchema>

export const ResourceBlockUpdateModelSchema = z.strictObject({
  allDay: z.boolean().nullable().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceBlockUpdateModel = z.infer<typeof ResourceBlockUpdateModelSchema>

export const ResourceOptionsUpdateModelSchema = z.strictObject({
  bioLink: z.string().nullable().exactOptional(),
  bookingNotification: z.int32().nullable().exactOptional(),
  calendarAvailability: z
    .int32()
    .nullable()
    .meta({ description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar' })
    .exactOptional(),
  displayColor: z.string().nullable().exactOptional(),
  effectiveDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  gender: z.string().nullable().exactOptional(),
  googleCalendarId: z.string().nullable().exactOptional(),
  hourly: z.number().nullable().exactOptional(),
  ignoreBusinessHours: z.boolean().nullable().exactOptional(),
  notificationType: z
    .int32()
    .nullable()
    .meta({ description: '0 = None, 1=Online Bookings 2=All Bookings.' })
    .exactOptional(),
  outlookCalendarId: z.string().nullable().exactOptional(),
  sortKey: z.int32().nullable().exactOptional(),
})

export type ResourceOptionsUpdateModel = z.infer<typeof ResourceOptionsUpdateModelSchema>

export const ResourceBulkUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  availability: AvailabilityInputModelSchema.exactOptional(),
  contact: ContactUpdateModelSchema.exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ResourceOptionsUpdateModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  serviceIds: z.array(z.string()).nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type ResourceBulkUpdateModel = z.infer<typeof ResourceBulkUpdateModelSchema>

export const ResourceGroupInputModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ResourceGroupInputModel = z.infer<typeof ResourceGroupInputModelSchema>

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

export const ResourceGroupUpdateModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ResourceGroupUpdateModel = z.infer<typeof ResourceGroupUpdateModelSchema>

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

export const ResourceImageInputModelSchema = z.strictObject({
  imageFileData: z.string().nullable().exactOptional(),
  imageFileName: z.string().nullable().exactOptional(),
})

export type ResourceImageInputModel = z.infer<typeof ResourceImageInputModelSchema>

export const ResourceOptionsInputModelSchema = z
  .strictObject({
    bioLink: z.string().nullable().exactOptional(),
    bookingNotification: z.int32().nullable().exactOptional(),
    calendarAvailability: z
      .int32()
      .nullable()
      .meta({ description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar' })
      .exactOptional(),
    displayColor: z.string().nullable().exactOptional(),
    effectiveDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    gender: z.string().nullable().exactOptional(),
    googleCalendarId: z.string().nullable().exactOptional(),
    hourly: z.number().nullable().exactOptional(),
    ignoreBusinessHours: z.boolean().nullable().exactOptional(),
    notificationType: z
      .int32()
      .nullable()
      .meta({ description: '0 = None, 1=Online Bookings 2=All Bookings.' })
      .exactOptional(),
    outlookCalendarId: z.string().nullable().exactOptional(),
    sortKey: z.int32().nullable().exactOptional(),
  })
  .meta({ description: 'Options for the new resource' })

export type ResourceOptionsInputModel = z.infer<typeof ResourceOptionsInputModelSchema>

export const ResourceInputModelSchema = z.strictObject({
  address: AddressInputModelSchema.exactOptional(),
  availability: AvailabilityInputModelSchema.exactOptional(),
  contact: ContactInputModelSchema.exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ResourceOptionsInputModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  serviceIds: z.array(z.string()).nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type ResourceInputModel = z.infer<typeof ResourceInputModelSchema>

export const ResourceServiceViewModelSchema = z.strictObject({
  object: z.string().nullable().exactOptional(),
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
  googleCalendarAuthUrl: z.string().nullable().exactOptional(),
  googleCalendarAuthorized: z.boolean().exactOptional(),
  googleCalendarId: z.string().nullable().exactOptional(),
  groupId: z.int32().nullable().exactOptional(),
  hourly: z.number().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  ignoreBusinessHours: z.boolean().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  options: ResourceOptionsInputModelSchema.exactOptional(),
  outlookCalendarAuthUrl: z.string().nullable().exactOptional(),
  outlookCalendarAuthorized: z.boolean().exactOptional(),
  outlookCalendarId: z.string().nullable().exactOptional(),
  phone: PhoneViewModelSchema.exactOptional(),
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

export const ResourceUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  availability: AvailabilityInputModelSchema.exactOptional(),
  contact: ContactUpdateModelSchema.exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ResourceOptionsUpdateModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  serviceIds: z.array(z.string()).nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type ResourceUpdateModel = z.infer<typeof ResourceUpdateModelSchema>

export const ResourcesInputModelSchema = z.strictObject({
  resources: z.array(ResourceInputModelSchema).nullable().exactOptional(),
})

export type ResourcesInputModel = z.infer<typeof ResourcesInputModelSchema>

export const ResourcesUpdateModelSchema = z.strictObject({
  resources: z.array(ResourceBulkUpdateModelSchema).nullable().exactOptional(),
})

export type ResourcesUpdateModel = z.infer<typeof ResourcesUpdateModelSchema>

export const ScheduleInputModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingsPerSlot: z.int32().exactOptional(),
  interval: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ScheduleInputModel = z.infer<typeof ScheduleInputModelSchema>

export const ScheduleViewModelSchema = z.strictObject({
  availability: CalendarHoursViewModelSchema.exactOptional(),
  bookingsPerSlot: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  interval: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  primary: z.boolean().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ScheduleViewModel = z.infer<typeof ScheduleViewModelSchema>

export const ScheduleListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ScheduleViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ScheduleListViewModel = z.infer<typeof ScheduleListViewModelSchema>

export const ScheduleUpdateModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingsPerSlot: z.int32().exactOptional(),
  interval: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ScheduleUpdateModel = z.infer<typeof ScheduleUpdateModelSchema>

export const ServiceAllocationInputModelSchema = z.strictObject({
  bookingLimit: z.int32().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceAllocationInputModel = z.infer<typeof ServiceAllocationInputModelSchema>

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

export const ServiceAllocationUpdateModelSchema = z.strictObject({
  bookingLimit: z.int32().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceAllocationUpdateModel = z.infer<typeof ServiceAllocationUpdateModelSchema>

export const ServiceAllocationsInputModelSchema = z.strictObject({
  serviceAllocations: z.array(ServiceAllocationInputModelSchema).nullable().exactOptional(),
})

export type ServiceAllocationsInputModel = z.infer<typeof ServiceAllocationsInputModelSchema>

export const ServiceAvailabilityViewModelSchema = z.strictObject({
  ignoreBusinessHours: z.boolean().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  weekdays: AvailabilityViewModel2Schema.exactOptional(),
})

export type ServiceAvailabilityViewModel = z.infer<typeof ServiceAvailabilityViewModelSchema>

export const ServiceBlockInputModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceBlockInputModel = z.infer<typeof ServiceBlockInputModelSchema>

export const ServiceBlockViewModelSchema = z.strictObject({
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
  serviceId: z.string().nullable().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ServiceBlockViewModel = z.infer<typeof ServiceBlockViewModelSchema>

export const ServiceBlockListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceBlockViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceBlockListViewModel = z.infer<typeof ServiceBlockListViewModelSchema>

export const ServiceBlockUpdateModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatUpdateModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceBlockUpdateModel = z.infer<typeof ServiceBlockUpdateModelSchema>

export const ServiceCalendarInputModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
})

export type ServiceCalendarInputModel = z.infer<typeof ServiceCalendarInputModelSchema>

export const ServiceCalendarViewModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
  calendarName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type ServiceCalendarViewModel = z.infer<typeof ServiceCalendarViewModelSchema>

export const ServiceFeesInputModelSchema = z.strictObject({
  cancellationFeeAmount: z.number().exactOptional(),
  cancellationFeeTaxable: z.boolean().exactOptional(),
  feeAmount: z.number().exactOptional(),
  feeTaxable: z.boolean().exactOptional(),
  nonRefundable: z.boolean().exactOptional(),
})

export type ServiceFeesInputModel = z.infer<typeof ServiceFeesInputModelSchema>

export const ServiceFeesUpdateModelSchema = z.strictObject({
  cancellationFeeAmount: z.number().nullable().exactOptional(),
  cancellationFeeTaxable: z.boolean().nullable().exactOptional(),
  feeAmount: z.number().nullable().exactOptional(),
  feeTaxable: z.boolean().nullable().exactOptional(),
  nonRefundable: z.boolean().nullable().exactOptional(),
})

export type ServiceFeesUpdateModel = z.infer<typeof ServiceFeesUpdateModelSchema>

export const ServiceGroupInputModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  type: z.int32().nullable().exactOptional(),
})

export type ServiceGroupInputModel = z.infer<typeof ServiceGroupInputModelSchema>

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

export const ServiceImageInputModelSchema = z.strictObject({
  imageFileData: z.string().nullable().exactOptional(),
  imageFileName: z.string().nullable().exactOptional(),
})

export type ServiceImageInputModel = z.infer<typeof ServiceImageInputModelSchema>

export const ServiceOptionsInputModelSchema = z.strictObject({
  consumerPadding: z.boolean().nullable().exactOptional(),
  defaultService: z.boolean().nullable().exactOptional(),
  durationInterval: z.int32().nullable().exactOptional(),
  durationMax: z.int32().nullable().exactOptional(),
  durationMin: z.int32().nullable().exactOptional(),
  durationSelect: z.boolean().nullable().exactOptional(),
  padding: z.int32().nullable().exactOptional(),
})

export type ServiceOptionsInputModel = z.infer<typeof ServiceOptionsInputModelSchema>

export const ServiceSettingsInputModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
})

export type ServiceSettingsInputModel = z.infer<typeof ServiceSettingsInputModelSchema>

export const ServiceInputModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingInterval: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  fees: ServiceFeesInputModelSchema.exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  maxCapacity: z.int32().exactOptional(),
  maxGroupSize: z.int32().exactOptional(),
  mediaPageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ServiceOptionsInputModelSchema.exactOptional(),
  public: z.boolean().exactOptional(),
  serviceGroupId: z.string().nullable().exactOptional(),
  settings: ServiceSettingsInputModelSchema.exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ServiceInputModel = z.infer<typeof ServiceInputModelSchema>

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

export const ServiceOptionsUpdateModelSchema = z.strictObject({
  consumerPadding: z.boolean().nullable().exactOptional(),
  defaultService: z.boolean().nullable().exactOptional(),
  durationInterval: z.int32().nullable().exactOptional(),
  durationMax: z.int32().nullable().exactOptional(),
  durationMin: z.int32().nullable().exactOptional(),
  durationSelect: z.boolean().nullable().exactOptional(),
  padding: z.int32().nullable().exactOptional(),
})

export type ServiceOptionsUpdateModel = z.infer<typeof ServiceOptionsUpdateModelSchema>

export const ServiceSettingsUpdateModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
})

export type ServiceSettingsUpdateModel = z.infer<typeof ServiceSettingsUpdateModelSchema>

export const ServiceUpdateModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingInterval: z.int32().nullable().exactOptional(),
  bookingLimit: z.int32().nullable().exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  duration: z.int32().nullable().exactOptional(),
  fees: ServiceFeesUpdateModelSchema.exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  maxCapacity: z.int32().nullable().exactOptional(),
  maxGroupSize: z.int32().nullable().exactOptional(),
  mediaPageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ServiceOptionsUpdateModelSchema.exactOptional(),
  public: z.boolean().nullable().exactOptional(),
  serviceGroupId: z.string().nullable().exactOptional(),
  settings: ServiceSettingsUpdateModelSchema.exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ServiceUpdateModel = z.infer<typeof ServiceUpdateModelSchema>

export const SystemTimezoneViewModelSchema = z.strictObject({
  baseUtcOffset: z.int32().exactOptional(),
  daylightName: z.string().nullable().exactOptional(),
  displayName: z.string().nullable().exactOptional(),
  standardName: z.string().nullable().exactOptional(),
  supportsDaylightSavingTime: z.boolean().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type SystemTimezoneViewModel = z.infer<typeof SystemTimezoneViewModelSchema>

export const TimezonesViewModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  region: z.string().nullable().exactOptional(),
  timezoneIanna: z.string().nullable().exactOptional(),
  tzOffset: z.int32().exactOptional(),
})

export type TimezonesViewModel = z.infer<typeof TimezonesViewModelSchema>

export const TimezoneViewModelSchema = z.strictObject({
  object: z.string().nullable().exactOptional(),
  regions: z.array(z.string()).nullable().exactOptional(),
  timezones: z.array(TimezonesViewModelSchema).nullable().exactOptional(),
})

export type TimezoneViewModel = z.infer<typeof TimezoneViewModelSchema>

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

export const getSetupV1AppointmentsHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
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

export const getSetupV1AppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AppointmentViewModelSchema,
})

export const putSetupV1AppointmentsIdReassignResourceResourceIdHandler = defineHandler({
  param: z.object({ id: z.string(), resourceId: z.string() }),
  response: AppointmentViewModelSchema,
})

export const getSetupV1BusinessusersHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    role: z.string().exactOptional(),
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
  response: BusinessUserListViewModelSchema,
})

export const postSetupV1BusinessusersHandler = defineHandler({
  json: BusinessUserInputModelSchema,
  response: BusinessUserViewModelSchema,
})

export const getSetupV1BusinessusersPermissionsHandler = defineHandler({
  query: z.object({
    role: z.string().exactOptional(),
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
  response: BusinessPermissionListViewModelSchema,
})

export const getSetupV1BusinessusersEmailCompaniesHandler = defineHandler({
  param: z.object({ email: z.string() }),
  query: z.object({
    searchText: z.string().exactOptional(),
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
  response: AuthorizedCompanyListViewModelSchema,
})

export const getSetupV1BusinessusersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BusinessUserViewModelSchema,
})

export const putSetupV1BusinessusersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BusinessUserUpdateModelSchema,
  response: BusinessUserViewModelSchema,
})

export const deleteSetupV1BusinessusersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getSetupV1CalendarsHandler = defineHandler({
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
  response: ScheduleListViewModelSchema,
})

export const postSetupV1CalendarsHandler = defineHandler({
  json: ScheduleInputModelSchema,
  response: ScheduleViewModelSchema,
})

export const putSetupV1CalendarsBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CalendarBlockUpdateModelSchema,
  response: CalendarBlockViewModelSchema,
})

export const deleteSetupV1CalendarsBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CalendarBlockViewModelSchema,
})

export const getSetupV1CalendarsBlocksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CalendarBlockViewModelSchema,
})

export const getSetupV1CalendarsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ScheduleViewModelSchema,
})

export const putSetupV1CalendarsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ScheduleUpdateModelSchema,
  response: ScheduleViewModelSchema,
})

export const deleteSetupV1CalendarsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ScheduleViewModelSchema,
})

export const postSetupV1CalendarsIdBlockHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CalendarBlockInputModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1CalendarsIdBlocksHandler = defineHandler({
  param: z.object({ id: z.string() }),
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
  response: CalendarBlockListViewModelSchema,
})

export const putSetupV1CalendarsIdRecoverHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ScheduleViewModelSchema,
})

export const getSetupV1CalendarsIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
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
  response: ServiceListViewModelSchema,
})

export const getSetupV1CompaniesHandler = defineHandler({ response: CompanyViewModelSchema })

export const putSetupV1CompaniesHandler = defineHandler({
  json: CompanyUpdateModelSchema,
  response: CompanyViewModelSchema,
})

export const postSetupV1CompaniesHandler = defineHandler({
  json: CompanyInputModelSchema,
  response: CompanyViewModelSchema,
})

export const getSetupV1CompaniesDomainsHandler = defineHandler({
  response: CompanyDomainListViewModelSchema,
})

export const postSetupV1CompaniesDomainsHandler = defineHandler({
  json: CompanyDomainInputModelSchema,
  response: CompanyDomainViewModelSchema,
})

export const getSetupV1CompaniesDomainsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CompanyDomainViewModelSchema,
})

export const putSetupV1CompaniesDomainsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CompanyDomainUpdateModelSchema,
  response: CompanyDomainViewModelSchema,
})

export const deleteSetupV1CompaniesDomainsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CompanyDomainViewModelSchema,
})

export const getSetupV1CompaniesEmailTemplatesHandler = defineHandler({
  response: EmailTemplateListViewModelSchema,
})

export const getSetupV1CompaniesEmailTemplatesMasterHandler = defineHandler({
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const postSetupV1CompaniesEmailTemplatesMasterHandler = defineHandler({
  json: MasterTemplateSettingsInputModelSchema,
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const deleteSetupV1CompaniesEmailTemplatesMasterHandler = defineHandler({
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const getSetupV1CompaniesEmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({ templateName: z.string() }),
  response: ContentResultSchema,
})

export const getSetupV1CompaniesRegionsHandler = defineHandler({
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
  response: RegionListViewModelSchema,
})

export const postSetupV1CompaniesRegionsHandler = defineHandler({
  json: RegionInputModelSchema,
  response: RegionViewModelSchema,
})

export const getSetupV1CompaniesRegionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RegionViewModelSchema,
})

export const putSetupV1CompaniesRegionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: RegionUpdateModelSchema,
  response: RegionViewModelSchema,
})

export const deleteSetupV1CompaniesRegionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RegionViewModelSchema,
})

export const getSetupV1CompaniesTimezonesDateHandler = defineHandler({
  param: z.object({ date: z.iso.datetime({ offset: true }) }),
  response: TimezoneViewModelSchema,
})

export const getSetupV1CustomersHandler = defineHandler({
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

export const getSetupV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CustomerViewModelSchema,
})

export const getSetupV1CustomersIdPrivacyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CustomerPrivacyViewModelSchema,
})

export const getSetupV1LocationsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    friendlyId: z.string().exactOptional(),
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
  response: LocationListViewModelSchema,
})

export const postSetupV1LocationsHandler = defineHandler({
  json: LocationInputModelSchema,
  response: LocationViewModelSchema,
})

export const postSetupV1LocationsBulkHandler = defineHandler({
  json: LocationsInputModelSchema,
  response: z.array(LocationViewModelSchema),
})

export const getSetupV1LocationsServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BusinessServiceViewModelSchema,
})

export const deleteSetupV1LocationsServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const putSetupV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ removeRegion: z.stringbool().exactOptional() }),
  json: LocationUpdateModelSchema,
  response: LocationViewModelSchema,
})

export const deleteSetupV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdAppointmentremindersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AppointmentReminderViewModelSchema,
})

export const putSetupV1LocationsIdAppointmentremindersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppointmentRemindersInputModelSchema,
  response: LocationViewModelSchema,
})

export const deleteSetupV1LocationsIdDeleteallimagesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ uppercase: z.stringbool().exactOptional() }),
  response: z.boolean(),
})

export const deleteSetupV1LocationsIdDeleteimageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdEmailTemplatesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmailTemplateListViewModelSchema,
})

export const postSetupV1LocationsIdEmailTemplatesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: EmailTemplateInputModelSchema,
  response: ContentResultSchema,
})

export const getSetupV1LocationsIdEmailTemplatesMasterHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const postSetupV1LocationsIdEmailTemplatesMasterHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: MasterTemplateSettingsInputModelSchema,
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const deleteSetupV1LocationsIdEmailTemplatesMasterHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const getSetupV1LocationsIdEmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({ id: z.string(), templateName: z.string() }),
  response: ContentResultSchema,
})

export const deleteSetupV1LocationsIdEmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({ id: z.string(), templateName: z.string() }),
  response: ContentResultSchema,
})

export const postSetupV1LocationsIdGoogleServiceAccountHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: GoogleServiceAccountCredsSchema,
  response: GoogleServiceAccountCredsSchema,
})

export const deleteSetupV1LocationsIdGoogleServiceAccountHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const putSetupV1LocationsIdHolidaysHolidayIdClosedHandler = defineHandler({
  param: z.object({ id: z.string(), holidayId: z.string(), closed: z.stringbool() }),
  response: LocationViewModelSchema,
})

export const putSetupV1LocationsIdRecoverHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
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
  response: BusinessServiceListViewModelSchema,
})

export const postSetupV1LocationsIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.array(z.string()),
  response: LocationViewModelSchema,
})

export const deleteSetupV1LocationsIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationViewModelSchema,
})

export const putSetupV1LocationsIdSettingsScopeSettingsScopeHandler = defineHandler({
  param: z.object({ id: z.string(), settingsScope: z.string() }),
  response: LocationViewModelSchema,
})

export const postSetupV1LocationsIdUploadimageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceImageInputModelSchema,
  response: LocationViewModelSchema,
})

export const getSetupV1ResourcegroupsHandler = defineHandler({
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

export const postSetupV1ResourcegroupsHandler = defineHandler({
  json: ResourceGroupInputModelSchema,
  response: ResourceGroupViewModelSchema,
})

export const getSetupV1ResourcegroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceGroupViewModelSchema,
})

export const putSetupV1ResourcegroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceGroupUpdateModelSchema,
  response: ResourceGroupViewModelSchema,
})

export const deleteSetupV1ResourcegroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceGroupViewModelSchema,
})

export const putSetupV1ResourcegroupsIdRecoverHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceViewModelSchema,
})

export const getSetupV1ResourcesHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    resourceGroupId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    deleted: z.stringbool().exactOptional(),
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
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

export const postSetupV1ResourcesHandler = defineHandler({
  query: z.object({
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  json: ResourceInputModelSchema,
  response: ResourceViewModelSchema,
})

export const getSetupV1ResourcesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceAllocationViewModelSchema,
})

export const putSetupV1ResourcesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceAllocationUpdateModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const deleteSetupV1ResourcesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceBlockViewModelSchema,
})

export const putSetupV1ResourcesBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceBlockUpdateModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const deleteSetupV1ResourcesBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ResourcesBlocksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceBlockViewModelSchema,
})

export const putSetupV1ResourcesBulkHandler = defineHandler({
  query: z.object({
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  json: ResourcesUpdateModelSchema,
  response: z.array(ResourceViewModelSchema),
})

export const postSetupV1ResourcesBulkHandler = defineHandler({
  query: z.object({
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  json: ResourcesInputModelSchema,
  response: z.array(ResourceViewModelSchema),
})

export const getSetupV1ResourcesTimezonesHandler = defineHandler({
  response: SystemTimezoneViewModelSchema,
})

export const getSetupV1ResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  response: ResourceViewModelSchema,
})

export const putSetupV1ResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  json: ResourceUpdateModelSchema,
  response: ResourceViewModelSchema,
})

export const deleteSetupV1ResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceViewModelSchema,
})

export const getSetupV1ResourcesIdAllocationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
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
  response: ResourceAllocationListViewModelSchema,
})

export const postSetupV1ResourcesIdAllocationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceAllocationInputModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ResourcesIdAvailabilityHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceAvailabilityViewModelSchema,
})

export const putSetupV1ResourcesIdAvailabilityHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AvailabilityInputModelSchema,
  response: ResourceAvailabilityViewModelSchema,
})

export const postSetupV1ResourcesIdBlockHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceBlockInputModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ResourcesIdBlocksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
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
  response: ResourceBlockListViewModelSchema,
})

export const getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressHandler = defineHandler({
  param: z.object({ id: z.string(), googleEmailAddress: z.string() }),
  query: z.object({ googleAuthReturnUrl: z.string().exactOptional() }),
  response: CalendarAuthViewModelSchema,
})

export const getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressHandler = defineHandler({
  param: z.object({ id: z.string(), outlookEmailAddress: z.string() }),
  query: z.object({ outlookAuthReturnUrl: z.string().exactOptional() }),
  response: CalendarAuthViewModelSchema,
})

export const deleteSetupV1ResourcesIdDeleteimageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceViewModelSchema,
})

export const putSetupV1ResourcesIdReassignAppointmentsResourceIdHandler = defineHandler({
  param: z.object({ id: z.string(), resourceId: z.string() }),
  query: z.object({
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    calendarId: z.string().exactOptional(),
  }),
  response: z.array(AppointmentViewModelSchema),
})

export const putSetupV1ResourcesIdRecoverHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  response: ResourceViewModelSchema,
})

export const putSetupV1ResourcesIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.array(z.string()),
  response: ResourceViewModelSchema,
})

export const postSetupV1ResourcesIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.array(z.string()),
  response: ResourceViewModelSchema,
})

export const deleteSetupV1ResourcesIdServicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceViewModelSchema,
})

export const postSetupV1ResourcesIdUploadimageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceImageInputModelSchema,
  response: ResourceViewModelSchema,
})

export const getSetupV1ServicegroupsHandler = defineHandler({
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

export const postSetupV1ServicegroupsHandler = defineHandler({
  json: ServiceGroupInputModelSchema,
  response: ServiceGroupViewModelSchema,
})

export const getSetupV1ServicegroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ServiceGroupViewModelSchema,
})

export const putSetupV1ServicegroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: ServiceGroupInputModelSchema,
  response: ServiceGroupViewModelSchema,
})

export const deleteSetupV1ServicegroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ServiceGroupViewModelSchema,
})

export const putSetupV1ServicegroupsIdRecoverHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ServiceGroupViewModelSchema,
})

export const getSetupV1ServicesHandler = defineHandler({
  query: z.object({
    locationId: z.string().exactOptional(),
    serviceGroupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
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
  response: ServiceListViewModelSchema,
})

export const postSetupV1ServicesHandler = defineHandler({
  json: ServiceInputModelSchema,
  response: ServiceViewModelSchema,
})

export const getSetupV1ServicesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceAllocationViewModelSchema,
})

export const putSetupV1ServicesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceAllocationUpdateModelSchema,
  response: ServiceAllocationViewModelSchema,
})

export const deleteSetupV1ServicesAllocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceAllocationViewModelSchema,
})

export const putSetupV1ServicesBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceBlockUpdateModelSchema,
  response: ServiceBlockViewModelSchema,
})

export const deleteSetupV1ServicesBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ServicesBlocksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceBlockViewModelSchema,
})

export const postSetupV1ServicesCalendarHandler = defineHandler({
  json: ServiceCalendarInputModelSchema,
  response: ServiceCalendarViewModelSchema,
})

export const deleteSetupV1ServicesCalendarIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceCalendarViewModelSchema,
})

export const getSetupV1ServicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ServiceViewModelSchema,
})

export const putSetupV1ServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceUpdateModelSchema,
  response: ServiceViewModelSchema,
})

export const deleteSetupV1ServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceViewModelSchema,
})

export const getSetupV1ServicesIdAllocationsHandler = defineHandler({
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

export const postSetupV1ServicesIdAllocationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceAllocationInputModelSchema,
  response: ServiceAllocationViewModelSchema,
})

export const postSetupV1ServicesIdAllocationsBulkHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceAllocationsInputModelSchema,
  response: z.array(ServiceAllocationViewModelSchema),
})

export const getSetupV1ServicesIdAvailabilityHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceAvailabilityViewModelSchema,
})

export const putSetupV1ServicesIdAvailabilityHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AvailabilityInputModelSchema,
  response: ServiceAvailabilityViewModelSchema,
})

export const postSetupV1ServicesIdBlockHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceBlockInputModelSchema,
  response: ServiceBlockViewModelSchema,
})

export const getSetupV1ServicesIdBlocksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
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
  response: ServiceBlockListViewModelSchema,
})

export const getSetupV1ServicesIdCalendarHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ locationId: z.string().exactOptional() }),
  response: ServiceCalendarViewModelSchema,
})

export const deleteSetupV1ServicesIdDeleteimageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceViewModelSchema,
})

export const putSetupV1ServicesIdRecoverHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceViewModelSchema,
})

export const getSetupV1ServicesIdResourcesHandler = defineHandler({
  param: z.object({ id: z.string() }),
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
    googleAuthReturnUrl: z.string().exactOptional(),
    outlookAuthReturnUrl: z.string().exactOptional(),
  }),
  response: ResourceListViewModelSchema,
})

export const postSetupV1ServicesIdUploadimageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceImageInputModelSchema,
  response: ServiceViewModelSchema,
})
