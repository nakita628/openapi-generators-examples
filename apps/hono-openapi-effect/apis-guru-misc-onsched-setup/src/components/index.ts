import { Schema } from 'effect'

export const AddressInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressLine2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['addressLine1', 'addressLine2', 'city', 'country', 'postalCode', 'state'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddressInputModel' })

export type AddressInputModel = Schema.Schema.Type<typeof AddressInputModelSchema>

export const AddressUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressLine2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['addressLine1', 'addressLine2', 'city', 'country', 'postalCode', 'state'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddressUpdateModel' })

export type AddressUpdateModel = Schema.Schema.Type<typeof AddressUpdateModelSchema>

export const AddressViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressLine2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['addressLine1', 'addressLine2', 'city', 'country', 'postalCode', 'state'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddressViewModel' })

export type AddressViewModel = Schema.Schema.Type<typeof AddressViewModelSchema>

export const AppointmentAuditViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modificationType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modifiedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modifiedOn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notesAfter: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notesBefore: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statusAfter: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statusBefore: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appointmentId',
          'id',
          'modificationType',
          'modifiedBy',
          'modifiedOn',
          'notesAfter',
          'notesBefore',
          'statusAfter',
          'statusBefore',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppointmentAuditViewModel' })

export type AppointmentAuditViewModel = Schema.Schema.Type<typeof AppointmentAuditViewModelSchema>

export const AppointmentCustomerViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['appointmentId', 'customerId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AppointmentCustomerViewModel' })

export type AppointmentCustomerViewModel = Schema.Schema.Type<
  typeof AppointmentCustomerViewModelSchema
>

export const CustomFieldViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomFieldViewModel' })

export type CustomFieldViewModel = Schema.Schema.Type<typeof CustomFieldViewModelSchema>

export const AppointmentResourceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appointmentId',
          'resourceEmail',
          'resourceGroupId',
          'resourceId',
          'resourceImageUrl',
          'resourceName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppointmentResourceViewModel' })

export type AppointmentResourceViewModel = Schema.Schema.Type<
  typeof AppointmentResourceViewModelSchema
>

export const AppointmentViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    auditTrail: Schema.optionalKey(Schema.NullOr(Schema.Array(AppointmentAuditViewModelSchema))),
    bookedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    confirmationNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    confirmed: Schema.optionalKey(Schema.Boolean),
    createDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFields: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, CustomFieldViewModelSchema)),
    ),
    customerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customers: Schema.optionalKey(Schema.NullOr(Schema.Array(AppointmentCustomerViewModelSchema))),
    date: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateInternational: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadIcsUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailConfirmationSent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailReminderSent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    firstname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ipAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModifiedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModifiedOn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    latitude: Schema.optionalKey(Schema.NullOr(Schema.String)),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longitude: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    onlineBooking: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    paymentStatus: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rescheduledId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resources: Schema.optionalKey(Schema.NullOr(Schema.Array(AppointmentResourceViewModelSchema))),
    serviceAllocationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    smsConfirmationSent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    smsReminderSent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stripeChargeId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stripeRefundId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    time: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    timezone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    timezoneIana: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'auditTrail',
          'bookedBy',
          'businessName',
          'calendarId',
          'confirmationNumber',
          'confirmed',
          'createDate',
          'customFields',
          'customerId',
          'customerMessage',
          'customers',
          'date',
          'dateInternational',
          'downloadIcsUrl',
          'duration',
          'email',
          'emailConfirmationSent',
          'emailReminderSent',
          'endDateTime',
          'firstname',
          'groupSize',
          'id',
          'ipAddress',
          'lastModifiedBy',
          'lastModifiedOn',
          'lastname',
          'latitude',
          'location',
          'locationId',
          'longitude',
          'name',
          'notes',
          'object',
          'onlineBooking',
          'paymentStatus',
          'phone',
          'phoneExt',
          'phoneType',
          'rescheduledId',
          'resourceEmail',
          'resourceGroupId',
          'resourceGroupName',
          'resourceId',
          'resourceImageUrl',
          'resourceName',
          'resources',
          'serviceAllocationId',
          'serviceId',
          'serviceImageUrl',
          'serviceName',
          'smsConfirmationSent',
          'smsReminderSent',
          'startDateTime',
          'status',
          'stripeChargeId',
          'stripeRefundId',
          'time',
          'timezone',
          'timezoneIana',
          'timezoneId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppointmentViewModel' })

export type AppointmentViewModel = Schema.Schema.Type<typeof AppointmentViewModelSchema>

export const AppointmentListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(AppointmentViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppointmentListViewModel' })

export type AppointmentListViewModel = Schema.Schema.Type<typeof AppointmentListViewModelSchema>

export const AppointmentReminderViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    emailFirstReminder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    emailFirstReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    emailSecondReminder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    emailSecondReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smsFirstReminder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smsFirstReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smsSecondReminder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smsSecondReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'emailFirstReminder',
          'emailFirstReminderInterval',
          'emailSecondReminder',
          'emailSecondReminderInterval',
          'smsFirstReminder',
          'smsFirstReminderInterval',
          'smsSecondReminder',
          'smsSecondReminderInterval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppointmentReminderViewModel' })

export type AppointmentReminderViewModel = Schema.Schema.Type<
  typeof AppointmentReminderViewModelSchema
>

export const AppointmentRemindersInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    emailFirstReminder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    emailFirstReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    emailSecondReminder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    emailSecondReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smsFirstReminder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    smsFirstReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smsSecondReminder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    smsSecondReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'emailFirstReminder',
          'emailFirstReminderInterval',
          'emailSecondReminder',
          'emailSecondReminderInterval',
          'smsFirstReminder',
          'smsFirstReminderInterval',
          'smsSecondReminder',
          'smsSecondReminderInterval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppointmentRemindersInputModel' })

export type AppointmentRemindersInputModel = Schema.Schema.Type<
  typeof AppointmentRemindersInputModelSchema
>

export const AuthorizedCompanyViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'object'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AuthorizedCompanyViewModel' })

export type AuthorizedCompanyViewModel = Schema.Schema.Type<typeof AuthorizedCompanyViewModelSchema>

export const AuthorizedCompanyListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(AuthorizedCompanyViewModelSchema))),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'email', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AuthorizedCompanyListViewModel' })

export type AuthorizedCompanyListViewModel = Schema.Schema.Type<
  typeof AuthorizedCompanyListViewModelSchema
>

export const WeekDayInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
    ),
  )
  .annotate({ identifier: 'WeekDayInputModel' })

export type WeekDayInputModel = Schema.Schema.Type<typeof WeekDayInputModelSchema>

export const AvailabilityInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(WeekDayInputModelSchema),
    mon: Schema.optionalKey(WeekDayInputModelSchema),
    sat: Schema.optionalKey(WeekDayInputModelSchema),
    sun: Schema.optionalKey(WeekDayInputModelSchema),
    thu: Schema.optionalKey(WeekDayInputModelSchema),
    tue: Schema.optionalKey(WeekDayInputModelSchema),
    wed: Schema.optionalKey(WeekDayInputModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AvailabilityInputModel' })

export type AvailabilityInputModel = Schema.Schema.Type<typeof AvailabilityInputModelSchema>

export const WeekDayViewModel2Schema = Schema.StructWithRest(
  Schema.Struct({
    displayEndTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayStartTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['displayEndTime', 'displayStartTime', 'endTime', 'startTime'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WeekDayViewModel2' })

export type WeekDayViewModel2 = Schema.Schema.Type<typeof WeekDayViewModel2Schema>

export const AvailabilityViewModel2Schema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(WeekDayViewModel2Schema),
    mon: Schema.optionalKey(WeekDayViewModel2Schema),
    sat: Schema.optionalKey(WeekDayViewModel2Schema),
    sun: Schema.optionalKey(WeekDayViewModel2Schema),
    thu: Schema.optionalKey(WeekDayViewModel2Schema),
    tue: Schema.optionalKey(WeekDayViewModel2Schema),
    wed: Schema.optionalKey(WeekDayViewModel2Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AvailabilityViewModel2' })

export type AvailabilityViewModel2 = Schema.Schema.Type<typeof AvailabilityViewModel2Schema>

export const BusinessDefaultsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    autoUpdateCustomer: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    businessNotification: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    customerCity: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    customerState: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    emailInfo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableUtcTimezone: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoUpdateCustomer',
          'businessNotification',
          'customerCity',
          'customerState',
          'emailInfo',
          'enableUtcTimezone',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessDefaultsInputModel' })

export type BusinessDefaultsInputModel = Schema.Schema.Type<typeof BusinessDefaultsInputModelSchema>

export const BusinessDefaultsUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    autoUpdateCustomer: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    businessNotification: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    customerCity: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    customerState: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    emailInfo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableUtcTimezone: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoUpdateCustomer',
          'businessNotification',
          'customerCity',
          'customerState',
          'emailInfo',
          'enableUtcTimezone',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessDefaultsUpdateModel' })

export type BusinessDefaultsUpdateModel = Schema.Schema.Type<
  typeof BusinessDefaultsUpdateModelSchema
>

export const BusinessDefaultsViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    autoUpdateCustomer: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    businessNotification: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    customerCity: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    customerState: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    emailInfo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableUtcTimezone: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoUpdateCustomer',
          'businessNotification',
          'customerCity',
          'customerState',
          'emailInfo',
          'enableUtcTimezone',
          'object',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessDefaultsViewModel' })

export type BusinessDefaultsViewModel = Schema.Schema.Type<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessClosed: Schema.optionalKey(Schema.Boolean),
    holidayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publicHolidayId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['businessClosed', 'holidayName', 'id', 'publicHolidayId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessHolidayViewModel' })

export type BusinessHolidayViewModel = Schema.Schema.Type<typeof BusinessHolidayViewModelSchema>

export const BusinessHourInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
      }),
    ),
    is24Hours: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
      }),
    ),
    isOpen: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endTime', 'is24Hours', 'isOpen', 'startTime'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessHourInputModel' })

export type BusinessHourInputModel = Schema.Schema.Type<typeof BusinessHourInputModelSchema>

export const BusinessHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    is24Hours: Schema.optionalKey(Schema.Boolean),
    isOpen: Schema.optionalKey(Schema.Boolean),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endTime', 'is24Hours', 'isOpen', 'startTime'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessHourViewModel' })

export type BusinessHourViewModel = Schema.Schema.Type<typeof BusinessHourViewModelSchema>

export const BusinessHoursInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(BusinessHourInputModelSchema),
    mon: Schema.optionalKey(BusinessHourInputModelSchema),
    sat: Schema.optionalKey(BusinessHourInputModelSchema),
    sun: Schema.optionalKey(BusinessHourInputModelSchema),
    thu: Schema.optionalKey(BusinessHourInputModelSchema),
    tue: Schema.optionalKey(BusinessHourInputModelSchema),
    wed: Schema.optionalKey(BusinessHourInputModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessHoursInputModel' })

export type BusinessHoursInputModel = Schema.Schema.Type<typeof BusinessHoursInputModelSchema>

export const BusinessHoursUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(BusinessHourInputModelSchema),
    mon: Schema.optionalKey(BusinessHourInputModelSchema),
    sat: Schema.optionalKey(BusinessHourInputModelSchema),
    sun: Schema.optionalKey(BusinessHourInputModelSchema),
    thu: Schema.optionalKey(BusinessHourInputModelSchema),
    tue: Schema.optionalKey(BusinessHourInputModelSchema),
    wed: Schema.optionalKey(BusinessHourInputModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessHoursUpdateModel' })

export type BusinessHoursUpdateModel = Schema.Schema.Type<typeof BusinessHoursUpdateModelSchema>

export const BusinessHoursViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(BusinessHourViewModelSchema),
    mon: Schema.optionalKey(BusinessHourViewModelSchema),
    sat: Schema.optionalKey(BusinessHourViewModelSchema),
    sun: Schema.optionalKey(BusinessHourViewModelSchema),
    thu: Schema.optionalKey(BusinessHourViewModelSchema),
    tue: Schema.optionalKey(BusinessHourViewModelSchema),
    wed: Schema.optionalKey(BusinessHourViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessHoursViewModel' })

export type BusinessHoursViewModel = Schema.Schema.Type<typeof BusinessHoursViewModelSchema>

export const BusinessPermissionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    access: Schema.optionalKey(Schema.NullOr(Schema.String)),
    function: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['access', 'function', 'object', 'role'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BusinessPermissionViewModel' })

export type BusinessPermissionViewModel = Schema.Schema.Type<
  typeof BusinessPermissionViewModelSchema
>

export const BusinessPermissionListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessPermissionViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessPermissionListViewModel' })

export type BusinessPermissionListViewModel = Schema.Schema.Type<
  typeof BusinessPermissionListViewModelSchema
>

export const BusinessServiceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'object', 'serviceId', 'serviceName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BusinessServiceViewModel' })

export type BusinessServiceViewModel = Schema.Schema.Type<typeof BusinessServiceViewModelSchema>

export const BusinessServiceListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessServiceViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessServiceListViewModel' })

export type BusinessServiceListViewModel = Schema.Schema.Type<
  typeof BusinessServiceListViewModelSchema
>

export const BusinessUserInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    role: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sendRegistrationInvite: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['email', 'locationId', 'name', 'resourceId', 'role', 'sendRegistrationInvite'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessUserInputModel' })

export type BusinessUserInputModel = Schema.Schema.Type<typeof BusinessUserInputModelSchema>

export const BusinessUserPermissionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    access: Schema.optionalKey(Schema.NullOr(Schema.String)),
    function: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['access', 'function', 'object'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BusinessUserPermissionViewModel' })

export type BusinessUserPermissionViewModel = Schema.Schema.Type<
  typeof BusinessUserPermissionViewModelSchema
>

export const BusinessUserViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    businessName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    identityAccount: Schema.optionalKey(Schema.Boolean),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    permissions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BusinessUserPermissionViewModelSchema)),
    ),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountId',
          'businessName',
          'email',
          'id',
          'identityAccount',
          'locationId',
          'name',
          'object',
          'permissions',
          'resourceId',
          'resourceName',
          'role',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessUserViewModel' })

export type BusinessUserViewModel = Schema.Schema.Type<typeof BusinessUserViewModelSchema>

export const BusinessUserListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessUserViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessUserListViewModel' })

export type BusinessUserListViewModel = Schema.Schema.Type<typeof BusinessUserListViewModelSchema>

export const BusinessUserUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    role: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sendRegistrationInvite: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['email', 'name', 'resourceId', 'role', 'sendRegistrationInvite'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessUserUpdateModel' })

export type BusinessUserUpdateModel = Schema.Schema.Type<typeof BusinessUserUpdateModelSchema>

export const CalendarAuthViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    calendarAuthUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['calendarAuthUrl', 'calendarId', 'object'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CalendarAuthViewModel' })

export type CalendarAuthViewModel = Schema.Schema.Type<typeof CalendarAuthViewModelSchema>

export const RepeatInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    monthDay: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    monthType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weekdays: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['frequency', 'interval', 'monthDay', 'monthType', 'weekdays'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RepeatInputModel' })

export type RepeatInputModel = Schema.Schema.Type<typeof RepeatInputModelSchema>

export const CalendarBlockInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endDate', 'endTime', 'reason', 'repeat', 'repeats', 'startDate', 'startTime'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CalendarBlockInputModel' })

export type CalendarBlockInputModel = Schema.Schema.Type<typeof CalendarBlockInputModelSchema>

export const RepeatViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monthDay: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monthType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weekdays: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['frequency', 'interval', 'monthDay', 'monthType', 'weekdays'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RepeatViewModel' })

export type RepeatViewModel = Schema.Schema.Type<typeof RepeatViewModelSchema>

export const CalendarBlockViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatViewModelSchema),
    repeats: Schema.optionalKey(Schema.Boolean),
    startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'calendarId',
          'deletedStatus',
          'deletedTime',
          'endDate',
          'endTime',
          'id',
          'locationId',
          'object',
          'reason',
          'repeat',
          'repeats',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CalendarBlockViewModel' })

export type CalendarBlockViewModel = Schema.Schema.Type<typeof CalendarBlockViewModelSchema>

export const CalendarBlockListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(CalendarBlockViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CalendarBlockListViewModel' })

export type CalendarBlockListViewModel = Schema.Schema.Type<typeof CalendarBlockListViewModelSchema>

export const CalendarBlockUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endDate', 'endTime', 'reason', 'repeat', 'repeats', 'startDate', 'startTime'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CalendarBlockUpdateModel' })

export type CalendarBlockUpdateModel = Schema.Schema.Type<typeof CalendarBlockUpdateModelSchema>

export const CalendarHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CalendarHourViewModel' })

export type CalendarHourViewModel = Schema.Schema.Type<typeof CalendarHourViewModelSchema>

export const CalendarHoursViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(CalendarHourViewModelSchema),
    mon: Schema.optionalKey(CalendarHourViewModelSchema),
    sat: Schema.optionalKey(CalendarHourViewModelSchema),
    sun: Schema.optionalKey(CalendarHourViewModelSchema),
    thu: Schema.optionalKey(CalendarHourViewModelSchema),
    tue: Schema.optionalKey(CalendarHourViewModelSchema),
    wed: Schema.optionalKey(CalendarHourViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CalendarHoursViewModel' })

export type CalendarHoursViewModel = Schema.Schema.Type<typeof CalendarHoursViewModelSchema>

export const CompanyDomainInputModelSchema = Schema.StructWithRest(
  Schema.Struct({ domain: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  .annotate({ identifier: 'CompanyDomainInputModel' })

export type CompanyDomainInputModel = Schema.Schema.Type<typeof CompanyDomainInputModelSchema>

export const CompanyDomainViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    domain: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['domain', 'id', 'object'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CompanyDomainViewModel' })

export type CompanyDomainViewModel = Schema.Schema.Type<typeof CompanyDomainViewModelSchema>

export const CompanyDomainListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(CompanyDomainViewModelSchema))),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'object', 'url'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CompanyDomainListViewModel' })

export type CompanyDomainListViewModel = Schema.Schema.Type<typeof CompanyDomainListViewModelSchema>

export const CompanyDomainUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({ domain: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  .annotate({ identifier: 'CompanyDomainUpdateModel' })

export type CompanyDomainUpdateModel = Schema.Schema.Type<typeof CompanyDomainUpdateModelSchema>

export const CompanyInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressLine2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disableEmailAndSmsNotifications: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationFromEmailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationFromName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registrationEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reminderWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    webhookSignatureHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addressLine1',
          'addressLine2',
          'bookingWebhookUrl',
          'city',
          'country',
          'customerWebhookUrl',
          'disableEmailAndSmsNotifications',
          'email',
          'fax',
          'name',
          'notificationFromEmailAddress',
          'notificationFromName',
          'phone',
          'postalCode',
          'registrationEmail',
          'reminderWebhookUrl',
          'resourceWebhookUrl',
          'state',
          'timezoneName',
          'webhookSignatureHash',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CompanyInputModel' })

export type CompanyInputModel = Schema.Schema.Type<typeof CompanyInputModelSchema>

export const CompanyUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressLine2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disableEmailAndSmsNotifications: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationFromEmailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationFromName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registrationEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reminderWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    webhookSignatureHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addressLine1',
          'addressLine2',
          'bookingWebhookUrl',
          'city',
          'country',
          'customerWebhookUrl',
          'disableEmailAndSmsNotifications',
          'email',
          'fax',
          'name',
          'notificationFromEmailAddress',
          'notificationFromName',
          'phone',
          'postalCode',
          'registrationEmail',
          'reminderWebhookUrl',
          'resourceWebhookUrl',
          'state',
          'timezoneName',
          'webhookSignatureHash',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CompanyUpdateModel' })

export type CompanyUpdateModel = Schema.Schema.Type<typeof CompanyUpdateModelSchema>

export const CompanyViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressLine2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clientId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clientSecret: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disableEmailAndSmsNotifications: Schema.optionalKey(Schema.Boolean),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationFromEmailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationFromName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registrationDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registrationEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reminderWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceWebhookUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    webhookSignatureHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addressLine1',
          'addressLine2',
          'bookingWebhookUrl',
          'city',
          'clientId',
          'clientSecret',
          'country',
          'customerWebhookUrl',
          'deletedStatus',
          'deletedTime',
          'disableEmailAndSmsNotifications',
          'email',
          'fax',
          'id',
          'name',
          'notificationFromEmailAddress',
          'notificationFromName',
          'object',
          'phone',
          'postalCode',
          'registrationDate',
          'registrationEmail',
          'reminderWebhookUrl',
          'resourceWebhookUrl',
          'state',
          'timezoneId',
          'timezoneName',
          'webhookSignatureHash',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CompanyViewModel' })

export type CompanyViewModel = Schema.Schema.Type<typeof CompanyViewModelSchema>

export const ContactInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessPhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessPhoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    conferenceInfo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    homePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mobilePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preferredPhoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skypeUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessPhone',
          'businessPhoneExt',
          'conferenceInfo',
          'homePhone',
          'mobilePhone',
          'preferredPhoneType',
          'skypeUsername',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ContactInputModel' })

export type ContactInputModel = Schema.Schema.Type<typeof ContactInputModelSchema>

export const ContactUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessPhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessPhoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    conferenceInfo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    homePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mobilePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preferredPhoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skypeUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessPhone',
          'businessPhoneExt',
          'conferenceInfo',
          'homePhone',
          'mobilePhone',
          'preferredPhoneType',
          'skypeUsername',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ContactUpdateModel' })

export type ContactUpdateModel = Schema.Schema.Type<typeof ContactUpdateModelSchema>

export const ContactViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessPhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessPhoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    conferenceInfo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    homePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mobilePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skypeUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessPhone',
          'businessPhoneExt',
          'conferenceInfo',
          'homePhone',
          'mobilePhone',
          'phoneType',
          'skypeUsername',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ContactViewModel' })

export type ContactViewModel = Schema.Schema.Type<typeof ContactViewModelSchema>

export const ContentResultSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statusCode: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content', 'contentType', 'statusCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ContentResult' })

export type ContentResult = Schema.Schema.Type<typeof ContentResultSchema>

export const CustomFieldInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    field1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field10: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field4: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field5: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field6: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field7: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field8: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field9: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'field1',
          'field10',
          'field2',
          'field3',
          'field4',
          'field5',
          'field6',
          'field7',
          'field8',
          'field9',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomFieldInputModel' })

export type CustomFieldInputModel = Schema.Schema.Type<typeof CustomFieldInputModelSchema>

export const CustomFieldUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    field1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field10: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field4: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field5: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field6: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field7: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field8: Schema.optionalKey(Schema.NullOr(Schema.String)),
    field9: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'field1',
          'field10',
          'field2',
          'field3',
          'field4',
          'field5',
          'field6',
          'field7',
          'field8',
          'field9',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomFieldUpdateModel' })

export type CustomFieldUpdateModel = Schema.Schema.Type<typeof CustomFieldUpdateModelSchema>

export const CustomerViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressViewModelSchema),
    birthdate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    companyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contact: Schema.optionalKey(ContactViewModelSchema),
    createdBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdOn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFields: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, CustomFieldViewModelSchema)),
    ),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailInfo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    emailPromotion: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    firstname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    inviteEmailSent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastVisitDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    latitude: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longitude: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modifiedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modifiedOn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registeredBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registrationDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stripeCustomerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    verificationDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    verifiedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    welcomeEmailSent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'birthdate',
          'businessName',
          'companyName',
          'contact',
          'createdBy',
          'createdOn',
          'customFields',
          'deletedStatus',
          'deletedTime',
          'disabled',
          'email',
          'emailInfo',
          'emailPromotion',
          'firstname',
          'gender',
          'groupId',
          'id',
          'inviteEmailSent',
          'lastVisitDate',
          'lastname',
          'latitude',
          'locationId',
          'longitude',
          'modifiedBy',
          'modifiedOn',
          'name',
          'notificationType',
          'object',
          'registeredBy',
          'registrationDate',
          'resourceId',
          'stripeCustomerId',
          'subscriptionId',
          'verificationDate',
          'verifiedBy',
          'welcomeEmailSent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomerViewModel' })

export type CustomerViewModel = Schema.Schema.Type<typeof CustomerViewModelSchema>

export const CustomerListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomerViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomerListViewModel' })

export type CustomerListViewModel = Schema.Schema.Type<typeof CustomerListViewModelSchema>

export const CustomerPrivacyViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointments: Schema.optionalKey(Schema.NullOr(Schema.Array(AppointmentViewModelSchema))),
    customer: Schema.optionalKey(CustomerViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['appointments', 'customer'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomerPrivacyViewModel' })

export type CustomerPrivacyViewModel = Schema.Schema.Type<typeof CustomerPrivacyViewModelSchema>

export const EmailTemplateInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    templateContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    templateName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['templateContent', 'templateName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EmailTemplateInputModel' })

export type EmailTemplateInputModel = Schema.Schema.Type<typeof EmailTemplateInputModelSchema>

export const EmailTemplateViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    customized: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['customized', 'description', 'name', 'object', 'scope'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EmailTemplateViewModel' })

export type EmailTemplateViewModel = Schema.Schema.Type<typeof EmailTemplateViewModelSchema>

export const EmailTemplateListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(EmailTemplateViewModelSchema))),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'object', 'total', 'url'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EmailTemplateListViewModel' })

export type EmailTemplateListViewModel = Schema.Schema.Type<typeof EmailTemplateListViewModelSchema>

export const GoogleServiceAccountCredsSchema = Schema.StructWithRest(
  Schema.Struct({
    auth_provider_x509_cert_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    auth_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_x509_cert_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    private_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    private_key_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    token_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'auth_provider_x509_cert_url',
          'auth_uri',
          'client_email',
          'client_id',
          'client_x509_cert_url',
          'private_key',
          'private_key_id',
          'project_id',
          'token_uri',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GoogleServiceAccountCreds' })

export type GoogleServiceAccountCreds = Schema.Schema.Type<typeof GoogleServiceAccountCredsSchema>

export const OnlineSettingsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookAheadUnit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookAheadValue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookInAdvance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookingTimerMins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    customerBookingsPerDay: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    enableWorldTimezones: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bookAheadUnit',
          'bookAheadValue',
          'bookInAdvance',
          'bookingTimerMins',
          'customerBookingsPerDay',
          'enableWorldTimezones',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OnlineSettingsInputModel' })

export type OnlineSettingsInputModel = Schema.Schema.Type<typeof OnlineSettingsInputModelSchema>

export const LocationInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressInputModelSchema),
    adminEmail: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Field is required.' }),
    ),
    adminName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'This field is no longer required and has been deprecated.',
      }),
    ),
    appointmentReminders: Schema.optionalKey(AppointmentRemindersInputModelSchema),
    businessHours: Schema.optionalKey(BusinessHoursInputModelSchema),
    defaults: Schema.optionalKey(BusinessDefaultsInputModelSchema),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    friendlyId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
      }),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
      }),
    ),
    regionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    settings: Schema.optionalKey(OnlineSettingsInputModelSchema),
    timezoneName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
      }),
    ),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'adminEmail',
          'adminName',
          'appointmentReminders',
          'businessHours',
          'defaults',
          'email',
          'fax',
          'friendlyId',
          'name',
          'phone',
          'regionId',
          'settings',
          'timezoneName',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LocationInputModel' })

export type LocationInputModel = Schema.Schema.Type<typeof LocationInputModelSchema>

export const OnlineSettingsViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availabilityForm: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookAheadUnit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookAheadValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookInAdvance: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookWithAccount: Schema.optionalKey(Schema.Boolean),
    bookingConfirmationMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingPolicy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingTimerMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    businessId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    companyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerBookingsPerDay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customerVerification: Schema.optionalKey(Schema.Boolean),
    defaultService: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    defaultToCustomerTimezone: Schema.optionalKey(Schema.Boolean),
    disableAuthorization: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableWorldTimezones: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enabled: Schema.optionalKey(Schema.Boolean),
    familyMembersEnabled: Schema.optionalKey(Schema.Boolean),
    firstAvailable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    formFlow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hideBreadCrumbNav: Schema.optionalKey(Schema.Boolean),
    hideContinueBooking: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    hideLocationNav: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    hideNavBar: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    hideServiceGroupsNav: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    hideServicesNav: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lateCancelAction: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lateCancelHours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lateRescheduleAction: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lateRescheduleHours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    liveMode: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceAnyLabel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceLabel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceSelection: Schema.optionalKey(Schema.Boolean),
    returnToAvailability: Schema.optionalKey(Schema.Boolean),
    returnToService: Schema.optionalKey(Schema.Boolean),
    serviceLabel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showBusinessLogo: Schema.optionalKey(Schema.Boolean),
    showOnSchedLogo: Schema.optionalKey(Schema.Boolean),
    showServiceGroups: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availabilityForm',
          'bookAheadUnit',
          'bookAheadValue',
          'bookInAdvance',
          'bookWithAccount',
          'bookingConfirmationMessage',
          'bookingMessage',
          'bookingPolicy',
          'bookingTimerMins',
          'businessId',
          'companyId',
          'customerBookingsPerDay',
          'customerVerification',
          'defaultService',
          'defaultToCustomerTimezone',
          'disableAuthorization',
          'enableWorldTimezones',
          'enabled',
          'familyMembersEnabled',
          'firstAvailable',
          'formFlow',
          'hideBreadCrumbNav',
          'hideContinueBooking',
          'hideLocationNav',
          'hideNavBar',
          'hideServiceGroupsNav',
          'hideServicesNav',
          'id',
          'lateCancelAction',
          'lateCancelHours',
          'lateRescheduleAction',
          'lateRescheduleHours',
          'liveMode',
          'locationId',
          'object',
          'resourceAnyLabel',
          'resourceLabel',
          'resourceSelection',
          'returnToAvailability',
          'returnToService',
          'serviceLabel',
          'showBusinessLogo',
          'showOnSchedLogo',
          'showServiceGroups',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OnlineSettingsViewModel' })

export type OnlineSettingsViewModel = Schema.Schema.Type<typeof OnlineSettingsViewModelSchema>

export const TravelViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    distance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proximity: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startLat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startLon: Schema.optionalKey(Schema.NullOr(Schema.String)),
    units: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['distance', 'proximity', 'startAddress', 'startLat', 'startLon', 'units'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TravelViewModel' })

export type TravelViewModel = Schema.Schema.Type<typeof TravelViewModelSchema>

export const LocationViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressViewModelSchema),
    adminEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    adminName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    appointmentReminders: Schema.optionalKey(AppointmentReminderViewModelSchema),
    businessHolidays: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BusinessHolidayViewModelSchema)),
    ),
    businessHours: Schema.optionalKey(BusinessHoursViewModelSchema),
    companyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    companyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaults: Schema.optionalKey(BusinessDefaultsViewModelSchema),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    friendlyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    latitude: Schema.optionalKey(Schema.Number),
    logo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longitude: Schema.optionalKey(Schema.Number),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    primaryBusiness: Schema.optionalKey(Schema.Boolean),
    primaryCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    regionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    services: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessServiceViewModelSchema))),
    settings: Schema.optionalKey(OnlineSettingsViewModelSchema),
    timezoneIana: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneOffset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    travel: Schema.optionalKey(TravelViewModelSchema),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'adminEmail',
          'adminName',
          'appointmentReminders',
          'businessHolidays',
          'businessHours',
          'companyId',
          'companyName',
          'defaults',
          'email',
          'fax',
          'friendlyId',
          'id',
          'imageUrl',
          'latitude',
          'logo',
          'longitude',
          'name',
          'object',
          'phone',
          'primaryBusiness',
          'primaryCalendarId',
          'regionId',
          'services',
          'settings',
          'timezoneIana',
          'timezoneId',
          'timezoneOffset',
          'travel',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LocationViewModel' })

export type LocationViewModel = Schema.Schema.Type<typeof LocationViewModelSchema>

export const LocationListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(LocationViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LocationListViewModel' })

export type LocationListViewModel = Schema.Schema.Type<typeof LocationListViewModelSchema>

export const OnlineSettingsUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookAheadUnit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookAheadValue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookInAdvance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookingTimerMins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    customerBookingsPerDay: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    enableWorldTimezones: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bookAheadUnit',
          'bookAheadValue',
          'bookInAdvance',
          'bookingTimerMins',
          'customerBookingsPerDay',
          'enableWorldTimezones',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OnlineSettingsUpdateModel' })

export type OnlineSettingsUpdateModel = Schema.Schema.Type<typeof OnlineSettingsUpdateModelSchema>

export const LocationUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressUpdateModelSchema),
    adminEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    adminName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    appointmentReminders: Schema.optionalKey(AppointmentRemindersInputModelSchema),
    businessHours: Schema.optionalKey(BusinessHoursUpdateModelSchema),
    defaults: Schema.optionalKey(BusinessDefaultsUpdateModelSchema),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    friendlyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    regionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    settings: Schema.optionalKey(OnlineSettingsUpdateModelSchema),
    timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'adminEmail',
          'adminName',
          'appointmentReminders',
          'businessHours',
          'defaults',
          'email',
          'fax',
          'friendlyId',
          'name',
          'phone',
          'regionId',
          'settings',
          'timezoneName',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LocationUpdateModel' })

export type LocationUpdateModel = Schema.Schema.Type<typeof LocationUpdateModelSchema>

export const LocationsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(LocationInputModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['locations'].includes(key))),
  )
  .annotate({ identifier: 'LocationsInputModel' })

export type LocationsInputModel = Schema.Schema.Type<typeof LocationsInputModelSchema>

export const MasterEmailTemplateSettingsViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    centerEmailContent: Schema.optionalKey(Schema.Boolean),
    centerEmailContentPanel: Schema.optionalKey(Schema.Boolean),
    centerEmailFooter: Schema.optionalKey(Schema.Boolean),
    contentBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerFontSize: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerLogoHeight: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerLogoPadding: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerPanelEmailContact: Schema.optionalKey(Schema.Boolean),
    footerPanelPhoneContact: Schema.optionalKey(Schema.Boolean),
    footerPanelWebsiteContact: Schema.optionalKey(Schema.Boolean),
    headerLogoHeight: Schema.optionalKey(Schema.NullOr(Schema.String)),
    headerLogoPadding: Schema.optionalKey(Schema.NullOr(Schema.String)),
    panelBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    panelColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    panelLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    privacyPolicyLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showContentPanel: Schema.optionalKey(Schema.Boolean),
    showFooterLogo: Schema.optionalKey(Schema.Boolean),
    showFooterPanel: Schema.optionalKey(Schema.Boolean),
    showHeaderLogo: Schema.optionalKey(Schema.Boolean),
    showHeaderPanel: Schema.optionalKey(Schema.Boolean),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'centerEmailContent',
          'centerEmailContentPanel',
          'centerEmailFooter',
          'contentBackgroundColor',
          'contentColor',
          'contentLinkColor',
          'emailBackgroundColor',
          'emailColor',
          'emailLinkColor',
          'footerFontSize',
          'footerLogoHeight',
          'footerLogoPadding',
          'footerPanelEmailContact',
          'footerPanelPhoneContact',
          'footerPanelWebsiteContact',
          'headerLogoHeight',
          'headerLogoPadding',
          'panelBackgroundColor',
          'panelColor',
          'panelLinkColor',
          'privacyPolicyLink',
          'showContentPanel',
          'showFooterLogo',
          'showFooterPanel',
          'showHeaderLogo',
          'showHeaderPanel',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MasterEmailTemplateSettingsViewModel' })

export type MasterEmailTemplateSettingsViewModel = Schema.Schema.Type<
  typeof MasterEmailTemplateSettingsViewModelSchema
>

export const MasterTemplateSettingsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    centerEmailContent: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    centerEmailContentPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    centerEmailFooter: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    contentBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerFontSize: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerLogoHeight: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerLogoPadding: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footerPanelEmailContact: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    footerPanelPhoneContact: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    footerPanelWebsiteContact: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    headerLogoHeight: Schema.optionalKey(Schema.NullOr(Schema.String)),
    headerLogoPadding: Schema.optionalKey(Schema.NullOr(Schema.String)),
    panelBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    panelColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    panelLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    privacyPolicyLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showContentPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    showFooterLogo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    showFooterPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    showHeaderLogo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    showHeaderPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'centerEmailContent',
          'centerEmailContentPanel',
          'centerEmailFooter',
          'contentBackgroundColor',
          'contentColor',
          'contentLinkColor',
          'emailBackgroundColor',
          'emailColor',
          'emailLinkColor',
          'footerFontSize',
          'footerLogoHeight',
          'footerLogoPadding',
          'footerPanelEmailContact',
          'footerPanelPhoneContact',
          'footerPanelWebsiteContact',
          'headerLogoHeight',
          'headerLogoPadding',
          'panelBackgroundColor',
          'panelColor',
          'panelLinkColor',
          'privacyPolicyLink',
          'showContentPanel',
          'showFooterLogo',
          'showFooterPanel',
          'showHeaderLogo',
          'showHeaderPanel',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MasterTemplateSettingsInputModel' })

export type MasterTemplateSettingsInputModel = Schema.Schema.Type<
  typeof MasterTemplateSettingsInputModelSchema
>

export const PhoneViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessPhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessPhoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    homePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mobilePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['businessPhone', 'businessPhoneExt', 'homePhone', 'mobilePhone', 'phoneType'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'PhoneViewModel' })

export type PhoneViewModel = Schema.Schema.Type<typeof PhoneViewModelSchema>

export const RegionInputModelSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'RegionInputModel' })

export type RegionInputModel = Schema.Schema.Type<typeof RegionInputModelSchema>

export const RegionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'object'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RegionViewModel' })

export type RegionViewModel = Schema.Schema.Type<typeof RegionViewModelSchema>

export const RegionListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(RegionViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RegionListViewModel' })

export type RegionListViewModel = Schema.Schema.Type<typeof RegionListViewModelSchema>

export const RegionUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'RegionUpdateModel' })

export type RegionUpdateModel = Schema.Schema.Type<typeof RegionUpdateModelSchema>

export const RepeatUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    monthDay: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    monthType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weekdays: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['frequency', 'interval', 'monthDay', 'monthType', 'weekdays'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RepeatUpdateModel' })

export type RepeatUpdateModel = Schema.Schema.Type<typeof RepeatUpdateModelSchema>

export const ResourceAllocationInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endDate', 'endTime', 'reason', 'repeat', 'repeats', 'startDate', 'startTime'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceAllocationInputModel' })

export type ResourceAllocationInputModel = Schema.Schema.Type<
  typeof ResourceAllocationInputModelSchema
>

export const ResourceAllocationViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatViewModelSchema),
    repeats: Schema.optionalKey(Schema.Boolean),
    resourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessId',
          'deletedStatus',
          'deletedTime',
          'endDate',
          'endTime',
          'id',
          'object',
          'reason',
          'repeat',
          'repeats',
          'resourceId',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceAllocationViewModel' })

export type ResourceAllocationViewModel = Schema.Schema.Type<
  typeof ResourceAllocationViewModelSchema
>

export const ResourceAllocationListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceAllocationViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceAllocationListViewModel' })

export type ResourceAllocationListViewModel = Schema.Schema.Type<
  typeof ResourceAllocationListViewModelSchema
>

export const ResourceAllocationUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endDate', 'endTime', 'reason', 'repeat', 'repeats', 'startDate', 'startTime'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceAllocationUpdateModel' })

export type ResourceAllocationUpdateModel = Schema.Schema.Type<
  typeof ResourceAllocationUpdateModelSchema
>

export const ResourceAvailabilityViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ignoreBusinessHours: Schema.optionalKey(Schema.Boolean),
    resourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceTzo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    weekdays: Schema.optionalKey(AvailabilityViewModel2Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessId',
          'ignoreBusinessHours',
          'resourceId',
          'resourceName',
          'resourceTzo',
          'weekdays',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceAvailabilityViewModel' })

export type ResourceAvailabilityViewModel = Schema.Schema.Type<
  typeof ResourceAvailabilityViewModelSchema
>

export const ResourceBlockInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    allDay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allDay',
          'endDate',
          'endTime',
          'reason',
          'repeat',
          'repeats',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceBlockInputModel' })

export type ResourceBlockInputModel = Schema.Schema.Type<typeof ResourceBlockInputModelSchema>

export const ResourceBlockViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatViewModelSchema),
    repeats: Schema.optionalKey(Schema.Boolean),
    resourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessId',
          'deletedStatus',
          'deletedTime',
          'endDate',
          'endTime',
          'id',
          'object',
          'reason',
          'repeat',
          'repeats',
          'resourceId',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceBlockViewModel' })

export type ResourceBlockViewModel = Schema.Schema.Type<typeof ResourceBlockViewModelSchema>

export const ResourceBlockListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceBlockViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceBlockListViewModel' })

export type ResourceBlockListViewModel = Schema.Schema.Type<typeof ResourceBlockListViewModelSchema>

export const ResourceBlockUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    allDay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allDay',
          'endDate',
          'endTime',
          'reason',
          'repeat',
          'repeats',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceBlockUpdateModel' })

export type ResourceBlockUpdateModel = Schema.Schema.Type<typeof ResourceBlockUpdateModelSchema>

export const ResourceOptionsUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bioLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingNotification: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    calendarAvailability: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar',
      }),
    ),
    displayColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    effectiveDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    googleCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hourly: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ignoreBusinessHours: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    notificationType: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '0 = None, 1=Online Bookings 2=All Bookings.',
      }),
    ),
    outlookCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bioLink',
          'bookingNotification',
          'calendarAvailability',
          'displayColor',
          'effectiveDate',
          'gender',
          'googleCalendarId',
          'hourly',
          'ignoreBusinessHours',
          'notificationType',
          'outlookCalendarId',
          'sortKey',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceOptionsUpdateModel' })

export type ResourceOptionsUpdateModel = Schema.Schema.Type<typeof ResourceOptionsUpdateModelSchema>

export const ResourceBulkUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressUpdateModelSchema),
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    contact: Schema.optionalKey(ContactUpdateModelSchema),
    customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(ResourceOptionsUpdateModelSchema),
    recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    serviceIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'availability',
          'contact',
          'customFields',
          'description',
          'email',
          'groupId',
          'id',
          'name',
          'options',
          'recurringAvailability',
          'serviceIds',
          'timezoneId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceBulkUpdateModel' })

export type ResourceBulkUpdateModel = Schema.Schema.Type<typeof ResourceBulkUpdateModelSchema>

export const ResourceGroupInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'email', 'locationId', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceGroupInputModel' })

export type ResourceGroupInputModel = Schema.Schema.Type<typeof ResourceGroupInputModelSchema>

export const ResourceGroupViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookingNotification: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bookingNotification',
          'deletedStatus',
          'deletedTime',
          'description',
          'email',
          'id',
          'locationId',
          'name',
          'object',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceGroupViewModel' })

export type ResourceGroupViewModel = Schema.Schema.Type<typeof ResourceGroupViewModelSchema>

export const ResourceGroupListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceGroupViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceGroupListViewModel' })

export type ResourceGroupListViewModel = Schema.Schema.Type<typeof ResourceGroupListViewModelSchema>

export const ResourceGroupUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'email', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResourceGroupUpdateModel' })

export type ResourceGroupUpdateModel = Schema.Schema.Type<typeof ResourceGroupUpdateModelSchema>

export const ResourceHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResourceHourViewModel' })

export type ResourceHourViewModel = Schema.Schema.Type<typeof ResourceHourViewModelSchema>

export const ResourceHoursViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(ResourceHourViewModelSchema),
    mon: Schema.optionalKey(ResourceHourViewModelSchema),
    sat: Schema.optionalKey(ResourceHourViewModelSchema),
    sun: Schema.optionalKey(ResourceHourViewModelSchema),
    thu: Schema.optionalKey(ResourceHourViewModelSchema),
    tue: Schema.optionalKey(ResourceHourViewModelSchema),
    wed: Schema.optionalKey(ResourceHourViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceHoursViewModel' })

export type ResourceHoursViewModel = Schema.Schema.Type<typeof ResourceHoursViewModelSchema>

export const ResourceImageInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    imageFileData: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['imageFileData', 'imageFileName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResourceImageInputModel' })

export type ResourceImageInputModel = Schema.Schema.Type<typeof ResourceImageInputModelSchema>

export const ResourceOptionsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bioLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingNotification: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    calendarAvailability: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar',
      }),
    ),
    displayColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    effectiveDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    googleCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hourly: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ignoreBusinessHours: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    notificationType: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '0 = None, 1=Online Bookings 2=All Bookings.',
      }),
    ),
    outlookCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bioLink',
          'bookingNotification',
          'calendarAvailability',
          'displayColor',
          'effectiveDate',
          'gender',
          'googleCalendarId',
          'hourly',
          'ignoreBusinessHours',
          'notificationType',
          'outlookCalendarId',
          'sortKey',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options for the new resource' })
  .annotate({ identifier: 'ResourceOptionsInputModel' })

export type ResourceOptionsInputModel = Schema.Schema.Type<typeof ResourceOptionsInputModelSchema>

export const ResourceInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressInputModelSchema),
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    contact: Schema.optionalKey(ContactInputModelSchema),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(ResourceOptionsInputModelSchema),
    recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    serviceIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'availability',
          'contact',
          'customFields',
          'description',
          'email',
          'groupId',
          'locationId',
          'name',
          'options',
          'recurringAvailability',
          'serviceIds',
          'timezoneId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceInputModel' })

export type ResourceInputModel = Schema.Schema.Type<typeof ResourceInputModelSchema>

export const ResourceServiceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['object', 'serviceId', 'serviceName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResourceServiceViewModel' })

export type ResourceServiceViewModel = Schema.Schema.Type<typeof ResourceServiceViewModelSchema>

export const ResourceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressViewModelSchema),
    availability: Schema.optionalKey(ResourceHoursViewModelSchema),
    bioLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingNotification: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    calendarAvailability: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    contact: Schema.optionalKey(ContactViewModelSchema),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    effectiveDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    googleCalendarAuthUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    googleCalendarAuthorized: Schema.optionalKey(Schema.Boolean),
    googleCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    hourly: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ignoreBusinessHours: Schema.optionalKey(Schema.Boolean),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(ResourceOptionsInputModelSchema),
    outlookCalendarAuthUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outlookCalendarAuthorized: Schema.optionalKey(Schema.Boolean),
    outlookCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(PhoneViewModelSchema),
    recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    services: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceServiceViewModelSchema))),
    skypeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    timezoneIana: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneOffset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'availability',
          'bioLink',
          'bookingNotification',
          'calendarAvailability',
          'contact',
          'customFields',
          'deletedStatus',
          'deletedTime',
          'description',
          'effectiveDate',
          'email',
          'gender',
          'googleCalendarAuthUrl',
          'googleCalendarAuthorized',
          'googleCalendarId',
          'groupId',
          'hourly',
          'id',
          'ignoreBusinessHours',
          'imageUrl',
          'locationId',
          'name',
          'notificationType',
          'object',
          'options',
          'outlookCalendarAuthUrl',
          'outlookCalendarAuthorized',
          'outlookCalendarId',
          'phone',
          'recurringAvailability',
          'services',
          'skypeName',
          'sortKey',
          'timezoneIana',
          'timezoneId',
          'timezoneOffset',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceViewModel' })

export type ResourceViewModel = Schema.Schema.Type<typeof ResourceViewModelSchema>

export const ResourceListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceListViewModel' })

export type ResourceListViewModel = Schema.Schema.Type<typeof ResourceListViewModelSchema>

export const ResourceUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressUpdateModelSchema),
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    contact: Schema.optionalKey(ContactUpdateModelSchema),
    customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(ResourceOptionsUpdateModelSchema),
    recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    serviceIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'availability',
          'contact',
          'customFields',
          'description',
          'email',
          'groupId',
          'locationId',
          'name',
          'options',
          'recurringAvailability',
          'serviceIds',
          'timezoneId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResourceUpdateModel' })

export type ResourceUpdateModel = Schema.Schema.Type<typeof ResourceUpdateModelSchema>

export const ResourcesInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    resources: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceInputModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['resources'].includes(key))),
  )
  .annotate({ identifier: 'ResourcesInputModel' })

export type ResourcesInputModel = Schema.Schema.Type<typeof ResourcesInputModelSchema>

export const ResourcesUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    resources: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceBulkUpdateModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['resources'].includes(key))),
  )
  .annotate({ identifier: 'ResourcesUpdateModel' })

export type ResourcesUpdateModel = Schema.Schema.Type<typeof ResourcesUpdateModelSchema>

export const ScheduleInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    bookingsPerSlot: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availability',
          'bookingsPerSlot',
          'interval',
          'locationId',
          'name',
          'resourceGroupId',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleInputModel' })

export type ScheduleInputModel = Schema.Schema.Type<typeof ScheduleInputModelSchema>

export const ScheduleViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(CalendarHoursViewModelSchema),
    bookingsPerSlot: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    primary: Schema.optionalKey(Schema.Boolean),
    resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availability',
          'bookingsPerSlot',
          'deletedStatus',
          'deletedTime',
          'id',
          'interval',
          'locationId',
          'name',
          'object',
          'primary',
          'resourceGroupId',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleViewModel' })

export type ScheduleViewModel = Schema.Schema.Type<typeof ScheduleViewModelSchema>

export const ScheduleListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ScheduleViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleListViewModel' })

export type ScheduleListViewModel = Schema.Schema.Type<typeof ScheduleListViewModelSchema>

export const ScheduleUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    bookingsPerSlot: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availability',
          'bookingsPerSlot',
          'interval',
          'locationId',
          'name',
          'resourceGroupId',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleUpdateModel' })

export type ScheduleUpdateModel = Schema.Schema.Type<typeof ScheduleUpdateModelSchema>

export const ServiceAllocationInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bookingLimit',
          'endDate',
          'endTime',
          'locationId',
          'reason',
          'repeat',
          'repeats',
          'resourceId',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceAllocationInputModel' })

export type ServiceAllocationInputModel = Schema.Schema.Type<
  typeof ServiceAllocationInputModelSchema
>

export const ServiceAllocationViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookingCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatViewModelSchema),
    repeats: Schema.optionalKey(Schema.Boolean),
    resourceAddress: Schema.optionalKey(AddressViewModelSchema),
    resourceDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourcePhone: Schema.optionalKey(PhoneViewModelSchema),
    serviceDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneOffset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bookingCount',
          'bookingLimit',
          'deletedStatus',
          'deletedTime',
          'endDate',
          'endTime',
          'id',
          'locationId',
          'object',
          'reason',
          'repeat',
          'repeats',
          'resourceAddress',
          'resourceDescription',
          'resourceId',
          'resourceImageUrl',
          'resourceName',
          'resourcePhone',
          'serviceDescription',
          'serviceDuration',
          'serviceId',
          'serviceImageUrl',
          'serviceName',
          'startDate',
          'startTime',
          'timezoneName',
          'timezoneOffset',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceAllocationViewModel' })

export type ServiceAllocationViewModel = Schema.Schema.Type<typeof ServiceAllocationViewModelSchema>

export const ServiceAllocationListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ServiceAllocationViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceAllocationListViewModel' })

export type ServiceAllocationListViewModel = Schema.Schema.Type<
  typeof ServiceAllocationListViewModelSchema
>

export const ServiceAllocationUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bookingLimit',
          'endDate',
          'endTime',
          'locationId',
          'reason',
          'repeat',
          'repeats',
          'resourceId',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceAllocationUpdateModel' })

export type ServiceAllocationUpdateModel = Schema.Schema.Type<
  typeof ServiceAllocationUpdateModelSchema
>

export const ServiceAllocationsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    serviceAllocations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ServiceAllocationInputModelSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['serviceAllocations'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ServiceAllocationsInputModel' })

export type ServiceAllocationsInputModel = Schema.Schema.Type<
  typeof ServiceAllocationsInputModelSchema
>

export const ServiceAvailabilityViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    ignoreBusinessHours: Schema.optionalKey(Schema.Boolean),
    serviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weekdays: Schema.optionalKey(AvailabilityViewModel2Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ignoreBusinessHours', 'serviceId', 'serviceName', 'weekdays'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceAvailabilityViewModel' })

export type ServiceAvailabilityViewModel = Schema.Schema.Type<
  typeof ServiceAvailabilityViewModelSchema
>

export const ServiceBlockInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatInputModelSchema),
    repeats: Schema.optionalKey(Schema.Boolean),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'endDate',
          'endTime',
          'locationId',
          'reason',
          'repeat',
          'repeats',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceBlockInputModel' })

export type ServiceBlockInputModel = Schema.Schema.Type<typeof ServiceBlockInputModelSchema>

export const ServiceBlockViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    deletedStatus: Schema.optionalKey(Schema.Boolean),
    deletedTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatViewModelSchema),
    repeats: Schema.optionalKey(Schema.Boolean),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'deletedStatus',
          'deletedTime',
          'endDate',
          'endTime',
          'id',
          'locationId',
          'object',
          'reason',
          'repeat',
          'repeats',
          'serviceId',
          'startDate',
          'startTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceBlockViewModel' })

export type ServiceBlockViewModel = Schema.Schema.Type<typeof ServiceBlockViewModelSchema>

export const ServiceBlockListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ServiceBlockViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceBlockListViewModel' })

export type ServiceBlockListViewModel = Schema.Schema.Type<typeof ServiceBlockListViewModelSchema>

export const ServiceBlockUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repeat: Schema.optionalKey(RepeatUpdateModelSchema),
    repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endDate', 'endTime', 'reason', 'repeat', 'repeats', 'startDate', 'startTime'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceBlockUpdateModel' })

export type ServiceBlockUpdateModel = Schema.Schema.Type<typeof ServiceBlockUpdateModelSchema>

export const ServiceCalendarInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['calendarId', 'locationId', 'serviceId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ServiceCalendarInputModel' })

export type ServiceCalendarInputModel = Schema.Schema.Type<typeof ServiceCalendarInputModelSchema>

export const ServiceCalendarViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['calendarId', 'calendarName', 'id', 'locationId', 'serviceId', 'serviceName'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceCalendarViewModel' })

export type ServiceCalendarViewModel = Schema.Schema.Type<typeof ServiceCalendarViewModelSchema>

export const ServiceFeesInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    cancellationFeeAmount: Schema.optionalKey(Schema.Number),
    cancellationFeeTaxable: Schema.optionalKey(Schema.Boolean),
    feeAmount: Schema.optionalKey(Schema.Number),
    feeTaxable: Schema.optionalKey(Schema.Boolean),
    nonRefundable: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cancellationFeeAmount',
          'cancellationFeeTaxable',
          'feeAmount',
          'feeTaxable',
          'nonRefundable',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceFeesInputModel' })

export type ServiceFeesInputModel = Schema.Schema.Type<typeof ServiceFeesInputModelSchema>

export const ServiceFeesUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    cancellationFeeAmount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    cancellationFeeTaxable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    feeAmount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    feeTaxable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    nonRefundable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cancellationFeeAmount',
          'cancellationFeeTaxable',
          'feeAmount',
          'feeTaxable',
          'nonRefundable',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceFeesUpdateModel' })

export type ServiceFeesUpdateModel = Schema.Schema.Type<typeof ServiceFeesUpdateModelSchema>

export const ServiceGroupInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'locationId', 'name', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceGroupInputModel' })

export type ServiceGroupInputModel = Schema.Schema.Type<typeof ServiceGroupInputModelSchema>

export const ServiceGroupViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    companyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isDeleted: Schema.optionalKey(Schema.Boolean),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'companyId',
          'description',
          'id',
          'imageUrl',
          'isDeleted',
          'locationId',
          'name',
          'object',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceGroupViewModel' })

export type ServiceGroupViewModel = Schema.Schema.Type<typeof ServiceGroupViewModelSchema>

export const ServiceGroupListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ServiceGroupViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceGroupListViewModel' })

export type ServiceGroupListViewModel = Schema.Schema.Type<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ServiceHourViewModel' })

export type ServiceHourViewModel = Schema.Schema.Type<typeof ServiceHourViewModelSchema>

export const ServiceHoursViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fri: Schema.optionalKey(ServiceHourViewModelSchema),
    mon: Schema.optionalKey(ServiceHourViewModelSchema),
    sat: Schema.optionalKey(ServiceHourViewModelSchema),
    sun: Schema.optionalKey(ServiceHourViewModelSchema),
    thu: Schema.optionalKey(ServiceHourViewModelSchema),
    tue: Schema.optionalKey(ServiceHourViewModelSchema),
    wed: Schema.optionalKey(ServiceHourViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceHoursViewModel' })

export type ServiceHoursViewModel = Schema.Schema.Type<typeof ServiceHoursViewModelSchema>

export const ServiceImageInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    imageFileData: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['imageFileData', 'imageFileName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ServiceImageInputModel' })

export type ServiceImageInputModel = Schema.Schema.Type<typeof ServiceImageInputModelSchema>

export const ServiceOptionsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    consumerPadding: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    defaultService: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    durationInterval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    durationMax: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    durationMin: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    durationSelect: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    padding: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'consumerPadding',
          'defaultService',
          'durationInterval',
          'durationMax',
          'durationMin',
          'durationSelect',
          'padding',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceOptionsInputModel' })

export type ServiceOptionsInputModel = Schema.Schema.Type<typeof ServiceOptionsInputModelSchema>

export const ServiceSettingsInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookAheadUnit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookAheadValue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookInAdvance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bookAheadUnit', 'bookAheadValue', 'bookInAdvance'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceSettingsInputModel' })

export type ServiceSettingsInputModel = Schema.Schema.Type<typeof ServiceSettingsInputModelSchema>

export const ServiceInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    bookingInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    fees: Schema.optionalKey(ServiceFeesInputModelSchema),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxCapacity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxGroupSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mediaPageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(ServiceOptionsInputModelSchema),
    public: Schema.optionalKey(Schema.Boolean),
    serviceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    settings: Schema.optionalKey(ServiceSettingsInputModelSchema),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availability',
          'bookingInterval',
          'bookingLimit',
          'customFields',
          'description',
          'duration',
          'fees',
          'locationId',
          'maxCapacity',
          'maxGroupSize',
          'mediaPageUrl',
          'name',
          'options',
          'public',
          'serviceGroupId',
          'settings',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceInputModel' })

export type ServiceInputModel = Schema.Schema.Type<typeof ServiceInputModelSchema>

export const ServiceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(ServiceHoursViewModelSchema),
    bookAheadUnit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookAheadValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookInAdvance: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookingInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarResourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cancellationFeeAmount: Schema.optionalKey(Schema.Number),
    cancellationFeeTaxable: Schema.optionalKey(Schema.Boolean),
    companyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    consumerPadding: Schema.optionalKey(Schema.Boolean),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    dailyBookingLimitCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    dailyBookingLimitMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    defaultService: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    durationInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    durationMax: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    durationMin: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    durationSelect: Schema.optionalKey(Schema.Boolean),
    feeAmount: Schema.optionalKey(Schema.Number),
    feeTaxable: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxBookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxCapacity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxGroupSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxResourceBookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mediaPageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nonRefundable: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    padding: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    roundRobin: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceGroupId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    serviceGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showOnline: Schema.optionalKey(Schema.Boolean),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availability',
          'bookAheadUnit',
          'bookAheadValue',
          'bookInAdvance',
          'bookingInterval',
          'bookingLimit',
          'calendarId',
          'calendarResourceGroupId',
          'cancellationFeeAmount',
          'cancellationFeeTaxable',
          'companyId',
          'consumerPadding',
          'customFields',
          'dailyBookingLimitCount',
          'dailyBookingLimitMinutes',
          'defaultService',
          'description',
          'duration',
          'durationInterval',
          'durationMax',
          'durationMin',
          'durationSelect',
          'feeAmount',
          'feeTaxable',
          'id',
          'imageUrl',
          'locationId',
          'maxBookingLimit',
          'maxCapacity',
          'maxGroupSize',
          'maxResourceBookingLimit',
          'mediaPageUrl',
          'name',
          'nonRefundable',
          'object',
          'padding',
          'roundRobin',
          'serviceGroupId',
          'serviceGroupName',
          'showOnline',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceViewModel' })

export type ServiceViewModel = Schema.Schema.Type<typeof ServiceViewModelSchema>

export const ServiceListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ServiceViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceListViewModel' })

export type ServiceListViewModel = Schema.Schema.Type<typeof ServiceListViewModelSchema>

export const ServiceOptionsUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    consumerPadding: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    defaultService: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    durationInterval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    durationMax: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    durationMin: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    durationSelect: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    padding: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'consumerPadding',
          'defaultService',
          'durationInterval',
          'durationMax',
          'durationMin',
          'durationSelect',
          'padding',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceOptionsUpdateModel' })

export type ServiceOptionsUpdateModel = Schema.Schema.Type<typeof ServiceOptionsUpdateModelSchema>

export const ServiceSettingsUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookAheadUnit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookAheadValue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookInAdvance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bookAheadUnit', 'bookAheadValue', 'bookInAdvance'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceSettingsUpdateModel' })

export type ServiceSettingsUpdateModel = Schema.Schema.Type<typeof ServiceSettingsUpdateModelSchema>

export const ServiceUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(AvailabilityInputModelSchema),
    bookingInterval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookingLimit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    fees: Schema.optionalKey(ServiceFeesUpdateModelSchema),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxCapacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    maxGroupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mediaPageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(ServiceOptionsUpdateModelSchema),
    public: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    serviceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    settings: Schema.optionalKey(ServiceSettingsUpdateModelSchema),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availability',
          'bookingInterval',
          'bookingLimit',
          'customFields',
          'description',
          'duration',
          'fees',
          'locationId',
          'maxCapacity',
          'maxGroupSize',
          'mediaPageUrl',
          'name',
          'options',
          'public',
          'serviceGroupId',
          'settings',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceUpdateModel' })

export type ServiceUpdateModel = Schema.Schema.Type<typeof ServiceUpdateModelSchema>

export const SystemTimezoneViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    baseUtcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    daylightName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    standardName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    supportsDaylightSavingTime: Schema.optionalKey(Schema.Boolean),
    timezoneIana: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'baseUtcOffset',
          'daylightName',
          'displayName',
          'standardName',
          'supportsDaylightSavingTime',
          'timezoneIana',
          'timezoneId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SystemTimezoneViewModel' })

export type SystemTimezoneViewModel = Schema.Schema.Type<typeof SystemTimezoneViewModelSchema>

export const TimezonesViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    region: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneIanna: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tzOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'region', 'timezoneIanna', 'tzOffset'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TimezonesViewModel' })

export type TimezonesViewModel = Schema.Schema.Type<typeof TimezonesViewModelSchema>

export const TimezoneViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    regions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    timezones: Schema.optionalKey(Schema.NullOr(Schema.Array(TimezonesViewModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['object', 'regions', 'timezones'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TimezoneViewModel' })

export type TimezoneViewModel = Schema.Schema.Type<typeof TimezoneViewModelSchema>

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
