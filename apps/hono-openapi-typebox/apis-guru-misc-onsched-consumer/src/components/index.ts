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

export const AppoinmentBookingFormsViewModelSchema = Type.Object(
  {
    bookingConfirmationPage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingForm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppoinmentBookingFormsViewModel', additionalProperties: false },
)

export type AppoinmentBookingFormsViewModel = Static<typeof AppoinmentBookingFormsViewModelSchema>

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

export const BookingFieldItemSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BookingFieldItem', additionalProperties: false },
)

export type BookingFieldItem = Static<typeof BookingFieldItemSchema>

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

export const AppointmentBookModelSchema = Type.Object(
  {
    appointmentBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldItemSchema), Type.Null()]),
    ),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    customerBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldItemSchema), Type.Null()]),
    ),
    customerMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupSize: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentBookModel', additionalProperties: false },
)

export type AppointmentBookModel = Static<typeof AppointmentBookModelSchema>

export const AppointmentCustomerViewModelSchema = Type.Object(
  {
    appointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentCustomerViewModel', additionalProperties: false },
)

export type AppointmentCustomerViewModel = Static<typeof AppointmentCustomerViewModelSchema>

export const AppointmentInitialModelSchema = Type.Object(
  {
    appointmentBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldItemSchema), Type.Null()]),
    ),
    bookedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingWindowId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    customerBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldItemSchema), Type.Null()]),
    ),
    customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    groupSize: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceIds: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceAllocationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    timezoneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    travelAppointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    travelTimeMins: Type.Optional(Type.Integer()),
  },
  { ref: 'AppointmentInitialModel', additionalProperties: false },
)

export type AppointmentInitialModel = Static<typeof AppointmentInitialModelSchema>

export const BookingFieldListItemViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    leadAnswerScore: Type.Optional(Type.Integer()),
    leadRoutingEntityId: Type.Optional(Type.Integer()),
    leadRoutingEntityType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BookingFieldListItemViewModel', additionalProperties: false },
)

export type BookingFieldListItemViewModel = Static<typeof BookingFieldListItemViewModelSchema>

export const BookingFieldViewModelSchema = Type.Object(
  {
    businessId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    companyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fieldLabel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fieldLength: Type.Optional(Type.Integer()),
    fieldListItems: Type.Optional(
      Type.Union([Type.Array(BookingFieldListItemViewModelSchema), Type.Null()]),
    ),
    fieldName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fieldRequired: Type.Optional(Type.Boolean()),
    fieldType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    leadQuestion: Type.Optional(Type.Boolean()),
    leadQuestionWeight: Type.Optional(Type.Number()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortKey: Type.Optional(Type.Integer()),
  },
  { ref: 'BookingFieldViewModel', additionalProperties: false },
)

export type BookingFieldViewModel = Static<typeof BookingFieldViewModelSchema>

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

export const AppointmentInitialViewModelSchema = Type.Object(
  {
    appointmentBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldViewModelSchema), Type.Null()]),
    ),
    auditTrail: Type.Optional(
      Type.Union([Type.Array(AppointmentAuditViewModelSchema), Type.Null()]),
    ),
    bookedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookingForms: Type.Optional(AppoinmentBookingFormsViewModelSchema),
    businessName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    confirmationNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    confirmed: Type.Optional(Type.Boolean()),
    createDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFields: Type.Optional(
      Type.Union([Type.Record(Type.String(), CustomFieldViewModelSchema), Type.Null()]),
    ),
    customerBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldViewModelSchema), Type.Null()]),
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
  { ref: 'AppointmentInitialViewModel', additionalProperties: false },
)

export type AppointmentInitialViewModel = Static<typeof AppointmentInitialViewModelSchema>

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

export const AppointmentNoShowModelSchema = Type.Object(
  {},
  { ref: 'AppointmentNoShowModel', additionalProperties: false },
)

export type AppointmentNoShowModel = Static<typeof AppointmentNoShowModelSchema>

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

export const AppointmentRescheduleModelSchema = Type.Object(
  {
    endDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceIds: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    travelAppointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    travelTimeMins: Type.Optional(Type.Integer()),
  },
  { ref: 'AppointmentRescheduleModel', additionalProperties: false },
)

export type AppointmentRescheduleModel = Static<typeof AppointmentRescheduleModelSchema>

export const AppointmentReserveModelSchema = Type.Object(
  {
    appointmentBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldItemSchema), Type.Null()]),
    ),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    customerBookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldItemSchema), Type.Null()]),
    ),
    customerMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneExt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppointmentReserveModel', additionalProperties: false },
)

export type AppointmentReserveModel = Static<typeof AppointmentReserveModelSchema>

export const AvailableDayViewModelSchema = Type.Object(
  {
    available: Type.Optional(Type.Boolean()),
    bookingCount: Type.Optional(Type.Integer()),
    bookingLimit: Type.Optional(Type.Integer()),
    closed: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reasonCode: Type.Optional(Type.Integer()),
  },
  { ref: 'AvailableDayViewModel', additionalProperties: false },
)

export type AvailableDayViewModel = Static<typeof AvailableDayViewModelSchema>

export const AvailabilityDayViewModelSchema = Type.Object(
  {
    availableDays: Type.Optional(
      Type.Union([Type.Array(AvailableDayViewModelSchema), Type.Null()]),
    ),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tzRequested: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AvailabilityDayViewModel', additionalProperties: false },
)

export type AvailabilityDayViewModel = Static<typeof AvailabilityDayViewModelSchema>

export const AvailableTimeViewModelSchema = Type.Object(
  {
    allowableBookings: Type.Optional(Type.Integer()),
    allowableCapacity: Type.Optional(Type.Integer()),
    availableBookings: Type.Optional(Type.Integer()),
    availableCapacity: Type.Optional(Type.Integer()),
    date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Integer()),
    endDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    time: Type.Optional(Type.Integer()),
    travelAppointmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    travelTimeMins: Type.Optional(Type.Integer()),
  },
  { ref: 'AvailableTimeViewModel', additionalProperties: false },
)

export type AvailableTimeViewModel = Static<typeof AvailableTimeViewModelSchema>

export const AvailabilityViewModelSchema = Type.Object(
  {
    availableDays: Type.Optional(
      Type.Union([Type.Array(AvailableDayViewModelSchema), Type.Null()]),
    ),
    availableTimes: Type.Optional(
      Type.Union([Type.Array(AvailableTimeViewModelSchema), Type.Null()]),
    ),
    businessName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calendarResourceGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    firstAvailableDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceIds: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceDuration: Type.Optional(Type.Integer()),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezoneName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Returns the Timezone Name in IANA format if a TimezoneName was passed into an Availability call; otherwise this property is hidden',
        }),
        Type.Null(),
      ]),
    ),
    tzRequested: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Returns the timezone offset if a tzOffset was supplied into an Availability call; null if a TimezoneName was passed; otherwise the Business timezone offset is returned',
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AvailabilityViewModel', additionalProperties: false },
)

export type AvailabilityViewModel = Static<typeof AvailabilityViewModelSchema>

export const BookingFieldListViewModelSchema = Type.Object(
  {
    bookingFields: Type.Optional(
      Type.Union([Type.Array(BookingFieldViewModelSchema), Type.Null()]),
    ),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'BookingFieldListViewModel', additionalProperties: false },
)

export type BookingFieldListViewModel = Static<typeof BookingFieldListViewModelSchema>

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

export const CountryViewModelSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'CountryViewModel',
    additionalProperties: false,
    description: 'View model for country objects',
  },
)

export type CountryViewModel = Static<typeof CountryViewModelSchema>

export const CustomFieldListDefinitionViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    leadAnswerScore: Type.Optional(Type.Integer()),
    leadRoutingEntityId: Type.Optional(Type.Integer()),
    leadRoutingEntityType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomFieldListDefinitionViewModel', additionalProperties: false },
)

export type CustomFieldListDefinitionViewModel = Static<
  typeof CustomFieldListDefinitionViewModelSchema
>

export const CustomFieldDefinitionViewModelSchema = Type.Object(
  {
    fieldKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fieldLabel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fieldLength: Type.Optional(Type.Integer()),
    fieldListItems: Type.Optional(
      Type.Union([Type.Array(CustomFieldListDefinitionViewModelSchema), Type.Null()]),
    ),
    fieldName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fieldPublic: Type.Optional(Type.Boolean()),
    fieldRequired: Type.Optional(Type.Boolean()),
    fieldType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    leadQuestion: Type.Optional(Type.Boolean()),
    leadQuestionWeight: Type.Optional(Type.Number()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortKey: Type.Optional(Type.Integer()),
  },
  { ref: 'CustomFieldDefinitionViewModel', additionalProperties: false },
)

export type CustomFieldDefinitionViewModel = Static<typeof CustomFieldDefinitionViewModelSchema>

export const CustomFieldDefinitionListViewModelSchema = Type.Object(
  {
    customFields: Type.Optional(
      Type.Union([Type.Array(CustomFieldDefinitionViewModelSchema), Type.Null()]),
    ),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'CustomFieldDefinitionListViewModel', additionalProperties: false },
)

export type CustomFieldDefinitionListViewModel = Static<
  typeof CustomFieldDefinitionListViewModelSchema
>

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

export const CustomerInputModelSchema = Type.Object(
  {
    address: Type.Optional(AddressInputModelSchema),
    contact: Type.Optional(ContactInputModelSchema),
    customFields: Type.Optional(CustomFieldInputModelSchema),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    firstname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String({ description: '' }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationType: Type.Optional(
      Type.Union([
        Type.String({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' }),
        Type.Null(),
      ]),
    ),
    sendLeadNotification: Type.Optional(Type.Boolean()),
    stripeCustomerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CustomerInputModel', additionalProperties: false },
)

export type CustomerInputModel = Static<typeof CustomerInputModelSchema>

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

export const CustomerUpdateModelSchema = Type.Object(
  {
    address: Type.Optional(AddressUpdateModelSchema),
    contact: Type.Optional(ContactUpdateModelSchema),
    customFields: Type.Optional(CustomFieldUpdateModelSchema),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    firstname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationType: Type.Optional(
      Type.Union([
        Type.String({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' }),
        Type.Null(),
      ]),
    ),
    stripeCustomerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CustomerUpdateModel', additionalProperties: false },
)

export type CustomerUpdateModel = Static<typeof CustomerUpdateModelSchema>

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

export const ResourceServiceViewModelSchema = Type.Object(
  {
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Integer()),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    googleCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hourly: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ignoreBusinessHours: Type.Optional(Type.Boolean()),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationType: Type.Optional(Type.Integer()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outlookCalendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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

export const ResourceServiceListViewModelSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Union([Type.Array(ResourceServiceViewModelSchema), Type.Null()])),
    hasMore: Type.Optional(Type.Boolean()),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResourceServiceListViewModel', additionalProperties: false },
)

export type ResourceServiceListViewModel = Static<typeof ResourceServiceListViewModelSchema>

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

export const ServiceSortOrderSchema = Type.Union([Type.Literal('natural'), Type.Literal('name')], {
  ref: 'ServiceSortOrder',
})

export type ServiceSortOrder = Static<typeof ServiceSortOrderSchema>

export const ServicesScopeSchema = Type.Union(
  [Type.Literal('company'), Type.Literal('location'), Type.Literal('all')],
  { ref: 'ServicesScope' },
)

export type ServicesScope = Static<typeof ServicesScopeSchema>

export const StateViewModelSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    countryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'StateViewModel',
    additionalProperties: false,
    description: 'View model for state object',
  },
)

export type StateViewModel = Static<typeof StateViewModelSchema>

export const UnavailableTimeViewModelSchema = Type.Object(
  {
    calendarId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entityId: Type.Optional(Type.Integer()),
    entityType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fromTime: Type.Optional(Type.Integer()),
    locationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    objectName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reasonCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    toTime: Type.Optional(Type.Integer()),
    tzOffset: Type.Optional(Type.Integer()),
  },
  { ref: 'UnavailableTimeViewModel', additionalProperties: false },
)

export type UnavailableTimeViewModel = Static<typeof UnavailableTimeViewModelSchema>

export const UnavailableTimeListViewModelSchema = Type.Object(
  {
    object: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unavailableTimes: Type.Optional(
      Type.Union([Type.Array(UnavailableTimeViewModelSchema), Type.Null()]),
    ),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UnavailableTimeListViewModel', additionalProperties: false },
)

export type UnavailableTimeListViewModel = Static<typeof UnavailableTimeListViewModelSchema>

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
