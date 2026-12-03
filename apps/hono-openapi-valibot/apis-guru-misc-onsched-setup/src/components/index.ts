import * as v from 'valibot'

export const AddressInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressLine1: v.nullable(v.string()),
      addressLine2: v.nullable(v.string()),
      city: v.nullable(v.string()),
      country: v.nullable(v.string()),
      postalCode: v.nullable(v.string()),
      state: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AddressInputModel' }),
)

export type AddressInputModel = v.InferOutput<typeof AddressInputModelSchema>

export const AddressUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressLine1: v.nullable(v.string()),
      addressLine2: v.nullable(v.string()),
      city: v.nullable(v.string()),
      country: v.nullable(v.string()),
      postalCode: v.nullable(v.string()),
      state: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AddressUpdateModel' }),
)

export type AddressUpdateModel = v.InferOutput<typeof AddressUpdateModelSchema>

export const AddressViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressLine1: v.nullable(v.string()),
      addressLine2: v.nullable(v.string()),
      city: v.nullable(v.string()),
      country: v.nullable(v.string()),
      postalCode: v.nullable(v.string()),
      state: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AddressViewModel' }),
)

export type AddressViewModel = v.InferOutput<typeof AddressViewModelSchema>

export const AppointmentAuditViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppointmentAuditViewModel' }),
)

export type AppointmentAuditViewModel = v.InferOutput<typeof AppointmentAuditViewModelSchema>

export const AppointmentCustomerViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({ appointmentId: v.nullable(v.string()), customerId: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'AppointmentCustomerViewModel' }),
)

export type AppointmentCustomerViewModel = v.InferOutput<typeof AppointmentCustomerViewModelSchema>

export const CustomFieldViewModelSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()), value: v.nullable(v.string()) })),
  v.metadata({ ref: 'CustomFieldViewModel' }),
)

export type CustomFieldViewModel = v.InferOutput<typeof CustomFieldViewModelSchema>

export const AppointmentResourceViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      appointmentId: v.nullable(v.string()),
      resourceEmail: v.nullable(v.string()),
      resourceGroupId: v.nullable(v.string()),
      resourceId: v.nullable(v.string()),
      resourceImageUrl: v.nullable(v.string()),
      resourceName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AppointmentResourceViewModel' }),
)

export type AppointmentResourceViewModel = v.InferOutput<typeof AppointmentResourceViewModelSchema>

export const AppointmentViewModelSchema = v.pipe(
  v.partial(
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
      paymentStatus: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'AppointmentViewModel' }),
)

export type AppointmentViewModel = v.InferOutput<typeof AppointmentViewModelSchema>

export const AppointmentListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(AppointmentViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AppointmentListViewModel' }),
)

export type AppointmentListViewModel = v.InferOutput<typeof AppointmentListViewModelSchema>

export const AppointmentReminderViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppointmentReminderViewModel' }),
)

export type AppointmentReminderViewModel = v.InferOutput<typeof AppointmentReminderViewModelSchema>

export const AppointmentRemindersInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      emailFirstReminder: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      emailFirstReminderInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      emailSecondReminder: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      emailSecondReminderInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      smsFirstReminder: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      smsFirstReminderInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      smsSecondReminder: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      smsSecondReminderInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'AppointmentRemindersInputModel' }),
)

export type AppointmentRemindersInputModel = v.InferOutput<
  typeof AppointmentRemindersInputModelSchema
>

export const AuthorizedCompanyViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AuthorizedCompanyViewModel' }),
)

export type AuthorizedCompanyViewModel = v.InferOutput<typeof AuthorizedCompanyViewModelSchema>

export const AuthorizedCompanyListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(AuthorizedCompanyViewModelSchema)),
      email: v.nullable(v.string()),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AuthorizedCompanyListViewModel' }),
)

export type AuthorizedCompanyListViewModel = v.InferOutput<
  typeof AuthorizedCompanyListViewModelSchema
>

export const WeekDayInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'WeekDayInputModel' }),
)

export type WeekDayInputModel = v.InferOutput<typeof WeekDayInputModelSchema>

export const AvailabilityInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: WeekDayInputModelSchema,
      mon: WeekDayInputModelSchema,
      sat: WeekDayInputModelSchema,
      sun: WeekDayInputModelSchema,
      thu: WeekDayInputModelSchema,
      tue: WeekDayInputModelSchema,
      wed: WeekDayInputModelSchema,
    }),
  ),
  v.metadata({ ref: 'AvailabilityInputModel' }),
)

export type AvailabilityInputModel = v.InferOutput<typeof AvailabilityInputModelSchema>

export const WeekDayViewModel2Schema = v.pipe(
  v.partial(
    v.strictObject({
      displayEndTime: v.nullable(v.string()),
      displayStartTime: v.nullable(v.string()),
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'WeekDayViewModel2' }),
)

export type WeekDayViewModel2 = v.InferOutput<typeof WeekDayViewModel2Schema>

export const AvailabilityViewModel2Schema = v.pipe(
  v.partial(
    v.strictObject({
      fri: WeekDayViewModel2Schema,
      mon: WeekDayViewModel2Schema,
      sat: WeekDayViewModel2Schema,
      sun: WeekDayViewModel2Schema,
      thu: WeekDayViewModel2Schema,
      tue: WeekDayViewModel2Schema,
      wed: WeekDayViewModel2Schema,
    }),
  ),
  v.metadata({ ref: 'AvailabilityViewModel2' }),
)

export type AvailabilityViewModel2 = v.InferOutput<typeof AvailabilityViewModel2Schema>

export const BusinessDefaultsInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      autoUpdateCustomer: v.nullable(v.boolean()),
      businessNotification: v.nullable(v.boolean()),
      customerCity: v.nullable(v.boolean()),
      customerState: v.nullable(v.boolean()),
      emailInfo: v.nullable(v.boolean()),
      enableUtcTimezone: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'BusinessDefaultsInputModel' }),
)

export type BusinessDefaultsInputModel = v.InferOutput<typeof BusinessDefaultsInputModelSchema>

export const BusinessDefaultsUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      autoUpdateCustomer: v.nullable(v.boolean()),
      businessNotification: v.nullable(v.boolean()),
      customerCity: v.nullable(v.boolean()),
      customerState: v.nullable(v.boolean()),
      emailInfo: v.nullable(v.boolean()),
      enableUtcTimezone: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'BusinessDefaultsUpdateModel' }),
)

export type BusinessDefaultsUpdateModel = v.InferOutput<typeof BusinessDefaultsUpdateModelSchema>

export const BusinessDefaultsViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      autoUpdateCustomer: v.nullable(v.boolean()),
      businessNotification: v.nullable(v.boolean()),
      customerCity: v.nullable(v.boolean()),
      customerState: v.nullable(v.boolean()),
      emailInfo: v.nullable(v.boolean()),
      enableUtcTimezone: v.nullable(v.boolean()),
      object: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessDefaultsViewModel' }),
)

export type BusinessDefaultsViewModel = v.InferOutput<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BusinessHolidayViewModel' }),
)

export type BusinessHolidayViewModel = v.InferOutput<typeof BusinessHolidayViewModelSchema>

export const BusinessHourInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endTime: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
        ),
      ),
      is24Hours: v.pipe(
        v.boolean(),
        v.description(
          'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
        ),
      ),
      isOpen: v.pipe(
        v.boolean(),
        v.description(
          'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
        ),
      ),
      startTime: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BusinessHourInputModel' }),
)

export type BusinessHourInputModel = v.InferOutput<typeof BusinessHourInputModelSchema>

export const BusinessHourViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      is24Hours: v.boolean(),
      isOpen: v.boolean(),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'BusinessHourViewModel' }),
)

export type BusinessHourViewModel = v.InferOutput<typeof BusinessHourViewModelSchema>

export const BusinessHoursInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: BusinessHourInputModelSchema,
      mon: BusinessHourInputModelSchema,
      sat: BusinessHourInputModelSchema,
      sun: BusinessHourInputModelSchema,
      thu: BusinessHourInputModelSchema,
      tue: BusinessHourInputModelSchema,
      wed: BusinessHourInputModelSchema,
    }),
  ),
  v.metadata({ ref: 'BusinessHoursInputModel' }),
)

export type BusinessHoursInputModel = v.InferOutput<typeof BusinessHoursInputModelSchema>

export const BusinessHoursUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: BusinessHourInputModelSchema,
      mon: BusinessHourInputModelSchema,
      sat: BusinessHourInputModelSchema,
      sun: BusinessHourInputModelSchema,
      thu: BusinessHourInputModelSchema,
      tue: BusinessHourInputModelSchema,
      wed: BusinessHourInputModelSchema,
    }),
  ),
  v.metadata({ ref: 'BusinessHoursUpdateModel' }),
)

export type BusinessHoursUpdateModel = v.InferOutput<typeof BusinessHoursUpdateModelSchema>

export const BusinessHoursViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: BusinessHourViewModelSchema,
      mon: BusinessHourViewModelSchema,
      sat: BusinessHourViewModelSchema,
      sun: BusinessHourViewModelSchema,
      thu: BusinessHourViewModelSchema,
      tue: BusinessHourViewModelSchema,
      wed: BusinessHourViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'BusinessHoursViewModel' }),
)

export type BusinessHoursViewModel = v.InferOutput<typeof BusinessHoursViewModelSchema>

export const BusinessPermissionViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      access: v.nullable(v.string()),
      function: v.nullable(v.string()),
      object: v.nullable(v.string()),
      role: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessPermissionViewModel' }),
)

export type BusinessPermissionViewModel = v.InferOutput<typeof BusinessPermissionViewModelSchema>

export const BusinessPermissionListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(BusinessPermissionViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessPermissionListViewModel' }),
)

export type BusinessPermissionListViewModel = v.InferOutput<
  typeof BusinessPermissionListViewModelSchema
>

export const BusinessServiceViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      object: v.nullable(v.string()),
      serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      serviceName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessServiceViewModel' }),
)

export type BusinessServiceViewModel = v.InferOutput<typeof BusinessServiceViewModelSchema>

export const BusinessServiceListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(BusinessServiceViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessServiceListViewModel' }),
)

export type BusinessServiceListViewModel = v.InferOutput<typeof BusinessServiceListViewModelSchema>

export const BusinessUserInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      resourceId: v.nullable(v.string()),
      role: v.nullable(v.string()),
      sendRegistrationInvite: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'BusinessUserInputModel' }),
)

export type BusinessUserInputModel = v.InferOutput<typeof BusinessUserInputModelSchema>

export const BusinessUserPermissionViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      access: v.nullable(v.string()),
      function: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessUserPermissionViewModel' }),
)

export type BusinessUserPermissionViewModel = v.InferOutput<
  typeof BusinessUserPermissionViewModelSchema
>

export const BusinessUserViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      businessName: v.nullable(v.string()),
      email: v.nullable(v.string()),
      id: v.nullable(v.string()),
      identityAccount: v.boolean(),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
      permissions: v.nullable(v.array(BusinessUserPermissionViewModelSchema)),
      resourceId: v.nullable(v.string()),
      resourceName: v.nullable(v.string()),
      role: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessUserViewModel' }),
)

export type BusinessUserViewModel = v.InferOutput<typeof BusinessUserViewModelSchema>

export const BusinessUserListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(BusinessUserViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BusinessUserListViewModel' }),
)

export type BusinessUserListViewModel = v.InferOutput<typeof BusinessUserListViewModelSchema>

export const BusinessUserUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.nullable(v.string()),
      name: v.nullable(v.string()),
      resourceId: v.nullable(v.string()),
      role: v.nullable(v.string()),
      sendRegistrationInvite: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'BusinessUserUpdateModel' }),
)

export type BusinessUserUpdateModel = v.InferOutput<typeof BusinessUserUpdateModelSchema>

export const CalendarAuthViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      calendarAuthUrl: v.nullable(v.string()),
      calendarId: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CalendarAuthViewModel' }),
)

export type CalendarAuthViewModel = v.InferOutput<typeof CalendarAuthViewModelSchema>

export const RepeatInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      frequency: v.nullable(v.string()),
      interval: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      monthDay: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      monthType: v.nullable(v.string()),
      weekdays: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RepeatInputModel' }),
)

export type RepeatInputModel = v.InferOutput<typeof RepeatInputModelSchema>

export const CalendarBlockInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'CalendarBlockInputModel' }),
)

export type CalendarBlockInputModel = v.InferOutput<typeof CalendarBlockInputModelSchema>

export const RepeatViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      frequency: v.nullable(v.string()),
      interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      monthDay: v.nullable(v.string()),
      monthType: v.nullable(v.string()),
      weekdays: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RepeatViewModel' }),
)

export type RepeatViewModel = v.InferOutput<typeof RepeatViewModelSchema>

export const CalendarBlockViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      calendarId: v.nullable(v.string()),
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
      startDate: v.nullable(v.string()),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CalendarBlockViewModel' }),
)

export type CalendarBlockViewModel = v.InferOutput<typeof CalendarBlockViewModelSchema>

export const CalendarBlockListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(CalendarBlockViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CalendarBlockListViewModel' }),
)

export type CalendarBlockListViewModel = v.InferOutput<typeof CalendarBlockListViewModelSchema>

export const CalendarBlockUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'CalendarBlockUpdateModel' }),
)

export type CalendarBlockUpdateModel = v.InferOutput<typeof CalendarBlockUpdateModelSchema>

export const CalendarHourViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CalendarHourViewModel' }),
)

export type CalendarHourViewModel = v.InferOutput<typeof CalendarHourViewModelSchema>

export const CalendarHoursViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: CalendarHourViewModelSchema,
      mon: CalendarHourViewModelSchema,
      sat: CalendarHourViewModelSchema,
      sun: CalendarHourViewModelSchema,
      thu: CalendarHourViewModelSchema,
      tue: CalendarHourViewModelSchema,
      wed: CalendarHourViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'CalendarHoursViewModel' }),
)

export type CalendarHoursViewModel = v.InferOutput<typeof CalendarHoursViewModelSchema>

export const CompanyDomainInputModelSchema = v.pipe(
  v.partial(v.strictObject({ domain: v.nullable(v.string()) })),
  v.metadata({ ref: 'CompanyDomainInputModel' }),
)

export type CompanyDomainInputModel = v.InferOutput<typeof CompanyDomainInputModelSchema>

export const CompanyDomainViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      domain: v.nullable(v.string()),
      id: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompanyDomainViewModel' }),
)

export type CompanyDomainViewModel = v.InferOutput<typeof CompanyDomainViewModelSchema>

export const CompanyDomainListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      data: v.nullable(v.array(CompanyDomainViewModelSchema)),
      object: v.nullable(v.string()),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompanyDomainListViewModel' }),
)

export type CompanyDomainListViewModel = v.InferOutput<typeof CompanyDomainListViewModelSchema>

export const CompanyDomainUpdateModelSchema = v.pipe(
  v.partial(v.strictObject({ domain: v.nullable(v.string()) })),
  v.metadata({ ref: 'CompanyDomainUpdateModel' }),
)

export type CompanyDomainUpdateModel = v.InferOutput<typeof CompanyDomainUpdateModelSchema>

export const CompanyInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressLine1: v.nullable(v.string()),
      addressLine2: v.nullable(v.string()),
      bookingWebhookUrl: v.nullable(v.string()),
      city: v.nullable(v.string()),
      country: v.nullable(v.string()),
      customerWebhookUrl: v.nullable(v.string()),
      disableEmailAndSmsNotifications: v.nullable(v.boolean()),
      email: v.nullable(v.string()),
      fax: v.nullable(v.string()),
      name: v.nullable(v.string()),
      notificationFromEmailAddress: v.nullable(v.string()),
      notificationFromName: v.nullable(v.string()),
      phone: v.nullable(v.string()),
      postalCode: v.nullable(v.string()),
      registrationEmail: v.nullable(v.string()),
      reminderWebhookUrl: v.nullable(v.string()),
      resourceWebhookUrl: v.nullable(v.string()),
      state: v.nullable(v.string()),
      timezoneName: v.nullable(v.string()),
      webhookSignatureHash: v.nullable(v.string()),
      website: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompanyInputModel' }),
)

export type CompanyInputModel = v.InferOutput<typeof CompanyInputModelSchema>

export const CompanyUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressLine1: v.nullable(v.string()),
      addressLine2: v.nullable(v.string()),
      bookingWebhookUrl: v.nullable(v.string()),
      city: v.nullable(v.string()),
      country: v.nullable(v.string()),
      customerWebhookUrl: v.nullable(v.string()),
      disableEmailAndSmsNotifications: v.nullable(v.boolean()),
      email: v.nullable(v.string()),
      fax: v.nullable(v.string()),
      name: v.nullable(v.string()),
      notificationFromEmailAddress: v.nullable(v.string()),
      notificationFromName: v.nullable(v.string()),
      phone: v.nullable(v.string()),
      postalCode: v.nullable(v.string()),
      registrationEmail: v.nullable(v.string()),
      reminderWebhookUrl: v.nullable(v.string()),
      resourceWebhookUrl: v.nullable(v.string()),
      state: v.nullable(v.string()),
      timezoneName: v.nullable(v.string()),
      webhookSignatureHash: v.nullable(v.string()),
      website: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompanyUpdateModel' }),
)

export type CompanyUpdateModel = v.InferOutput<typeof CompanyUpdateModelSchema>

export const CompanyViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressLine1: v.nullable(v.string()),
      addressLine2: v.nullable(v.string()),
      bookingWebhookUrl: v.nullable(v.string()),
      city: v.nullable(v.string()),
      clientId: v.nullable(v.string()),
      clientSecret: v.nullable(v.string()),
      country: v.nullable(v.string()),
      customerWebhookUrl: v.nullable(v.string()),
      deletedStatus: v.boolean(),
      deletedTime: v.nullable(v.string()),
      disableEmailAndSmsNotifications: v.boolean(),
      email: v.nullable(v.string()),
      fax: v.nullable(v.string()),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      notificationFromEmailAddress: v.nullable(v.string()),
      notificationFromName: v.nullable(v.string()),
      object: v.nullable(v.string()),
      phone: v.nullable(v.string()),
      postalCode: v.nullable(v.string()),
      registrationDate: v.nullable(v.string()),
      registrationEmail: v.nullable(v.string()),
      reminderWebhookUrl: v.nullable(v.string()),
      resourceWebhookUrl: v.nullable(v.string()),
      state: v.nullable(v.string()),
      timezoneId: v.nullable(v.string()),
      timezoneName: v.nullable(v.string()),
      webhookSignatureHash: v.nullable(v.string()),
      website: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompanyViewModel' }),
)

export type CompanyViewModel = v.InferOutput<typeof CompanyViewModelSchema>

export const ContactInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessPhone: v.nullable(v.string()),
      businessPhoneExt: v.nullable(v.string()),
      conferenceInfo: v.nullable(v.string()),
      homePhone: v.nullable(v.string()),
      mobilePhone: v.nullable(v.string()),
      preferredPhoneType: v.nullable(v.string()),
      skypeUsername: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ContactInputModel' }),
)

export type ContactInputModel = v.InferOutput<typeof ContactInputModelSchema>

export const ContactUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessPhone: v.nullable(v.string()),
      businessPhoneExt: v.nullable(v.string()),
      conferenceInfo: v.nullable(v.string()),
      homePhone: v.nullable(v.string()),
      mobilePhone: v.nullable(v.string()),
      preferredPhoneType: v.nullable(v.string()),
      skypeUsername: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ContactUpdateModel' }),
)

export type ContactUpdateModel = v.InferOutput<typeof ContactUpdateModelSchema>

export const ContactViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessPhone: v.nullable(v.string()),
      businessPhoneExt: v.nullable(v.string()),
      conferenceInfo: v.nullable(v.string()),
      homePhone: v.nullable(v.string()),
      mobilePhone: v.nullable(v.string()),
      phoneType: v.nullable(v.string()),
      skypeUsername: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ContactViewModel' }),
)

export type ContactViewModel = v.InferOutput<typeof ContactViewModelSchema>

export const ContentResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.nullable(v.string()),
      contentType: v.nullable(v.string()),
      statusCode: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ContentResult' }),
)

export type ContentResult = v.InferOutput<typeof ContentResultSchema>

export const CustomFieldInputModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CustomFieldInputModel' }),
)

export type CustomFieldInputModel = v.InferOutput<typeof CustomFieldInputModelSchema>

export const CustomFieldUpdateModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CustomFieldUpdateModel' }),
)

export type CustomFieldUpdateModel = v.InferOutput<typeof CustomFieldUpdateModelSchema>

export const CustomerViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CustomerViewModel' }),
)

export type CustomerViewModel = v.InferOutput<typeof CustomerViewModelSchema>

export const CustomerListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(CustomerViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CustomerListViewModel' }),
)

export type CustomerListViewModel = v.InferOutput<typeof CustomerListViewModelSchema>

export const CustomerPrivacyViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      appointments: v.nullable(v.array(AppointmentViewModelSchema)),
      customer: CustomerViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'CustomerPrivacyViewModel' }),
)

export type CustomerPrivacyViewModel = v.InferOutput<typeof CustomerPrivacyViewModelSchema>

export const EmailTemplateInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      templateContent: v.nullable(v.string()),
      templateName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EmailTemplateInputModel' }),
)

export type EmailTemplateInputModel = v.InferOutput<typeof EmailTemplateInputModelSchema>

export const EmailTemplateViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      customized: v.boolean(),
      description: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
      scope: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EmailTemplateViewModel' }),
)

export type EmailTemplateViewModel = v.InferOutput<typeof EmailTemplateViewModelSchema>

export const EmailTemplateListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      data: v.nullable(v.array(EmailTemplateViewModelSchema)),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EmailTemplateListViewModel' }),
)

export type EmailTemplateListViewModel = v.InferOutput<typeof EmailTemplateListViewModelSchema>

export const GoogleServiceAccountCredsSchema = v.pipe(
  v.partial(
    v.strictObject({
      auth_provider_x509_cert_url: v.nullable(v.string()),
      auth_uri: v.nullable(v.string()),
      client_email: v.nullable(v.string()),
      client_id: v.nullable(v.string()),
      client_x509_cert_url: v.nullable(v.string()),
      private_key: v.nullable(v.string()),
      private_key_id: v.nullable(v.string()),
      project_id: v.nullable(v.string()),
      token_uri: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'GoogleServiceAccountCreds' }),
)

export type GoogleServiceAccountCreds = v.InferOutput<typeof GoogleServiceAccountCredsSchema>

export const OnlineSettingsInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookAheadUnit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookAheadValue: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookInAdvance: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookingTimerMins: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      customerBookingsPerDay: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      enableWorldTimezones: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'OnlineSettingsInputModel' }),
)

export type OnlineSettingsInputModel = v.InferOutput<typeof OnlineSettingsInputModelSchema>

export const LocationInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: AddressInputModelSchema,
      adminEmail: v.pipe(v.nullable(v.string()), v.description('Field is required.')),
      adminName: v.pipe(
        v.nullable(v.string()),
        v.description('This field is no longer required and has been deprecated.'),
      ),
      appointmentReminders: AppointmentRemindersInputModelSchema,
      businessHours: BusinessHoursInputModelSchema,
      defaults: BusinessDefaultsInputModelSchema,
      email: v.nullable(v.string()),
      fax: v.nullable(v.string()),
      friendlyId: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
        ),
      ),
      name: v.nullable(v.string()),
      phone: v.pipe(
        v.nullable(v.string()),
        v.description(
          'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
        ),
      ),
      regionId: v.nullable(v.string()),
      settings: OnlineSettingsInputModelSchema,
      timezoneName: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
        ),
      ),
      website: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LocationInputModel' }),
)

export type LocationInputModel = v.InferOutput<typeof LocationInputModelSchema>

export const OnlineSettingsViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availabilityForm: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookAheadUnit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookAheadValue: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookInAdvance: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'OnlineSettingsViewModel' }),
)

export type OnlineSettingsViewModel = v.InferOutput<typeof OnlineSettingsViewModelSchema>

export const TravelViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      distance: v.nullable(v.string()),
      proximity: v.nullable(v.string()),
      startAddress: v.nullable(v.string()),
      startLat: v.nullable(v.string()),
      startLon: v.nullable(v.string()),
      units: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TravelViewModel' }),
)

export type TravelViewModel = v.InferOutput<typeof TravelViewModelSchema>

export const LocationViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LocationViewModel' }),
)

export type LocationViewModel = v.InferOutput<typeof LocationViewModelSchema>

export const LocationListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(LocationViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LocationListViewModel' }),
)

export type LocationListViewModel = v.InferOutput<typeof LocationListViewModelSchema>

export const OnlineSettingsUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookAheadUnit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookAheadValue: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookInAdvance: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookingTimerMins: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      customerBookingsPerDay: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      enableWorldTimezones: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'OnlineSettingsUpdateModel' }),
)

export type OnlineSettingsUpdateModel = v.InferOutput<typeof OnlineSettingsUpdateModelSchema>

export const LocationUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: AddressUpdateModelSchema,
      adminEmail: v.nullable(v.string()),
      adminName: v.nullable(v.string()),
      appointmentReminders: AppointmentRemindersInputModelSchema,
      businessHours: BusinessHoursUpdateModelSchema,
      defaults: BusinessDefaultsUpdateModelSchema,
      email: v.nullable(v.string()),
      fax: v.nullable(v.string()),
      friendlyId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      phone: v.nullable(v.string()),
      regionId: v.nullable(v.string()),
      settings: OnlineSettingsUpdateModelSchema,
      timezoneName: v.nullable(v.string()),
      website: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LocationUpdateModel' }),
)

export type LocationUpdateModel = v.InferOutput<typeof LocationUpdateModelSchema>

export const LocationsInputModelSchema = v.pipe(
  v.partial(v.strictObject({ locations: v.nullable(v.array(LocationInputModelSchema)) })),
  v.metadata({ ref: 'LocationsInputModel' }),
)

export type LocationsInputModel = v.InferOutput<typeof LocationsInputModelSchema>

export const MasterEmailTemplateSettingsViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      centerEmailContent: v.boolean(),
      centerEmailContentPanel: v.boolean(),
      centerEmailFooter: v.boolean(),
      contentBackgroundColor: v.nullable(v.string()),
      contentColor: v.nullable(v.string()),
      contentLinkColor: v.nullable(v.string()),
      emailBackgroundColor: v.nullable(v.string()),
      emailColor: v.nullable(v.string()),
      emailLinkColor: v.nullable(v.string()),
      footerFontSize: v.nullable(v.string()),
      footerLogoHeight: v.nullable(v.string()),
      footerLogoPadding: v.nullable(v.string()),
      footerPanelEmailContact: v.boolean(),
      footerPanelPhoneContact: v.boolean(),
      footerPanelWebsiteContact: v.boolean(),
      headerLogoHeight: v.nullable(v.string()),
      headerLogoPadding: v.nullable(v.string()),
      panelBackgroundColor: v.nullable(v.string()),
      panelColor: v.nullable(v.string()),
      panelLinkColor: v.nullable(v.string()),
      privacyPolicyLink: v.nullable(v.string()),
      showContentPanel: v.boolean(),
      showFooterLogo: v.boolean(),
      showFooterPanel: v.boolean(),
      showHeaderLogo: v.boolean(),
      showHeaderPanel: v.boolean(),
      version: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MasterEmailTemplateSettingsViewModel' }),
)

export type MasterEmailTemplateSettingsViewModel = v.InferOutput<
  typeof MasterEmailTemplateSettingsViewModelSchema
>

export const MasterTemplateSettingsInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      centerEmailContent: v.nullable(v.boolean()),
      centerEmailContentPanel: v.nullable(v.boolean()),
      centerEmailFooter: v.nullable(v.boolean()),
      contentBackgroundColor: v.nullable(v.string()),
      contentColor: v.nullable(v.string()),
      contentLinkColor: v.nullable(v.string()),
      emailBackgroundColor: v.nullable(v.string()),
      emailColor: v.nullable(v.string()),
      emailLinkColor: v.nullable(v.string()),
      footerFontSize: v.nullable(v.string()),
      footerLogoHeight: v.nullable(v.string()),
      footerLogoPadding: v.nullable(v.string()),
      footerPanelEmailContact: v.nullable(v.boolean()),
      footerPanelPhoneContact: v.nullable(v.boolean()),
      footerPanelWebsiteContact: v.nullable(v.boolean()),
      headerLogoHeight: v.nullable(v.string()),
      headerLogoPadding: v.nullable(v.string()),
      panelBackgroundColor: v.nullable(v.string()),
      panelColor: v.nullable(v.string()),
      panelLinkColor: v.nullable(v.string()),
      privacyPolicyLink: v.nullable(v.string()),
      showContentPanel: v.nullable(v.boolean()),
      showFooterLogo: v.nullable(v.boolean()),
      showFooterPanel: v.nullable(v.boolean()),
      showHeaderLogo: v.nullable(v.boolean()),
      showHeaderPanel: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'MasterTemplateSettingsInputModel' }),
)

export type MasterTemplateSettingsInputModel = v.InferOutput<
  typeof MasterTemplateSettingsInputModelSchema
>

export const PhoneViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessPhone: v.nullable(v.string()),
      businessPhoneExt: v.nullable(v.string()),
      homePhone: v.nullable(v.string()),
      mobilePhone: v.nullable(v.string()),
      phoneType: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PhoneViewModel' }),
)

export type PhoneViewModel = v.InferOutput<typeof PhoneViewModelSchema>

export const RegionInputModelSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.metadata({ ref: 'RegionInputModel' }),
)

export type RegionInputModel = v.InferOutput<typeof RegionInputModelSchema>

export const RegionViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RegionViewModel' }),
)

export type RegionViewModel = v.InferOutput<typeof RegionViewModelSchema>

export const RegionListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(RegionViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RegionListViewModel' }),
)

export type RegionListViewModel = v.InferOutput<typeof RegionListViewModelSchema>

export const RegionUpdateModelSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.metadata({ ref: 'RegionUpdateModel' }),
)

export type RegionUpdateModel = v.InferOutput<typeof RegionUpdateModelSchema>

export const RepeatUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      frequency: v.nullable(v.string()),
      interval: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      monthDay: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      monthType: v.nullable(v.string()),
      weekdays: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RepeatUpdateModel' }),
)

export type RepeatUpdateModel = v.InferOutput<typeof RepeatUpdateModelSchema>

export const ResourceAllocationInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceAllocationInputModel' }),
)

export type ResourceAllocationInputModel = v.InferOutput<typeof ResourceAllocationInputModelSchema>

export const ResourceAllocationViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      deletedStatus: v.boolean(),
      deletedTime: v.nullable(v.string()),
      endDate: v.nullable(v.string()),
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      object: v.nullable(v.string()),
      reason: v.nullable(v.string()),
      repeat: RepeatViewModelSchema,
      repeats: v.boolean(),
      resourceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startDate: v.nullable(v.string()),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ResourceAllocationViewModel' }),
)

export type ResourceAllocationViewModel = v.InferOutput<typeof ResourceAllocationViewModelSchema>

export const ResourceAllocationListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ResourceAllocationViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceAllocationListViewModel' }),
)

export type ResourceAllocationListViewModel = v.InferOutput<
  typeof ResourceAllocationListViewModelSchema
>

export const ResourceAllocationUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceAllocationUpdateModel' }),
)

export type ResourceAllocationUpdateModel = v.InferOutput<
  typeof ResourceAllocationUpdateModelSchema
>

export const ResourceAvailabilityViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ignoreBusinessHours: v.boolean(),
      resourceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      resourceName: v.nullable(v.string()),
      resourceTzo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      weekdays: AvailabilityViewModel2Schema,
    }),
  ),
  v.metadata({ ref: 'ResourceAvailabilityViewModel' }),
)

export type ResourceAvailabilityViewModel = v.InferOutput<
  typeof ResourceAvailabilityViewModelSchema
>

export const ResourceBlockInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      allDay: v.nullable(v.boolean()),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceBlockInputModel' }),
)

export type ResourceBlockInputModel = v.InferOutput<typeof ResourceBlockInputModelSchema>

export const ResourceBlockViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      deletedStatus: v.boolean(),
      deletedTime: v.nullable(v.string()),
      endDate: v.nullable(v.string()),
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      object: v.nullable(v.string()),
      reason: v.nullable(v.string()),
      repeat: RepeatViewModelSchema,
      repeats: v.boolean(),
      resourceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startDate: v.nullable(v.string()),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ResourceBlockViewModel' }),
)

export type ResourceBlockViewModel = v.InferOutput<typeof ResourceBlockViewModelSchema>

export const ResourceBlockListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ResourceBlockViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceBlockListViewModel' }),
)

export type ResourceBlockListViewModel = v.InferOutput<typeof ResourceBlockListViewModelSchema>

export const ResourceBlockUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      allDay: v.nullable(v.boolean()),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceBlockUpdateModel' }),
)

export type ResourceBlockUpdateModel = v.InferOutput<typeof ResourceBlockUpdateModelSchema>

export const ResourceOptionsUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bioLink: v.nullable(v.string()),
      bookingNotification: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      calendarAvailability: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar'),
      ),
      displayColor: v.nullable(v.string()),
      effectiveDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      gender: v.nullable(v.string()),
      googleCalendarId: v.nullable(v.string()),
      hourly: v.nullable(v.number()),
      ignoreBusinessHours: v.nullable(v.boolean()),
      notificationType: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('0 = None, 1=Online Bookings 2=All Bookings.'),
      ),
      outlookCalendarId: v.nullable(v.string()),
      sortKey: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceOptionsUpdateModel' }),
)

export type ResourceOptionsUpdateModel = v.InferOutput<typeof ResourceOptionsUpdateModelSchema>

export const ResourceBulkUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: AddressUpdateModelSchema,
      availability: AvailabilityInputModelSchema,
      contact: ContactUpdateModelSchema,
      customFields: CustomFieldUpdateModelSchema,
      description: v.nullable(v.string()),
      email: v.nullable(v.string()),
      groupId: v.nullable(v.string()),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      options: ResourceOptionsUpdateModelSchema,
      recurringAvailability: v.nullable(v.boolean()),
      serviceIds: v.nullable(v.array(v.string())),
      timezoneId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceBulkUpdateModel' }),
)

export type ResourceBulkUpdateModel = v.InferOutput<typeof ResourceBulkUpdateModelSchema>

export const ResourceGroupInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      email: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceGroupInputModel' }),
)

export type ResourceGroupInputModel = v.InferOutput<typeof ResourceGroupInputModelSchema>

export const ResourceGroupViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResourceGroupViewModel' }),
)

export type ResourceGroupViewModel = v.InferOutput<typeof ResourceGroupViewModelSchema>

export const ResourceGroupListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ResourceGroupViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceGroupListViewModel' }),
)

export type ResourceGroupListViewModel = v.InferOutput<typeof ResourceGroupListViewModelSchema>

export const ResourceGroupUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      email: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceGroupUpdateModel' }),
)

export type ResourceGroupUpdateModel = v.InferOutput<typeof ResourceGroupUpdateModelSchema>

export const ResourceHourViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ResourceHourViewModel' }),
)

export type ResourceHourViewModel = v.InferOutput<typeof ResourceHourViewModelSchema>

export const ResourceHoursViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: ResourceHourViewModelSchema,
      mon: ResourceHourViewModelSchema,
      sat: ResourceHourViewModelSchema,
      sun: ResourceHourViewModelSchema,
      thu: ResourceHourViewModelSchema,
      tue: ResourceHourViewModelSchema,
      wed: ResourceHourViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'ResourceHoursViewModel' }),
)

export type ResourceHoursViewModel = v.InferOutput<typeof ResourceHoursViewModelSchema>

export const ResourceImageInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      imageFileData: v.nullable(v.string()),
      imageFileName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceImageInputModel' }),
)

export type ResourceImageInputModel = v.InferOutput<typeof ResourceImageInputModelSchema>

export const ResourceOptionsInputModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        bioLink: v.nullable(v.string()),
        bookingNotification: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        calendarAvailability: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar'),
        ),
        displayColor: v.nullable(v.string()),
        effectiveDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        gender: v.nullable(v.string()),
        googleCalendarId: v.nullable(v.string()),
        hourly: v.nullable(v.number()),
        ignoreBusinessHours: v.nullable(v.boolean()),
        notificationType: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('0 = None, 1=Online Bookings 2=All Bookings.'),
        ),
        outlookCalendarId: v.nullable(v.string()),
        sortKey: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
    v.description('Options for the new resource'),
  ),
  v.metadata({ ref: 'ResourceOptionsInputModel' }),
)

export type ResourceOptionsInputModel = v.InferOutput<typeof ResourceOptionsInputModelSchema>

export const ResourceInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: AddressInputModelSchema,
      availability: AvailabilityInputModelSchema,
      contact: ContactInputModelSchema,
      customFields: CustomFieldInputModelSchema,
      description: v.nullable(v.string()),
      email: v.nullable(v.string()),
      groupId: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      options: ResourceOptionsInputModelSchema,
      recurringAvailability: v.nullable(v.boolean()),
      serviceIds: v.nullable(v.array(v.string())),
      timezoneId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceInputModel' }),
)

export type ResourceInputModel = v.InferOutput<typeof ResourceInputModelSchema>

export const ResourceServiceViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      object: v.nullable(v.string()),
      serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      serviceName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceServiceViewModel' }),
)

export type ResourceServiceViewModel = v.InferOutput<typeof ResourceServiceViewModelSchema>

export const ResourceViewModelSchema = v.pipe(
  v.partial(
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
      googleCalendarAuthUrl: v.nullable(v.string()),
      googleCalendarAuthorized: v.boolean(),
      googleCalendarId: v.nullable(v.string()),
      groupId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
      options: ResourceOptionsInputModelSchema,
      outlookCalendarAuthUrl: v.nullable(v.string()),
      outlookCalendarAuthorized: v.boolean(),
      outlookCalendarId: v.nullable(v.string()),
      phone: PhoneViewModelSchema,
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
  ),
  v.metadata({ ref: 'ResourceViewModel' }),
)

export type ResourceViewModel = v.InferOutput<typeof ResourceViewModelSchema>

export const ResourceListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ResourceViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceListViewModel' }),
)

export type ResourceListViewModel = v.InferOutput<typeof ResourceListViewModelSchema>

export const ResourceUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: AddressUpdateModelSchema,
      availability: AvailabilityInputModelSchema,
      contact: ContactUpdateModelSchema,
      customFields: CustomFieldUpdateModelSchema,
      description: v.nullable(v.string()),
      email: v.nullable(v.string()),
      groupId: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      options: ResourceOptionsUpdateModelSchema,
      recurringAvailability: v.nullable(v.boolean()),
      serviceIds: v.nullable(v.array(v.string())),
      timezoneId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResourceUpdateModel' }),
)

export type ResourceUpdateModel = v.InferOutput<typeof ResourceUpdateModelSchema>

export const ResourcesInputModelSchema = v.pipe(
  v.partial(v.strictObject({ resources: v.nullable(v.array(ResourceInputModelSchema)) })),
  v.metadata({ ref: 'ResourcesInputModel' }),
)

export type ResourcesInputModel = v.InferOutput<typeof ResourcesInputModelSchema>

export const ResourcesUpdateModelSchema = v.pipe(
  v.partial(v.strictObject({ resources: v.nullable(v.array(ResourceBulkUpdateModelSchema)) })),
  v.metadata({ ref: 'ResourcesUpdateModel' }),
)

export type ResourcesUpdateModel = v.InferOutput<typeof ResourcesUpdateModelSchema>

export const ScheduleInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: AvailabilityInputModelSchema,
      bookingsPerSlot: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      resourceGroupId: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScheduleInputModel' }),
)

export type ScheduleInputModel = v.InferOutput<typeof ScheduleInputModelSchema>

export const ScheduleViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: CalendarHoursViewModelSchema,
      bookingsPerSlot: v.pipe(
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
      id: v.nullable(v.string()),
      interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      object: v.nullable(v.string()),
      primary: v.boolean(),
      resourceGroupId: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScheduleViewModel' }),
)

export type ScheduleViewModel = v.InferOutput<typeof ScheduleViewModelSchema>

export const ScheduleListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ScheduleViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScheduleListViewModel' }),
)

export type ScheduleListViewModel = v.InferOutput<typeof ScheduleListViewModelSchema>

export const ScheduleUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: AvailabilityInputModelSchema,
      bookingsPerSlot: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      resourceGroupId: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScheduleUpdateModel' }),
)

export type ScheduleUpdateModel = v.InferOutput<typeof ScheduleUpdateModelSchema>

export const ServiceAllocationInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookingLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      locationId: v.nullable(v.string()),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      resourceId: v.nullable(v.string()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceAllocationInputModel' }),
)

export type ServiceAllocationInputModel = v.InferOutput<typeof ServiceAllocationInputModelSchema>

export const ServiceAllocationViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookingCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookingLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'ServiceAllocationViewModel' }),
)

export type ServiceAllocationViewModel = v.InferOutput<typeof ServiceAllocationViewModelSchema>

export const ServiceAllocationListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ServiceAllocationViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceAllocationListViewModel' }),
)

export type ServiceAllocationListViewModel = v.InferOutput<
  typeof ServiceAllocationListViewModelSchema
>

export const ServiceAllocationUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookingLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      locationId: v.nullable(v.string()),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.nullable(v.boolean()),
      resourceId: v.nullable(v.string()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceAllocationUpdateModel' }),
)

export type ServiceAllocationUpdateModel = v.InferOutput<typeof ServiceAllocationUpdateModelSchema>

export const ServiceAllocationsInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({ serviceAllocations: v.nullable(v.array(ServiceAllocationInputModelSchema)) }),
  ),
  v.metadata({ ref: 'ServiceAllocationsInputModel' }),
)

export type ServiceAllocationsInputModel = v.InferOutput<typeof ServiceAllocationsInputModelSchema>

export const ServiceAvailabilityViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      ignoreBusinessHours: v.boolean(),
      serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      serviceName: v.nullable(v.string()),
      weekdays: AvailabilityViewModel2Schema,
    }),
  ),
  v.metadata({ ref: 'ServiceAvailabilityViewModel' }),
)

export type ServiceAvailabilityViewModel = v.InferOutput<typeof ServiceAvailabilityViewModelSchema>

export const ServiceBlockInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      locationId: v.nullable(v.string()),
      reason: v.nullable(v.string()),
      repeat: RepeatInputModelSchema,
      repeats: v.boolean(),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceBlockInputModel' }),
)

export type ServiceBlockInputModel = v.InferOutput<typeof ServiceBlockInputModelSchema>

export const ServiceBlockViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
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
      serviceId: v.nullable(v.string()),
      startDate: v.nullable(v.string()),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ServiceBlockViewModel' }),
)

export type ServiceBlockViewModel = v.InferOutput<typeof ServiceBlockViewModelSchema>

export const ServiceBlockListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ServiceBlockViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceBlockListViewModel' }),
)

export type ServiceBlockListViewModel = v.InferOutput<typeof ServiceBlockListViewModelSchema>

export const ServiceBlockUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      reason: v.nullable(v.string()),
      repeat: RepeatUpdateModelSchema,
      repeats: v.nullable(v.boolean()),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      startTime: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceBlockUpdateModel' }),
)

export type ServiceBlockUpdateModel = v.InferOutput<typeof ServiceBlockUpdateModelSchema>

export const ServiceCalendarInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      calendarId: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      serviceId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceCalendarInputModel' }),
)

export type ServiceCalendarInputModel = v.InferOutput<typeof ServiceCalendarInputModelSchema>

export const ServiceCalendarViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      calendarId: v.nullable(v.string()),
      calendarName: v.nullable(v.string()),
      id: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      serviceId: v.nullable(v.string()),
      serviceName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceCalendarViewModel' }),
)

export type ServiceCalendarViewModel = v.InferOutput<typeof ServiceCalendarViewModelSchema>

export const ServiceFeesInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      cancellationFeeAmount: v.number(),
      cancellationFeeTaxable: v.boolean(),
      feeAmount: v.number(),
      feeTaxable: v.boolean(),
      nonRefundable: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ServiceFeesInputModel' }),
)

export type ServiceFeesInputModel = v.InferOutput<typeof ServiceFeesInputModelSchema>

export const ServiceFeesUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      cancellationFeeAmount: v.nullable(v.number()),
      cancellationFeeTaxable: v.nullable(v.boolean()),
      feeAmount: v.nullable(v.number()),
      feeTaxable: v.nullable(v.boolean()),
      nonRefundable: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'ServiceFeesUpdateModel' }),
)

export type ServiceFeesUpdateModel = v.InferOutput<typeof ServiceFeesUpdateModelSchema>

export const ServiceGroupInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      locationId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      type: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceGroupInputModel' }),
)

export type ServiceGroupInputModel = v.InferOutput<typeof ServiceGroupInputModelSchema>

export const ServiceGroupViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServiceGroupViewModel' }),
)

export type ServiceGroupViewModel = v.InferOutput<typeof ServiceGroupViewModelSchema>

export const ServiceGroupListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ServiceGroupViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceGroupListViewModel' }),
)

export type ServiceGroupListViewModel = v.InferOutput<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ServiceHourViewModel' }),
)

export type ServiceHourViewModel = v.InferOutput<typeof ServiceHourViewModelSchema>

export const ServiceHoursViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fri: ServiceHourViewModelSchema,
      mon: ServiceHourViewModelSchema,
      sat: ServiceHourViewModelSchema,
      sun: ServiceHourViewModelSchema,
      thu: ServiceHourViewModelSchema,
      tue: ServiceHourViewModelSchema,
      wed: ServiceHourViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'ServiceHoursViewModel' }),
)

export type ServiceHoursViewModel = v.InferOutput<typeof ServiceHoursViewModelSchema>

export const ServiceImageInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      imageFileData: v.nullable(v.string()),
      imageFileName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceImageInputModel' }),
)

export type ServiceImageInputModel = v.InferOutput<typeof ServiceImageInputModelSchema>

export const ServiceOptionsInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      consumerPadding: v.nullable(v.boolean()),
      defaultService: v.nullable(v.boolean()),
      durationInterval: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      durationMax: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      durationMin: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      durationSelect: v.nullable(v.boolean()),
      padding: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceOptionsInputModel' }),
)

export type ServiceOptionsInputModel = v.InferOutput<typeof ServiceOptionsInputModelSchema>

export const ServiceSettingsInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookAheadUnit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookAheadValue: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookInAdvance: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceSettingsInputModel' }),
)

export type ServiceSettingsInputModel = v.InferOutput<typeof ServiceSettingsInputModelSchema>

export const ServiceInputModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: AvailabilityInputModelSchema,
      bookingInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookingLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      customFields: CustomFieldInputModelSchema,
      description: v.nullable(v.string()),
      duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      fees: ServiceFeesInputModelSchema,
      locationId: v.nullable(v.string()),
      maxCapacity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      maxGroupSize: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      mediaPageUrl: v.nullable(v.string()),
      name: v.nullable(v.string()),
      options: ServiceOptionsInputModelSchema,
      public: v.boolean(),
      serviceGroupId: v.nullable(v.string()),
      settings: ServiceSettingsInputModelSchema,
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceInputModel' }),
)

export type ServiceInputModel = v.InferOutput<typeof ServiceInputModelSchema>

export const ServiceViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: ServiceHoursViewModelSchema,
      bookAheadUnit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookAheadValue: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookInAdvance: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookingInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookingLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      maxGroupSize: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'ServiceViewModel' }),
)

export type ServiceViewModel = v.InferOutput<typeof ServiceViewModelSchema>

export const ServiceListViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      data: v.nullable(v.array(ServiceViewModelSchema)),
      hasMore: v.boolean(),
      object: v.nullable(v.string()),
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceListViewModel' }),
)

export type ServiceListViewModel = v.InferOutput<typeof ServiceListViewModelSchema>

export const ServiceOptionsUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      consumerPadding: v.nullable(v.boolean()),
      defaultService: v.nullable(v.boolean()),
      durationInterval: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      durationMax: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      durationMin: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      durationSelect: v.nullable(v.boolean()),
      padding: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceOptionsUpdateModel' }),
)

export type ServiceOptionsUpdateModel = v.InferOutput<typeof ServiceOptionsUpdateModelSchema>

export const ServiceSettingsUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookAheadUnit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookAheadValue: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookInAdvance: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceSettingsUpdateModel' }),
)

export type ServiceSettingsUpdateModel = v.InferOutput<typeof ServiceSettingsUpdateModelSchema>

export const ServiceUpdateModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: AvailabilityInputModelSchema,
      bookingInterval: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookingLimit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      customFields: CustomFieldUpdateModelSchema,
      description: v.nullable(v.string()),
      duration: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      fees: ServiceFeesUpdateModelSchema,
      locationId: v.nullable(v.string()),
      maxCapacity: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      maxGroupSize: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      mediaPageUrl: v.nullable(v.string()),
      name: v.nullable(v.string()),
      options: ServiceOptionsUpdateModelSchema,
      public: v.nullable(v.boolean()),
      serviceGroupId: v.nullable(v.string()),
      settings: ServiceSettingsUpdateModelSchema,
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceUpdateModel' }),
)

export type ServiceUpdateModel = v.InferOutput<typeof ServiceUpdateModelSchema>

export const SystemTimezoneViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      baseUtcOffset: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      daylightName: v.nullable(v.string()),
      displayName: v.nullable(v.string()),
      standardName: v.nullable(v.string()),
      supportsDaylightSavingTime: v.boolean(),
      timezoneIana: v.nullable(v.string()),
      timezoneId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SystemTimezoneViewModel' }),
)

export type SystemTimezoneViewModel = v.InferOutput<typeof SystemTimezoneViewModelSchema>

export const TimezonesViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      region: v.nullable(v.string()),
      timezoneIanna: v.nullable(v.string()),
      tzOffset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'TimezonesViewModel' }),
)

export type TimezonesViewModel = v.InferOutput<typeof TimezonesViewModelSchema>

export const TimezoneViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      object: v.nullable(v.string()),
      regions: v.nullable(v.array(v.string())),
      timezones: v.nullable(v.array(TimezonesViewModelSchema)),
    }),
  ),
  v.metadata({ ref: 'TimezoneViewModel' }),
)

export type TimezoneViewModel = v.InferOutput<typeof TimezoneViewModelSchema>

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
