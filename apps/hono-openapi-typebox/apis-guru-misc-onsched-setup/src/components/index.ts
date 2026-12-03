import { Type, type Static } from 'typebox'

export const AddressInputModelSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressLine2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AddressInputModel', additionalProperties: false },
)

export type AddressInputModel = Static<typeof AddressInputModelSchema>

export const AddressUpdateModelSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressLine2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AddressUpdateModel', additionalProperties: false },
)

export type AddressUpdateModel = Static<typeof AddressUpdateModelSchema>

export const AddressViewModelSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressLine2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AddressViewModel', additionalProperties: false },
)

export type AddressViewModel = Static<typeof AddressViewModelSchema>

export const AppointmentAuditViewModelSchema = Type.Object(
  {
    appointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modificationType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modifiedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modifiedOn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notesAfter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notesBefore: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statusAfter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statusBefore: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentAuditViewModel', additionalProperties: false },
)

export type AppointmentAuditViewModel = Static<typeof AppointmentAuditViewModelSchema>

export const AppointmentCustomerViewModelSchema = Type.Object(
  {
    appointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentCustomerViewModel', additionalProperties: false },
)

export type AppointmentCustomerViewModel = Static<typeof AppointmentCustomerViewModelSchema>

export const CustomFieldViewModelSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomFieldViewModel', additionalProperties: false },
)

export type CustomFieldViewModel = Static<typeof CustomFieldViewModelSchema>

export const AppointmentResourceViewModelSchema = Type.Object(
  {
    appointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentResourceViewModel', additionalProperties: false },
)

export type AppointmentResourceViewModel = Static<typeof AppointmentResourceViewModelSchema>

export const AppointmentViewModelSchema = Type.Object(
  {
    auditTrail: Type.Optional(
      Type.Union([Type.Array(AppointmentAuditViewModelSchema), Type.Null()]),
    ),
    bookedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    businessName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    confirmationNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    confirmed: Type.Optional(Type.Boolean()),
    createDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFields: Type.Optional(
      Type.Union([Type.Record(Type.String(), CustomFieldViewModelSchema), Type.Null()]),
    ),
    customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customers: Type.Optional(
      Type.Union([Type.Array(AppointmentCustomerViewModelSchema), Type.Null()]),
    ),
    date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dateInternational: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadIcsUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Integer()),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailConfirmationSent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailReminderSent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    firstname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupSize: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ipAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModifiedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModifiedOn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    latitude: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longitude: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    onlineBooking: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    paymentStatus: Type.Optional(Type.Integer()),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rescheduledId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroupName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resources: Type.Optional(
      Type.Union([Type.Array(AppointmentResourceViewModelSchema), Type.Null()]),
    ),
    serviceAllocationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smsConfirmationSent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smsReminderSent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stripeChargeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stripeRefundId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    time: Type.Optional(Type.Integer()),
    timezone: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    timezoneIana: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentViewModel', additionalProperties: false },
)

export type AppointmentViewModel = Static<typeof AppointmentViewModelSchema>

export const AppointmentListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(AppointmentViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentListViewModel', additionalProperties: false },
)

export type AppointmentListViewModel = Static<typeof AppointmentListViewModelSchema>

export const AppointmentReminderViewModelSchema = Type.Object(
  {
    emailFirstReminder: Type.Optional(Type.Integer()),
    emailFirstReminderInterval: Type.Optional(Type.Integer()),
    emailSecondReminder: Type.Optional(Type.Integer()),
    emailSecondReminderInterval: Type.Optional(Type.Integer()),
    smsFirstReminder: Type.Optional(Type.Integer()),
    smsFirstReminderInterval: Type.Optional(Type.Integer()),
    smsSecondReminder: Type.Optional(Type.Integer()),
    smsSecondReminderInterval: Type.Optional(Type.Integer()),
  },
  { ref: 'AppointmentReminderViewModel', additionalProperties: false },
)

export type AppointmentReminderViewModel = Static<typeof AppointmentReminderViewModelSchema>

export const AppointmentRemindersInputModelSchema = Type.Object(
  {
    emailFirstReminder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    emailFirstReminderInterval: Type.Optional(Type.Integer()),
    emailSecondReminder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    emailSecondReminderInterval: Type.Optional(Type.Integer()),
    smsFirstReminder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    smsFirstReminderInterval: Type.Optional(Type.Integer()),
    smsSecondReminder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    smsSecondReminderInterval: Type.Optional(Type.Integer()),
  },
  { ref: 'AppointmentRemindersInputModel', additionalProperties: false },
)

export type AppointmentRemindersInputModel = Static<typeof AppointmentRemindersInputModelSchema>

export const AuthorizedCompanyViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AuthorizedCompanyViewModel', additionalProperties: false },
)

export type AuthorizedCompanyViewModel = Static<typeof AuthorizedCompanyViewModelSchema>

export const AuthorizedCompanyListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(AuthorizedCompanyViewModelSchema), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AuthorizedCompanyListViewModel', additionalProperties: false },
)

export type AuthorizedCompanyListViewModel = Static<typeof AuthorizedCompanyListViewModelSchema>

export const WeekDayInputModelSchema = Type.Object(
  { endTime: Type.Optional(Type.Integer()), startTime: Type.Optional(Type.Integer()) },
  { ref: 'WeekDayInputModel', additionalProperties: false },
)

export type WeekDayInputModel = Static<typeof WeekDayInputModelSchema>

export const AvailabilityInputModelSchema = Type.Object(
  {
    fri: Type.Optional(WeekDayInputModelSchema),
    mon: Type.Optional(WeekDayInputModelSchema),
    sat: Type.Optional(WeekDayInputModelSchema),
    sun: Type.Optional(WeekDayInputModelSchema),
    thu: Type.Optional(WeekDayInputModelSchema),
    tue: Type.Optional(WeekDayInputModelSchema),
    wed: Type.Optional(WeekDayInputModelSchema),
  },
  { ref: 'AvailabilityInputModel', additionalProperties: false },
)

export type AvailabilityInputModel = Static<typeof AvailabilityInputModelSchema>

export const WeekDayViewModel2Schema = Type.Object(
  {
    displayEndTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayStartTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endTime: Type.Optional(Type.Integer()),
    startTime: Type.Optional(Type.Integer()),
  },
  { ref: 'WeekDayViewModel2', additionalProperties: false },
)

export type WeekDayViewModel2 = Static<typeof WeekDayViewModel2Schema>

export const AvailabilityViewModel2Schema = Type.Object(
  {
    fri: Type.Optional(WeekDayViewModel2Schema),
    mon: Type.Optional(WeekDayViewModel2Schema),
    sat: Type.Optional(WeekDayViewModel2Schema),
    sun: Type.Optional(WeekDayViewModel2Schema),
    thu: Type.Optional(WeekDayViewModel2Schema),
    tue: Type.Optional(WeekDayViewModel2Schema),
    wed: Type.Optional(WeekDayViewModel2Schema),
  },
  { ref: 'AvailabilityViewModel2', additionalProperties: false },
)

export type AvailabilityViewModel2 = Static<typeof AvailabilityViewModel2Schema>

export const BusinessDefaultsInputModelSchema = Type.Object(
  {
    autoUpdateCustomer: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    businessNotification: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    customerCity: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    customerState: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    emailInfo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableUtcTimezone: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'BusinessDefaultsInputModel', additionalProperties: false },
)

export type BusinessDefaultsInputModel = Static<typeof BusinessDefaultsInputModelSchema>

export const BusinessDefaultsUpdateModelSchema = Type.Object(
  {
    autoUpdateCustomer: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    businessNotification: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    customerCity: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    customerState: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    emailInfo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableUtcTimezone: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'BusinessDefaultsUpdateModel', additionalProperties: false },
)

export type BusinessDefaultsUpdateModel = Static<typeof BusinessDefaultsUpdateModelSchema>

export const BusinessDefaultsViewModelSchema = Type.Object(
  {
    autoUpdateCustomer: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    businessNotification: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    customerCity: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    customerState: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    emailInfo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableUtcTimezone: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessDefaultsViewModel', additionalProperties: false },
)

export type BusinessDefaultsViewModel = Static<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = Type.Object(
  {
    businessClosed: Type.Optional(Type.Boolean()),
    holidayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publicHolidayId: Type.Optional(Type.Integer()),
  },
  { ref: 'BusinessHolidayViewModel', additionalProperties: false },
)

export type BusinessHolidayViewModel = Static<typeof BusinessHolidayViewModelSchema>

export const BusinessHourInputModelSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.Integer({
        description:
          'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
      }),
    ),
    is24Hours: Type.Optional(
      Type.Boolean({
        description:
          'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
      }),
    ),
    isOpen: Type.Optional(
      Type.Boolean({
        description:
          'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
      }),
    ),
    startTime: Type.Optional(
      Type.Integer({
        description:
          'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
      }),
    ),
  },
  { ref: 'BusinessHourInputModel', additionalProperties: false },
)

export type BusinessHourInputModel = Static<typeof BusinessHourInputModelSchema>

export const BusinessHourViewModelSchema = Type.Object(
  {
    endTime: Type.Optional(Type.Integer()),
    is24Hours: Type.Optional(Type.Boolean()),
    isOpen: Type.Optional(Type.Boolean()),
    startTime: Type.Optional(Type.Integer()),
  },
  { ref: 'BusinessHourViewModel', additionalProperties: false },
)

export type BusinessHourViewModel = Static<typeof BusinessHourViewModelSchema>

export const BusinessHoursInputModelSchema = Type.Object(
  {
    fri: Type.Optional(BusinessHourInputModelSchema),
    mon: Type.Optional(BusinessHourInputModelSchema),
    sat: Type.Optional(BusinessHourInputModelSchema),
    sun: Type.Optional(BusinessHourInputModelSchema),
    thu: Type.Optional(BusinessHourInputModelSchema),
    tue: Type.Optional(BusinessHourInputModelSchema),
    wed: Type.Optional(BusinessHourInputModelSchema),
  },
  { ref: 'BusinessHoursInputModel', additionalProperties: false },
)

export type BusinessHoursInputModel = Static<typeof BusinessHoursInputModelSchema>

export const BusinessHoursUpdateModelSchema = Type.Object(
  {
    fri: Type.Optional(BusinessHourInputModelSchema),
    mon: Type.Optional(BusinessHourInputModelSchema),
    sat: Type.Optional(BusinessHourInputModelSchema),
    sun: Type.Optional(BusinessHourInputModelSchema),
    thu: Type.Optional(BusinessHourInputModelSchema),
    tue: Type.Optional(BusinessHourInputModelSchema),
    wed: Type.Optional(BusinessHourInputModelSchema),
  },
  { ref: 'BusinessHoursUpdateModel', additionalProperties: false },
)

export type BusinessHoursUpdateModel = Static<typeof BusinessHoursUpdateModelSchema>

export const BusinessHoursViewModelSchema = Type.Object(
  {
    fri: Type.Optional(BusinessHourViewModelSchema),
    mon: Type.Optional(BusinessHourViewModelSchema),
    sat: Type.Optional(BusinessHourViewModelSchema),
    sun: Type.Optional(BusinessHourViewModelSchema),
    thu: Type.Optional(BusinessHourViewModelSchema),
    tue: Type.Optional(BusinessHourViewModelSchema),
    wed: Type.Optional(BusinessHourViewModelSchema),
  },
  { ref: 'BusinessHoursViewModel', additionalProperties: false },
)

export type BusinessHoursViewModel = Static<typeof BusinessHoursViewModelSchema>

export const BusinessPermissionViewModelSchema = Type.Object(
  {
    access: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    function: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessPermissionViewModel', additionalProperties: false },
)

export type BusinessPermissionViewModel = Static<typeof BusinessPermissionViewModelSchema>

export const BusinessPermissionListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(BusinessPermissionViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessPermissionListViewModel', additionalProperties: false },
)

export type BusinessPermissionListViewModel = Static<typeof BusinessPermissionListViewModelSchema>

export const BusinessServiceViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Integer()),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessServiceViewModel', additionalProperties: false },
)

export type BusinessServiceViewModel = Static<typeof BusinessServiceViewModelSchema>

export const BusinessServiceListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(BusinessServiceViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessServiceListViewModel', additionalProperties: false },
)

export type BusinessServiceListViewModel = Static<typeof BusinessServiceListViewModelSchema>

export const BusinessUserInputModelSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sendRegistrationInvite: Type.Optional(Type.Boolean()),
  },
  { ref: 'BusinessUserInputModel', additionalProperties: false },
)

export type BusinessUserInputModel = Static<typeof BusinessUserInputModelSchema>

export const BusinessUserPermissionViewModelSchema = Type.Object(
  {
    access: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    function: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessUserPermissionViewModel', additionalProperties: false },
)

export type BusinessUserPermissionViewModel = Static<typeof BusinessUserPermissionViewModelSchema>

export const BusinessUserViewModelSchema = Type.Object(
  {
    accountId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    businessName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    identityAccount: Type.Optional(Type.Boolean()),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    permissions: Type.Optional(
      Type.Union([Type.Array(BusinessUserPermissionViewModelSchema), Type.Null()]),
    ),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessUserViewModel', additionalProperties: false },
)

export type BusinessUserViewModel = Static<typeof BusinessUserViewModelSchema>

export const BusinessUserListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(BusinessUserViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessUserListViewModel', additionalProperties: false },
)

export type BusinessUserListViewModel = Static<typeof BusinessUserListViewModelSchema>

export const BusinessUserUpdateModelSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sendRegistrationInvite: Type.Optional(Type.Boolean()),
  },
  { ref: 'BusinessUserUpdateModel', additionalProperties: false },
)

export type BusinessUserUpdateModel = Static<typeof BusinessUserUpdateModelSchema>

export const CalendarAuthViewModelSchema = Type.Object(
  {
    calendarAuthUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CalendarAuthViewModel', additionalProperties: false },
)

export type CalendarAuthViewModel = Static<typeof CalendarAuthViewModelSchema>

export const RepeatInputModelSchema = Type.Object(
  {
    frequency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    monthDay: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    monthType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weekdays: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RepeatInputModel', additionalProperties: false },
)

export type RepeatInputModel = Static<typeof RepeatInputModelSchema>

export const CalendarBlockInputModelSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CalendarBlockInputModel', additionalProperties: false },
)

export type CalendarBlockInputModel = Static<typeof CalendarBlockInputModelSchema>

export const RepeatViewModelSchema = Type.Object(
  {
    frequency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Integer()),
    monthDay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    monthType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weekdays: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RepeatViewModel', additionalProperties: false },
)

export type RepeatViewModel = Static<typeof RepeatViewModelSchema>

export const CalendarBlockViewModelSchema = Type.Object(
  {
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endTime: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatViewModelSchema),
    repeats: Type.Optional(Type.Boolean()),
    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.Integer()),
  },
  { ref: 'CalendarBlockViewModel', additionalProperties: false },
)

export type CalendarBlockViewModel = Static<typeof CalendarBlockViewModelSchema>

export const CalendarBlockListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(CalendarBlockViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CalendarBlockListViewModel', additionalProperties: false },
)

export type CalendarBlockListViewModel = Static<typeof CalendarBlockListViewModelSchema>

export const CalendarBlockUpdateModelSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CalendarBlockUpdateModel', additionalProperties: false },
)

export type CalendarBlockUpdateModel = Static<typeof CalendarBlockUpdateModelSchema>

export const CalendarHourViewModelSchema = Type.Object(
  { endTime: Type.Optional(Type.Integer()), startTime: Type.Optional(Type.Integer()) },
  { ref: 'CalendarHourViewModel', additionalProperties: false },
)

export type CalendarHourViewModel = Static<typeof CalendarHourViewModelSchema>

export const CalendarHoursViewModelSchema = Type.Object(
  {
    fri: Type.Optional(CalendarHourViewModelSchema),
    mon: Type.Optional(CalendarHourViewModelSchema),
    sat: Type.Optional(CalendarHourViewModelSchema),
    sun: Type.Optional(CalendarHourViewModelSchema),
    thu: Type.Optional(CalendarHourViewModelSchema),
    tue: Type.Optional(CalendarHourViewModelSchema),
    wed: Type.Optional(CalendarHourViewModelSchema),
  },
  { ref: 'CalendarHoursViewModel', additionalProperties: false },
)

export type CalendarHoursViewModel = Static<typeof CalendarHoursViewModelSchema>

export const CompanyDomainInputModelSchema = Type.Object(
  { domain: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'CompanyDomainInputModel', additionalProperties: false },
)

export type CompanyDomainInputModel = Static<typeof CompanyDomainInputModelSchema>

export const CompanyDomainViewModelSchema = Type.Object(
  {
    domain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompanyDomainViewModel', additionalProperties: false },
)

export type CompanyDomainViewModel = Static<typeof CompanyDomainViewModelSchema>

export const CompanyDomainListViewModelSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(CompanyDomainViewModelSchema), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompanyDomainListViewModel', additionalProperties: false },
)

export type CompanyDomainListViewModel = Static<typeof CompanyDomainListViewModelSchema>

export const CompanyDomainUpdateModelSchema = Type.Object(
  { domain: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'CompanyDomainUpdateModel', additionalProperties: false },
)

export type CompanyDomainUpdateModel = Static<typeof CompanyDomainUpdateModelSchema>

export const CompanyInputModelSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressLine2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disableEmailAndSmsNotifications: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationFromEmailAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationFromName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registrationEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reminderWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webhookSignatureHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompanyInputModel', additionalProperties: false },
)

export type CompanyInputModel = Static<typeof CompanyInputModelSchema>

export const CompanyUpdateModelSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressLine2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disableEmailAndSmsNotifications: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationFromEmailAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationFromName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registrationEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reminderWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webhookSignatureHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompanyUpdateModel', additionalProperties: false },
)

export type CompanyUpdateModel = Static<typeof CompanyUpdateModelSchema>

export const CompanyViewModelSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressLine2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clientId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clientSecret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disableEmailAndSmsNotifications: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationFromEmailAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationFromName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registrationDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registrationEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reminderWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceWebhookUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webhookSignatureHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompanyViewModel', additionalProperties: false },
)

export type CompanyViewModel = Static<typeof CompanyViewModelSchema>

export const ContactInputModelSchema = Type.Object(
  {
    businessPhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    businessPhoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conferenceInfo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    homePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mobilePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    preferredPhoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skypeUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ContactInputModel', additionalProperties: false },
)

export type ContactInputModel = Static<typeof ContactInputModelSchema>

export const ContactUpdateModelSchema = Type.Object(
  {
    businessPhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    businessPhoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conferenceInfo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    homePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mobilePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    preferredPhoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skypeUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ContactUpdateModel', additionalProperties: false },
)

export type ContactUpdateModel = Static<typeof ContactUpdateModelSchema>

export const ContactViewModelSchema = Type.Object(
  {
    businessPhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    businessPhoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conferenceInfo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    homePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mobilePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skypeUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ContactViewModel', additionalProperties: false },
)

export type ContactViewModel = Static<typeof ContactViewModelSchema>

export const ContentResultSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statusCode: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ContentResult', additionalProperties: false },
)

export type ContentResult = Static<typeof ContentResultSchema>

export const CustomFieldInputModelSchema = Type.Object(
  {
    field1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field10: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field4: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field5: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field6: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field7: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field8: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field9: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomFieldInputModel', additionalProperties: false },
)

export type CustomFieldInputModel = Static<typeof CustomFieldInputModelSchema>

export const CustomFieldUpdateModelSchema = Type.Object(
  {
    field1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field10: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field4: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field5: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field6: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field7: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field8: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    field9: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomFieldUpdateModel', additionalProperties: false },
)

export type CustomFieldUpdateModel = Static<typeof CustomFieldUpdateModelSchema>

export const CustomerViewModelSchema = Type.Object(
  {
    address: Type.Optional(AddressViewModelSchema),
    birthdate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    businessName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    companyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contact: Type.Optional(ContactViewModelSchema),
    createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdOn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFields: Type.Optional(
      Type.Union([Type.Record(Type.String(), CustomFieldViewModelSchema), Type.Null()]),
    ),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailInfo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    emailPromotion: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    firstname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    inviteEmailSent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastVisitDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    latitude: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longitude: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modifiedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modifiedOn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registeredBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registrationDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stripeCustomerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    verificationDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    verifiedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    welcomeEmailSent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomerViewModel', additionalProperties: false },
)

export type CustomerViewModel = Static<typeof CustomerViewModelSchema>

export const CustomerListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(CustomerViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomerListViewModel', additionalProperties: false },
)

export type CustomerListViewModel = Static<typeof CustomerListViewModelSchema>

export const CustomerPrivacyViewModelSchema = Type.Object(
  {
    appointments: Type.Optional(Type.Union([Type.Array(AppointmentViewModelSchema), Type.Null()])),
    customer: Type.Optional(CustomerViewModelSchema),
  },
  { ref: 'CustomerPrivacyViewModel', additionalProperties: false },
)

export type CustomerPrivacyViewModel = Static<typeof CustomerPrivacyViewModelSchema>

export const EmailTemplateInputModelSchema = Type.Object(
  {
    templateContent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    templateName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EmailTemplateInputModel', additionalProperties: false },
)

export type EmailTemplateInputModel = Static<typeof EmailTemplateInputModelSchema>

export const EmailTemplateViewModelSchema = Type.Object(
  {
    customized: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scope: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EmailTemplateViewModel', additionalProperties: false },
)

export type EmailTemplateViewModel = Static<typeof EmailTemplateViewModelSchema>

export const EmailTemplateListViewModelSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(EmailTemplateViewModelSchema), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EmailTemplateListViewModel', additionalProperties: false },
)

export type EmailTemplateListViewModel = Static<typeof EmailTemplateListViewModelSchema>

export const GoogleServiceAccountCredsSchema = Type.Object(
  {
    auth_provider_x509_cert_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auth_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    client_email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    client_x509_cert_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    private_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    private_key_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    token_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GoogleServiceAccountCreds', additionalProperties: false },
)

export type GoogleServiceAccountCreds = Static<typeof GoogleServiceAccountCredsSchema>

export const OnlineSettingsInputModelSchema = Type.Object(
  {
    bookAheadUnit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookAheadValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookInAdvance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookingTimerMins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    customerBookingsPerDay: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    enableWorldTimezones: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'OnlineSettingsInputModel', additionalProperties: false },
)

export type OnlineSettingsInputModel = Static<typeof OnlineSettingsInputModelSchema>

export const LocationInputModelSchema = Type.Object(
  {
    address: Type.Optional(AddressInputModelSchema),
    adminEmail: Type.Optional(
      Type.Union([Type.String({ description: 'Field is required.' }), Type.Null()]),
    ),
    adminName: Type.Optional(
      Type.Union([
        Type.String({ description: 'This field is no longer required and has been deprecated.' }),
        Type.Null(),
      ]),
    ),
    appointmentReminders: Type.Optional(AppointmentRemindersInputModelSchema),
    businessHours: Type.Optional(BusinessHoursInputModelSchema),
    defaults: Type.Optional(BusinessDefaultsInputModelSchema),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    friendlyId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
        }),
        Type.Null(),
      ]),
    ),
    regionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    settings: Type.Optional(OnlineSettingsInputModelSchema),
    timezoneName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
        }),
        Type.Null(),
      ]),
    ),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocationInputModel', additionalProperties: false },
)

export type LocationInputModel = Static<typeof LocationInputModelSchema>

export const OnlineSettingsViewModelSchema = Type.Object(
  {
    availabilityForm: Type.Optional(Type.Integer()),
    bookAheadUnit: Type.Optional(Type.Integer()),
    bookAheadValue: Type.Optional(Type.Integer()),
    bookInAdvance: Type.Optional(Type.Integer()),
    bookWithAccount: Type.Optional(Type.Boolean()),
    bookingConfirmationMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingPolicy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingTimerMins: Type.Optional(Type.Integer()),
    businessId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    companyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerBookingsPerDay: Type.Optional(Type.Integer()),
    customerVerification: Type.Optional(Type.Boolean()),
    defaultService: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    defaultToCustomerTimezone: Type.Optional(Type.Boolean()),
    disableAuthorization: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableWorldTimezones: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
    familyMembersEnabled: Type.Optional(Type.Boolean()),
    firstAvailable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    formFlow: Type.Optional(Type.Integer()),
    hideBreadCrumbNav: Type.Optional(Type.Boolean()),
    hideContinueBooking: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hideLocationNav: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hideNavBar: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hideServiceGroupsNav: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hideServicesNav: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    lateCancelAction: Type.Optional(Type.Integer()),
    lateCancelHours: Type.Optional(Type.Integer()),
    lateRescheduleAction: Type.Optional(Type.Integer()),
    lateRescheduleHours: Type.Optional(Type.Integer()),
    liveMode: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceAnyLabel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceLabel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceSelection: Type.Optional(Type.Boolean()),
    returnToAvailability: Type.Optional(Type.Boolean()),
    returnToService: Type.Optional(Type.Boolean()),
    serviceLabel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showBusinessLogo: Type.Optional(Type.Boolean()),
    showOnSchedLogo: Type.Optional(Type.Boolean()),
    showServiceGroups: Type.Optional(Type.Boolean()),
  },
  { ref: 'OnlineSettingsViewModel', additionalProperties: false },
)

export type OnlineSettingsViewModel = Static<typeof OnlineSettingsViewModelSchema>

export const TravelViewModelSchema = Type.Object(
  {
    distance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proximity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startLat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startLon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    units: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TravelViewModel', additionalProperties: false },
)

export type TravelViewModel = Static<typeof TravelViewModelSchema>

export const LocationViewModelSchema = Type.Object(
  {
    address: Type.Optional(AddressViewModelSchema),
    adminEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    adminName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    appointmentReminders: Type.Optional(AppointmentReminderViewModelSchema),
    businessHolidays: Type.Optional(
      Type.Union([Type.Array(BusinessHolidayViewModelSchema), Type.Null()]),
    ),
    businessHours: Type.Optional(BusinessHoursViewModelSchema),
    companyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    companyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaults: Type.Optional(BusinessDefaultsViewModelSchema),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    friendlyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    latitude: Type.Optional(Type.Number()),
    logo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longitude: Type.Optional(Type.Number()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primaryBusiness: Type.Optional(Type.Boolean()),
    primaryCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    regionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    services: Type.Optional(Type.Union([Type.Array(BusinessServiceViewModelSchema), Type.Null()])),
    settings: Type.Optional(OnlineSettingsViewModelSchema),
    timezoneIana: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneOffset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    travel: Type.Optional(TravelViewModelSchema),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocationViewModel', additionalProperties: false },
)

export type LocationViewModel = Static<typeof LocationViewModelSchema>

export const LocationListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(LocationViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocationListViewModel', additionalProperties: false },
)

export type LocationListViewModel = Static<typeof LocationListViewModelSchema>

export const OnlineSettingsUpdateModelSchema = Type.Object(
  {
    bookAheadUnit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookAheadValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookInAdvance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookingTimerMins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    customerBookingsPerDay: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    enableWorldTimezones: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'OnlineSettingsUpdateModel', additionalProperties: false },
)

export type OnlineSettingsUpdateModel = Static<typeof OnlineSettingsUpdateModelSchema>

export const LocationUpdateModelSchema = Type.Object(
  {
    address: Type.Optional(AddressUpdateModelSchema),
    adminEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    adminName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    appointmentReminders: Type.Optional(AppointmentRemindersInputModelSchema),
    businessHours: Type.Optional(BusinessHoursUpdateModelSchema),
    defaults: Type.Optional(BusinessDefaultsUpdateModelSchema),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    friendlyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    regionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    settings: Type.Optional(OnlineSettingsUpdateModelSchema),
    timezoneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocationUpdateModel', additionalProperties: false },
)

export type LocationUpdateModel = Static<typeof LocationUpdateModelSchema>

export const LocationsInputModelSchema = Type.Object(
  { locations: Type.Optional(Type.Union([Type.Array(LocationInputModelSchema), Type.Null()])) },
  { ref: 'LocationsInputModel', additionalProperties: false },
)

export type LocationsInputModel = Static<typeof LocationsInputModelSchema>

export const MasterEmailTemplateSettingsViewModelSchema = Type.Object(
  {
    centerEmailContent: Type.Optional(Type.Boolean()),
    centerEmailContentPanel: Type.Optional(Type.Boolean()),
    centerEmailFooter: Type.Optional(Type.Boolean()),
    contentBackgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentLinkColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailBackgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailLinkColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerFontSize: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerLogoHeight: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerLogoPadding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerPanelEmailContact: Type.Optional(Type.Boolean()),
    footerPanelPhoneContact: Type.Optional(Type.Boolean()),
    footerPanelWebsiteContact: Type.Optional(Type.Boolean()),
    headerLogoHeight: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    headerLogoPadding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    panelBackgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    panelColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    panelLinkColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    privacyPolicyLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showContentPanel: Type.Optional(Type.Boolean()),
    showFooterLogo: Type.Optional(Type.Boolean()),
    showFooterPanel: Type.Optional(Type.Boolean()),
    showHeaderLogo: Type.Optional(Type.Boolean()),
    showHeaderPanel: Type.Optional(Type.Boolean()),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MasterEmailTemplateSettingsViewModel', additionalProperties: false },
)

export type MasterEmailTemplateSettingsViewModel = Static<
  typeof MasterEmailTemplateSettingsViewModelSchema
>

export const MasterTemplateSettingsInputModelSchema = Type.Object(
  {
    centerEmailContent: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    centerEmailContentPanel: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    centerEmailFooter: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    contentBackgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentLinkColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailBackgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailLinkColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerFontSize: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerLogoHeight: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerLogoPadding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footerPanelEmailContact: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    footerPanelPhoneContact: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    footerPanelWebsiteContact: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    headerLogoHeight: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    headerLogoPadding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    panelBackgroundColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    panelColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    panelLinkColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    privacyPolicyLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showContentPanel: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    showFooterLogo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    showFooterPanel: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    showHeaderLogo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    showHeaderPanel: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'MasterTemplateSettingsInputModel', additionalProperties: false },
)

export type MasterTemplateSettingsInputModel = Static<typeof MasterTemplateSettingsInputModelSchema>

export const PhoneViewModelSchema = Type.Object(
  {
    businessPhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    businessPhoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    homePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mobilePhone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PhoneViewModel', additionalProperties: false },
)

export type PhoneViewModel = Static<typeof PhoneViewModelSchema>

export const RegionInputModelSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'RegionInputModel', additionalProperties: false },
)

export type RegionInputModel = Static<typeof RegionInputModelSchema>

export const RegionViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RegionViewModel', additionalProperties: false },
)

export type RegionViewModel = Static<typeof RegionViewModelSchema>

export const RegionListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(RegionViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RegionListViewModel', additionalProperties: false },
)

export type RegionListViewModel = Static<typeof RegionListViewModelSchema>

export const RegionUpdateModelSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'RegionUpdateModel', additionalProperties: false },
)

export type RegionUpdateModel = Static<typeof RegionUpdateModelSchema>

export const RepeatUpdateModelSchema = Type.Object(
  {
    frequency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    monthDay: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    monthType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weekdays: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RepeatUpdateModel', additionalProperties: false },
)

export type RepeatUpdateModel = Static<typeof RepeatUpdateModelSchema>

export const ResourceAllocationInputModelSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ResourceAllocationInputModel', additionalProperties: false },
)

export type ResourceAllocationInputModel = Static<typeof ResourceAllocationInputModelSchema>

export const ResourceAllocationViewModelSchema = Type.Object(
  {
    businessId: Type.Optional(Type.Integer()),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endTime: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatViewModelSchema),
    repeats: Type.Optional(Type.Boolean()),
    resourceId: Type.Optional(Type.Integer()),
    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.Integer()),
  },
  { ref: 'ResourceAllocationViewModel', additionalProperties: false },
)

export type ResourceAllocationViewModel = Static<typeof ResourceAllocationViewModelSchema>

export const ResourceAllocationListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ResourceAllocationViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceAllocationListViewModel', additionalProperties: false },
)

export type ResourceAllocationListViewModel = Static<typeof ResourceAllocationListViewModelSchema>

export const ResourceAllocationUpdateModelSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ResourceAllocationUpdateModel', additionalProperties: false },
)

export type ResourceAllocationUpdateModel = Static<typeof ResourceAllocationUpdateModelSchema>

export const ResourceAvailabilityViewModelSchema = Type.Object(
  {
    businessId: Type.Optional(Type.Integer()),
    ignoreBusinessHours: Type.Optional(Type.Boolean()),
    resourceId: Type.Optional(Type.Integer()),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceTzo: Type.Optional(Type.Integer()),
    weekdays: Type.Optional(AvailabilityViewModel2Schema),
  },
  { ref: 'ResourceAvailabilityViewModel', additionalProperties: false },
)

export type ResourceAvailabilityViewModel = Static<typeof ResourceAvailabilityViewModelSchema>

export const ResourceBlockInputModelSchema = Type.Object(
  {
    allDay: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ResourceBlockInputModel', additionalProperties: false },
)

export type ResourceBlockInputModel = Static<typeof ResourceBlockInputModelSchema>

export const ResourceBlockViewModelSchema = Type.Object(
  {
    businessId: Type.Optional(Type.Integer()),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endTime: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatViewModelSchema),
    repeats: Type.Optional(Type.Boolean()),
    resourceId: Type.Optional(Type.Integer()),
    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.Integer()),
  },
  { ref: 'ResourceBlockViewModel', additionalProperties: false },
)

export type ResourceBlockViewModel = Static<typeof ResourceBlockViewModelSchema>

export const ResourceBlockListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ResourceBlockViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceBlockListViewModel', additionalProperties: false },
)

export type ResourceBlockListViewModel = Static<typeof ResourceBlockListViewModelSchema>

export const ResourceBlockUpdateModelSchema = Type.Object(
  {
    allDay: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ResourceBlockUpdateModel', additionalProperties: false },
)

export type ResourceBlockUpdateModel = Static<typeof ResourceBlockUpdateModelSchema>

export const ResourceOptionsUpdateModelSchema = Type.Object(
  {
    bioLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingNotification: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    calendarAvailability: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar',
        }),
        Type.Null(),
      ]),
    ),
    displayColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    effectiveDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    googleCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hourly: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ignoreBusinessHours: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    notificationType: Type.Optional(
      Type.Union([
        Type.Integer({ description: '0 = None, 1=Online Bookings 2=All Bookings.' }),
        Type.Null(),
      ]),
    ),
    outlookCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortKey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ResourceOptionsUpdateModel', additionalProperties: false },
)

export type ResourceOptionsUpdateModel = Static<typeof ResourceOptionsUpdateModelSchema>

export const ResourceBulkUpdateModelSchema = Type.Object(
  {
    address: Type.Optional(AddressUpdateModelSchema),
    availability: Type.Optional(AvailabilityInputModelSchema),
    contact: Type.Optional(ContactUpdateModelSchema),
    customFields: Type.Optional(CustomFieldUpdateModelSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(ResourceOptionsUpdateModelSchema),
    recurringAvailability: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    serviceIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceBulkUpdateModel', additionalProperties: false },
)

export type ResourceBulkUpdateModel = Static<typeof ResourceBulkUpdateModelSchema>

export const ResourceGroupInputModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceGroupInputModel', additionalProperties: false },
)

export type ResourceGroupInputModel = Static<typeof ResourceGroupInputModelSchema>

export const ResourceGroupViewModelSchema = Type.Object(
  {
    bookingNotification: Type.Optional(Type.Integer()),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceGroupViewModel', additionalProperties: false },
)

export type ResourceGroupViewModel = Static<typeof ResourceGroupViewModelSchema>

export const ResourceGroupListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ResourceGroupViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceGroupListViewModel', additionalProperties: false },
)

export type ResourceGroupListViewModel = Static<typeof ResourceGroupListViewModelSchema>

export const ResourceGroupUpdateModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceGroupUpdateModel', additionalProperties: false },
)

export type ResourceGroupUpdateModel = Static<typeof ResourceGroupUpdateModelSchema>

export const ResourceHourViewModelSchema = Type.Object(
  { endTime: Type.Optional(Type.Integer()), startTime: Type.Optional(Type.Integer()) },
  { ref: 'ResourceHourViewModel', additionalProperties: false },
)

export type ResourceHourViewModel = Static<typeof ResourceHourViewModelSchema>

export const ResourceHoursViewModelSchema = Type.Object(
  {
    fri: Type.Optional(ResourceHourViewModelSchema),
    mon: Type.Optional(ResourceHourViewModelSchema),
    sat: Type.Optional(ResourceHourViewModelSchema),
    sun: Type.Optional(ResourceHourViewModelSchema),
    thu: Type.Optional(ResourceHourViewModelSchema),
    tue: Type.Optional(ResourceHourViewModelSchema),
    wed: Type.Optional(ResourceHourViewModelSchema),
  },
  { ref: 'ResourceHoursViewModel', additionalProperties: false },
)

export type ResourceHoursViewModel = Static<typeof ResourceHoursViewModelSchema>

export const ResourceImageInputModelSchema = Type.Object(
  {
    imageFileData: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageFileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceImageInputModel', additionalProperties: false },
)

export type ResourceImageInputModel = Static<typeof ResourceImageInputModelSchema>

export const ResourceOptionsInputModelSchema = Type.Object(
  {
    bioLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingNotification: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    calendarAvailability: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar',
        }),
        Type.Null(),
      ]),
    ),
    displayColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    effectiveDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    googleCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hourly: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ignoreBusinessHours: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    notificationType: Type.Optional(
      Type.Union([
        Type.Integer({ description: '0 = None, 1=Online Bookings 2=All Bookings.' }),
        Type.Null(),
      ]),
    ),
    outlookCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortKey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'ResourceOptionsInputModel',
    additionalProperties: false,
    description: 'Options for the new resource',
  },
)

export type ResourceOptionsInputModel = Static<typeof ResourceOptionsInputModelSchema>

export const ResourceInputModelSchema = Type.Object(
  {
    address: Type.Optional(AddressInputModelSchema),
    availability: Type.Optional(AvailabilityInputModelSchema),
    contact: Type.Optional(ContactInputModelSchema),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(ResourceOptionsInputModelSchema),
    recurringAvailability: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    serviceIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceInputModel', additionalProperties: false },
)

export type ResourceInputModel = Static<typeof ResourceInputModelSchema>

export const ResourceServiceViewModelSchema = Type.Object(
  {
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Integer()),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceServiceViewModel', additionalProperties: false },
)

export type ResourceServiceViewModel = Static<typeof ResourceServiceViewModelSchema>

export const ResourceViewModelSchema = Type.Object(
  {
    address: Type.Optional(AddressViewModelSchema),
    availability: Type.Optional(ResourceHoursViewModelSchema),
    bioLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingNotification: Type.Optional(Type.Integer()),
    calendarAvailability: Type.Optional(Type.Integer()),
    contact: Type.Optional(ContactViewModelSchema),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    effectiveDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    googleCalendarAuthUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    googleCalendarAuthorized: Type.Optional(Type.Boolean()),
    googleCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hourly: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ignoreBusinessHours: Type.Optional(Type.Boolean()),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationType: Type.Optional(Type.Integer()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(ResourceOptionsInputModelSchema),
    outlookCalendarAuthUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outlookCalendarAuthorized: Type.Optional(Type.Boolean()),
    outlookCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(PhoneViewModelSchema),
    recurringAvailability: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    services: Type.Optional(Type.Union([Type.Array(ResourceServiceViewModelSchema), Type.Null()])),
    skypeName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortKey: Type.Optional(Type.Integer()),
    timezoneIana: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneOffset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ResourceViewModel', additionalProperties: false },
)

export type ResourceViewModel = Static<typeof ResourceViewModelSchema>

export const ResourceListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ResourceViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceListViewModel', additionalProperties: false },
)

export type ResourceListViewModel = Static<typeof ResourceListViewModelSchema>

export const ResourceUpdateModelSchema = Type.Object(
  {
    address: Type.Optional(AddressUpdateModelSchema),
    availability: Type.Optional(AvailabilityInputModelSchema),
    contact: Type.Optional(ContactUpdateModelSchema),
    customFields: Type.Optional(CustomFieldUpdateModelSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(ResourceOptionsUpdateModelSchema),
    recurringAvailability: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    serviceIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceUpdateModel', additionalProperties: false },
)

export type ResourceUpdateModel = Static<typeof ResourceUpdateModelSchema>

export const ResourcesInputModelSchema = Type.Object(
  { resources: Type.Optional(Type.Union([Type.Array(ResourceInputModelSchema), Type.Null()])) },
  { ref: 'ResourcesInputModel', additionalProperties: false },
)

export type ResourcesInputModel = Static<typeof ResourcesInputModelSchema>

export const ResourcesUpdateModelSchema = Type.Object(
  {
    resources: Type.Optional(Type.Union([Type.Array(ResourceBulkUpdateModelSchema), Type.Null()])),
  },
  { ref: 'ResourcesUpdateModel', additionalProperties: false },
)

export type ResourcesUpdateModel = Static<typeof ResourcesUpdateModelSchema>

export const ScheduleInputModelSchema = Type.Object(
  {
    availability: Type.Optional(AvailabilityInputModelSchema),
    bookingsPerSlot: Type.Optional(Type.Integer()),
    interval: Type.Optional(Type.Integer()),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleInputModel', additionalProperties: false },
)

export type ScheduleInputModel = Static<typeof ScheduleInputModelSchema>

export const ScheduleViewModelSchema = Type.Object(
  {
    availability: Type.Optional(CalendarHoursViewModelSchema),
    bookingsPerSlot: Type.Optional(Type.Integer()),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Integer()),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary: Type.Optional(Type.Boolean()),
    resourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleViewModel', additionalProperties: false },
)

export type ScheduleViewModel = Static<typeof ScheduleViewModelSchema>

export const ScheduleListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ScheduleViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleListViewModel', additionalProperties: false },
)

export type ScheduleListViewModel = Static<typeof ScheduleListViewModelSchema>

export const ScheduleUpdateModelSchema = Type.Object(
  {
    availability: Type.Optional(AvailabilityInputModelSchema),
    bookingsPerSlot: Type.Optional(Type.Integer()),
    interval: Type.Optional(Type.Integer()),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleUpdateModel', additionalProperties: false },
)

export type ScheduleUpdateModel = Static<typeof ScheduleUpdateModelSchema>

export const ServiceAllocationInputModelSchema = Type.Object(
  {
    bookingLimit: Type.Optional(Type.Integer()),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceAllocationInputModel', additionalProperties: false },
)

export type ServiceAllocationInputModel = Static<typeof ServiceAllocationInputModelSchema>

export const ServiceAllocationViewModelSchema = Type.Object(
  {
    bookingCount: Type.Optional(Type.Integer()),
    bookingLimit: Type.Optional(Type.Integer()),
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endTime: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatViewModelSchema),
    repeats: Type.Optional(Type.Boolean()),
    resourceAddress: Type.Optional(AddressViewModelSchema),
    resourceDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourcePhone: Type.Optional(PhoneViewModelSchema),
    serviceDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceDuration: Type.Optional(Type.Integer()),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.Integer()),
    timezoneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneOffset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceAllocationViewModel', additionalProperties: false },
)

export type ServiceAllocationViewModel = Static<typeof ServiceAllocationViewModelSchema>

export const ServiceAllocationListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ServiceAllocationViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceAllocationListViewModel', additionalProperties: false },
)

export type ServiceAllocationListViewModel = Static<typeof ServiceAllocationListViewModelSchema>

export const ServiceAllocationUpdateModelSchema = Type.Object(
  {
    bookingLimit: Type.Optional(Type.Integer()),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceAllocationUpdateModel', additionalProperties: false },
)

export type ServiceAllocationUpdateModel = Static<typeof ServiceAllocationUpdateModelSchema>

export const ServiceAllocationsInputModelSchema = Type.Object(
  {
    serviceAllocations: Type.Optional(
      Type.Union([Type.Array(ServiceAllocationInputModelSchema), Type.Null()]),
    ),
  },
  { ref: 'ServiceAllocationsInputModel', additionalProperties: false },
)

export type ServiceAllocationsInputModel = Static<typeof ServiceAllocationsInputModelSchema>

export const ServiceAvailabilityViewModelSchema = Type.Object(
  {
    ignoreBusinessHours: Type.Optional(Type.Boolean()),
    serviceId: Type.Optional(Type.Integer()),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weekdays: Type.Optional(AvailabilityViewModel2Schema),
  },
  { ref: 'ServiceAvailabilityViewModel', additionalProperties: false },
)

export type ServiceAvailabilityViewModel = Static<typeof ServiceAvailabilityViewModelSchema>

export const ServiceBlockInputModelSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatInputModelSchema),
    repeats: Type.Optional(Type.Boolean()),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceBlockInputModel', additionalProperties: false },
)

export type ServiceBlockInputModel = Static<typeof ServiceBlockInputModelSchema>

export const ServiceBlockViewModelSchema = Type.Object(
  {
    deletedStatus: Type.Optional(Type.Boolean()),
    deletedTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endTime: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatViewModelSchema),
    repeats: Type.Optional(Type.Boolean()),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.Integer()),
  },
  { ref: 'ServiceBlockViewModel', additionalProperties: false },
)

export type ServiceBlockViewModel = Static<typeof ServiceBlockViewModelSchema>

export const ServiceBlockListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ServiceBlockViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceBlockListViewModel', additionalProperties: false },
)

export type ServiceBlockListViewModel = Static<typeof ServiceBlockListViewModelSchema>

export const ServiceBlockUpdateModelSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    endTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repeat: Type.Optional(RepeatUpdateModelSchema),
    repeats: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    startTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceBlockUpdateModel', additionalProperties: false },
)

export type ServiceBlockUpdateModel = Static<typeof ServiceBlockUpdateModelSchema>

export const ServiceCalendarInputModelSchema = Type.Object(
  {
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceCalendarInputModel', additionalProperties: false },
)

export type ServiceCalendarInputModel = Static<typeof ServiceCalendarInputModelSchema>

export const ServiceCalendarViewModelSchema = Type.Object(
  {
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceCalendarViewModel', additionalProperties: false },
)

export type ServiceCalendarViewModel = Static<typeof ServiceCalendarViewModelSchema>

export const ServiceFeesInputModelSchema = Type.Object(
  {
    cancellationFeeAmount: Type.Optional(Type.Number()),
    cancellationFeeTaxable: Type.Optional(Type.Boolean()),
    feeAmount: Type.Optional(Type.Number()),
    feeTaxable: Type.Optional(Type.Boolean()),
    nonRefundable: Type.Optional(Type.Boolean()),
  },
  { ref: 'ServiceFeesInputModel', additionalProperties: false },
)

export type ServiceFeesInputModel = Static<typeof ServiceFeesInputModelSchema>

export const ServiceFeesUpdateModelSchema = Type.Object(
  {
    cancellationFeeAmount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cancellationFeeTaxable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    feeAmount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    feeTaxable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    nonRefundable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'ServiceFeesUpdateModel', additionalProperties: false },
)

export type ServiceFeesUpdateModel = Static<typeof ServiceFeesUpdateModelSchema>

export const ServiceGroupInputModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceGroupInputModel', additionalProperties: false },
)

export type ServiceGroupInputModel = Static<typeof ServiceGroupInputModelSchema>

export const ServiceGroupViewModelSchema = Type.Object(
  {
    companyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isDeleted: Type.Optional(Type.Boolean()),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Integer()),
  },
  { ref: 'ServiceGroupViewModel', additionalProperties: false },
)

export type ServiceGroupViewModel = Static<typeof ServiceGroupViewModelSchema>

export const ServiceGroupListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ServiceGroupViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceGroupListViewModel', additionalProperties: false },
)

export type ServiceGroupListViewModel = Static<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = Type.Object(
  { endTime: Type.Optional(Type.Integer()), startTime: Type.Optional(Type.Integer()) },
  { ref: 'ServiceHourViewModel', additionalProperties: false },
)

export type ServiceHourViewModel = Static<typeof ServiceHourViewModelSchema>

export const ServiceHoursViewModelSchema = Type.Object(
  {
    fri: Type.Optional(ServiceHourViewModelSchema),
    mon: Type.Optional(ServiceHourViewModelSchema),
    sat: Type.Optional(ServiceHourViewModelSchema),
    sun: Type.Optional(ServiceHourViewModelSchema),
    thu: Type.Optional(ServiceHourViewModelSchema),
    tue: Type.Optional(ServiceHourViewModelSchema),
    wed: Type.Optional(ServiceHourViewModelSchema),
  },
  { ref: 'ServiceHoursViewModel', additionalProperties: false },
)

export type ServiceHoursViewModel = Static<typeof ServiceHoursViewModelSchema>

export const ServiceImageInputModelSchema = Type.Object(
  {
    imageFileData: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageFileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceImageInputModel', additionalProperties: false },
)

export type ServiceImageInputModel = Static<typeof ServiceImageInputModelSchema>

export const ServiceOptionsInputModelSchema = Type.Object(
  {
    consumerPadding: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    defaultService: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    durationInterval: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    durationMax: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    durationMin: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    durationSelect: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    padding: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceOptionsInputModel', additionalProperties: false },
)

export type ServiceOptionsInputModel = Static<typeof ServiceOptionsInputModelSchema>

export const ServiceSettingsInputModelSchema = Type.Object(
  {
    bookAheadUnit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookAheadValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookInAdvance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceSettingsInputModel', additionalProperties: false },
)

export type ServiceSettingsInputModel = Static<typeof ServiceSettingsInputModelSchema>

export const ServiceInputModelSchema = Type.Object(
  {
    availability: Type.Optional(AvailabilityInputModelSchema),
    bookingInterval: Type.Optional(Type.Integer()),
    bookingLimit: Type.Optional(Type.Integer()),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Integer()),
    fees: Type.Optional(ServiceFeesInputModelSchema),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxCapacity: Type.Optional(Type.Integer()),
    maxGroupSize: Type.Optional(Type.Integer()),
    mediaPageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(ServiceOptionsInputModelSchema),
    public: Type.Optional(Type.Boolean()),
    serviceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    settings: Type.Optional(ServiceSettingsInputModelSchema),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceInputModel', additionalProperties: false },
)

export type ServiceInputModel = Static<typeof ServiceInputModelSchema>

export const ServiceViewModelSchema = Type.Object(
  {
    availability: Type.Optional(ServiceHoursViewModelSchema),
    bookAheadUnit: Type.Optional(Type.Integer()),
    bookAheadValue: Type.Optional(Type.Integer()),
    bookInAdvance: Type.Optional(Type.Integer()),
    bookingInterval: Type.Optional(Type.Integer()),
    bookingLimit: Type.Optional(Type.Integer()),
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarResourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cancellationFeeAmount: Type.Optional(Type.Number()),
    cancellationFeeTaxable: Type.Optional(Type.Boolean()),
    companyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    consumerPadding: Type.Optional(Type.Boolean()),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    dailyBookingLimitCount: Type.Optional(Type.Integer()),
    dailyBookingLimitMinutes: Type.Optional(Type.Integer()),
    defaultService: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Integer()),
    durationInterval: Type.Optional(Type.Integer()),
    durationMax: Type.Optional(Type.Integer()),
    durationMin: Type.Optional(Type.Integer()),
    durationSelect: Type.Optional(Type.Boolean()),
    feeAmount: Type.Optional(Type.Number()),
    feeTaxable: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxBookingLimit: Type.Optional(Type.Integer()),
    maxCapacity: Type.Optional(Type.Integer()),
    maxGroupSize: Type.Optional(Type.Integer()),
    maxResourceBookingLimit: Type.Optional(Type.Integer()),
    mediaPageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nonRefundable: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    padding: Type.Optional(Type.Integer()),
    roundRobin: Type.Optional(Type.Integer()),
    serviceGroupId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    serviceGroupName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showOnline: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceViewModel', additionalProperties: false },
)

export type ServiceViewModel = Static<typeof ServiceViewModelSchema>

export const ServiceListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ServiceViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceListViewModel', additionalProperties: false },
)

export type ServiceListViewModel = Static<typeof ServiceListViewModelSchema>

export const ServiceOptionsUpdateModelSchema = Type.Object(
  {
    consumerPadding: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    defaultService: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    durationInterval: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    durationMax: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    durationMin: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    durationSelect: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    padding: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceOptionsUpdateModel', additionalProperties: false },
)

export type ServiceOptionsUpdateModel = Static<typeof ServiceOptionsUpdateModelSchema>

export const ServiceSettingsUpdateModelSchema = Type.Object(
  {
    bookAheadUnit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookAheadValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookInAdvance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ServiceSettingsUpdateModel', additionalProperties: false },
)

export type ServiceSettingsUpdateModel = Static<typeof ServiceSettingsUpdateModelSchema>

export const ServiceUpdateModelSchema = Type.Object(
  {
    availability: Type.Optional(AvailabilityInputModelSchema),
    bookingInterval: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bookingLimit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    customFields: Type.Optional(CustomFieldUpdateModelSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fees: Type.Optional(ServiceFeesUpdateModelSchema),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxCapacity: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    maxGroupSize: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mediaPageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(ServiceOptionsUpdateModelSchema),
    public: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    serviceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    settings: Type.Optional(ServiceSettingsUpdateModelSchema),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServiceUpdateModel', additionalProperties: false },
)

export type ServiceUpdateModel = Static<typeof ServiceUpdateModelSchema>

export const SystemTimezoneViewModelSchema = Type.Object(
  {
    baseUtcOffset: Type.Optional(Type.Integer()),
    daylightName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    standardName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    supportsDaylightSavingTime: Type.Optional(Type.Boolean()),
    timezoneIana: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SystemTimezoneViewModel', additionalProperties: false },
)

export type SystemTimezoneViewModel = Static<typeof SystemTimezoneViewModelSchema>

export const TimezonesViewModelSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    region: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneIanna: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tzOffset: Type.Optional(Type.Integer()),
  },
  { ref: 'TimezonesViewModel', additionalProperties: false },
)

export type TimezonesViewModel = Static<typeof TimezonesViewModelSchema>

export const TimezoneViewModelSchema = Type.Object(
  {
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    regions: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    timezones: Type.Optional(Type.Union([Type.Array(TimezonesViewModelSchema), Type.Null()])),
  },
  { ref: 'TimezoneViewModel', additionalProperties: false },
)

export type TimezoneViewModel = Static<typeof TimezoneViewModelSchema>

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
