import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['addressLine1', 'addressLine2', 'city', 'country', 'postalCode', 'state'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['addressLine1', 'addressLine2', 'city', 'country', 'postalCode', 'state'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['addressLine1', 'addressLine2', 'city', 'country', 'postalCode', 'state'].includes(key),
    ),
  ),
)

export type AddressViewModel = Schema.Schema.Type<typeof AddressViewModelSchema>

export const AppoinmentBookingFormsViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookingConfirmationPage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingForm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bookingConfirmationPage', 'bookingForm'].includes(key)),
  ),
)

export type AppoinmentBookingFormsViewModel = Schema.Schema.Type<
  typeof AppoinmentBookingFormsViewModelSchema
>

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
).check(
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

export type AppointmentAuditViewModel = Schema.Schema.Type<typeof AppointmentAuditViewModelSchema>

export const BookingFieldItemSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type BookingFieldItem = Schema.Schema.Type<typeof BookingFieldItemSchema>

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
).check(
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

export type CustomFieldInputModel = Schema.Schema.Type<typeof CustomFieldInputModelSchema>

export const AppointmentBookModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentBookingFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
    ),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    customerBookingFields: Schema.optionalKey(Schema.NullOr(Schema.Array(BookingFieldItemSchema))),
    customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appointmentBookingFields',
        'customFields',
        'customerBookingFields',
        'customerMessage',
        'email',
        'groupSize',
        'name',
        'notes',
        'phone',
        'phoneExt',
        'phoneType',
      ].includes(key),
    ),
  ),
)

export type AppointmentBookModel = Schema.Schema.Type<typeof AppointmentBookModelSchema>

export const AppointmentCustomerViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['appointmentId', 'customerId'].includes(key)),
  ),
)

export type AppointmentCustomerViewModel = Schema.Schema.Type<
  typeof AppointmentCustomerViewModelSchema
>

export const AppointmentInitialModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentBookingFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
    ),
    bookedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingWindowId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    customerBookingFields: Schema.optionalKey(Schema.NullOr(Schema.Array(BookingFieldItemSchema))),
    customerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    groupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceIds: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceAllocationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    travelAppointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    travelTimeMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appointmentBookingFields',
        'bookedBy',
        'bookingWindowId',
        'calendarId',
        'customFields',
        'customerBookingFields',
        'customerId',
        'customerMessage',
        'email',
        'endDateTime',
        'groupSize',
        'location',
        'locationId',
        'name',
        'notes',
        'phone',
        'phoneType',
        'resourceGroupId',
        'resourceId',
        'resourceIds',
        'serviceAllocationId',
        'serviceId',
        'startDateTime',
        'timezoneName',
        'travelAppointmentId',
        'travelTimeMins',
      ].includes(key),
    ),
  ),
)

export type AppointmentInitialModel = Schema.Schema.Type<typeof AppointmentInitialModelSchema>

export const BookingFieldListItemViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    leadAnswerScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    leadRoutingEntityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    leadRoutingEntityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'leadAnswerScore',
        'leadRoutingEntityId',
        'leadRoutingEntityType',
        'name',
        'object',
        'value',
      ].includes(key),
    ),
  ),
)

export type BookingFieldListItemViewModel = Schema.Schema.Type<
  typeof BookingFieldListItemViewModelSchema
>

export const BookingFieldViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    companyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fieldLabel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fieldLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    fieldListItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BookingFieldListItemViewModelSchema)),
    ),
    fieldName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fieldRequired: Schema.optionalKey(Schema.Boolean),
    fieldType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    leadQuestion: Schema.optionalKey(Schema.Boolean),
    leadQuestionWeight: Schema.optionalKey(Schema.Number),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'businessId',
        'companyId',
        'fieldLabel',
        'fieldLength',
        'fieldListItems',
        'fieldName',
        'fieldRequired',
        'fieldType',
        'id',
        'leadQuestion',
        'leadQuestionWeight',
        'object',
        'sortKey',
      ].includes(key),
    ),
  ),
)

export type BookingFieldViewModel = Schema.Schema.Type<typeof BookingFieldViewModelSchema>

export const CustomFieldViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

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
).check(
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

export type AppointmentResourceViewModel = Schema.Schema.Type<
  typeof AppointmentResourceViewModelSchema
>

export const AppointmentInitialViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentBookingFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BookingFieldViewModelSchema)),
    ),
    auditTrail: Schema.optionalKey(Schema.NullOr(Schema.Array(AppointmentAuditViewModelSchema))),
    bookedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookingForms: Schema.optionalKey(AppoinmentBookingFormsViewModelSchema),
    businessName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    confirmationNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    confirmed: Schema.optionalKey(Schema.Boolean),
    createDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFields: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, CustomFieldViewModelSchema)),
    ),
    customerBookingFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BookingFieldViewModelSchema)),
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appointmentBookingFields',
        'auditTrail',
        'bookedBy',
        'bookingForms',
        'businessName',
        'calendarId',
        'confirmationNumber',
        'confirmed',
        'createDate',
        'customFields',
        'customerBookingFields',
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

export type AppointmentInitialViewModel = Schema.Schema.Type<
  typeof AppointmentInitialViewModelSchema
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type AppointmentListViewModel = Schema.Schema.Type<typeof AppointmentListViewModelSchema>

export const AppointmentNoShowModelSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type AppointmentNoShowModel = Schema.Schema.Type<typeof AppointmentNoShowModelSchema>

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
).check(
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

export type AppointmentReminderViewModel = Schema.Schema.Type<
  typeof AppointmentReminderViewModelSchema
>

export const AppointmentRescheduleModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceIds: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    travelAppointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    travelTimeMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'endDateTime',
        'resourceId',
        'resourceIds',
        'serviceId',
        'startDateTime',
        'travelAppointmentId',
        'travelTimeMins',
      ].includes(key),
    ),
  ),
)

export type AppointmentRescheduleModel = Schema.Schema.Type<typeof AppointmentRescheduleModelSchema>

export const AppointmentReserveModelSchema = Schema.StructWithRest(
  Schema.Struct({
    appointmentBookingFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
    ),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    customerBookingFields: Schema.optionalKey(Schema.NullOr(Schema.Array(BookingFieldItemSchema))),
    customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appointmentBookingFields',
        'customFields',
        'customerBookingFields',
        'customerMessage',
        'email',
        'name',
        'notes',
        'phone',
        'phoneExt',
        'phoneType',
      ].includes(key),
    ),
  ),
)

export type AppointmentReserveModel = Schema.Schema.Type<typeof AppointmentReserveModelSchema>

export const AvailableDayViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.optionalKey(Schema.Boolean),
    bookingCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    closed: Schema.optionalKey(Schema.Boolean),
    date: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reasonCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'available',
        'bookingCount',
        'bookingLimit',
        'closed',
        'date',
        'object',
        'reason',
        'reasonCode',
      ].includes(key),
    ),
  ),
)

export type AvailableDayViewModel = Schema.Schema.Type<typeof AvailableDayViewModelSchema>

export const AvailabilityDayViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availableDays: Schema.optionalKey(Schema.NullOr(Schema.Array(AvailableDayViewModelSchema))),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tzRequested: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availableDays',
        'object',
        'resourceDescription',
        'resourceId',
        'resourceName',
        'serviceDescription',
        'serviceId',
        'serviceName',
        'tzRequested',
        'url',
      ].includes(key),
    ),
  ),
)

export type AvailabilityDayViewModel = Schema.Schema.Type<typeof AvailabilityDayViewModelSchema>

export const AvailableTimeViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    allowableBookings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    allowableCapacity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableBookings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableCapacity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    time: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    travelAppointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    travelTimeMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowableBookings',
        'allowableCapacity',
        'availableBookings',
        'availableCapacity',
        'date',
        'displayTime',
        'duration',
        'endDateTime',
        'resourceId',
        'startDateTime',
        'time',
        'travelAppointmentId',
        'travelTimeMins',
      ].includes(key),
    ),
  ),
)

export type AvailableTimeViewModel = Schema.Schema.Type<typeof AvailableTimeViewModelSchema>

export const AvailabilityViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    availableDays: Schema.optionalKey(Schema.NullOr(Schema.Array(AvailableDayViewModelSchema))),
    availableTimes: Schema.optionalKey(Schema.NullOr(Schema.Array(AvailableTimeViewModelSchema))),
    businessName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    calendarResourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    firstAvailableDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceIds: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Returns the Timezone Name in IANA format if a TimezoneName was passed into an Availability call; otherwise this property is hidden',
      }),
    ),
    tzRequested: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Returns the timezone offset if a tzOffset was supplied into an Availability call; null if a TimezoneName was passed; otherwise the Business timezone offset is returned',
      }),
    ),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availableDays',
        'availableTimes',
        'businessName',
        'calendarId',
        'calendarResourceGroupId',
        'endDate',
        'firstAvailableDate',
        'locationId',
        'object',
        'resourceDescription',
        'resourceId',
        'resourceIds',
        'resourceName',
        'serviceDescription',
        'serviceDuration',
        'serviceId',
        'serviceName',
        'startDate',
        'timezoneName',
        'tzRequested',
        'url',
      ].includes(key),
    ),
  ),
)

export type AvailabilityViewModel = Schema.Schema.Type<typeof AvailabilityViewModelSchema>

export const BookingFieldListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    bookingFields: Schema.optionalKey(Schema.NullOr(Schema.Array(BookingFieldViewModelSchema))),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bookingFields', 'object', 'total'].includes(key)),
  ),
)

export type BookingFieldListViewModel = Schema.Schema.Type<typeof BookingFieldListViewModelSchema>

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
).check(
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

export type BusinessDefaultsViewModel = Schema.Schema.Type<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessClosed: Schema.optionalKey(Schema.Boolean),
    holidayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publicHolidayId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['businessClosed', 'holidayName', 'id', 'publicHolidayId'].includes(key),
    ),
  ),
)

export type BusinessHolidayViewModel = Schema.Schema.Type<typeof BusinessHolidayViewModelSchema>

export const BusinessHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    is24Hours: Schema.optionalKey(Schema.Boolean),
    isOpen: Schema.optionalKey(Schema.Boolean),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['endTime', 'is24Hours', 'isOpen', 'startTime'].includes(key),
    ),
  ),
)

export type BusinessHourViewModel = Schema.Schema.Type<typeof BusinessHourViewModelSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
    ),
  ),
)

export type BusinessHoursViewModel = Schema.Schema.Type<typeof BusinessHoursViewModelSchema>

export const BusinessServiceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'object', 'serviceId', 'serviceName'].includes(key)),
  ),
)

export type BusinessServiceViewModel = Schema.Schema.Type<typeof BusinessServiceViewModelSchema>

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
).check(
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
).check(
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
).check(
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

export type ContactViewModel = Schema.Schema.Type<typeof ContactViewModelSchema>

export const CountryViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'name', 'object'].includes(key)),
    ),
  )
  .annotate({ description: 'View model for country objects' })

export type CountryViewModel = Schema.Schema.Type<typeof CountryViewModelSchema>

export const CustomFieldListDefinitionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    leadAnswerScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    leadRoutingEntityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    leadRoutingEntityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'leadAnswerScore',
        'leadRoutingEntityId',
        'leadRoutingEntityType',
        'name',
        'object',
        'value',
      ].includes(key),
    ),
  ),
)

export type CustomFieldListDefinitionViewModel = Schema.Schema.Type<
  typeof CustomFieldListDefinitionViewModelSchema
>

export const CustomFieldDefinitionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fieldLabel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fieldLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    fieldListItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CustomFieldListDefinitionViewModelSchema)),
    ),
    fieldName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fieldPublic: Schema.optionalKey(Schema.Boolean),
    fieldRequired: Schema.optionalKey(Schema.Boolean),
    fieldType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    leadQuestion: Schema.optionalKey(Schema.Boolean),
    leadQuestionWeight: Schema.optionalKey(Schema.Number),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'fieldKey',
        'fieldLabel',
        'fieldLength',
        'fieldListItems',
        'fieldName',
        'fieldPublic',
        'fieldRequired',
        'fieldType',
        'id',
        'leadQuestion',
        'leadQuestionWeight',
        'object',
        'sortKey',
      ].includes(key),
    ),
  ),
)

export type CustomFieldDefinitionViewModel = Schema.Schema.Type<
  typeof CustomFieldDefinitionViewModelSchema
>

export const CustomFieldDefinitionListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    customFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CustomFieldDefinitionViewModelSchema)),
    ),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['customFields', 'object', 'total'].includes(key)),
  ),
)

export type CustomFieldDefinitionListViewModel = Schema.Schema.Type<
  typeof CustomFieldDefinitionListViewModelSchema
>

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
).check(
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

export type CustomFieldUpdateModel = Schema.Schema.Type<typeof CustomFieldUpdateModelSchema>

export const CustomerInputModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressInputModelSchema),
    contact: Schema.optionalKey(ContactInputModelSchema),
    customFields: Schema.optionalKey(CustomFieldInputModelSchema),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    firstname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '' })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS',
      }),
    ),
    sendLeadNotification: Schema.optionalKey(Schema.Boolean),
    stripeCustomerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'contact',
        'customFields',
        'email',
        'firstname',
        'lastname',
        'locationId',
        'name',
        'notificationType',
        'sendLeadNotification',
        'stripeCustomerId',
        'type',
      ].includes(key),
    ),
  ),
)

export type CustomerInputModel = Schema.Schema.Type<typeof CustomerInputModelSchema>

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type CustomerListViewModel = Schema.Schema.Type<typeof CustomerListViewModelSchema>

export const CustomerUpdateModelSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressUpdateModelSchema),
    contact: Schema.optionalKey(ContactUpdateModelSchema),
    customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    firstname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS',
      }),
    ),
    stripeCustomerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'contact',
        'customFields',
        'email',
        'firstname',
        'lastname',
        'locationId',
        'name',
        'notificationType',
        'stripeCustomerId',
        'type',
      ].includes(key),
    ),
  ),
)

export type CustomerUpdateModel = Schema.Schema.Type<typeof CustomerUpdateModelSchema>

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['distance', 'proximity', 'startAddress', 'startLat', 'startLon', 'units'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type LocationListViewModel = Schema.Schema.Type<typeof LocationListViewModelSchema>

export const PhoneViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    businessPhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    businessPhoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    homePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mobilePhone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['businessPhone', 'businessPhoneExt', 'homePhone', 'mobilePhone', 'phoneType'].includes(key),
    ),
  ),
)

export type PhoneViewModel = Schema.Schema.Type<typeof PhoneViewModelSchema>

export const RepeatViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monthDay: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monthType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weekdays: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['frequency', 'interval', 'monthDay', 'monthType', 'weekdays'].includes(key),
    ),
  ),
)

export type RepeatViewModel = Schema.Schema.Type<typeof RepeatViewModelSchema>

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type ResourceGroupListViewModel = Schema.Schema.Type<typeof ResourceGroupListViewModelSchema>

export const ResourceHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
    ),
  ),
)

export type ResourceHoursViewModel = Schema.Schema.Type<typeof ResourceHoursViewModelSchema>

export const ResourceServiceViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'resourceId', 'resourceName', 'serviceId', 'serviceName'].includes(key),
    ),
  ),
)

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
    googleCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hourly: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ignoreBusinessHours: Schema.optionalKey(Schema.Boolean),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outlookCalendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    services: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceServiceViewModelSchema))),
    skypeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    timezoneIana: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezoneOffset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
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
        'outlookCalendarId',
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type ResourceListViewModel = Schema.Schema.Type<typeof ResourceListViewModelSchema>

export const ResourceServiceListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceServiceViewModelSchema))),
    hasMore: Schema.optionalKey(Schema.Boolean),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type ResourceServiceListViewModel = Schema.Schema.Type<
  typeof ResourceServiceListViewModelSchema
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type ServiceAllocationListViewModel = Schema.Schema.Type<
  typeof ServiceAllocationListViewModelSchema
>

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type ServiceGroupListViewModel = Schema.Schema.Type<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'].includes(key),
    ),
  ),
)

export type ServiceHoursViewModel = Schema.Schema.Type<typeof ServiceHoursViewModelSchema>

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'data', 'hasMore', 'object', 'total', 'url'].includes(key),
    ),
  ),
)

export type ServiceListViewModel = Schema.Schema.Type<typeof ServiceListViewModelSchema>

export const ServiceSortOrderSchema = Schema.Literals(['natural', 'name'])

export type ServiceSortOrder = Schema.Schema.Type<typeof ServiceSortOrderSchema>

export const ServicesScopeSchema = Schema.Literals(['company', 'location', 'all'])

export type ServicesScope = Schema.Schema.Type<typeof ServicesScopeSchema>

export const StateViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    countryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['code', 'country', 'countryName', 'name', 'object'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'View model for state object' })

export type StateViewModel = Schema.Schema.Type<typeof StateViewModelSchema>

export const UnavailableTimeViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    entityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    entityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fromTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    objectName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reasonCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    toTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tzOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'calendarId',
        'date',
        'endDateTime',
        'entityId',
        'entityType',
        'fromTime',
        'locationId',
        'objectName',
        'reason',
        'reasonCode',
        'resourceId',
        'resourceName',
        'serviceId',
        'serviceName',
        'startDateTime',
        'toTime',
        'tzOffset',
      ].includes(key),
    ),
  ),
)

export type UnavailableTimeViewModel = Schema.Schema.Type<typeof UnavailableTimeViewModelSchema>

export const UnavailableTimeListViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.NullOr(Schema.String)),
    unavailableTimes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(UnavailableTimeViewModelSchema)),
    ),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'unavailableTimes', 'url'].includes(key)),
  ),
)

export type UnavailableTimeListViewModel = Schema.Schema.Type<
  typeof UnavailableTimeListViewModelSchema
>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      lastname: Schema.optionalKey(Schema.String),
      phone: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
      calendarId: Schema.optionalKey(Schema.String),
      resourceId: Schema.optionalKey(Schema.String),
      customerId: Schema.optionalKey(Schema.String),
      serviceAllocationId: Schema.optionalKey(Schema.String),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      bookedBy: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentListViewModelSchema),
})

export const postConsumerV1AppointmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ completeBooking: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AppointmentInitialModelSchema),
  response: Schema.toStandardSchemaV1(AppointmentInitialViewModelSchema),
})

export const getConsumerV1AppointmentsBookingfieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ locationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BookingFieldListViewModelSchema),
})

export const getConsumerV1AppointmentsCustomfieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ locationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CustomFieldDefinitionListViewModelSchema),
})

export const getConsumerV1AppointmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AppointmentViewModelSchema),
})

export const deleteConsumerV1AppointmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AppointmentViewModelSchema),
})

export const putConsumerV1AppointmentsIdBookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppointmentBookModelSchema),
  response: Schema.toStandardSchemaV1(AppointmentViewModelSchema),
})

export const putConsumerV1AppointmentsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AppointmentViewModelSchema),
})

export const putConsumerV1AppointmentsIdConfirmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      undo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const putConsumerV1AppointmentsIdNoshowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(AppointmentNoShowModelSchema),
})

export const putConsumerV1AppointmentsIdRescheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppointmentRescheduleModelSchema),
  response: Schema.toStandardSchemaV1(AppointmentViewModelSchema),
})

export const putConsumerV1AppointmentsIdReserveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sendNotifications: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AppointmentReserveModelSchema),
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceId: Schema.String,
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      locationId: Schema.optionalKey(Schema.String),
      resourceId: Schema.optionalKey(Schema.String),
      resourceGroupId: Schema.optionalKey(Schema.String),
      resourceIds: Schema.optionalKey(Schema.String),
      roundRobin: Schema.optionalKey(Schema.String),
      duration: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      interval: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      timezoneName: Schema.optionalKey(Schema.String),
      tzOffset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      destination: Schema.optionalKey(Schema.String),
      dayAvailabilityStartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dayAvailability: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      firstDayAvailable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AvailabilityViewModelSchema),
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceId: Schema.String,
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      resourceId: Schema.optionalKey(Schema.String),
      tzOffset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AvailabilityDayViewModelSchema),
})

export const getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceId: Schema.String,
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      resourceId: Schema.optionalKey(Schema.String),
      duration: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      tzOffset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      skipTimePastUnavailability: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UnavailableTimeListViewModelSchema),
})

export const getConsumerV1CustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      lastname: Schema.optionalKey(Schema.String),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerListViewModelSchema),
})

export const postConsumerV1CustomersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomerInputModelSchema),
  response: Schema.toStandardSchemaV1(CustomerViewModelSchema),
})

export const getConsumerV1CustomersBookingfieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ locationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BookingFieldListViewModelSchema),
})

export const getConsumerV1CustomersCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CountryViewModelSchema)),
})

export const getConsumerV1CustomersCustomfieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      leadQuestions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomFieldDefinitionListViewModelSchema),
})

export const getConsumerV1CustomersStatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(StateViewModelSchema)),
})

export const getConsumerV1CustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CustomerViewModelSchema),
})

export const putConsumerV1CustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomerUpdateModelSchema),
})

export const deleteConsumerV1CustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getConsumerV1LocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      nearestTo: Schema.optionalKey(Schema.String),
      proximity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      units: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
      friendlyId: Schema.optionalKey(Schema.String),
      regionId: Schema.optionalKey(Schema.String),
      ignorePrimary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationListViewModelSchema),
})

export const getConsumerV1LocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LocationViewModelSchema),
})

export const getConsumerV1ResourcegroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceGroupListViewModelSchema),
})

export const getConsumerV1ResourcegroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResourceGroupViewModelSchema),
})

export const getConsumerV1ResourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      resourceGroupId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      email: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceListViewModelSchema),
})

export const getConsumerV1ResourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceViewModelSchema),
})

export const getConsumerV1ResourcesIdServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceServiceListViewModelSchema),
})

export const getConsumerV1ServicegroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceGroupListViewModelSchema),
})

export const getConsumerV1ServicegroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceGroupViewModelSchema),
})

export const getConsumerV1ServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      serviceGroupId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      defaultService: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      allLocations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      scope: Schema.optionalKey(ServicesScopeSchema),
      name: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sortOrder: Schema.optionalKey(ServiceSortOrderSchema),
      sortDescending: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceListViewModelSchema),
})

export const getConsumerV1ServicesAllocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ServiceAllocationViewModelSchema),
})

export const getConsumerV1ServicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceViewModelSchema),
})

export const getConsumerV1ServicesIdAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      resourceId: Schema.optionalKey(Schema.String),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceAllocationListViewModelSchema),
})

export const getConsumerV1ServicesIdResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locationId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceListViewModelSchema),
})
