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

export const AppoinmentBookingFormsViewModelSchema = t.Object(
  {
    bookingConfirmationPage: t.Optional(t.Union([t.String(), t.Null()])),
    bookingForm: t.Optional(t.Union([t.String(), t.Null()])),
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

export const BookingFieldItemSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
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

export const AppointmentBookModelSchema = t.Object(
  {
    appointmentBookingFields: t.Optional(t.Union([t.Array(BookingFieldItemSchema), t.Null()])),
    customFields: t.Optional(CustomFieldInputModelSchema),
    customerBookingFields: t.Optional(t.Union([t.Array(BookingFieldItemSchema), t.Null()])),
    customerMessage: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    groupSize: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    phoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    phoneType: t.Optional(t.Union([t.String(), t.Null()])),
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

export const AppointmentInitialModelSchema = t.Object(
  {
    appointmentBookingFields: t.Optional(t.Union([t.Array(BookingFieldItemSchema), t.Null()])),
    bookedBy: t.Optional(t.Union([t.String(), t.Null()])),
    bookingWindowId: t.Optional(t.Union([t.String(), t.Null()])),
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    customFields: t.Optional(CustomFieldInputModelSchema),
    customerBookingFields: t.Optional(t.Union([t.Array(BookingFieldItemSchema), t.Null()])),
    customerId: t.Optional(t.Union([t.String(), t.Null()])),
    customerMessage: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    endDateTime: t.Optional(t.Date()),
    groupSize: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    phoneType: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceIds: t.Optional(t.Union([t.String(), t.Null()])),
    serviceAllocationId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    startDateTime: t.Optional(t.Date()),
    timezoneName: t.Optional(t.Union([t.String(), t.Null()])),
    travelAppointmentId: t.Optional(t.Union([t.String(), t.Null()])),
    travelTimeMins: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BookingFieldListItemViewModelSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    leadAnswerScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    leadRoutingEntityId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    leadRoutingEntityType: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookingFieldViewModelSchema = t.Object(
  {
    businessId: t.Optional(t.Union([t.String(), t.Null()])),
    companyId: t.Optional(t.Union([t.String(), t.Null()])),
    fieldLabel: t.Optional(t.Union([t.String(), t.Null()])),
    fieldLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    fieldListItems: t.Optional(t.Union([t.Array(BookingFieldListItemViewModelSchema), t.Null()])),
    fieldName: t.Optional(t.Union([t.String(), t.Null()])),
    fieldRequired: t.Optional(t.Boolean()),
    fieldType: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    leadQuestion: t.Optional(t.Boolean()),
    leadQuestionWeight: t.Optional(t.Number({ format: 'double' })),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    sortKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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

export const AppointmentInitialViewModelSchema = t.Object(
  {
    appointmentBookingFields: t.Optional(t.Union([t.Array(BookingFieldViewModelSchema), t.Null()])),
    auditTrail: t.Optional(t.Union([t.Array(AppointmentAuditViewModelSchema), t.Null()])),
    bookedBy: t.Optional(t.Union([t.String(), t.Null()])),
    bookingForms: t.Optional(AppoinmentBookingFormsViewModelSchema),
    businessName: t.Optional(t.Union([t.String(), t.Null()])),
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    confirmationNumber: t.Optional(t.Union([t.String(), t.Null()])),
    confirmed: t.Optional(t.Boolean()),
    createDate: t.Optional(t.Union([t.String(), t.Null()])),
    customFields: t.Optional(t.Union([t.Record(t.String(), CustomFieldViewModelSchema), t.Null()])),
    customerBookingFields: t.Optional(t.Union([t.Array(BookingFieldViewModelSchema), t.Null()])),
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

export const AppointmentNoShowModelSchema = t.Object({}, { additionalProperties: false })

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

export const AppointmentRescheduleModelSchema = t.Object(
  {
    endDateTime: t.Optional(t.Date()),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceIds: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    startDateTime: t.Optional(t.Date()),
    travelAppointmentId: t.Optional(t.Union([t.String(), t.Null()])),
    travelTimeMins: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AppointmentReserveModelSchema = t.Object(
  {
    appointmentBookingFields: t.Optional(t.Union([t.Array(BookingFieldItemSchema), t.Null()])),
    customFields: t.Optional(CustomFieldInputModelSchema),
    customerBookingFields: t.Optional(t.Union([t.Array(BookingFieldItemSchema), t.Null()])),
    customerMessage: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    phoneExt: t.Optional(t.Union([t.String(), t.Null()])),
    phoneType: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AvailableDayViewModelSchema = t.Object(
  {
    available: t.Optional(t.Boolean()),
    bookingCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookingLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    closed: t.Optional(t.Boolean()),
    date: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    reasonCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AvailabilityDayViewModelSchema = t.Object(
  {
    availableDays: t.Optional(t.Union([t.Array(AvailableDayViewModelSchema), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    resourceDescription: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    serviceDescription: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
    tzRequested: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AvailableTimeViewModelSchema = t.Object(
  {
    allowableBookings: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    allowableCapacity: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    availableBookings: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    availableCapacity: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    date: t.Optional(t.Union([t.String(), t.Null()])),
    displayTime: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    endDateTime: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    startDateTime: t.Optional(t.Union([t.String(), t.Null()])),
    time: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    travelAppointmentId: t.Optional(t.Union([t.String(), t.Null()])),
    travelTimeMins: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AvailabilityViewModelSchema = t.Object(
  {
    availableDays: t.Optional(t.Union([t.Array(AvailableDayViewModelSchema), t.Null()])),
    availableTimes: t.Optional(t.Union([t.Array(AvailableTimeViewModelSchema), t.Null()])),
    businessName: t.Optional(t.Union([t.String(), t.Null()])),
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    calendarResourceGroupId: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    firstAvailableDate: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    resourceDescription: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceIds: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    serviceDescription: t.Optional(t.Union([t.String(), t.Null()])),
    serviceDuration: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Union([t.String(), t.Null()])),
    timezoneName: t.Optional(
      t.Union([
        t.String({
          description:
            'Returns the Timezone Name in IANA format if a TimezoneName was passed into an Availability call; otherwise this property is hidden',
        }),
        t.Null(),
      ]),
    ),
    tzRequested: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Returns the timezone offset if a tzOffset was supplied into an Availability call; null if a TimezoneName was passed; otherwise the Business timezone offset is returned',
        }),
        t.Null(),
      ]),
    ),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookingFieldListViewModelSchema = t.Object(
  {
    bookingFields: t.Optional(t.Union([t.Array(BookingFieldViewModelSchema), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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

export const CountryViewModelSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'View model for country objects' },
)

export const CustomFieldListDefinitionViewModelSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    leadAnswerScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    leadRoutingEntityId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    leadRoutingEntityType: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFieldDefinitionViewModelSchema = t.Object(
  {
    fieldKey: t.Optional(t.Union([t.String(), t.Null()])),
    fieldLabel: t.Optional(t.Union([t.String(), t.Null()])),
    fieldLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    fieldListItems: t.Optional(
      t.Union([t.Array(CustomFieldListDefinitionViewModelSchema), t.Null()]),
    ),
    fieldName: t.Optional(t.Union([t.String(), t.Null()])),
    fieldPublic: t.Optional(t.Boolean()),
    fieldRequired: t.Optional(t.Boolean()),
    fieldType: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    leadQuestion: t.Optional(t.Boolean()),
    leadQuestionWeight: t.Optional(t.Number({ format: 'double' })),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    sortKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const CustomFieldDefinitionListViewModelSchema = t.Object(
  {
    customFields: t.Optional(t.Union([t.Array(CustomFieldDefinitionViewModelSchema), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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

export const CustomerInputModelSchema = t.Object(
  {
    address: t.Optional(AddressInputModelSchema),
    contact: t.Optional(ContactInputModelSchema),
    customFields: t.Optional(CustomFieldInputModelSchema),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    firstname: t.Optional(t.Union([t.String(), t.Null()])),
    lastname: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String({ description: '' }), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationType: t.Optional(
      t.Union([
        t.String({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' }),
        t.Null(),
      ]),
    ),
    sendLeadNotification: t.Optional(t.Boolean()),
    stripeCustomerId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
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

export const CustomerUpdateModelSchema = t.Object(
  {
    address: t.Optional(AddressUpdateModelSchema),
    contact: t.Optional(ContactUpdateModelSchema),
    customFields: t.Optional(CustomFieldUpdateModelSchema),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    firstname: t.Optional(t.Union([t.String(), t.Null()])),
    lastname: t.Optional(t.Union([t.String(), t.Null()])),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notificationType: t.Optional(
      t.Union([
        t.String({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' }),
        t.Null(),
      ]),
    ),
    stripeCustomerId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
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

export const ResourceServiceViewModelSchema = t.Object(
  {
    object: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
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
    googleCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(t.Union([t.String(), t.Null()])),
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
    outlookCalendarId: t.Optional(t.Union([t.String(), t.Null()])),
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

export const ResourceServiceListViewModelSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Union([t.Array(ResourceServiceViewModelSchema), t.Null()])),
    hasMore: t.Optional(t.Boolean()),
    object: t.Optional(t.Union([t.String(), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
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

export const ServiceSortOrderSchema = t.UnionEnum(['natural', 'name'], { default: undefined })

export const ServicesScopeSchema = t.UnionEnum(['company', 'location', 'all'], {
  default: undefined,
})

export const StateViewModelSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    countryName: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    object: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'View model for state object' },
)

export const UnavailableTimeViewModelSchema = t.Object(
  {
    calendarId: t.Optional(t.Union([t.String(), t.Null()])),
    date: t.Optional(t.Union([t.String(), t.Null()])),
    endDateTime: t.Optional(t.Union([t.String(), t.Null()])),
    entityId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    entityType: t.Optional(t.Union([t.String(), t.Null()])),
    fromTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    locationId: t.Optional(t.Union([t.String(), t.Null()])),
    objectName: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    reasonCode: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceName: t.Optional(t.Union([t.String(), t.Null()])),
    serviceId: t.Optional(t.Union([t.String(), t.Null()])),
    serviceName: t.Optional(t.Union([t.String(), t.Null()])),
    startDateTime: t.Optional(t.Union([t.String(), t.Null()])),
    toTime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tzOffset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const UnavailableTimeListViewModelSchema = t.Object(
  {
    object: t.Optional(t.Union([t.String(), t.Null()])),
    unavailableTimes: t.Optional(t.Union([t.Array(UnavailableTimeViewModelSchema), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
