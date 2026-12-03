import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AclRuleSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('calendar#aclRule'))).annotate(
    { description: 'Type of the resource ("calendar#aclRule").' },
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
        }),
      ),
    }).annotate({
      description: 'The extent to which calendar access is granted by this ACL rule.',
    }),
  ),
})

export type AclRule = Schema.Schema.Type<typeof AclRuleSchema>

export const AclSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the collection.' })),
  items: Schema.optionalKey(
    Schema.Array(AclRuleSchema).annotate({
      description: 'List of rules on the access control list.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('calendar#acl'))).annotate({
    description: 'Type of the collection ("calendar#acl").',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    }),
  ),
  nextSyncToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    }),
  ),
})

export type Acl = Schema.Schema.Type<typeof AclSchema>

export const ConferencePropertiesSchema = Schema.Struct({
  allowedConferenceSolutionTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The types of conference solutions that are supported for this calendar.\nThe possible values are:  \n- "eventHangout" \n- "eventNamedHangout" \n- "hangoutsMeet"  Optional.',
    }),
  ),
})

export type ConferenceProperties = Schema.Schema.Type<typeof ConferencePropertiesSchema>

export const CalendarSchema = Schema.Struct({
  conferenceProperties: Schema.optionalKey(
    ConferencePropertiesSchema.annotate({
      description:
        'Conferencing properties for this calendar, for example what types of conferences are allowed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the calendar. Optional.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('calendar#calendar')),
  ).annotate({ description: 'Type of the resource ("calendar#calendar").' }),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Geographic location of the calendar as free-form text. Optional.',
    }),
  ),
  summary: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the calendar.' })),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
    }),
  ),
})

export type Calendar = Schema.Schema.Type<typeof CalendarSchema>

export const EventReminderSchema = Schema.Struct({
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method used by this reminder. Possible values are:  \n- "email" - Reminders are sent via email. \n- "popup" - Reminders are sent via a UI popup.  \nRequired when adding a reminder.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of minutes before the start of the event when the reminder should trigger. Valid values are between 0 and 40320 (4 weeks in minutes).\nRequired when adding a reminder.',
    }),
  ),
})

export type EventReminder = Schema.Schema.Type<typeof EventReminderSchema>

export const CalendarNotificationSchema = Schema.Struct({
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method used to deliver the notification. The possible value is:  \n- "email" - Notifications are sent via email.  \nRequired when adding a notification.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of notification. Possible values are:  \n- "eventCreation" - Notification sent when a new event is put on the calendar. \n- "eventChange" - Notification sent when an event is changed. \n- "eventCancellation" - Notification sent when an event is cancelled. \n- "eventResponse" - Notification sent when an attendee responds to the event invitation. \n- "agenda" - An agenda with the events of the day (sent out in the morning).  \nRequired when adding a notification.',
    }),
  ),
})

export type CalendarNotification = Schema.Schema.Type<typeof CalendarNotificationSchema>

export const CalendarListEntrySchema = Schema.Struct({
  accessRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
    }),
  ),
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
    }),
  ),
  colorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
    }),
  ),
  conferenceProperties: Schema.optionalKey(
    ConferencePropertiesSchema.annotate({
      description:
        'Conferencing properties for this calendar, for example what types of conferences are allowed.',
    }),
  ),
  defaultReminders: Schema.optionalKey(
    Schema.Array(EventReminderSchema).annotate({
      description: 'The default reminders that the authenticated user has for this calendar.',
    }),
  ),
  deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the calendar. Optional. Read-only.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  foregroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
    }),
  ),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
  }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the calendar.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('calendar#calendarListEntry')),
  ).annotate({ description: 'Type of the resource ("calendar#calendarListEntry").' }),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Geographic location of the calendar as free-form text. Optional. Read-only.',
    }),
  ),
  notificationSettings: Schema.optionalKey(
    Schema.Struct({
      notifications: Schema.optionalKey(
        Schema.Array(CalendarNotificationSchema).annotate({
          description: 'The list of notifications set for this calendar.',
        }),
      ),
    }).annotate({
      description: 'The notifications that the authenticated user is receiving for this calendar.',
    }),
  ),
  primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
  }),
  selected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
  }),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the calendar. Read-only.' }),
  ),
  summaryOverride: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The summary that the authenticated user has set for this calendar. Optional.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time zone of the calendar. Optional. Read-only.' }),
  ),
})

export type CalendarListEntry = Schema.Schema.Type<typeof CalendarListEntrySchema>

export const CalendarListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the collection.' })),
  items: Schema.optionalKey(
    Schema.Array(CalendarListEntrySchema).annotate({
      description: "Calendars that are present on the user's calendar list.",
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('calendar#calendarList')),
  ).annotate({ description: 'Type of the collection ("calendar#calendarList").' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    }),
  ),
  nextSyncToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    }),
  ),
})

export type CalendarList = Schema.Schema.Type<typeof CalendarListSchema>

export const ChannelSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address where notifications are delivered for this channel.',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID or similar unique string that identifies this channel.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api#channel'))).annotate({
    description:
      'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
  }),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'Declares a new parameter by name.' }),
    ).annotate({
      description: 'Additional parameters controlling delivery channel behavior. Optional.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value to indicate whether payload is wanted. Optional.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A version-specific identifier for the watched resource.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
    }),
  ),
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ColorDefinitionSchema = Schema.Struct({
  background: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The background color associated with this color definition.',
    }),
  ),
  foreground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The foreground color that can be used to write on top of a background with 'background' color.",
    }),
  ),
})

export type ColorDefinition = Schema.Schema.Type<typeof ColorDefinitionSchema>

export const ColorsSchema = Schema.Struct({
  calendar: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      ColorDefinitionSchema.annotate({ description: 'A calendar color definition.' }),
    ).annotate({
      description:
        'A global palette of calendar colors, mapping from the color ID to its definition. A calendarListEntry resource refers to one of these color IDs in its colorId field. Read-only.',
    }),
  ),
  event: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      ColorDefinitionSchema.annotate({ description: 'An event color definition.' }),
    ).annotate({
      description:
        'A global palette of event colors, mapping from the color ID to its definition. An event resource may refer to one of these color IDs in its colorId field. Read-only.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('calendar#colors'))).annotate({
    description: 'Type of the resource ("calendar#colors").',
  }),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Last modification time of the color palette (as a RFC3339 timestamp). Read-only.',
    }),
  ),
})

export type Colors = Schema.Schema.Type<typeof ColorsSchema>

export const ConferenceSolutionKeySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The conference solution type.\nIf a client encounters an unfamiliar or empty type, it should still be able to display the entry points. However, it should disallow modifications.\nThe possible values are:  \n- "eventHangout" for Hangouts for consumers (deprecated; existing events may show this conference solution type but new conferences cannot be created)\n- "eventNamedHangout" for classic Hangouts for Google Workspace users (deprecated; existing events may show this conference solution type but new conferences cannot be created)\n- "hangoutsMeet" for Google Meet (http://meet.google.com)\n- "addOn" for 3P conference providers',
    }),
  ),
})

export type ConferenceSolutionKey = Schema.Schema.Type<typeof ConferenceSolutionKeySchema>

export const ConferenceSolutionSchema = Schema.Struct({
  iconUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-visible icon for this solution.' }),
  ),
  key: Schema.optionalKey(
    ConferenceSolutionKeySchema.annotate({
      description: 'The key which can uniquely identify the conference solution for this event.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-visible name of this solution. Not localized.',
    }),
  ),
})

export type ConferenceSolution = Schema.Schema.Type<typeof ConferenceSolutionSchema>

export const ConferenceRequestStatusSchema = Schema.Struct({
  statusCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current status of the conference create request. Read-only.\nThe possible values are:  \n- "pending": the conference create request is still being processed.\n- "success": the conference create request succeeded, the entry points are populated.\n- "failure": the conference create request failed, there are no entry points.',
    }),
  ),
})

export type ConferenceRequestStatus = Schema.Schema.Type<typeof ConferenceRequestStatusSchema>

export const CreateConferenceRequestSchema = Schema.Struct({
  conferenceSolutionKey: Schema.optionalKey(
    ConferenceSolutionKeySchema.annotate({
      description: 'The conference solution, such as Hangouts or Google Meet.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client-generated unique ID for this request.\nClients should regenerate this ID for every new request. If an ID provided is the same as for the previous request, the request is ignored.',
    }),
  ),
  status: Schema.optionalKey(
    ConferenceRequestStatusSchema.annotate({
      description: 'The status of the conference create request.',
    }),
  ),
})

export type CreateConferenceRequest = Schema.Schema.Type<typeof CreateConferenceRequestSchema>

export const EntryPointSchema = Schema.Struct({
  accessCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The access code to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    }),
  ),
  entryPointFeatures: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features. However, toll and toll-free cannot be both set on the same entry point.',
    }),
  ),
  entryPointType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the conference entry point.\nPossible values are:  \n- "video" - joining a conference over HTTP. A conference can have zero or one video entry point.\n- "phone" - joining a conference by dialing a phone number. A conference can have zero or more phone entry points.\n- "sip" - joining a conference over SIP. A conference can have zero or one sip entry point.\n- "more" - further conference joining instructions, for example additional phone numbers. A conference can have zero or one more entry point. A conference with only a more entry point is not a valid conference.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label for the URI. Visible to end users. Not localized. The maximum length is 512 characters.\nExamples:  \n- for video: meet.google.com/aaa-bbbb-ccc\n- for phone: +1 123 268 2601\n- for sip: 12345678@altostrat.com\n- for more: should not be filled  \nOptional.',
    }),
  ),
  meetingCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The meeting code to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    }),
  ),
  passcode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The passcode to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    }),
  ),
  pin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The PIN to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CLDR/ISO 3166 region code for the country associated with this phone access. Example: "SE" for Sweden.\nCalendar backend will populate this field only for EntryPointType.PHONE.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of the entry point. The maximum length is 1300 characters.\nFormat:  \n- for video, http: or https: schema is required.\n- for phone, tel: schema is required. The URI should include the entire dial sequence (e.g., tel:+12345678900,,,123456789;1234).\n- for sip, sip: schema is required, e.g., sip:12345678@myprovider.com.\n- for more, http: or https: schema is required.',
    }),
  ),
})

export type EntryPoint = Schema.Schema.Type<typeof EntryPointSchema>

export const ConferenceParametersAddOnParametersSchema = Schema.Struct({
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ConferenceParametersAddOnParameters = Schema.Schema.Type<
  typeof ConferenceParametersAddOnParametersSchema
>

export const ConferenceParametersSchema = Schema.Struct({
  addOnParameters: Schema.optionalKey(
    ConferenceParametersAddOnParametersSchema.annotate({
      description: 'Additional add-on specific data.',
    }),
  ),
})

export type ConferenceParameters = Schema.Schema.Type<typeof ConferenceParametersSchema>

export const ConferenceDataSchema = Schema.Struct({
  conferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the conference.\nCan be used by developers to keep track of conferences, should not be displayed to users.\nThe ID value is formed differently for each conference solution type:  \n- eventHangout: ID is not set. (This conference type is deprecated.)\n- eventNamedHangout: ID is the name of the Hangout. (This conference type is deprecated.)\n- hangoutsMeet: ID is the 10-letter meeting code, for example aaa-bbbb-ccc.\n- addOn: ID is defined by the third-party provider.  Optional.',
    }),
  ),
  conferenceSolution: Schema.optionalKey(
    ConferenceSolutionSchema.annotate({
      description:
        'The conference solution, such as Google Meet.\nUnset for a conference with a failed create request.\nEither conferenceSolution and at least one entryPoint, or createRequest is required.',
    }),
  ),
  createRequest: Schema.optionalKey(
    CreateConferenceRequestSchema.annotate({
      description:
        'A request to generate a new conference and attach it to the event. The data is generated asynchronously. To see whether the data is present check the status field.\nEither conferenceSolution and at least one entryPoint, or createRequest is required.',
    }),
  ),
  entryPoints: Schema.optionalKey(
    Schema.Array(EntryPointSchema).annotate({
      description:
        'Information about individual conference entry points, such as URLs or phone numbers.\nAll of them must belong to the same conference.\nEither conferenceSolution and at least one entryPoint, or createRequest is required.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional notes (such as instructions from the domain administrator, legal notices) to display to the user. Can contain HTML. The maximum length is 2048 characters. Optional.',
    }),
  ),
  parameters: Schema.optionalKey(
    ConferenceParametersSchema.annotate({
      description:
        'Additional properties related to a conference. An example would be a solution-specific setting for enabling video streaming.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The signature of the conference data.\nGenerated on server side.\nUnset for a conference with a failed create request.\nOptional for a conference with a pending create request.',
    }),
  ),
})

export type ConferenceData = Schema.Schema.Type<typeof ConferenceDataSchema>

export const ErrorSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Domain, or broad category, of the error.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specific reason for the error. Some of the possible values are:  \n- "groupTooBig" - The group of users requested is too large for a single query. \n- "tooManyCalendarsRequested" - The number of calendars requested is too large for a single query. \n- "notFound" - The requested resource was not found. \n- "internalError" - The API service has encountered an internal error.  Additional error types may be added in the future, so clients should gracefully handle additional error statuses not included in this list.',
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventAttachmentSchema = Schema.Struct({
  fileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the attached file. Read-only.\nFor Google Drive files, this is the ID of the corresponding Files resource entry in the Drive API.',
    }),
  ),
  fileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL link to the attachment.\nFor adding Google Drive file attachments use the same format as in alternateLink property of the Files resource in the Drive API.\nRequired when adding an attachment.',
    }),
  ),
  iconLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL link to the attachment's icon. This field can only be modified for custom third-party attachments.",
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internet media type (MIME type) of the attachment.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Attachment title.' })),
})

export type EventAttachment = Schema.Schema.Type<typeof EventAttachmentSchema>

export const EventAttendeeSchema = Schema.Struct({
  additionalGuests: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Number of additional guests. Optional. The default is 0.' }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: "The attendee's response comment. Optional." }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The attendee's name, if available. Optional." }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The attendee's email address, if available. This field must be present when adding an attendee. It must be a valid email address as per RFC5322.\nRequired when adding an attendee.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The attendee's Profile ID, if available." }),
  ),
  optional: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether this is an optional attendee. Optional. The default is False.',
  }),
  organizer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the attendee is the organizer of the event. Read-only. The default is False.',
    }),
  ),
  resource: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the attendee is a resource. Can only be set when the attendee is added to the event for the first time. Subsequent modifications are ignored. Optional. The default is False.',
  }),
  responseStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The attendee\'s response status. Possible values are:  \n- "needsAction" - The attendee has not responded to the invitation (recommended for new events). \n- "declined" - The attendee has declined the invitation. \n- "tentative" - The attendee has tentatively accepted the invitation. \n- "accepted" - The attendee has accepted the invitation.  Warning: If you add an event using the values declined, tentative, or accepted, attendees with the "Add invitations to my calendar" setting set to "When I respond to invitation in email" won\'t see an event on their calendar unless they choose to change their invitation response in the event invitation email.',
    }),
  ),
  self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this entry represents the calendar on which this copy of the event appears. Read-only. The default is False.',
  }),
})

export type EventAttendee = Schema.Schema.Type<typeof EventAttendeeSchema>

export const EventDateTimeSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date, in the format "yyyy-mm-dd", if this is an all-day event.',
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time, as a combined date-time value (formatted according to RFC3339). A time zone offset is required unless a time zone is explicitly specified in timeZone.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone in which the time is specified. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) For recurring events this field is required and specifies the time zone in which the recurrence is expanded. For single events this field is optional and indicates a custom time zone for the event start/end.',
    }),
  ),
})

export type EventDateTime = Schema.Schema.Type<typeof EventDateTimeSchema>

export const EventFocusTimePropertiesSchema = Schema.Struct({
  autoDeclineMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Whether to decline meeting invitations which overlap Focus Time events. Valid values are declineNone, meaning that no meeting invitations are declined; declineAllConflictingInvitations, meaning that all conflicting meeting invitations that conflict with the event are declined; and declineOnlyNewConflictingInvitations, meaning that only new conflicting meeting invitations which arrive while the Focus Time event is present are to be declined.',
    }),
  ),
  chatStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status to mark the user in Chat and related products. This can be available or doNotDisturb.',
    }),
  ),
  declineMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Response message to set if an existing event or new invitation is automatically declined by Calendar.',
    }),
  ),
})

export type EventFocusTimeProperties = Schema.Schema.Type<typeof EventFocusTimePropertiesSchema>

export const EventOutOfOfficePropertiesSchema = Schema.Struct({
  autoDeclineMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Whether to decline meeting invitations which overlap Out of office events. Valid values are declineNone, meaning that no meeting invitations are declined; declineAllConflictingInvitations, meaning that all conflicting meeting invitations that conflict with the event are declined; and declineOnlyNewConflictingInvitations, meaning that only new conflicting meeting invitations which arrive while the Out of office event is present are to be declined.',
    }),
  ),
  declineMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Response message to set if an existing event or new invitation is automatically declined by Calendar.',
    }),
  ),
})

export type EventOutOfOfficeProperties = Schema.Schema.Type<typeof EventOutOfOfficePropertiesSchema>

export const EventWorkingLocationPropertiesSchema = Schema.Struct({
  customLocation: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional extra label for additional information.',
        }),
      ),
    }).annotate({
      description: 'If present, specifies that the user is working from a custom location.',
    }),
  ),
  homeOffice: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'If present, specifies that the user is working at home.',
    }),
  ),
  officeLocation: Schema.optionalKey(
    Schema.Struct({
      buildingId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An optional building identifier. This should reference a building ID in the organization's Resources database.",
        }),
      ),
      deskId: Schema.optionalKey(
        Schema.String.annotate({ description: 'An optional desk identifier.' }),
      ),
      floorId: Schema.optionalKey(
        Schema.String.annotate({ description: 'An optional floor identifier.' }),
      ),
      floorSectionId: Schema.optionalKey(
        Schema.String.annotate({ description: 'An optional floor section identifier.' }),
      ),
      label: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The office name that's displayed in Calendar Web and Mobile clients. We recommend you reference a building name in the organization's Resources database.",
        }),
      ),
    }).annotate({ description: 'If present, specifies that the user is working from an office.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the working location. Possible values are:  \n- "homeOffice" - The user is working at home. \n- "officeLocation" - The user is working from an office. \n- "customLocation" - The user is working from a custom location.  Any details are specified in a sub-field of the specified name, but this field may be missing if empty. Any other fields are ignored.\nRequired when adding working location properties.',
    }),
  ),
})

export type EventWorkingLocationProperties = Schema.Schema.Type<
  typeof EventWorkingLocationPropertiesSchema
>

export const EventSchema = Schema.Struct({
  anyoneCanAddSelf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
    },
  ),
  attachments: Schema.optionalKey(
    Schema.Array(EventAttachmentSchema).annotate({
      description:
        'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
    }),
  ),
  attendees: Schema.optionalKey(
    Schema.Array(EventAttendeeSchema).annotate({
      description:
        'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
    }),
  ),
  attendeesOmitted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
    },
  ),
  colorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
    }),
  ),
  conferenceData: Schema.optionalKey(
    ConferenceDataSchema.annotate({
      description:
        'The conference-related information, such as details of a Google Meet conference. To create new conference details use the createRequest field. To persist your changes, remember to set the conferenceDataVersion request parameter to 1 for all event modification requests.',
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation time of the event (as a RFC3339 timestamp). Read-only.' }),
  ),
  creator: Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: "The creator's name, if available." }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: "The creator's email address, if available." }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: "The creator's Profile ID, if available." }),
    ),
    self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
    }),
  }).annotate({ description: 'The creator of the event. Read-only.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the event. Can contain HTML. Optional.',
    }),
  ),
  end: Schema.optionalKey(
    EventDateTimeSchema.annotate({
      description:
        'The (exclusive) end time of the event. For a recurring event, this is the end time of the first instance.',
    }),
  ),
  endTimeUnspecified: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
  }),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  eventType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
    description:
      'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
  }),
  extendedProperties: Schema.optionalKey(
    Schema.Struct({
      private: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({
            description: 'The name of the private property and the corresponding value.',
          }),
        ).annotate({
          description:
            'Properties that are private to the copy of the event that appears on this calendar.',
        }),
      ),
      shared: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({
            description: 'The name of the shared property and the corresponding value.',
          }),
        ).annotate({
          description:
            "Properties that are shared between copies of the event on other attendees' calendars.",
        }),
      ),
    }).annotate({ description: 'Extended properties of the event.' }),
  ),
  focusTimeProperties: Schema.optionalKey(
    EventFocusTimePropertiesSchema.annotate({
      description: 'Focus Time event data. Used if eventType is focusTime.',
    }),
  ),
  gadget: Schema.optionalKey(
    Schema.Struct({
      display: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
        }),
      ),
      iconLink: Schema.optionalKey(
        Schema.String.annotate({
          description: "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
        }),
      ),
      preferences: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({ description: 'The preference name and corresponding value.' }),
        ).annotate({ description: 'Preferences.' }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: "The gadget's title. Deprecated." }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: "The gadget's type. Deprecated." }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
        }),
      ),
    }).annotate({
      description:
        'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
    }),
  ),
  guestsCanInviteOthers: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
  }),
  guestsCanModify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
  }),
  guestsCanSeeOtherGuests: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
  }),
  hangoutLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An absolute link to the Google Hangout associated with this event. Read-only.',
    }),
  ),
  htmlLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An absolute link to this event in the Google Calendar Web UI. Read-only.',
    }),
  ),
  iCalUID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('calendar#event'))).annotate({
    description: 'Type of the resource ("calendar#event").',
  }),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Geographic location of the event as free-form text. Optional.',
    }),
  ),
  locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
  }),
  organizer: Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: "The organizer's name, if available." }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: "The organizer's Profile ID, if available." }),
    ),
    self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
    }),
  }).annotate({
    description:
      'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
  }),
  originalStartTime: Schema.optionalKey(
    EventDateTimeSchema.annotate({
      description:
        'For an instance of a recurring event, this is the time at which this event would start according to the recurrence data in the recurring event identified by recurringEventId. It uniquely identifies the instance within the recurring event series even if the instance was moved to a different time. Immutable.',
    }),
  ),
  outOfOfficeProperties: Schema.optionalKey(
    EventOutOfOfficePropertiesSchema.annotate({
      description: 'Out of office event data. Used if eventType is outOfOffice.',
    }),
  ),
  privateCopy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
  }),
  recurrence: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
    }),
  ),
  recurringEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
    }),
  ),
  reminders: Schema.optionalKey(
    Schema.Struct({
      overrides: Schema.optionalKey(
        Schema.Array(EventReminderSchema).annotate({
          description:
            "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
        }),
      ),
      useDefault: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the default reminders of the calendar apply to the event.',
        }),
      ),
    }).annotate({
      description: "Information about the event's reminders for the authenticated user.",
    }),
  ),
  sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Sequence number as per iCalendar.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Title of the source; for example a title of a web page or an email subject.',
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
        }),
      ),
    }).annotate({
      description:
        'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
    }),
  ),
  start: Schema.optionalKey(
    EventDateTimeSchema.annotate({
      description:
        'The (inclusive) start time of the event. For a recurring event, this is the start time of the first instance.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
    }),
  ),
  summary: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the event.' })),
  transparency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('opaque'))).annotate({
    description:
      'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
  }),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
    }),
  ),
  visibility: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
    description:
      'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
  }),
  workingLocationProperties: Schema.optionalKey(
    EventWorkingLocationPropertiesSchema.annotate({ description: 'Working location event data.' }),
  ),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventsSchema = Schema.Struct({
  accessRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user\'s access role for this calendar. Read-only. Possible values are:  \n- "none" - The user has no access. \n- "freeBusyReader" - The user has read access to free/busy information. \n- "reader" - The user has read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - The user has read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - The user has ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
    }),
  ),
  defaultReminders: Schema.optionalKey(
    Schema.Array(EventReminderSchema).annotate({
      description:
        'The default reminders on the calendar for the authenticated user. These reminders apply to all events on this calendar that do not explicitly override them (i.e. do not have reminders.useDefault set to True).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the calendar. Read-only.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the collection.' })),
  items: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({ description: 'List of events on the calendar.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('calendar#events'))).annotate({
    description: 'Type of the collection ("calendar#events").',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    }),
  ),
  nextSyncToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the calendar. Read-only.' }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time zone of the calendar. Read-only.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Last modification time of the calendar (as a RFC3339 timestamp). Read-only.',
    }),
  ),
})

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const TimePeriodSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The (exclusive) end of the time period.' }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The (inclusive) start of the time period.' }),
  ),
})

export type TimePeriod = Schema.Schema.Type<typeof TimePeriodSchema>

export const FreeBusyCalendarSchema = Schema.Struct({
  busy: Schema.optionalKey(
    Schema.Array(TimePeriodSchema).annotate({
      description: 'List of time ranges during which this calendar should be regarded as busy.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Optional error(s) (if computation for the calendar failed).',
    }),
  ),
})

export type FreeBusyCalendar = Schema.Schema.Type<typeof FreeBusyCalendarSchema>

export const FreeBusyGroupSchema = Schema.Struct({
  calendars: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "List of calendars' identifiers within a group.",
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Optional error(s) (if computation for the group failed).',
    }),
  ),
})

export type FreeBusyGroup = Schema.Schema.Type<typeof FreeBusyGroupSchema>

export const FreeBusyRequestItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of a calendar or a group.' }),
  ),
})

export type FreeBusyRequestItem = Schema.Schema.Type<typeof FreeBusyRequestItemSchema>

export const FreeBusyRequestSchema = Schema.Struct({
  calendarExpansionMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximal number of calendars for which FreeBusy information is to be provided. Optional. Maximum value is 50.',
    }),
  ),
  groupExpansionMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximal number of calendar identifiers to be provided for a single group. Optional. An error is returned for a group with more members than this value. Maximum value is 100.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(FreeBusyRequestItemSchema).annotate({
      description: 'List of calendars and/or groups to query.',
    }),
  ),
  timeMax: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end of the interval for the query formatted as per RFC3339.' }),
  ),
  timeMin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start of the interval for the query formatted as per RFC3339.',
    }),
  ),
  timeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
    description: 'Time zone used in the response. Optional. The default is UTC.',
  }),
})

export type FreeBusyRequest = Schema.Schema.Type<typeof FreeBusyRequestSchema>

export const FreeBusyResponseSchema = Schema.Struct({
  calendars: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      FreeBusyCalendarSchema.annotate({
        description: 'Free/busy expansions for a single calendar.',
      }),
    ).annotate({ description: 'List of free/busy information for calendars.' }),
  ),
  groups: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      FreeBusyGroupSchema.annotate({
        description: 'List of calendars that are members of this group.',
      }),
    ).annotate({ description: 'Expansion of groups.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('calendar#freeBusy')),
  ).annotate({ description: 'Type of the resource ("calendar#freeBusy").' }),
  timeMax: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end of the interval.' }),
  ),
  timeMin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start of the interval.' }),
  ),
})

export type FreeBusyResponse = Schema.Schema.Type<typeof FreeBusyResponseSchema>

export const SettingSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user setting.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('calendar#setting'))).annotate(
    { description: 'Type of the resource ("calendar#setting").' },
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of the user setting. The format of the value depends on the ID of the setting. It must always be a UTF-8 string of length up to 1024 characters.',
    }),
  ),
})

export type Setting = Schema.Schema.Type<typeof SettingSchema>

export const SettingsSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of the collection.' })),
  items: Schema.optionalKey(
    Schema.Array(SettingSchema).annotate({ description: 'List of user settings.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('calendar#settings')),
  ).annotate({ description: 'Type of the collection ("calendar#settings").' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    }),
  ),
  nextSyncToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    }),
  ),
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/calendar':
          'See, edit, share, and permanently delete all the calendars you can access using Google Calendar',
        'https://www.googleapis.com/auth/calendar.events':
          'View and edit events on all your calendars',
        'https://www.googleapis.com/auth/calendar.events.readonly':
          'View events on all your calendars',
        'https://www.googleapis.com/auth/calendar.readonly':
          'See and download any calendar you can access using your Google Calendar',
        'https://www.googleapis.com/auth/calendar.settings.readonly': 'View your Calendar settings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/calendar':
          'See, edit, share, and permanently delete all the calendars you can access using Google Calendar',
        'https://www.googleapis.com/auth/calendar.events':
          'View and edit events on all your calendars',
        'https://www.googleapis.com/auth/calendar.events.readonly':
          'View events on all your calendars',
        'https://www.googleapis.com/auth/calendar.readonly':
          'See and download any calendar you can access using your Google Calendar',
        'https://www.googleapis.com/auth/calendar.settings.readonly': 'View your Calendar settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postCalendarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CalendarSchema),
  response: Schema.toStandardSchemaV1(CalendarSchema),
})

export const getCalendarsCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CalendarSchema),
})

export const putCalendarsCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CalendarSchema),
  response: Schema.toStandardSchemaV1(CalendarSchema),
})

export const deleteCalendarsCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchCalendarsCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CalendarSchema),
  response: Schema.toStandardSchemaV1(CalendarSchema),
})

export const getCalendarsCalendarIdAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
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
      syncToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclSchema),
})

export const postCalendarsCalendarIdAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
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
  json: Schema.toStandardSchemaV1(AclRuleSchema),
  response: Schema.toStandardSchemaV1(AclRuleSchema),
})

export const postCalendarsCalendarIdAclWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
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
      syncToken: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclRuleSchema),
})

export const putCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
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
  json: Schema.toStandardSchemaV1(AclRuleSchema),
  response: Schema.toStandardSchemaV1(AclRuleSchema),
})

export const deleteCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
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
  json: Schema.toStandardSchemaV1(AclRuleSchema),
  response: Schema.toStandardSchemaV1(AclRuleSchema),
})

export const postCalendarsCalendarIdClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsCalendarIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      alwaysIncludeEmail: Schema.optionalKey(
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
      eventTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['default', 'focusTime', 'outOfOffice', 'workingLocation']),
            ),
          ),
        ),
      ),
      iCalUID: Schema.optionalKey(Schema.String),
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['startTime', 'updated'])),
      pageToken: Schema.optionalKey(Schema.String),
      privateExtendedProperty: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      sharedExtendedProperty: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      showDeleted: Schema.optionalKey(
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
      showHiddenInvitations: Schema.optionalKey(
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
      singleEvents: Schema.optionalKey(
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
      syncToken: Schema.optionalKey(Schema.String),
      timeMax: Schema.optionalKey(Schema.String),
      timeMin: Schema.optionalKey(Schema.String),
      timeZone: Schema.optionalKey(Schema.String),
      updatedMin: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventsSchema),
})

export const postCalendarsCalendarIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      conferenceDataVersion: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      ),
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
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
      sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
      supportsAttachments: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(EventSchema),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const postCalendarsCalendarIdEventsImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      conferenceDataVersion: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      ),
      supportsAttachments: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(EventSchema),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const postCalendarsCalendarIdEventsQuickAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      text: Schema.String,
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
      sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const postCalendarsCalendarIdEventsWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      alwaysIncludeEmail: Schema.optionalKey(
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
      eventTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['default', 'focusTime', 'outOfOffice', 'workingLocation']),
            ),
          ),
        ),
      ),
      iCalUID: Schema.optionalKey(Schema.String),
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['startTime', 'updated'])),
      pageToken: Schema.optionalKey(Schema.String),
      privateExtendedProperty: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      sharedExtendedProperty: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      showDeleted: Schema.optionalKey(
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
      showHiddenInvitations: Schema.optionalKey(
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
      singleEvents: Schema.optionalKey(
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
      syncToken: Schema.optionalKey(Schema.String),
      timeMax: Schema.optionalKey(Schema.String),
      timeMin: Schema.optionalKey(Schema.String),
      timeZone: Schema.optionalKey(Schema.String),
      updatedMin: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      alwaysIncludeEmail: Schema.optionalKey(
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
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      timeZone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const putCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      alwaysIncludeEmail: Schema.optionalKey(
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
      conferenceDataVersion: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      ),
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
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
      sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
      supportsAttachments: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(EventSchema),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const deleteCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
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
      sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
    }),
  ),
})

export const patchCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      alwaysIncludeEmail: Schema.optionalKey(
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
      conferenceDataVersion: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      ),
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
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
      sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
      supportsAttachments: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(EventSchema),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getCalendarsCalendarIdEventsEventIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      alwaysIncludeEmail: Schema.optionalKey(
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
      maxAttendees: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      originalStart: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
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
      timeMax: Schema.optionalKey(Schema.String),
      timeMin: Schema.optionalKey(Schema.String),
      timeZone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventsSchema),
})

export const postCalendarsCalendarIdEventsEventIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      destination: Schema.String,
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
      sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const postChannelsStopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getColorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorsSchema),
})

export const postFreeBusyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FreeBusyRequestSchema),
  response: Schema.toStandardSchemaV1(FreeBusyResponseSchema),
})

export const getUsersMeCalendarListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      minAccessRole: Schema.optionalKey(
        Schema.Literals(['freeBusyReader', 'owner', 'reader', 'writer']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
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
      showHidden: Schema.optionalKey(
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
      syncToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CalendarListSchema),
})

export const postUsersMeCalendarListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      colorRgbFormat: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(CalendarListEntrySchema),
  response: Schema.toStandardSchemaV1(CalendarListEntrySchema),
})

export const postUsersMeCalendarListWatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      minAccessRole: Schema.optionalKey(
        Schema.Literals(['freeBusyReader', 'owner', 'reader', 'writer']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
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
      showHidden: Schema.optionalKey(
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
      syncToken: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CalendarListEntrySchema),
})

export const putUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      colorRgbFormat: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(CalendarListEntrySchema),
  response: Schema.toStandardSchemaV1(CalendarListEntrySchema),
})

export const deleteUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      colorRgbFormat: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(CalendarListEntrySchema),
  response: Schema.toStandardSchemaV1(CalendarListEntrySchema),
})

export const getUsersMeSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      syncToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const postUsersMeSettingsWatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      syncToken: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getUsersMeSettingsSettingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ setting: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingSchema),
})
