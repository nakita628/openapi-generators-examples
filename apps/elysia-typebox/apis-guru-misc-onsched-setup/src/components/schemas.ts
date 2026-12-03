import { t } from 'elysia'

export const AddressInputModelSchema = t.Object(
  {
    addressLine1: t.Optional(t.Union([t.String(), t.Null()])),
    addressLine2: t.Optional(t.Union([t.String(), t.Null()])),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AddressUpdateModelSchema = t.Object(
  {
    addressLine1: t.Optional(t.Union([t.String(), t.Null()])),
    addressLine2: t.Optional(t.Union([t.String(), t.Null()])),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AddressViewModelSchema = t.Object(
  {
    addressLine1: t.Optional(t.Union([t.String(), t.Null()])),
    addressLine2: t.Optional(t.Union([t.String(), t.Null()])),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppointmentAuditViewModelSchema = t.Object(
  {
    appointmentId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    modificationType: t.Optional(t.Union([t.String(), t.Null()])),
    modifiedBy: t.Optional(t.Union([t.String(), t.Null()])),
    modifiedOn: t.Optional(t.Union([t.String(), t.Null()])),
    notesAfter: t.Optional(t.Union([t.String(), t.Null()])),
    notesBefore: t.Optional(t.Union([t.String(), t.Null()])),
    statusAfter: t.Optional(t.Union([t.String(), t.Null()])),
    statusBefore: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppointmentCustomerViewModelSchema = t.Object(
  {
    appointmentId: t.Optional(t.Union([t.String(), t.Null()])),
    customerId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFieldViewModelSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppointmentResourceViewModelSchema = t.Object(
  {
    appointmentId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceEmail: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppointmentViewModelSchema = t.Object(
  {
    auditTrail: t.Optional(t.Union([t.Array(AppointmentAuditViewModelSchema), t.Null()])),
    bookedBy: t.Optional(t.Union([t.String(), t.Null()])),
    businessName: t.Optional(t.Union([t.String(), t.Null()])),
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    confirmationNumber: t.Optional(t.Union([t.String(), t.Null()])),
    confirmed: t.Optional(t.Boolean()),
    createDate: t.Optional(t.Union([t.String(), t.Null()])),
    customFields: t.Optional(t.Union([t.Record(t.String(), CustomFieldViewModelSchema), t.Null()])),
    customerId: t.Optional(t.Union([t.String(), t.Null()])),
    customerMessage: t.Optional(t.Union([t.String(), t.Null()])),
    customers: t.Optional(t.Union([t.Array(AppointmentCustomerViewModelSchema), t.Null()])),
    date: t.Optional(t.Union([t.String(), t.Null()])),
    dateInternational: t.Optional(t.Union([t.String(), t.Null()])),
    downloadIcsUrl: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    emailConfirmationSent: t.Optional(t.Union([t.String(), t.Null()])),
    emailReminderSent: t.Optional(t.Union([t.String(), t.Null()])),
    endDateTime: t.Optional(t.Union([t.String(), t.Null()])),
    firstname: t.Optional(t.Union([t.String(), t.Null()])),
    groupSize: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    ipAddress: t.Optional(t.Union([t.String(), t.Null()])),
    lastModifiedBy: t.Optional(t.Union([t.String(), t.Null()])),
    lastModifiedOn: t.Optional(t.Union([t.String(), t.Null()])),
    lastname: t.Optional(t.Union([t.String(), t.Null()])),
    latitude: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    longitude: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    onlineBooking: t.Optional(t.Union([t.Boolean(), t.Null()])),
    paymentStatus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    phoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    phoneType: t.Optional(t.Union([t.String(), t.Null()])),
    rescheduledId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceEmail: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroupName: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    resources: t.Optional(t.Union([t.Array(AppointmentResourceViewModelSchema), t.Null()])),
    serviceAllocationId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
    smsConfirmationSent: t.Optional(t.Union([t.String(), t.Null()])),
    smsReminderSent: t.Optional(t.Union([t.String(), t.Null()])),
    startDateTime: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    stripeChargeId: t.Optional(t.Union([t.String(), t.Null()])),
    stripeRefundId: t.Optional(t.Union([t.String(), t.Null()])),
    time: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    timezone: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    timezoneIana: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppointmentListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(AppointmentViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppointmentReminderViewModelSchema = t.Object(
  {
    emailFirstReminder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    emailFirstReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    emailSecondReminder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    emailSecondReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smsFirstReminder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smsFirstReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smsSecondReminder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smsSecondReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AppointmentRemindersInputModelSchema = t.Object(
  {
    emailFirstReminder: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    emailFirstReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    emailSecondReminder: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    emailSecondReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smsFirstReminder: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    smsFirstReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smsSecondReminder: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    smsSecondReminderInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AuthorizedCompanyViewModelSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AuthorizedCompanyListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(AuthorizedCompanyViewModelSchema), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const WeekDayInputModelSchema = t.Object(
  {
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AvailabilityInputModelSchema = t.Object(
  {
    fri: t.Optional(WeekDayInputModelSchema),
    mon: t.Optional(WeekDayInputModelSchema),
    sat: t.Optional(WeekDayInputModelSchema),
    sun: t.Optional(WeekDayInputModelSchema),
    thu: t.Optional(WeekDayInputModelSchema),
    tue: t.Optional(WeekDayInputModelSchema),
    wed: t.Optional(WeekDayInputModelSchema),
  },
  { additionalProperties: false },
)

export const WeekDayViewModel2Schema = t.Object(
  {
    displayEndTime: t.Optional(t.Union([t.String(), t.Null()])),
    displayStartTime: t.Optional(t.Union([t.String(), t.Null()])),
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AvailabilityViewModel2Schema = t.Object(
  {
    fri: t.Optional(WeekDayViewModel2Schema),
    mon: t.Optional(WeekDayViewModel2Schema),
    sat: t.Optional(WeekDayViewModel2Schema),
    sun: t.Optional(WeekDayViewModel2Schema),
    thu: t.Optional(WeekDayViewModel2Schema),
    tue: t.Optional(WeekDayViewModel2Schema),
    wed: t.Optional(WeekDayViewModel2Schema),
  },
  { additionalProperties: false },
)

export const BusinessDefaultsInputModelSchema = t.Object(
  {
    autoUpdateCustomer: t.Optional(t.Union([t.Boolean(), t.Null()])),
    businessNotification: t.Optional(t.Union([t.Boolean(), t.Null()])),
    customerCity: t.Optional(t.Union([t.Boolean(), t.Null()])),
    customerState: t.Optional(t.Union([t.Boolean(), t.Null()])),
    emailInfo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableUtcTimezone: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessDefaultsUpdateModelSchema = t.Object(
  {
    autoUpdateCustomer: t.Optional(t.Union([t.Boolean(), t.Null()])),
    businessNotification: t.Optional(t.Union([t.Boolean(), t.Null()])),
    customerCity: t.Optional(t.Union([t.Boolean(), t.Null()])),
    customerState: t.Optional(t.Union([t.Boolean(), t.Null()])),
    emailInfo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableUtcTimezone: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessDefaultsViewModelSchema = t.Object(
  {
    autoUpdateCustomer: t.Optional(t.Union([t.Boolean(), t.Null()])),
    businessNotification: t.Optional(t.Union([t.Boolean(), t.Null()])),
    customerCity: t.Optional(t.Union([t.Boolean(), t.Null()])),
    customerState: t.Optional(t.Union([t.Boolean(), t.Null()])),
    emailInfo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableUtcTimezone: t.Optional(t.Union([t.Boolean(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessHolidayViewModelSchema = t.Object(
  {
    businessClosed: t.Optional(t.Boolean()),
    holidayName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    publicHolidayId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BusinessHourInputModelSchema = t.Object(
  {
    endTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
      }),
    ),
    is24Hours: t.Optional(
      t.Boolean({
        description:
          'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
      }),
    ),
    isOpen: t.Optional(
      t.Boolean({
        description:
          'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
      }),
    ),
    startTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BusinessHourViewModelSchema = t.Object(
  {
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    is24Hours: t.Optional(t.Boolean()),
    isOpen: t.Optional(t.Boolean()),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BusinessHoursInputModelSchema = t.Object(
  {
    fri: t.Optional(BusinessHourInputModelSchema),
    mon: t.Optional(BusinessHourInputModelSchema),
    sat: t.Optional(BusinessHourInputModelSchema),
    sun: t.Optional(BusinessHourInputModelSchema),
    thu: t.Optional(BusinessHourInputModelSchema),
    tue: t.Optional(BusinessHourInputModelSchema),
    wed: t.Optional(BusinessHourInputModelSchema),
  },
  { additionalProperties: false },
)

export const BusinessHoursUpdateModelSchema = t.Object(
  {
    fri: t.Optional(BusinessHourInputModelSchema),
    mon: t.Optional(BusinessHourInputModelSchema),
    sat: t.Optional(BusinessHourInputModelSchema),
    sun: t.Optional(BusinessHourInputModelSchema),
    thu: t.Optional(BusinessHourInputModelSchema),
    tue: t.Optional(BusinessHourInputModelSchema),
    wed: t.Optional(BusinessHourInputModelSchema),
  },
  { additionalProperties: false },
)

export const BusinessHoursViewModelSchema = t.Object(
  {
    fri: t.Optional(BusinessHourViewModelSchema),
    mon: t.Optional(BusinessHourViewModelSchema),
    sat: t.Optional(BusinessHourViewModelSchema),
    sun: t.Optional(BusinessHourViewModelSchema),
    thu: t.Optional(BusinessHourViewModelSchema),
    tue: t.Optional(BusinessHourViewModelSchema),
    wed: t.Optional(BusinessHourViewModelSchema),
  },
  { additionalProperties: false },
)

export const BusinessPermissionViewModelSchema = t.Object(
  {
    access: t.Optional(t.Union([t.String(), t.Null()])),
    function: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    role: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessPermissionListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(BusinessPermissionViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessServiceViewModelSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessServiceListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(BusinessServiceViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessUserInputModelSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    role: t.Optional(t.Union([t.String(), t.Null()])),
    sendRegistrationInvite: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BusinessUserPermissionViewModelSchema = t.Object(
  {
    access: t.Optional(t.Union([t.String(), t.Null()])),
    function: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessUserViewModelSchema = t.Object(
  {
    accountId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    businessName: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    identityAccount: t.Optional(t.Boolean()),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    permissions: t.Optional(t.Union([t.Array(BusinessUserPermissionViewModelSchema), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    role: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessUserListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(BusinessUserViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessUserUpdateModelSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    role: t.Optional(t.Union([t.String(), t.Null()])),
    sendRegistrationInvite: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CalendarAuthViewModelSchema = t.Object(
  {
    calendarAuthUrl: t.Optional(t.Union([t.String(), t.Null()])),
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RepeatInputModelSchema = t.Object(
  {
    frequency: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    monthDay: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    monthType: t.Optional(t.Union([t.String(), t.Null()])),
    weekdays: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CalendarBlockInputModelSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const RepeatViewModelSchema = t.Object(
  {
    frequency: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    monthDay: t.Optional(t.Union([t.String(), t.Null()])),
    monthType: t.Optional(t.Union([t.String(), t.Null()])),
    weekdays: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CalendarBlockViewModelSchema = t.Object(
  {
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatViewModelSchema),
    repeats: t.Optional(t.Boolean()),
    startDate: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CalendarBlockListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(CalendarBlockViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CalendarBlockUpdateModelSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CalendarHourViewModelSchema = t.Object(
  {
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CalendarHoursViewModelSchema = t.Object(
  {
    fri: t.Optional(CalendarHourViewModelSchema),
    mon: t.Optional(CalendarHourViewModelSchema),
    sat: t.Optional(CalendarHourViewModelSchema),
    sun: t.Optional(CalendarHourViewModelSchema),
    thu: t.Optional(CalendarHourViewModelSchema),
    tue: t.Optional(CalendarHourViewModelSchema),
    wed: t.Optional(CalendarHourViewModelSchema),
  },
  { additionalProperties: false },
)

export const CompanyDomainInputModelSchema = t.Object(
  { domain: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CompanyDomainViewModelSchema = t.Object(
  {
    domain: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CompanyDomainListViewModelSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(CompanyDomainViewModelSchema), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CompanyDomainUpdateModelSchema = t.Object(
  { domain: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CompanyInputModelSchema = t.Object(
  {
    addressLine1: t.Optional(t.Union([t.String(), t.Null()])),
    addressLine2: t.Optional(t.Union([t.String(), t.Null()])),
    bookingWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    customerWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    disableEmailAndSmsNotifications: t.Optional(t.Union([t.Boolean(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationFromEmailAddress: t.Optional(t.Union([t.String(), t.Null()])),
    notificationFromName: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    registrationEmail: t.Optional(t.Union([t.String(), t.Null()])),
    reminderWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    resourceWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneName: t.Optional(t.Union([t.String(), t.Null()])),
    webhookSignatureHash: t.Optional(t.Union([t.String(), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CompanyUpdateModelSchema = t.Object(
  {
    addressLine1: t.Optional(t.Union([t.String(), t.Null()])),
    addressLine2: t.Optional(t.Union([t.String(), t.Null()])),
    bookingWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    customerWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    disableEmailAndSmsNotifications: t.Optional(t.Union([t.Boolean(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationFromEmailAddress: t.Optional(t.Union([t.String(), t.Null()])),
    notificationFromName: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    registrationEmail: t.Optional(t.Union([t.String(), t.Null()])),
    reminderWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    resourceWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneName: t.Optional(t.Union([t.String(), t.Null()])),
    webhookSignatureHash: t.Optional(t.Union([t.String(), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CompanyViewModelSchema = t.Object(
  {
    addressLine1: t.Optional(t.Union([t.String(), t.Null()])),
    addressLine2: t.Optional(t.Union([t.String(), t.Null()])),
    bookingWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    clientId: t.Optional(t.Union([t.String(), t.Null()])),
    clientSecret: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    customerWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    disableEmailAndSmsNotifications: t.Optional(t.Boolean()),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationFromEmailAddress: t.Optional(t.Union([t.String(), t.Null()])),
    notificationFromName: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    registrationDate: t.Optional(t.Union([t.String(), t.Null()])),
    registrationEmail: t.Optional(t.Union([t.String(), t.Null()])),
    reminderWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    resourceWebhookUrl: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneName: t.Optional(t.Union([t.String(), t.Null()])),
    webhookSignatureHash: t.Optional(t.Union([t.String(), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ContactInputModelSchema = t.Object(
  {
    businessPhone: t.Optional(t.Union([t.String(), t.Null()])),
    businessPhoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    conferenceInfo: t.Optional(t.Union([t.String(), t.Null()])),
    homePhone: t.Optional(t.Union([t.String(), t.Null()])),
    mobilePhone: t.Optional(t.Union([t.String(), t.Null()])),
    preferredPhoneType: t.Optional(t.Union([t.String(), t.Null()])),
    skypeUsername: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ContactUpdateModelSchema = t.Object(
  {
    businessPhone: t.Optional(t.Union([t.String(), t.Null()])),
    businessPhoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    conferenceInfo: t.Optional(t.Union([t.String(), t.Null()])),
    homePhone: t.Optional(t.Union([t.String(), t.Null()])),
    mobilePhone: t.Optional(t.Union([t.String(), t.Null()])),
    preferredPhoneType: t.Optional(t.Union([t.String(), t.Null()])),
    skypeUsername: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ContactViewModelSchema = t.Object(
  {
    businessPhone: t.Optional(t.Union([t.String(), t.Null()])),
    businessPhoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    conferenceInfo: t.Optional(t.Union([t.String(), t.Null()])),
    homePhone: t.Optional(t.Union([t.String(), t.Null()])),
    mobilePhone: t.Optional(t.Union([t.String(), t.Null()])),
    phoneType: t.Optional(t.Union([t.String(), t.Null()])),
    skypeUsername: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ContentResultSchema = t.Object(
  {
    content: t.Optional(t.Union([t.String(), t.Null()])),
    contentType: t.Optional(t.Union([t.String(), t.Null()])),
    statusCode: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CustomFieldInputModelSchema = t.Object(
  {
    field1: t.Optional(t.Union([t.String(), t.Null()])),
    field10: t.Optional(t.Union([t.String(), t.Null()])),
    field2: t.Optional(t.Union([t.String(), t.Null()])),
    field3: t.Optional(t.Union([t.String(), t.Null()])),
    field4: t.Optional(t.Union([t.String(), t.Null()])),
    field5: t.Optional(t.Union([t.String(), t.Null()])),
    field6: t.Optional(t.Union([t.String(), t.Null()])),
    field7: t.Optional(t.Union([t.String(), t.Null()])),
    field8: t.Optional(t.Union([t.String(), t.Null()])),
    field9: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFieldUpdateModelSchema = t.Object(
  {
    field1: t.Optional(t.Union([t.String(), t.Null()])),
    field10: t.Optional(t.Union([t.String(), t.Null()])),
    field2: t.Optional(t.Union([t.String(), t.Null()])),
    field3: t.Optional(t.Union([t.String(), t.Null()])),
    field4: t.Optional(t.Union([t.String(), t.Null()])),
    field5: t.Optional(t.Union([t.String(), t.Null()])),
    field6: t.Optional(t.Union([t.String(), t.Null()])),
    field7: t.Optional(t.Union([t.String(), t.Null()])),
    field8: t.Optional(t.Union([t.String(), t.Null()])),
    field9: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomerViewModelSchema = t.Object(
  {
    address: t.Optional(AddressViewModelSchema),
    birthdate: t.Optional(t.Union([t.String(), t.Null()])),
    businessName: t.Optional(t.Union([t.String(), t.Null()])),
    companyName: t.Optional(t.Union([t.String(), t.Null()])),
    contact: t.Optional(ContactViewModelSchema),
    createdBy: t.Optional(t.Union([t.String(), t.Null()])),
    createdOn: t.Optional(t.Union([t.String(), t.Null()])),
    customFields: t.Optional(t.Union([t.Record(t.String(), CustomFieldViewModelSchema), t.Null()])),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    disabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    emailInfo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    emailPromotion: t.Optional(t.Union([t.Boolean(), t.Null()])),
    firstname: t.Optional(t.Union([t.String(), t.Null()])),
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    inviteEmailSent: t.Optional(t.Union([t.String(), t.Null()])),
    lastVisitDate: t.Optional(t.Union([t.String(), t.Null()])),
    lastname: t.Optional(t.Union([t.String(), t.Null()])),
    latitude: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    longitude: t.Optional(t.Union([t.String(), t.Null()])),
    modifiedBy: t.Optional(t.Union([t.String(), t.Null()])),
    modifiedOn: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationType: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    registeredBy: t.Optional(t.Union([t.String(), t.Null()])),
    registrationDate: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    stripeCustomerId: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    verificationDate: t.Optional(t.Union([t.String(), t.Null()])),
    verifiedBy: t.Optional(t.Union([t.String(), t.Null()])),
    welcomeEmailSent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomerListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(CustomerViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomerPrivacyViewModelSchema = t.Object(
  {
    appointments: t.Optional(t.Union([t.Array(AppointmentViewModelSchema), t.Null()])),
    customer: t.Optional(CustomerViewModelSchema),
  },
  { additionalProperties: false },
)

export const EmailTemplateInputModelSchema = t.Object(
  {
    templateContent: t.Optional(t.Union([t.String(), t.Null()])),
    templateName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EmailTemplateViewModelSchema = t.Object(
  {
    customized: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    scope: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EmailTemplateListViewModelSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(EmailTemplateViewModelSchema), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const GoogleServiceAccountCredsSchema = t.Object(
  {
    auth_provider_x509_cert_url: t.Optional(t.Union([t.String(), t.Null()])),
    auth_uri: t.Optional(t.Union([t.String(), t.Null()])),
    client_email: t.Optional(t.Union([t.String(), t.Null()])),
    client_id: t.Optional(t.Union([t.String(), t.Null()])),
    client_x509_cert_url: t.Optional(t.Union([t.String(), t.Null()])),
    private_key: t.Optional(t.Union([t.String(), t.Null()])),
    private_key_id: t.Optional(t.Union([t.String(), t.Null()])),
    project_id: t.Optional(t.Union([t.String(), t.Null()])),
    token_uri: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OnlineSettingsInputModelSchema = t.Object(
  {
    bookAheadUnit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookAheadValue: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookInAdvance: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookingTimerMins: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    customerBookingsPerDay: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    enableWorldTimezones: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationInputModelSchema = t.Object(
  {
    address: t.Optional(AddressInputModelSchema),
    adminEmail: t.Optional(t.Union([t.String({ description: 'Field is required.' }), t.Null()])),
    adminName: t.Optional(
      t.Union([
        t.String({ description: 'This field is no longer required and has been deprecated.' }),
        t.Null(),
      ]),
    ),
    appointmentReminders: t.Optional(AppointmentRemindersInputModelSchema),
    businessHours: t.Optional(BusinessHoursInputModelSchema),
    defaults: t.Optional(BusinessDefaultsInputModelSchema),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    friendlyId: t.Optional(
      t.Union([
        t.String({
          description:
            "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(
      t.Union([
        t.String({
          description:
            'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
        }),
        t.Null(),
      ]),
    ),
    regionId: t.Optional(t.Union([t.String(), t.Null()])),
    settings: t.Optional(OnlineSettingsInputModelSchema),
    timezoneName: t.Optional(
      t.Union([
        t.String({
          description:
            'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
        }),
        t.Null(),
      ]),
    ),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OnlineSettingsViewModelSchema = t.Object(
  {
    availabilityForm: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookAheadUnit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookAheadValue: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookInAdvance: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookWithAccount: t.Optional(t.Boolean()),
    bookingConfirmationMessage: t.Optional(t.Union([t.String(), t.Null()])),
    bookingMessage: t.Optional(t.Union([t.String(), t.Null()])),
    bookingPolicy: t.Optional(t.Union([t.String(), t.Null()])),
    bookingTimerMins: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    businessId: t.Optional(t.Union([t.String(), t.Null()])),
    companyId: t.Optional(t.Union([t.String(), t.Null()])),
    customerBookingsPerDay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customerVerification: t.Optional(t.Boolean()),
    defaultService: t.Optional(t.Union([t.Boolean(), t.Null()])),
    defaultToCustomerTimezone: t.Optional(t.Boolean()),
    disableAuthorization: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableWorldTimezones: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enabled: t.Optional(t.Boolean()),
    familyMembersEnabled: t.Optional(t.Boolean()),
    firstAvailable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    formFlow: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hideBreadCrumbNav: t.Optional(t.Boolean()),
    hideContinueBooking: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hideLocationNav: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hideNavBar: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hideServiceGroupsNav: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hideServicesNav: t.Optional(t.Union([t.Boolean(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lateCancelAction: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lateCancelHours: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lateRescheduleAction: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lateRescheduleHours: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    liveMode: t.Optional(t.Union([t.Boolean(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    resourceAnyLabel: t.Optional(t.Union([t.String(), t.Null()])),
    resourceLabel: t.Optional(t.Union([t.String(), t.Null()])),
    resourceSelection: t.Optional(t.Boolean()),
    returnToAvailability: t.Optional(t.Boolean()),
    returnToService: t.Optional(t.Boolean()),
    serviceLabel: t.Optional(t.Union([t.String(), t.Null()])),
    showBusinessLogo: t.Optional(t.Boolean()),
    showOnSchedLogo: t.Optional(t.Boolean()),
    showServiceGroups: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const TravelViewModelSchema = t.Object(
  {
    distance: t.Optional(t.Union([t.String(), t.Null()])),
    proximity: t.Optional(t.Union([t.String(), t.Null()])),
    startAddress: t.Optional(t.Union([t.String(), t.Null()])),
    startLat: t.Optional(t.Union([t.String(), t.Null()])),
    startLon: t.Optional(t.Union([t.String(), t.Null()])),
    units: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationViewModelSchema = t.Object(
  {
    address: t.Optional(AddressViewModelSchema),
    adminEmail: t.Optional(t.Union([t.String(), t.Null()])),
    adminName: t.Optional(t.Union([t.String(), t.Null()])),
    appointmentReminders: t.Optional(AppointmentReminderViewModelSchema),
    businessHolidays: t.Optional(t.Union([t.Array(BusinessHolidayViewModelSchema), t.Null()])),
    businessHours: t.Optional(BusinessHoursViewModelSchema),
    companyId: t.Optional(t.Union([t.String(), t.Null()])),
    companyName: t.Optional(t.Union([t.String(), t.Null()])),
    defaults: t.Optional(BusinessDefaultsViewModelSchema),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    friendlyId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    latitude: t.Optional(t.Number({ format: 'double' })),
    logo: t.Optional(t.Union([t.String(), t.Null()])),
    longitude: t.Optional(t.Number({ format: 'double' })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    primaryBusiness: t.Optional(t.Boolean()),
    primaryCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    regionId: t.Optional(t.Union([t.String(), t.Null()])),
    services: t.Optional(t.Union([t.Array(BusinessServiceViewModelSchema), t.Null()])),
    settings: t.Optional(OnlineSettingsViewModelSchema),
    timezoneIana: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneOffset: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    travel: t.Optional(TravelViewModelSchema),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(LocationViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OnlineSettingsUpdateModelSchema = t.Object(
  {
    bookAheadUnit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookAheadValue: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookInAdvance: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookingTimerMins: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    customerBookingsPerDay: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    enableWorldTimezones: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationUpdateModelSchema = t.Object(
  {
    address: t.Optional(AddressUpdateModelSchema),
    adminEmail: t.Optional(t.Union([t.String(), t.Null()])),
    adminName: t.Optional(t.Union([t.String(), t.Null()])),
    appointmentReminders: t.Optional(AppointmentRemindersInputModelSchema),
    businessHours: t.Optional(BusinessHoursUpdateModelSchema),
    defaults: t.Optional(BusinessDefaultsUpdateModelSchema),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    friendlyId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    regionId: t.Optional(t.Union([t.String(), t.Null()])),
    settings: t.Optional(OnlineSettingsUpdateModelSchema),
    timezoneName: t.Optional(t.Union([t.String(), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationsInputModelSchema = t.Object(
  { locations: t.Optional(t.Union([t.Array(LocationInputModelSchema), t.Null()])) },
  { additionalProperties: false },
)

export const MasterEmailTemplateSettingsViewModelSchema = t.Object(
  {
    centerEmailContent: t.Optional(t.Boolean()),
    centerEmailContentPanel: t.Optional(t.Boolean()),
    centerEmailFooter: t.Optional(t.Boolean()),
    contentBackgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
    contentColor: t.Optional(t.Union([t.String(), t.Null()])),
    contentLinkColor: t.Optional(t.Union([t.String(), t.Null()])),
    emailBackgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
    emailColor: t.Optional(t.Union([t.String(), t.Null()])),
    emailLinkColor: t.Optional(t.Union([t.String(), t.Null()])),
    footerFontSize: t.Optional(t.Union([t.String(), t.Null()])),
    footerLogoHeight: t.Optional(t.Union([t.String(), t.Null()])),
    footerLogoPadding: t.Optional(t.Union([t.String(), t.Null()])),
    footerPanelEmailContact: t.Optional(t.Boolean()),
    footerPanelPhoneContact: t.Optional(t.Boolean()),
    footerPanelWebsiteContact: t.Optional(t.Boolean()),
    headerLogoHeight: t.Optional(t.Union([t.String(), t.Null()])),
    headerLogoPadding: t.Optional(t.Union([t.String(), t.Null()])),
    panelBackgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
    panelColor: t.Optional(t.Union([t.String(), t.Null()])),
    panelLinkColor: t.Optional(t.Union([t.String(), t.Null()])),
    privacyPolicyLink: t.Optional(t.Union([t.String(), t.Null()])),
    showContentPanel: t.Optional(t.Boolean()),
    showFooterLogo: t.Optional(t.Boolean()),
    showFooterPanel: t.Optional(t.Boolean()),
    showHeaderLogo: t.Optional(t.Boolean()),
    showHeaderPanel: t.Optional(t.Boolean()),
    version: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MasterTemplateSettingsInputModelSchema = t.Object(
  {
    centerEmailContent: t.Optional(t.Union([t.Boolean(), t.Null()])),
    centerEmailContentPanel: t.Optional(t.Union([t.Boolean(), t.Null()])),
    centerEmailFooter: t.Optional(t.Union([t.Boolean(), t.Null()])),
    contentBackgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
    contentColor: t.Optional(t.Union([t.String(), t.Null()])),
    contentLinkColor: t.Optional(t.Union([t.String(), t.Null()])),
    emailBackgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
    emailColor: t.Optional(t.Union([t.String(), t.Null()])),
    emailLinkColor: t.Optional(t.Union([t.String(), t.Null()])),
    footerFontSize: t.Optional(t.Union([t.String(), t.Null()])),
    footerLogoHeight: t.Optional(t.Union([t.String(), t.Null()])),
    footerLogoPadding: t.Optional(t.Union([t.String(), t.Null()])),
    footerPanelEmailContact: t.Optional(t.Union([t.Boolean(), t.Null()])),
    footerPanelPhoneContact: t.Optional(t.Union([t.Boolean(), t.Null()])),
    footerPanelWebsiteContact: t.Optional(t.Union([t.Boolean(), t.Null()])),
    headerLogoHeight: t.Optional(t.Union([t.String(), t.Null()])),
    headerLogoPadding: t.Optional(t.Union([t.String(), t.Null()])),
    panelBackgroundColor: t.Optional(t.Union([t.String(), t.Null()])),
    panelColor: t.Optional(t.Union([t.String(), t.Null()])),
    panelLinkColor: t.Optional(t.Union([t.String(), t.Null()])),
    privacyPolicyLink: t.Optional(t.Union([t.String(), t.Null()])),
    showContentPanel: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showFooterLogo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showFooterPanel: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showHeaderLogo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showHeaderPanel: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PhoneViewModelSchema = t.Object(
  {
    businessPhone: t.Optional(t.Union([t.String(), t.Null()])),
    businessPhoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    homePhone: t.Optional(t.Union([t.String(), t.Null()])),
    mobilePhone: t.Optional(t.Union([t.String(), t.Null()])),
    phoneType: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RegionInputModelSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const RegionViewModelSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RegionListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(RegionViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RegionUpdateModelSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const RepeatUpdateModelSchema = t.Object(
  {
    frequency: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    monthDay: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    monthType: t.Optional(t.Union([t.String(), t.Null()])),
    weekdays: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceAllocationInputModelSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ResourceAllocationViewModelSchema = t.Object(
  {
    businessId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatViewModelSchema),
    repeats: t.Optional(t.Boolean()),
    resourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startDate: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ResourceAllocationListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ResourceAllocationViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceAllocationUpdateModelSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ResourceAvailabilityViewModelSchema = t.Object(
  {
    businessId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ignoreBusinessHours: t.Optional(t.Boolean()),
    resourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    resourceTzo: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    weekdays: t.Optional(AvailabilityViewModel2Schema),
  },
  { additionalProperties: false },
)

export const ResourceBlockInputModelSchema = t.Object(
  {
    allDay: t.Optional(t.Union([t.Boolean(), t.Null()])),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ResourceBlockViewModelSchema = t.Object(
  {
    businessId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatViewModelSchema),
    repeats: t.Optional(t.Boolean()),
    resourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startDate: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ResourceBlockListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ResourceBlockViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceBlockUpdateModelSchema = t.Object(
  {
    allDay: t.Optional(t.Union([t.Boolean(), t.Null()])),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ResourceOptionsUpdateModelSchema = t.Object(
  {
    bioLink: t.Optional(t.Union([t.String(), t.Null()])),
    bookingNotification: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    calendarAvailability: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar',
        }),
        t.Null(),
      ]),
    ),
    displayColor: t.Optional(t.Union([t.String(), t.Null()])),
    effectiveDate: t.Optional(t.Union([t.Date(), t.Null()])),
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    googleCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    hourly: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    ignoreBusinessHours: t.Optional(t.Union([t.Boolean(), t.Null()])),
    notificationType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: '0 = None, 1=Online Bookings 2=All Bookings.',
        }),
        t.Null(),
      ]),
    ),
    outlookCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    sortKey: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ResourceBulkUpdateModelSchema = t.Object(
  {
    address: t.Optional(AddressUpdateModelSchema),
    availability: t.Optional(AvailabilityInputModelSchema),
    contact: t.Optional(ContactUpdateModelSchema),
    customFields: t.Optional(CustomFieldUpdateModelSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(ResourceOptionsUpdateModelSchema),
    recurringAvailability: t.Optional(t.Union([t.Boolean(), t.Null()])),
    serviceIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceGroupInputModelSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceGroupViewModelSchema = t.Object(
  {
    bookingNotification: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.Date(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceGroupListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ResourceGroupViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceGroupUpdateModelSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceHourViewModelSchema = t.Object(
  {
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ResourceHoursViewModelSchema = t.Object(
  {
    fri: t.Optional(ResourceHourViewModelSchema),
    mon: t.Optional(ResourceHourViewModelSchema),
    sat: t.Optional(ResourceHourViewModelSchema),
    sun: t.Optional(ResourceHourViewModelSchema),
    thu: t.Optional(ResourceHourViewModelSchema),
    tue: t.Optional(ResourceHourViewModelSchema),
    wed: t.Optional(ResourceHourViewModelSchema),
  },
  { additionalProperties: false },
)

export const ResourceImageInputModelSchema = t.Object(
  {
    imageFileData: t.Optional(t.Union([t.String(), t.Null()])),
    imageFileName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceOptionsInputModelSchema = t.Object(
  {
    bioLink: t.Optional(t.Union([t.String(), t.Null()])),
    bookingNotification: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    calendarAvailability: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar',
        }),
        t.Null(),
      ]),
    ),
    displayColor: t.Optional(t.Union([t.String(), t.Null()])),
    effectiveDate: t.Optional(t.Union([t.Date(), t.Null()])),
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    googleCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    hourly: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    ignoreBusinessHours: t.Optional(t.Union([t.Boolean(), t.Null()])),
    notificationType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: '0 = None, 1=Online Bookings 2=All Bookings.',
        }),
        t.Null(),
      ]),
    ),
    outlookCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    sortKey: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Options for the new resource' },
)

export const ResourceInputModelSchema = t.Object(
  {
    address: t.Optional(AddressInputModelSchema),
    availability: t.Optional(AvailabilityInputModelSchema),
    contact: t.Optional(ContactInputModelSchema),
    customFields: t.Optional(CustomFieldInputModelSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(ResourceOptionsInputModelSchema),
    recurringAvailability: t.Optional(t.Union([t.Boolean(), t.Null()])),
    serviceIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceServiceViewModelSchema = t.Object(
  {
    object: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceViewModelSchema = t.Object(
  {
    address: t.Optional(AddressViewModelSchema),
    availability: t.Optional(ResourceHoursViewModelSchema),
    bioLink: t.Optional(t.Union([t.String(), t.Null()])),
    bookingNotification: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    calendarAvailability: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    contact: t.Optional(ContactViewModelSchema),
    customFields: t.Optional(CustomFieldInputModelSchema),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.Date(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    effectiveDate: t.Optional(t.Union([t.Date(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    googleCalendarAuthUrl: t.Optional(t.Union([t.String(), t.Null()])),
    googleCalendarAuthorized: t.Optional(t.Boolean()),
    googleCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    hourly: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    ignoreBusinessHours: t.Optional(t.Boolean()),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(ResourceOptionsInputModelSchema),
    outlookCalendarAuthUrl: t.Optional(t.Union([t.String(), t.Null()])),
    outlookCalendarAuthorized: t.Optional(t.Boolean()),
    outlookCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(PhoneViewModelSchema),
    recurringAvailability: t.Optional(t.Union([t.Boolean(), t.Null()])),
    services: t.Optional(t.Union([t.Array(ResourceServiceViewModelSchema), t.Null()])),
    skypeName: t.Optional(t.Union([t.String(), t.Null()])),
    sortKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    timezoneIana: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneOffset: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ResourceListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ResourceViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceUpdateModelSchema = t.Object(
  {
    address: t.Optional(AddressUpdateModelSchema),
    availability: t.Optional(AvailabilityInputModelSchema),
    contact: t.Optional(ContactUpdateModelSchema),
    customFields: t.Optional(CustomFieldUpdateModelSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(ResourceOptionsUpdateModelSchema),
    recurringAvailability: t.Optional(t.Union([t.Boolean(), t.Null()])),
    serviceIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourcesInputModelSchema = t.Object(
  { resources: t.Optional(t.Union([t.Array(ResourceInputModelSchema), t.Null()])) },
  { additionalProperties: false },
)

export const ResourcesUpdateModelSchema = t.Object(
  { resources: t.Optional(t.Union([t.Array(ResourceBulkUpdateModelSchema), t.Null()])) },
  { additionalProperties: false },
)

export const ScheduleInputModelSchema = t.Object(
  {
    availability: t.Optional(AvailabilityInputModelSchema),
    bookingsPerSlot: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScheduleViewModelSchema = t.Object(
  {
    availability: t.Optional(CalendarHoursViewModelSchema),
    bookingsPerSlot: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    primary: t.Optional(t.Boolean()),
    resourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScheduleListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ScheduleViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScheduleUpdateModelSchema = t.Object(
  {
    availability: t.Optional(AvailabilityInputModelSchema),
    bookingsPerSlot: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceAllocationInputModelSchema = t.Object(
  {
    bookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceAllocationViewModelSchema = t.Object(
  {
    bookingCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatViewModelSchema),
    repeats: t.Optional(t.Boolean()),
    resourceAddress: t.Optional(AddressViewModelSchema),
    resourceDescription: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    resourcePhone: t.Optional(PhoneViewModelSchema),
    serviceDescription: t.Optional(t.Union([t.String(), t.Null()])),
    serviceDuration: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    timezoneName: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneOffset: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceAllocationListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ServiceAllocationViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceAllocationUpdateModelSchema = t.Object(
  {
    bookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceAllocationsInputModelSchema = t.Object(
  {
    serviceAllocations: t.Optional(t.Union([t.Array(ServiceAllocationInputModelSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceAvailabilityViewModelSchema = t.Object(
  {
    ignoreBusinessHours: t.Optional(t.Boolean()),
    serviceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
    weekdays: t.Optional(AvailabilityViewModel2Schema),
  },
  { additionalProperties: false },
)

export const ServiceBlockInputModelSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatInputModelSchema),
    repeats: t.Optional(t.Boolean()),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceBlockViewModelSchema = t.Object(
  {
    deletedStatus: t.Optional(t.Boolean()),
    deletedTime: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatViewModelSchema),
    repeats: t.Optional(t.Boolean()),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceBlockListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ServiceBlockViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceBlockUpdateModelSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    repeat: t.Optional(RepeatUpdateModelSchema),
    repeats: t.Optional(t.Union([t.Boolean(), t.Null()])),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceCalendarInputModelSchema = t.Object(
  {
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceCalendarViewModelSchema = t.Object(
  {
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    calendarName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceFeesInputModelSchema = t.Object(
  {
    cancellationFeeAmount: t.Optional(t.Number({ format: 'double' })),
    cancellationFeeTaxable: t.Optional(t.Boolean()),
    feeAmount: t.Optional(t.Number({ format: 'double' })),
    feeTaxable: t.Optional(t.Boolean()),
    nonRefundable: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ServiceFeesUpdateModelSchema = t.Object(
  {
    cancellationFeeAmount: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    cancellationFeeTaxable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    feeAmount: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    feeTaxable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    nonRefundable: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceGroupInputModelSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceGroupViewModelSchema = t.Object(
  {
    companyId: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    isDeleted: t.Optional(t.Boolean()),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ServiceGroupListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ServiceGroupViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceHourViewModelSchema = t.Object(
  {
    endTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceHoursViewModelSchema = t.Object(
  {
    fri: t.Optional(ServiceHourViewModelSchema),
    mon: t.Optional(ServiceHourViewModelSchema),
    sat: t.Optional(ServiceHourViewModelSchema),
    sun: t.Optional(ServiceHourViewModelSchema),
    thu: t.Optional(ServiceHourViewModelSchema),
    tue: t.Optional(ServiceHourViewModelSchema),
    wed: t.Optional(ServiceHourViewModelSchema),
  },
  { additionalProperties: false },
)

export const ServiceImageInputModelSchema = t.Object(
  {
    imageFileData: t.Optional(t.Union([t.String(), t.Null()])),
    imageFileName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceOptionsInputModelSchema = t.Object(
  {
    consumerPadding: t.Optional(t.Union([t.Boolean(), t.Null()])),
    defaultService: t.Optional(t.Union([t.Boolean(), t.Null()])),
    durationInterval: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    durationMax: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    durationMin: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    durationSelect: t.Optional(t.Union([t.Boolean(), t.Null()])),
    padding: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceSettingsInputModelSchema = t.Object(
  {
    bookAheadUnit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookAheadValue: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookInAdvance: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceInputModelSchema = t.Object(
  {
    availability: t.Optional(AvailabilityInputModelSchema),
    bookingInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customFields: t.Optional(CustomFieldInputModelSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    fees: t.Optional(ServiceFeesInputModelSchema),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    maxCapacity: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxGroupSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediaPageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(ServiceOptionsInputModelSchema),
    public: t.Optional(t.Boolean()),
    serviceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    settings: t.Optional(ServiceSettingsInputModelSchema),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceViewModelSchema = t.Object(
  {
    availability: t.Optional(ServiceHoursViewModelSchema),
    bookAheadUnit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookAheadValue: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookInAdvance: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookingInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    calendarResourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    cancellationFeeAmount: t.Optional(t.Number({ format: 'double' })),
    cancellationFeeTaxable: t.Optional(t.Boolean()),
    companyId: t.Optional(t.Union([t.String(), t.Null()])),
    consumerPadding: t.Optional(t.Boolean()),
    customFields: t.Optional(CustomFieldInputModelSchema),
    dailyBookingLimitCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    dailyBookingLimitMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultService: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    durationInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    durationMax: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    durationMin: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    durationSelect: t.Optional(t.Boolean()),
    feeAmount: t.Optional(t.Number({ format: 'double' })),
    feeTaxable: t.Optional(t.Boolean()),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    maxBookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxCapacity: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxGroupSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxResourceBookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediaPageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nonRefundable: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    padding: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    roundRobin: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceGroupId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    serviceGroupName: t.Optional(t.Union([t.String(), t.Null()])),
    showOnline: t.Optional(t.Boolean()),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ServiceViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ServiceOptionsUpdateModelSchema = t.Object(
  {
    consumerPadding: t.Optional(t.Union([t.Boolean(), t.Null()])),
    defaultService: t.Optional(t.Union([t.Boolean(), t.Null()])),
    durationInterval: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    durationMax: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    durationMin: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    durationSelect: t.Optional(t.Union([t.Boolean(), t.Null()])),
    padding: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceSettingsUpdateModelSchema = t.Object(
  {
    bookAheadUnit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookAheadValue: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookInAdvance: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceUpdateModelSchema = t.Object(
  {
    availability: t.Optional(AvailabilityInputModelSchema),
    bookingInterval: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookingLimit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    customFields: t.Optional(CustomFieldUpdateModelSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    fees: t.Optional(ServiceFeesUpdateModelSchema),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    maxCapacity: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    maxGroupSize: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mediaPageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(ServiceOptionsUpdateModelSchema),
    public: t.Optional(t.Union([t.Boolean(), t.Null()])),
    serviceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    settings: t.Optional(ServiceSettingsUpdateModelSchema),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SystemTimezoneViewModelSchema = t.Object(
  {
    baseUtcOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    daylightName: t.Optional(t.Union([t.String(), t.Null()])),
    displayName: t.Optional(t.Union([t.String(), t.Null()])),
    standardName: t.Optional(t.Union([t.String(), t.Null()])),
    supportsDaylightSavingTime: t.Optional(t.Boolean()),
    timezoneIana: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TimezonesViewModelSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    region: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneIanna: t.Optional(t.Union([t.String(), t.Null()])),
    tzOffset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const TimezoneViewModelSchema = t.Object(
  {
    object: t.Optional(t.Union([t.String(), t.Null()])),
    regions: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    timezones: t.Optional(t.Union([t.Array(TimezonesViewModelSchema), t.Null()])),
  },
  { additionalProperties: false },
)
