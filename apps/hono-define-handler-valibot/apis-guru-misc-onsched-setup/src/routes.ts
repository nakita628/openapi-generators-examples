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

export const AppointmentCustomerViewModelSchema = v.partial(
  v.strictObject({ appointmentId: v.nullable(v.string()), customerId: v.nullable(v.string()) }),
)

export type AppointmentCustomerViewModel = v.InferOutput<typeof AppointmentCustomerViewModelSchema>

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

export const AppointmentRemindersInputModelSchema = v.partial(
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
)

export type AppointmentRemindersInputModel = v.InferOutput<
  typeof AppointmentRemindersInputModelSchema
>

export const AuthorizedCompanyViewModelSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
  }),
)

export type AuthorizedCompanyViewModel = v.InferOutput<typeof AuthorizedCompanyViewModelSchema>

export const AuthorizedCompanyListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(AuthorizedCompanyViewModelSchema)),
    email: v.nullable(v.string()),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type AuthorizedCompanyListViewModel = v.InferOutput<
  typeof AuthorizedCompanyListViewModelSchema
>

export const WeekDayInputModelSchema = v.partial(
  v.strictObject({
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WeekDayInputModel = v.InferOutput<typeof WeekDayInputModelSchema>

export const AvailabilityInputModelSchema = v.partial(
  v.strictObject({
    fri: WeekDayInputModelSchema,
    mon: WeekDayInputModelSchema,
    sat: WeekDayInputModelSchema,
    sun: WeekDayInputModelSchema,
    thu: WeekDayInputModelSchema,
    tue: WeekDayInputModelSchema,
    wed: WeekDayInputModelSchema,
  }),
)

export type AvailabilityInputModel = v.InferOutput<typeof AvailabilityInputModelSchema>

export const WeekDayViewModel2Schema = v.partial(
  v.strictObject({
    displayEndTime: v.nullable(v.string()),
    displayStartTime: v.nullable(v.string()),
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WeekDayViewModel2 = v.InferOutput<typeof WeekDayViewModel2Schema>

export const AvailabilityViewModel2Schema = v.partial(
  v.strictObject({
    fri: WeekDayViewModel2Schema,
    mon: WeekDayViewModel2Schema,
    sat: WeekDayViewModel2Schema,
    sun: WeekDayViewModel2Schema,
    thu: WeekDayViewModel2Schema,
    tue: WeekDayViewModel2Schema,
    wed: WeekDayViewModel2Schema,
  }),
)

export type AvailabilityViewModel2 = v.InferOutput<typeof AvailabilityViewModel2Schema>

export const BusinessDefaultsInputModelSchema = v.partial(
  v.strictObject({
    autoUpdateCustomer: v.nullable(v.boolean()),
    businessNotification: v.nullable(v.boolean()),
    customerCity: v.nullable(v.boolean()),
    customerState: v.nullable(v.boolean()),
    emailInfo: v.nullable(v.boolean()),
    enableUtcTimezone: v.nullable(v.boolean()),
  }),
)

export type BusinessDefaultsInputModel = v.InferOutput<typeof BusinessDefaultsInputModelSchema>

export const BusinessDefaultsUpdateModelSchema = v.partial(
  v.strictObject({
    autoUpdateCustomer: v.nullable(v.boolean()),
    businessNotification: v.nullable(v.boolean()),
    customerCity: v.nullable(v.boolean()),
    customerState: v.nullable(v.boolean()),
    emailInfo: v.nullable(v.boolean()),
    enableUtcTimezone: v.nullable(v.boolean()),
  }),
)

export type BusinessDefaultsUpdateModel = v.InferOutput<typeof BusinessDefaultsUpdateModelSchema>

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

export const BusinessHourInputModelSchema = v.partial(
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
)

export type BusinessHourInputModel = v.InferOutput<typeof BusinessHourInputModelSchema>

export const BusinessHourViewModelSchema = v.partial(
  v.strictObject({
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    is24Hours: v.boolean(),
    isOpen: v.boolean(),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BusinessHourViewModel = v.InferOutput<typeof BusinessHourViewModelSchema>

export const BusinessHoursInputModelSchema = v.partial(
  v.strictObject({
    fri: BusinessHourInputModelSchema,
    mon: BusinessHourInputModelSchema,
    sat: BusinessHourInputModelSchema,
    sun: BusinessHourInputModelSchema,
    thu: BusinessHourInputModelSchema,
    tue: BusinessHourInputModelSchema,
    wed: BusinessHourInputModelSchema,
  }),
)

export type BusinessHoursInputModel = v.InferOutput<typeof BusinessHoursInputModelSchema>

export const BusinessHoursUpdateModelSchema = v.partial(
  v.strictObject({
    fri: BusinessHourInputModelSchema,
    mon: BusinessHourInputModelSchema,
    sat: BusinessHourInputModelSchema,
    sun: BusinessHourInputModelSchema,
    thu: BusinessHourInputModelSchema,
    tue: BusinessHourInputModelSchema,
    wed: BusinessHourInputModelSchema,
  }),
)

export type BusinessHoursUpdateModel = v.InferOutput<typeof BusinessHoursUpdateModelSchema>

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

export const BusinessPermissionViewModelSchema = v.partial(
  v.strictObject({
    access: v.nullable(v.string()),
    function: v.nullable(v.string()),
    object: v.nullable(v.string()),
    role: v.nullable(v.string()),
  }),
)

export type BusinessPermissionViewModel = v.InferOutput<typeof BusinessPermissionViewModelSchema>

export const BusinessPermissionListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(BusinessPermissionViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type BusinessPermissionListViewModel = v.InferOutput<
  typeof BusinessPermissionListViewModelSchema
>

export const BusinessServiceViewModelSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    object: v.nullable(v.string()),
    serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    serviceName: v.nullable(v.string()),
  }),
)

export type BusinessServiceViewModel = v.InferOutput<typeof BusinessServiceViewModelSchema>

export const BusinessServiceListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(BusinessServiceViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type BusinessServiceListViewModel = v.InferOutput<typeof BusinessServiceListViewModelSchema>

export const BusinessUserInputModelSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    role: v.nullable(v.string()),
    sendRegistrationInvite: v.boolean(),
  }),
)

export type BusinessUserInputModel = v.InferOutput<typeof BusinessUserInputModelSchema>

export const BusinessUserPermissionViewModelSchema = v.partial(
  v.strictObject({
    access: v.nullable(v.string()),
    function: v.nullable(v.string()),
    object: v.nullable(v.string()),
  }),
)

export type BusinessUserPermissionViewModel = v.InferOutput<
  typeof BusinessUserPermissionViewModelSchema
>

export const BusinessUserViewModelSchema = v.partial(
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
)

export type BusinessUserViewModel = v.InferOutput<typeof BusinessUserViewModelSchema>

export const BusinessUserListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(BusinessUserViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type BusinessUserListViewModel = v.InferOutput<typeof BusinessUserListViewModelSchema>

export const BusinessUserUpdateModelSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    name: v.nullable(v.string()),
    resourceId: v.nullable(v.string()),
    role: v.nullable(v.string()),
    sendRegistrationInvite: v.boolean(),
  }),
)

export type BusinessUserUpdateModel = v.InferOutput<typeof BusinessUserUpdateModelSchema>

export const CalendarAuthViewModelSchema = v.partial(
  v.strictObject({
    calendarAuthUrl: v.nullable(v.string()),
    calendarId: v.nullable(v.string()),
    object: v.nullable(v.string()),
  }),
)

export type CalendarAuthViewModel = v.InferOutput<typeof CalendarAuthViewModelSchema>

export const RepeatInputModelSchema = v.partial(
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
)

export type RepeatInputModel = v.InferOutput<typeof RepeatInputModelSchema>

export const CalendarBlockInputModelSchema = v.partial(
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
)

export type CalendarBlockInputModel = v.InferOutput<typeof CalendarBlockInputModelSchema>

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

export const CalendarBlockViewModelSchema = v.partial(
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
)

export type CalendarBlockViewModel = v.InferOutput<typeof CalendarBlockViewModelSchema>

export const CalendarBlockListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(CalendarBlockViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type CalendarBlockListViewModel = v.InferOutput<typeof CalendarBlockListViewModelSchema>

export const CalendarBlockUpdateModelSchema = v.partial(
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
)

export type CalendarBlockUpdateModel = v.InferOutput<typeof CalendarBlockUpdateModelSchema>

export const CalendarHourViewModelSchema = v.partial(
  v.strictObject({
    endTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CalendarHourViewModel = v.InferOutput<typeof CalendarHourViewModelSchema>

export const CalendarHoursViewModelSchema = v.partial(
  v.strictObject({
    fri: CalendarHourViewModelSchema,
    mon: CalendarHourViewModelSchema,
    sat: CalendarHourViewModelSchema,
    sun: CalendarHourViewModelSchema,
    thu: CalendarHourViewModelSchema,
    tue: CalendarHourViewModelSchema,
    wed: CalendarHourViewModelSchema,
  }),
)

export type CalendarHoursViewModel = v.InferOutput<typeof CalendarHoursViewModelSchema>

export const CompanyDomainInputModelSchema = v.partial(
  v.strictObject({ domain: v.nullable(v.string()) }),
)

export type CompanyDomainInputModel = v.InferOutput<typeof CompanyDomainInputModelSchema>

export const CompanyDomainViewModelSchema = v.partial(
  v.strictObject({
    domain: v.nullable(v.string()),
    id: v.nullable(v.string()),
    object: v.nullable(v.string()),
  }),
)

export type CompanyDomainViewModel = v.InferOutput<typeof CompanyDomainViewModelSchema>

export const CompanyDomainListViewModelSchema = v.partial(
  v.strictObject({
    data: v.nullable(v.array(CompanyDomainViewModelSchema)),
    object: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type CompanyDomainListViewModel = v.InferOutput<typeof CompanyDomainListViewModelSchema>

export const CompanyDomainUpdateModelSchema = v.partial(
  v.strictObject({ domain: v.nullable(v.string()) }),
)

export type CompanyDomainUpdateModel = v.InferOutput<typeof CompanyDomainUpdateModelSchema>

export const CompanyInputModelSchema = v.partial(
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
)

export type CompanyInputModel = v.InferOutput<typeof CompanyInputModelSchema>

export const CompanyUpdateModelSchema = v.partial(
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
)

export type CompanyUpdateModel = v.InferOutput<typeof CompanyUpdateModelSchema>

export const CompanyViewModelSchema = v.partial(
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
)

export type CompanyViewModel = v.InferOutput<typeof CompanyViewModelSchema>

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

export const ContentResultSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    contentType: v.nullable(v.string()),
    statusCode: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ContentResult = v.InferOutput<typeof ContentResultSchema>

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

export const CustomerPrivacyViewModelSchema = v.partial(
  v.strictObject({
    appointments: v.nullable(v.array(AppointmentViewModelSchema)),
    customer: CustomerViewModelSchema,
  }),
)

export type CustomerPrivacyViewModel = v.InferOutput<typeof CustomerPrivacyViewModelSchema>

export const EmailTemplateInputModelSchema = v.partial(
  v.strictObject({ templateContent: v.nullable(v.string()), templateName: v.nullable(v.string()) }),
)

export type EmailTemplateInputModel = v.InferOutput<typeof EmailTemplateInputModelSchema>

export const EmailTemplateViewModelSchema = v.partial(
  v.strictObject({
    customized: v.boolean(),
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
    scope: v.nullable(v.string()),
  }),
)

export type EmailTemplateViewModel = v.InferOutput<typeof EmailTemplateViewModelSchema>

export const EmailTemplateListViewModelSchema = v.partial(
  v.strictObject({
    data: v.nullable(v.array(EmailTemplateViewModelSchema)),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type EmailTemplateListViewModel = v.InferOutput<typeof EmailTemplateListViewModelSchema>

export const GoogleServiceAccountCredsSchema = v.partial(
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
)

export type GoogleServiceAccountCreds = v.InferOutput<typeof GoogleServiceAccountCredsSchema>

export const OnlineSettingsInputModelSchema = v.partial(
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
)

export type OnlineSettingsInputModel = v.InferOutput<typeof OnlineSettingsInputModelSchema>

export const LocationInputModelSchema = v.partial(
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
)

export type LocationInputModel = v.InferOutput<typeof LocationInputModelSchema>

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

export const OnlineSettingsUpdateModelSchema = v.partial(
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
)

export type OnlineSettingsUpdateModel = v.InferOutput<typeof OnlineSettingsUpdateModelSchema>

export const LocationUpdateModelSchema = v.partial(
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
)

export type LocationUpdateModel = v.InferOutput<typeof LocationUpdateModelSchema>

export const LocationsInputModelSchema = v.partial(
  v.strictObject({ locations: v.nullable(v.array(LocationInputModelSchema)) }),
)

export type LocationsInputModel = v.InferOutput<typeof LocationsInputModelSchema>

export const MasterEmailTemplateSettingsViewModelSchema = v.partial(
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
)

export type MasterEmailTemplateSettingsViewModel = v.InferOutput<
  typeof MasterEmailTemplateSettingsViewModelSchema
>

export const MasterTemplateSettingsInputModelSchema = v.partial(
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
)

export type MasterTemplateSettingsInputModel = v.InferOutput<
  typeof MasterTemplateSettingsInputModelSchema
>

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

export const RegionInputModelSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type RegionInputModel = v.InferOutput<typeof RegionInputModelSchema>

export const RegionViewModelSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    object: v.nullable(v.string()),
  }),
)

export type RegionViewModel = v.InferOutput<typeof RegionViewModelSchema>

export const RegionListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(RegionViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type RegionListViewModel = v.InferOutput<typeof RegionListViewModelSchema>

export const RegionUpdateModelSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type RegionUpdateModel = v.InferOutput<typeof RegionUpdateModelSchema>

export const RepeatUpdateModelSchema = v.partial(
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
)

export type RepeatUpdateModel = v.InferOutput<typeof RepeatUpdateModelSchema>

export const ResourceAllocationInputModelSchema = v.partial(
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
)

export type ResourceAllocationInputModel = v.InferOutput<typeof ResourceAllocationInputModelSchema>

export const ResourceAllocationViewModelSchema = v.partial(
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
)

export type ResourceAllocationViewModel = v.InferOutput<typeof ResourceAllocationViewModelSchema>

export const ResourceAllocationListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ResourceAllocationViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ResourceAllocationListViewModel = v.InferOutput<
  typeof ResourceAllocationListViewModelSchema
>

export const ResourceAllocationUpdateModelSchema = v.partial(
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
)

export type ResourceAllocationUpdateModel = v.InferOutput<
  typeof ResourceAllocationUpdateModelSchema
>

export const ResourceAvailabilityViewModelSchema = v.partial(
  v.strictObject({
    businessId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ignoreBusinessHours: v.boolean(),
    resourceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    resourceName: v.nullable(v.string()),
    resourceTzo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    weekdays: AvailabilityViewModel2Schema,
  }),
)

export type ResourceAvailabilityViewModel = v.InferOutput<
  typeof ResourceAvailabilityViewModelSchema
>

export const ResourceBlockInputModelSchema = v.partial(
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
)

export type ResourceBlockInputModel = v.InferOutput<typeof ResourceBlockInputModelSchema>

export const ResourceBlockViewModelSchema = v.partial(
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
)

export type ResourceBlockViewModel = v.InferOutput<typeof ResourceBlockViewModelSchema>

export const ResourceBlockListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ResourceBlockViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ResourceBlockListViewModel = v.InferOutput<typeof ResourceBlockListViewModelSchema>

export const ResourceBlockUpdateModelSchema = v.partial(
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
)

export type ResourceBlockUpdateModel = v.InferOutput<typeof ResourceBlockUpdateModelSchema>

export const ResourceOptionsUpdateModelSchema = v.partial(
  v.strictObject({
    bioLink: v.nullable(v.string()),
    bookingNotification: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    calendarAvailability: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('0 = None, 1=Online Bookings 2=All Bookings.'),
    ),
    outlookCalendarId: v.nullable(v.string()),
    sortKey: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ResourceOptionsUpdateModel = v.InferOutput<typeof ResourceOptionsUpdateModelSchema>

export const ResourceBulkUpdateModelSchema = v.partial(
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
)

export type ResourceBulkUpdateModel = v.InferOutput<typeof ResourceBulkUpdateModelSchema>

export const ResourceGroupInputModelSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    email: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type ResourceGroupInputModel = v.InferOutput<typeof ResourceGroupInputModelSchema>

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

export const ResourceGroupUpdateModelSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    email: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type ResourceGroupUpdateModel = v.InferOutput<typeof ResourceGroupUpdateModelSchema>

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

export const ResourceImageInputModelSchema = v.partial(
  v.strictObject({ imageFileData: v.nullable(v.string()), imageFileName: v.nullable(v.string()) }),
)

export type ResourceImageInputModel = v.InferOutput<typeof ResourceImageInputModelSchema>

export const ResourceOptionsInputModelSchema = v.pipe(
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
)

export type ResourceOptionsInputModel = v.InferOutput<typeof ResourceOptionsInputModelSchema>

export const ResourceInputModelSchema = v.partial(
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
)

export type ResourceInputModel = v.InferOutput<typeof ResourceInputModelSchema>

export const ResourceServiceViewModelSchema = v.partial(
  v.strictObject({
    object: v.nullable(v.string()),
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

export const ResourceUpdateModelSchema = v.partial(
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
)

export type ResourceUpdateModel = v.InferOutput<typeof ResourceUpdateModelSchema>

export const ResourcesInputModelSchema = v.partial(
  v.strictObject({ resources: v.nullable(v.array(ResourceInputModelSchema)) }),
)

export type ResourcesInputModel = v.InferOutput<typeof ResourcesInputModelSchema>

export const ResourcesUpdateModelSchema = v.partial(
  v.strictObject({ resources: v.nullable(v.array(ResourceBulkUpdateModelSchema)) }),
)

export type ResourcesUpdateModel = v.InferOutput<typeof ResourcesUpdateModelSchema>

export const ScheduleInputModelSchema = v.partial(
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
)

export type ScheduleInputModel = v.InferOutput<typeof ScheduleInputModelSchema>

export const ScheduleViewModelSchema = v.partial(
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
)

export type ScheduleViewModel = v.InferOutput<typeof ScheduleViewModelSchema>

export const ScheduleListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ScheduleViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ScheduleListViewModel = v.InferOutput<typeof ScheduleListViewModelSchema>

export const ScheduleUpdateModelSchema = v.partial(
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
)

export type ScheduleUpdateModel = v.InferOutput<typeof ScheduleUpdateModelSchema>

export const ServiceAllocationInputModelSchema = v.partial(
  v.strictObject({
    bookingLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type ServiceAllocationInputModel = v.InferOutput<typeof ServiceAllocationInputModelSchema>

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

export const ServiceAllocationUpdateModelSchema = v.partial(
  v.strictObject({
    bookingLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type ServiceAllocationUpdateModel = v.InferOutput<typeof ServiceAllocationUpdateModelSchema>

export const ServiceAllocationsInputModelSchema = v.partial(
  v.strictObject({ serviceAllocations: v.nullable(v.array(ServiceAllocationInputModelSchema)) }),
)

export type ServiceAllocationsInputModel = v.InferOutput<typeof ServiceAllocationsInputModelSchema>

export const ServiceAvailabilityViewModelSchema = v.partial(
  v.strictObject({
    ignoreBusinessHours: v.boolean(),
    serviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    serviceName: v.nullable(v.string()),
    weekdays: AvailabilityViewModel2Schema,
  }),
)

export type ServiceAvailabilityViewModel = v.InferOutput<typeof ServiceAvailabilityViewModelSchema>

export const ServiceBlockInputModelSchema = v.partial(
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
)

export type ServiceBlockInputModel = v.InferOutput<typeof ServiceBlockInputModelSchema>

export const ServiceBlockViewModelSchema = v.partial(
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
)

export type ServiceBlockViewModel = v.InferOutput<typeof ServiceBlockViewModelSchema>

export const ServiceBlockListViewModelSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    data: v.nullable(v.array(ServiceBlockViewModelSchema)),
    hasMore: v.boolean(),
    object: v.nullable(v.string()),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type ServiceBlockListViewModel = v.InferOutput<typeof ServiceBlockListViewModelSchema>

export const ServiceBlockUpdateModelSchema = v.partial(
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
)

export type ServiceBlockUpdateModel = v.InferOutput<typeof ServiceBlockUpdateModelSchema>

export const ServiceCalendarInputModelSchema = v.partial(
  v.strictObject({
    calendarId: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
  }),
)

export type ServiceCalendarInputModel = v.InferOutput<typeof ServiceCalendarInputModelSchema>

export const ServiceCalendarViewModelSchema = v.partial(
  v.strictObject({
    calendarId: v.nullable(v.string()),
    calendarName: v.nullable(v.string()),
    id: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    serviceId: v.nullable(v.string()),
    serviceName: v.nullable(v.string()),
  }),
)

export type ServiceCalendarViewModel = v.InferOutput<typeof ServiceCalendarViewModelSchema>

export const ServiceFeesInputModelSchema = v.partial(
  v.strictObject({
    cancellationFeeAmount: v.number(),
    cancellationFeeTaxable: v.boolean(),
    feeAmount: v.number(),
    feeTaxable: v.boolean(),
    nonRefundable: v.boolean(),
  }),
)

export type ServiceFeesInputModel = v.InferOutput<typeof ServiceFeesInputModelSchema>

export const ServiceFeesUpdateModelSchema = v.partial(
  v.strictObject({
    cancellationFeeAmount: v.nullable(v.number()),
    cancellationFeeTaxable: v.nullable(v.boolean()),
    feeAmount: v.nullable(v.number()),
    feeTaxable: v.nullable(v.boolean()),
    nonRefundable: v.nullable(v.boolean()),
  }),
)

export type ServiceFeesUpdateModel = v.InferOutput<typeof ServiceFeesUpdateModelSchema>

export const ServiceGroupInputModelSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    locationId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    type: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ServiceGroupInputModel = v.InferOutput<typeof ServiceGroupInputModelSchema>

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

export const ServiceImageInputModelSchema = v.partial(
  v.strictObject({ imageFileData: v.nullable(v.string()), imageFileName: v.nullable(v.string()) }),
)

export type ServiceImageInputModel = v.InferOutput<typeof ServiceImageInputModelSchema>

export const ServiceOptionsInputModelSchema = v.partial(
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
)

export type ServiceOptionsInputModel = v.InferOutput<typeof ServiceOptionsInputModelSchema>

export const ServiceSettingsInputModelSchema = v.partial(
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
)

export type ServiceSettingsInputModel = v.InferOutput<typeof ServiceSettingsInputModelSchema>

export const ServiceInputModelSchema = v.partial(
  v.strictObject({
    availability: AvailabilityInputModelSchema,
    bookingInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    bookingLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    customFields: CustomFieldInputModelSchema,
    description: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fees: ServiceFeesInputModelSchema,
    locationId: v.nullable(v.string()),
    maxCapacity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxGroupSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mediaPageUrl: v.nullable(v.string()),
    name: v.nullable(v.string()),
    options: ServiceOptionsInputModelSchema,
    public: v.boolean(),
    serviceGroupId: v.nullable(v.string()),
    settings: ServiceSettingsInputModelSchema,
    type: v.nullable(v.string()),
  }),
)

export type ServiceInputModel = v.InferOutput<typeof ServiceInputModelSchema>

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

export const ServiceOptionsUpdateModelSchema = v.partial(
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
)

export type ServiceOptionsUpdateModel = v.InferOutput<typeof ServiceOptionsUpdateModelSchema>

export const ServiceSettingsUpdateModelSchema = v.partial(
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
)

export type ServiceSettingsUpdateModel = v.InferOutput<typeof ServiceSettingsUpdateModelSchema>

export const ServiceUpdateModelSchema = v.partial(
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
)

export type ServiceUpdateModel = v.InferOutput<typeof ServiceUpdateModelSchema>

export const SystemTimezoneViewModelSchema = v.partial(
  v.strictObject({
    baseUtcOffset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    daylightName: v.nullable(v.string()),
    displayName: v.nullable(v.string()),
    standardName: v.nullable(v.string()),
    supportsDaylightSavingTime: v.boolean(),
    timezoneIana: v.nullable(v.string()),
    timezoneId: v.nullable(v.string()),
  }),
)

export type SystemTimezoneViewModel = v.InferOutput<typeof SystemTimezoneViewModelSchema>

export const TimezonesViewModelSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    region: v.nullable(v.string()),
    timezoneIanna: v.nullable(v.string()),
    tzOffset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TimezonesViewModel = v.InferOutput<typeof TimezonesViewModelSchema>

export const TimezoneViewModelSchema = v.partial(
  v.strictObject({
    object: v.nullable(v.string()),
    regions: v.nullable(v.array(v.string())),
    timezones: v.nullable(v.array(TimezonesViewModelSchema)),
  }),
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

export const getSetupV1AppointmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      email: v.string(),
      lastname: v.string(),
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

export const getSetupV1AppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AppointmentViewModelSchema,
})

export const putSetupV1AppointmentsIdReassignResourceResourceIdHandler = defineHandler({
  param: v.object({ id: v.string(), resourceId: v.string() }),
  response: AppointmentViewModelSchema,
})

export const getSetupV1BusinessusersHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      email: v.string(),
      role: v.string(),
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
  response: BusinessUserListViewModelSchema,
})

export const postSetupV1BusinessusersHandler = defineHandler({
  json: BusinessUserInputModelSchema,
  response: BusinessUserViewModelSchema,
})

export const getSetupV1BusinessusersPermissionsHandler = defineHandler({
  query: v.partial(
    v.object({
      role: v.string(),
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
  response: BusinessPermissionListViewModelSchema,
})

export const getSetupV1BusinessusersEmailCompaniesHandler = defineHandler({
  param: v.object({ email: v.string() }),
  query: v.partial(
    v.object({
      searchText: v.string(),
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
  response: AuthorizedCompanyListViewModelSchema,
})

export const getSetupV1BusinessusersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BusinessUserViewModelSchema,
})

export const putSetupV1BusinessusersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BusinessUserUpdateModelSchema,
  response: BusinessUserViewModelSchema,
})

export const deleteSetupV1BusinessusersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getSetupV1CalendarsHandler = defineHandler({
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
  response: ScheduleListViewModelSchema,
})

export const postSetupV1CalendarsHandler = defineHandler({
  json: ScheduleInputModelSchema,
  response: ScheduleViewModelSchema,
})

export const putSetupV1CalendarsBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CalendarBlockUpdateModelSchema,
  response: CalendarBlockViewModelSchema,
})

export const deleteSetupV1CalendarsBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CalendarBlockViewModelSchema,
})

export const getSetupV1CalendarsBlocksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CalendarBlockViewModelSchema,
})

export const getSetupV1CalendarsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ScheduleViewModelSchema,
})

export const putSetupV1CalendarsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ScheduleUpdateModelSchema,
  response: ScheduleViewModelSchema,
})

export const deleteSetupV1CalendarsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ScheduleViewModelSchema,
})

export const postSetupV1CalendarsIdBlockHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CalendarBlockInputModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1CalendarsIdBlocksHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: CalendarBlockListViewModelSchema,
})

export const putSetupV1CalendarsIdRecoverHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ScheduleViewModelSchema,
})

export const getSetupV1CalendarsIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  param: v.object({ id: v.string() }),
  response: CompanyDomainViewModelSchema,
})

export const putSetupV1CompaniesDomainsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CompanyDomainUpdateModelSchema,
  response: CompanyDomainViewModelSchema,
})

export const deleteSetupV1CompaniesDomainsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  param: v.object({ templateName: v.string() }),
  response: ContentResultSchema,
})

export const getSetupV1CompaniesRegionsHandler = defineHandler({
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
  response: RegionListViewModelSchema,
})

export const postSetupV1CompaniesRegionsHandler = defineHandler({
  json: RegionInputModelSchema,
  response: RegionViewModelSchema,
})

export const getSetupV1CompaniesRegionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RegionViewModelSchema,
})

export const putSetupV1CompaniesRegionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RegionUpdateModelSchema,
  response: RegionViewModelSchema,
})

export const deleteSetupV1CompaniesRegionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RegionViewModelSchema,
})

export const getSetupV1CompaniesTimezonesDateHandler = defineHandler({
  param: v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  response: TimezoneViewModelSchema,
})

export const getSetupV1CustomersHandler = defineHandler({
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

export const getSetupV1CustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CustomerViewModelSchema,
})

export const getSetupV1CustomersIdPrivacyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CustomerPrivacyViewModelSchema,
})

export const getSetupV1LocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      serviceId: v.string(),
      friendlyId: v.string(),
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
  response: LocationListViewModelSchema,
})

export const postSetupV1LocationsHandler = defineHandler({
  json: LocationInputModelSchema,
  response: LocationViewModelSchema,
})

export const postSetupV1LocationsBulkHandler = defineHandler({
  json: LocationsInputModelSchema,
  response: v.array(LocationViewModelSchema),
})

export const getSetupV1LocationsServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BusinessServiceViewModelSchema,
})

export const deleteSetupV1LocationsServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const putSetupV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      removeRegion: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: LocationUpdateModelSchema,
  response: LocationViewModelSchema,
})

export const deleteSetupV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdAppointmentremindersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AppointmentReminderViewModelSchema,
})

export const putSetupV1LocationsIdAppointmentremindersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppointmentRemindersInputModelSchema,
  response: LocationViewModelSchema,
})

export const deleteSetupV1LocationsIdDeleteallimagesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      uppercase: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.boolean(),
})

export const deleteSetupV1LocationsIdDeleteimageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdEmailTemplatesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmailTemplateListViewModelSchema,
})

export const postSetupV1LocationsIdEmailTemplatesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: EmailTemplateInputModelSchema,
  response: ContentResultSchema,
})

export const getSetupV1LocationsIdEmailTemplatesMasterHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const postSetupV1LocationsIdEmailTemplatesMasterHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MasterTemplateSettingsInputModelSchema,
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const deleteSetupV1LocationsIdEmailTemplatesMasterHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MasterEmailTemplateSettingsViewModelSchema,
})

export const getSetupV1LocationsIdEmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({ id: v.string(), templateName: v.string() }),
  response: ContentResultSchema,
})

export const deleteSetupV1LocationsIdEmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({ id: v.string(), templateName: v.string() }),
  response: ContentResultSchema,
})

export const postSetupV1LocationsIdGoogleServiceAccountHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: GoogleServiceAccountCredsSchema,
  response: GoogleServiceAccountCredsSchema,
})

export const deleteSetupV1LocationsIdGoogleServiceAccountHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const putSetupV1LocationsIdHolidaysHolidayIdClosedHandler = defineHandler({
  param: v.object({
    id: v.string(),
    holidayId: v.string(),
    closed: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: LocationViewModelSchema,
})

export const putSetupV1LocationsIdRecoverHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const getSetupV1LocationsIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: BusinessServiceListViewModelSchema,
})

export const postSetupV1LocationsIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.array(v.string()),
  response: LocationViewModelSchema,
})

export const deleteSetupV1LocationsIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationViewModelSchema,
})

export const putSetupV1LocationsIdSettingsScopeSettingsScopeHandler = defineHandler({
  param: v.object({ id: v.string(), settingsScope: v.string() }),
  response: LocationViewModelSchema,
})

export const postSetupV1LocationsIdUploadimageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceImageInputModelSchema,
  response: LocationViewModelSchema,
})

export const getSetupV1ResourcegroupsHandler = defineHandler({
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

export const postSetupV1ResourcegroupsHandler = defineHandler({
  json: ResourceGroupInputModelSchema,
  response: ResourceGroupViewModelSchema,
})

export const getSetupV1ResourcegroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceGroupViewModelSchema,
})

export const putSetupV1ResourcegroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceGroupUpdateModelSchema,
  response: ResourceGroupViewModelSchema,
})

export const deleteSetupV1ResourcegroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceGroupViewModelSchema,
})

export const putSetupV1ResourcegroupsIdRecoverHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceViewModelSchema,
})

export const getSetupV1ResourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      locationId: v.string(),
      resourceGroupId: v.string(),
      email: v.string(),
      name: v.string(),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      googleAuthReturnUrl: v.string(),
      outlookAuthReturnUrl: v.string(),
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

export const postSetupV1ResourcesHandler = defineHandler({
  query: v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
  json: ResourceInputModelSchema,
  response: ResourceViewModelSchema,
})

export const getSetupV1ResourcesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceAllocationViewModelSchema,
})

export const putSetupV1ResourcesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceAllocationUpdateModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const deleteSetupV1ResourcesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceBlockViewModelSchema,
})

export const putSetupV1ResourcesBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceBlockUpdateModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const deleteSetupV1ResourcesBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ResourcesBlocksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceBlockViewModelSchema,
})

export const putSetupV1ResourcesBulkHandler = defineHandler({
  query: v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
  json: ResourcesUpdateModelSchema,
  response: v.array(ResourceViewModelSchema),
})

export const postSetupV1ResourcesBulkHandler = defineHandler({
  query: v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
  json: ResourcesInputModelSchema,
  response: v.array(ResourceViewModelSchema),
})

export const getSetupV1ResourcesTimezonesHandler = defineHandler({
  response: SystemTimezoneViewModelSchema,
})

export const getSetupV1ResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
  response: ResourceViewModelSchema,
})

export const putSetupV1ResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
  json: ResourceUpdateModelSchema,
  response: ResourceViewModelSchema,
})

export const deleteSetupV1ResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceViewModelSchema,
})

export const getSetupV1ResourcesIdAllocationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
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
  response: ResourceAllocationListViewModelSchema,
})

export const postSetupV1ResourcesIdAllocationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceAllocationInputModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ResourcesIdAvailabilityHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceAvailabilityViewModelSchema,
})

export const putSetupV1ResourcesIdAvailabilityHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AvailabilityInputModelSchema,
  response: ResourceAvailabilityViewModelSchema,
})

export const postSetupV1ResourcesIdBlockHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceBlockInputModelSchema,
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ResourcesIdBlocksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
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
  response: ResourceBlockListViewModelSchema,
})

export const getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressHandler = defineHandler({
  param: v.object({ id: v.string(), googleEmailAddress: v.string() }),
  query: v.partial(v.object({ googleAuthReturnUrl: v.string() })),
  response: CalendarAuthViewModelSchema,
})

export const getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressHandler = defineHandler({
  param: v.object({ id: v.string(), outlookEmailAddress: v.string() }),
  query: v.partial(v.object({ outlookAuthReturnUrl: v.string() })),
  response: CalendarAuthViewModelSchema,
})

export const deleteSetupV1ResourcesIdDeleteimageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceViewModelSchema,
})

export const putSetupV1ResourcesIdReassignAppointmentsResourceIdHandler = defineHandler({
  param: v.object({ id: v.string(), resourceId: v.string() }),
  query: v.partial(
    v.object({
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
      calendarId: v.string(),
    }),
  ),
  response: v.array(AppointmentViewModelSchema),
})

export const putSetupV1ResourcesIdRecoverHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
  response: ResourceViewModelSchema,
})

export const putSetupV1ResourcesIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.array(v.string()),
  response: ResourceViewModelSchema,
})

export const postSetupV1ResourcesIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.array(v.string()),
  response: ResourceViewModelSchema,
})

export const deleteSetupV1ResourcesIdServicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceViewModelSchema,
})

export const postSetupV1ResourcesIdUploadimageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceImageInputModelSchema,
  response: ResourceViewModelSchema,
})

export const getSetupV1ServicegroupsHandler = defineHandler({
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

export const postSetupV1ServicegroupsHandler = defineHandler({
  json: ServiceGroupInputModelSchema,
  response: ServiceGroupViewModelSchema,
})

export const getSetupV1ServicegroupsIdHandler = defineHandler({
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

export const putSetupV1ServicegroupsIdHandler = defineHandler({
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
  json: ServiceGroupInputModelSchema,
  response: ServiceGroupViewModelSchema,
})

export const deleteSetupV1ServicegroupsIdHandler = defineHandler({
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

export const putSetupV1ServicegroupsIdRecoverHandler = defineHandler({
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

export const getSetupV1ServicesHandler = defineHandler({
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
  response: ServiceListViewModelSchema,
})

export const postSetupV1ServicesHandler = defineHandler({
  json: ServiceInputModelSchema,
  response: ServiceViewModelSchema,
})

export const getSetupV1ServicesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceAllocationViewModelSchema,
})

export const putSetupV1ServicesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceAllocationUpdateModelSchema,
  response: ServiceAllocationViewModelSchema,
})

export const deleteSetupV1ServicesAllocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceAllocationViewModelSchema,
})

export const putSetupV1ServicesBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceBlockUpdateModelSchema,
  response: ServiceBlockViewModelSchema,
})

export const deleteSetupV1ServicesBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceBlockViewModelSchema,
})

export const getSetupV1ServicesBlocksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceBlockViewModelSchema,
})

export const postSetupV1ServicesCalendarHandler = defineHandler({
  json: ServiceCalendarInputModelSchema,
  response: ServiceCalendarViewModelSchema,
})

export const deleteSetupV1ServicesCalendarIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceCalendarViewModelSchema,
})

export const getSetupV1ServicesIdHandler = defineHandler({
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

export const putSetupV1ServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceUpdateModelSchema,
  response: ServiceViewModelSchema,
})

export const deleteSetupV1ServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceViewModelSchema,
})

export const getSetupV1ServicesIdAllocationsHandler = defineHandler({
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

export const postSetupV1ServicesIdAllocationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceAllocationInputModelSchema,
  response: ServiceAllocationViewModelSchema,
})

export const postSetupV1ServicesIdAllocationsBulkHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceAllocationsInputModelSchema,
  response: v.array(ServiceAllocationViewModelSchema),
})

export const getSetupV1ServicesIdAvailabilityHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceAvailabilityViewModelSchema,
})

export const putSetupV1ServicesIdAvailabilityHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AvailabilityInputModelSchema,
  response: ServiceAvailabilityViewModelSchema,
})

export const postSetupV1ServicesIdBlockHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceBlockInputModelSchema,
  response: ServiceBlockViewModelSchema,
})

export const getSetupV1ServicesIdBlocksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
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
  response: ServiceBlockListViewModelSchema,
})

export const getSetupV1ServicesIdCalendarHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ locationId: v.string() })),
  response: ServiceCalendarViewModelSchema,
})

export const deleteSetupV1ServicesIdDeleteimageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceViewModelSchema,
})

export const putSetupV1ServicesIdRecoverHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceViewModelSchema,
})

export const getSetupV1ServicesIdResourcesHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
      googleAuthReturnUrl: v.string(),
      outlookAuthReturnUrl: v.string(),
    }),
  ),
  response: ResourceListViewModelSchema,
})

export const postSetupV1ServicesIdUploadimageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceImageInputModelSchema,
  response: ServiceViewModelSchema,
})
