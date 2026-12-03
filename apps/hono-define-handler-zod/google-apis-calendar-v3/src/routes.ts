import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AclRuleSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#aclRule')
    .meta({ description: 'Type of the resource ("calendar#aclRule").' })
    .exactOptional(),
  role: z
    .string()
    .meta({
      description:
        'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
    })
    .exactOptional(),
  scope: z
    .object({
      type: z
        .string()
        .meta({
          description:
            'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
        })
        .exactOptional(),
      value: z
        .string()
        .meta({
          description:
            'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
        })
        .exactOptional(),
    })
    .meta({ description: 'The extent to which calendar access is granted by this ACL rule.' })
    .exactOptional(),
})

export type AclRule = z.infer<typeof AclRuleSchema>

export const AclSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the collection.' }).exactOptional(),
  items: z
    .array(AclRuleSchema)
    .meta({ description: 'List of rules on the access control list.' })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#acl')
    .meta({ description: 'Type of the collection ("calendar#acl").' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    })
    .exactOptional(),
  nextSyncToken: z
    .string()
    .meta({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    })
    .exactOptional(),
})

export type Acl = z.infer<typeof AclSchema>

export const ConferencePropertiesSchema = z.object({
  allowedConferenceSolutionTypes: z
    .array(z.string())
    .meta({
      description:
        'The types of conference solutions that are supported for this calendar.\nThe possible values are:  \n- "eventHangout" \n- "eventNamedHangout" \n- "hangoutsMeet"  Optional.',
    })
    .exactOptional(),
})

export type ConferenceProperties = z.infer<typeof ConferencePropertiesSchema>

export const CalendarSchema = z.object({
  conferenceProperties: ConferencePropertiesSchema.meta({
    description:
      'Conferencing properties for this calendar, for example what types of conferences are allowed.',
  }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the calendar. Optional.' })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#calendar')
    .meta({ description: 'Type of the resource ("calendar#calendar").' })
    .exactOptional(),
  location: z
    .string()
    .meta({ description: 'Geographic location of the calendar as free-form text. Optional.' })
    .exactOptional(),
  summary: z.string().meta({ description: 'Title of the calendar.' }).exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
    })
    .exactOptional(),
})

export type Calendar = z.infer<typeof CalendarSchema>

export const EventReminderSchema = z.object({
  method: z
    .string()
    .meta({
      description:
        'The method used by this reminder. Possible values are:  \n- "email" - Reminders are sent via email. \n- "popup" - Reminders are sent via a UI popup.  \nRequired when adding a reminder.',
    })
    .exactOptional(),
  minutes: z
    .int32()
    .meta({
      description:
        'Number of minutes before the start of the event when the reminder should trigger. Valid values are between 0 and 40320 (4 weeks in minutes).\nRequired when adding a reminder.',
    })
    .exactOptional(),
})

export type EventReminder = z.infer<typeof EventReminderSchema>

export const CalendarNotificationSchema = z.object({
  method: z
    .string()
    .meta({
      description:
        'The method used to deliver the notification. The possible value is:  \n- "email" - Notifications are sent via email.  \nRequired when adding a notification.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of notification. Possible values are:  \n- "eventCreation" - Notification sent when a new event is put on the calendar. \n- "eventChange" - Notification sent when an event is changed. \n- "eventCancellation" - Notification sent when an event is cancelled. \n- "eventResponse" - Notification sent when an attendee responds to the event invitation. \n- "agenda" - An agenda with the events of the day (sent out in the morning).  \nRequired when adding a notification.',
    })
    .exactOptional(),
})

export type CalendarNotification = z.infer<typeof CalendarNotificationSchema>

export const CalendarListEntrySchema = z.object({
  accessRole: z
    .string()
    .meta({
      description:
        'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
    })
    .exactOptional(),
  backgroundColor: z
    .string()
    .meta({
      description:
        'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
    })
    .exactOptional(),
  colorId: z
    .string()
    .meta({
      description:
        'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
    })
    .exactOptional(),
  conferenceProperties: ConferencePropertiesSchema.meta({
    description:
      'Conferencing properties for this calendar, for example what types of conferences are allowed.',
  }).exactOptional(),
  defaultReminders: z
    .array(EventReminderSchema)
    .meta({
      description: 'The default reminders that the authenticated user has for this calendar.',
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the calendar. Optional. Read-only.' })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  foregroundColor: z
    .string()
    .meta({
      description:
        'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Identifier of the calendar.' }).exactOptional(),
  kind: z
    .string()
    .default('calendar#calendarListEntry')
    .meta({ description: 'Type of the resource ("calendar#calendarListEntry").' })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description: 'Geographic location of the calendar as free-form text. Optional. Read-only.',
    })
    .exactOptional(),
  notificationSettings: z
    .object({
      notifications: z
        .array(CalendarNotificationSchema)
        .meta({ description: 'The list of notifications set for this calendar.' })
        .exactOptional(),
    })
    .meta({
      description: 'The notifications that the authenticated user is receiving for this calendar.',
    })
    .exactOptional(),
  primary: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
    })
    .exactOptional(),
  selected: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
    })
    .exactOptional(),
  summary: z.string().meta({ description: 'Title of the calendar. Read-only.' }).exactOptional(),
  summaryOverride: z
    .string()
    .meta({
      description: 'The summary that the authenticated user has set for this calendar. Optional.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({ description: 'The time zone of the calendar. Optional. Read-only.' })
    .exactOptional(),
})

export type CalendarListEntry = z.infer<typeof CalendarListEntrySchema>

export const CalendarListSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the collection.' }).exactOptional(),
  items: z
    .array(CalendarListEntrySchema)
    .meta({ description: "Calendars that are present on the user's calendar list." })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#calendarList')
    .meta({ description: 'Type of the collection ("calendar#calendarList").' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    })
    .exactOptional(),
  nextSyncToken: z
    .string()
    .meta({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    })
    .exactOptional(),
})

export type CalendarList = z.infer<typeof CalendarListSchema>

export const ChannelSchema = z.object({
  address: z
    .string()
    .meta({ description: 'The address where notifications are delivered for this channel.' })
    .exactOptional(),
  expiration: z
    .string()
    .meta({
      description:
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
    .exactOptional(),
  kind: z
    .string()
    .default('api#channel')
    .meta({
      description:
        'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
    })
    .exactOptional(),
  params: z
    .record(z.string(), z.string().meta({ description: 'Declares a new parameter by name.' }))
    .meta({ description: 'Additional parameters controlling delivery channel behavior. Optional.' })
    .exactOptional(),
  payload: z
    .boolean()
    .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
    .exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
    })
    .exactOptional(),
  resourceUri: z
    .string()
    .meta({ description: 'A version-specific identifier for the watched resource.' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
    })
    .exactOptional(),
})

export type Channel = z.infer<typeof ChannelSchema>

export const ColorDefinitionSchema = z.object({
  background: z
    .string()
    .meta({ description: 'The background color associated with this color definition.' })
    .exactOptional(),
  foreground: z
    .string()
    .meta({
      description:
        "The foreground color that can be used to write on top of a background with 'background' color.",
    })
    .exactOptional(),
})

export type ColorDefinition = z.infer<typeof ColorDefinitionSchema>

export const ColorsSchema = z.object({
  calendar: z
    .record(z.string(), ColorDefinitionSchema.meta({ description: 'A calendar color definition.' }))
    .meta({
      description:
        'A global palette of calendar colors, mapping from the color ID to its definition. A calendarListEntry resource refers to one of these color IDs in its colorId field. Read-only.',
    })
    .exactOptional(),
  event: z
    .record(z.string(), ColorDefinitionSchema.meta({ description: 'An event color definition.' }))
    .meta({
      description:
        'A global palette of event colors, mapping from the color ID to its definition. An event resource may refer to one of these color IDs in its colorId field. Read-only.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#colors')
    .meta({ description: 'Type of the resource ("calendar#colors").' })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Last modification time of the color palette (as a RFC3339 timestamp). Read-only.',
    })
    .exactOptional(),
})

export type Colors = z.infer<typeof ColorsSchema>

export const ConferenceSolutionKeySchema = z.object({
  type: z
    .string()
    .meta({
      description:
        'The conference solution type.\nIf a client encounters an unfamiliar or empty type, it should still be able to display the entry points. However, it should disallow modifications.\nThe possible values are:  \n- "eventHangout" for Hangouts for consumers (deprecated; existing events may show this conference solution type but new conferences cannot be created)\n- "eventNamedHangout" for classic Hangouts for Google Workspace users (deprecated; existing events may show this conference solution type but new conferences cannot be created)\n- "hangoutsMeet" for Google Meet (http://meet.google.com)\n- "addOn" for 3P conference providers',
    })
    .exactOptional(),
})

export type ConferenceSolutionKey = z.infer<typeof ConferenceSolutionKeySchema>

export const ConferenceSolutionSchema = z.object({
  iconUri: z
    .string()
    .meta({ description: 'The user-visible icon for this solution.' })
    .exactOptional(),
  key: ConferenceSolutionKeySchema.meta({
    description: 'The key which can uniquely identify the conference solution for this event.',
  }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The user-visible name of this solution. Not localized.' })
    .exactOptional(),
})

export type ConferenceSolution = z.infer<typeof ConferenceSolutionSchema>

export const ConferenceRequestStatusSchema = z.object({
  statusCode: z
    .string()
    .meta({
      description:
        'The current status of the conference create request. Read-only.\nThe possible values are:  \n- "pending": the conference create request is still being processed.\n- "success": the conference create request succeeded, the entry points are populated.\n- "failure": the conference create request failed, there are no entry points.',
    })
    .exactOptional(),
})

export type ConferenceRequestStatus = z.infer<typeof ConferenceRequestStatusSchema>

export const CreateConferenceRequestSchema = z.object({
  conferenceSolutionKey: ConferenceSolutionKeySchema.meta({
    description: 'The conference solution, such as Hangouts or Google Meet.',
  }).exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        'The client-generated unique ID for this request.\nClients should regenerate this ID for every new request. If an ID provided is the same as for the previous request, the request is ignored.',
    })
    .exactOptional(),
  status: ConferenceRequestStatusSchema.meta({
    description: 'The status of the conference create request.',
  }).exactOptional(),
})

export type CreateConferenceRequest = z.infer<typeof CreateConferenceRequestSchema>

export const EntryPointSchema = z.object({
  accessCode: z
    .string()
    .meta({
      description:
        'The access code to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    })
    .exactOptional(),
  entryPointFeatures: z
    .array(z.string())
    .meta({
      description:
        'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features. However, toll and toll-free cannot be both set on the same entry point.',
    })
    .exactOptional(),
  entryPointType: z
    .string()
    .meta({
      description:
        'The type of the conference entry point.\nPossible values are:  \n- "video" - joining a conference over HTTP. A conference can have zero or one video entry point.\n- "phone" - joining a conference by dialing a phone number. A conference can have zero or more phone entry points.\n- "sip" - joining a conference over SIP. A conference can have zero or one sip entry point.\n- "more" - further conference joining instructions, for example additional phone numbers. A conference can have zero or one more entry point. A conference with only a more entry point is not a valid conference.',
    })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label for the URI. Visible to end users. Not localized. The maximum length is 512 characters.\nExamples:  \n- for video: meet.google.com/aaa-bbbb-ccc\n- for phone: +1 123 268 2601\n- for sip: 12345678@altostrat.com\n- for more: should not be filled  \nOptional.',
    })
    .exactOptional(),
  meetingCode: z
    .string()
    .meta({
      description:
        'The meeting code to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    })
    .exactOptional(),
  passcode: z
    .string()
    .meta({
      description:
        'The passcode to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.',
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'The password to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    })
    .exactOptional(),
  pin: z
    .string()
    .meta({
      description:
        'The PIN to access the conference. The maximum length is 128 characters.\nWhen creating new conference data, populate only the subset of {meetingCode, accessCode, passcode, password, pin} fields that match the terminology that the conference provider uses. Only the populated fields should be displayed.\nOptional.',
    })
    .exactOptional(),
  regionCode: z
    .string()
    .meta({
      description:
        'The CLDR/ISO 3166 region code for the country associated with this phone access. Example: "SE" for Sweden.\nCalendar backend will populate this field only for EntryPointType.PHONE.',
    })
    .exactOptional(),
  uri: z
    .string()
    .meta({
      description:
        'The URI of the entry point. The maximum length is 1300 characters.\nFormat:  \n- for video, http: or https: schema is required.\n- for phone, tel: schema is required. The URI should include the entire dial sequence (e.g., tel:+12345678900,,,123456789;1234).\n- for sip, sip: schema is required, e.g., sip:12345678@myprovider.com.\n- for more, http: or https: schema is required.',
    })
    .exactOptional(),
})

export type EntryPoint = z.infer<typeof EntryPointSchema>

export const ConferenceParametersAddOnParametersSchema = z.object({
  parameters: z.record(z.string(), z.string()).exactOptional(),
})

export type ConferenceParametersAddOnParameters = z.infer<
  typeof ConferenceParametersAddOnParametersSchema
>

export const ConferenceParametersSchema = z.object({
  addOnParameters: ConferenceParametersAddOnParametersSchema.meta({
    description: 'Additional add-on specific data.',
  }).exactOptional(),
})

export type ConferenceParameters = z.infer<typeof ConferenceParametersSchema>

export const ConferenceDataSchema = z.object({
  conferenceId: z
    .string()
    .meta({
      description:
        'The ID of the conference.\nCan be used by developers to keep track of conferences, should not be displayed to users.\nThe ID value is formed differently for each conference solution type:  \n- eventHangout: ID is not set. (This conference type is deprecated.)\n- eventNamedHangout: ID is the name of the Hangout. (This conference type is deprecated.)\n- hangoutsMeet: ID is the 10-letter meeting code, for example aaa-bbbb-ccc.\n- addOn: ID is defined by the third-party provider.  Optional.',
    })
    .exactOptional(),
  conferenceSolution: ConferenceSolutionSchema.meta({
    description:
      'The conference solution, such as Google Meet.\nUnset for a conference with a failed create request.\nEither conferenceSolution and at least one entryPoint, or createRequest is required.',
  }).exactOptional(),
  createRequest: CreateConferenceRequestSchema.meta({
    description:
      'A request to generate a new conference and attach it to the event. The data is generated asynchronously. To see whether the data is present check the status field.\nEither conferenceSolution and at least one entryPoint, or createRequest is required.',
  }).exactOptional(),
  entryPoints: z
    .array(EntryPointSchema)
    .meta({
      description:
        'Information about individual conference entry points, such as URLs or phone numbers.\nAll of them must belong to the same conference.\nEither conferenceSolution and at least one entryPoint, or createRequest is required.',
    })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'Additional notes (such as instructions from the domain administrator, legal notices) to display to the user. Can contain HTML. The maximum length is 2048 characters. Optional.',
    })
    .exactOptional(),
  parameters: ConferenceParametersSchema.meta({
    description:
      'Additional properties related to a conference. An example would be a solution-specific setting for enabling video streaming.',
  }).exactOptional(),
  signature: z
    .string()
    .meta({
      description:
        'The signature of the conference data.\nGenerated on server side.\nUnset for a conference with a failed create request.\nOptional for a conference with a pending create request.',
    })
    .exactOptional(),
})

export type ConferenceData = z.infer<typeof ConferenceDataSchema>

export const ErrorSchema = z.object({
  domain: z
    .string()
    .meta({ description: 'Domain, or broad category, of the error.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'Specific reason for the error. Some of the possible values are:  \n- "groupTooBig" - The group of users requested is too large for a single query. \n- "tooManyCalendarsRequested" - The number of calendars requested is too large for a single query. \n- "notFound" - The requested resource was not found. \n- "internalError" - The API service has encountered an internal error.  Additional error types may be added in the future, so clients should gracefully handle additional error statuses not included in this list.',
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const EventAttachmentSchema = z.object({
  fileId: z
    .string()
    .meta({
      description:
        'ID of the attached file. Read-only.\nFor Google Drive files, this is the ID of the corresponding Files resource entry in the Drive API.',
    })
    .exactOptional(),
  fileUrl: z
    .string()
    .meta({
      description:
        'URL link to the attachment.\nFor adding Google Drive file attachments use the same format as in alternateLink property of the Files resource in the Drive API.\nRequired when adding an attachment.',
    })
    .exactOptional(),
  iconLink: z
    .string()
    .meta({
      description:
        "URL link to the attachment's icon. This field can only be modified for custom third-party attachments.",
    })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'Internet media type (MIME type) of the attachment.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Attachment title.' }).exactOptional(),
})

export type EventAttachment = z.infer<typeof EventAttachmentSchema>

export const EventAttendeeSchema = z.object({
  additionalGuests: z
    .int32()
    .default(0)
    .meta({ description: 'Number of additional guests. Optional. The default is 0.' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: "The attendee's response comment. Optional." })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: "The attendee's name, if available. Optional." })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        "The attendee's email address, if available. This field must be present when adding an attendee. It must be a valid email address as per RFC5322.\nRequired when adding an attendee.",
    })
    .exactOptional(),
  id: z.string().meta({ description: "The attendee's Profile ID, if available." }).exactOptional(),
  optional: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether this is an optional attendee. Optional. The default is False.' })
    .exactOptional(),
  organizer: z
    .boolean()
    .meta({
      description:
        'Whether the attendee is the organizer of the event. Read-only. The default is False.',
    })
    .exactOptional(),
  resource: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the attendee is a resource. Can only be set when the attendee is added to the event for the first time. Subsequent modifications are ignored. Optional. The default is False.',
    })
    .exactOptional(),
  responseStatus: z
    .string()
    .meta({
      description:
        'The attendee\'s response status. Possible values are:  \n- "needsAction" - The attendee has not responded to the invitation (recommended for new events). \n- "declined" - The attendee has declined the invitation. \n- "tentative" - The attendee has tentatively accepted the invitation. \n- "accepted" - The attendee has accepted the invitation.  Warning: If you add an event using the values declined, tentative, or accepted, attendees with the "Add invitations to my calendar" setting set to "When I respond to invitation in email" won\'t see an event on their calendar unless they choose to change their invitation response in the event invitation email.',
    })
    .exactOptional(),
  self: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this entry represents the calendar on which this copy of the event appears. Read-only. The default is False.',
    })
    .exactOptional(),
})

export type EventAttendee = z.infer<typeof EventAttendeeSchema>

export const EventDateTimeSchema = z.object({
  date: z.iso
    .date()
    .meta({ description: 'The date, in the format "yyyy-mm-dd", if this is an all-day event.' })
    .exactOptional(),
  dateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time, as a combined date-time value (formatted according to RFC3339). A time zone offset is required unless a time zone is explicitly specified in timeZone.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone in which the time is specified. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) For recurring events this field is required and specifies the time zone in which the recurrence is expanded. For single events this field is optional and indicates a custom time zone for the event start/end.',
    })
    .exactOptional(),
})

export type EventDateTime = z.infer<typeof EventDateTimeSchema>

export const EventFocusTimePropertiesSchema = z.object({
  autoDeclineMode: z
    .string()
    .meta({
      description:
        'Whether to decline meeting invitations which overlap Focus Time events. Valid values are declineNone, meaning that no meeting invitations are declined; declineAllConflictingInvitations, meaning that all conflicting meeting invitations that conflict with the event are declined; and declineOnlyNewConflictingInvitations, meaning that only new conflicting meeting invitations which arrive while the Focus Time event is present are to be declined.',
    })
    .exactOptional(),
  chatStatus: z
    .string()
    .meta({
      description:
        'The status to mark the user in Chat and related products. This can be available or doNotDisturb.',
    })
    .exactOptional(),
  declineMessage: z
    .string()
    .meta({
      description:
        'Response message to set if an existing event or new invitation is automatically declined by Calendar.',
    })
    .exactOptional(),
})

export type EventFocusTimeProperties = z.infer<typeof EventFocusTimePropertiesSchema>

export const EventOutOfOfficePropertiesSchema = z.object({
  autoDeclineMode: z
    .string()
    .meta({
      description:
        'Whether to decline meeting invitations which overlap Out of office events. Valid values are declineNone, meaning that no meeting invitations are declined; declineAllConflictingInvitations, meaning that all conflicting meeting invitations that conflict with the event are declined; and declineOnlyNewConflictingInvitations, meaning that only new conflicting meeting invitations which arrive while the Out of office event is present are to be declined.',
    })
    .exactOptional(),
  declineMessage: z
    .string()
    .meta({
      description:
        'Response message to set if an existing event or new invitation is automatically declined by Calendar.',
    })
    .exactOptional(),
})

export type EventOutOfOfficeProperties = z.infer<typeof EventOutOfOfficePropertiesSchema>

export const EventWorkingLocationPropertiesSchema = z.object({
  customLocation: z
    .object({
      label: z
        .string()
        .meta({ description: 'An optional extra label for additional information.' })
        .exactOptional(),
    })
    .meta({ description: 'If present, specifies that the user is working from a custom location.' })
    .exactOptional(),
  homeOffice: z
    .any()
    .meta({ description: 'If present, specifies that the user is working at home.' })
    .exactOptional(),
  officeLocation: z
    .object({
      buildingId: z
        .string()
        .meta({
          description:
            "An optional building identifier. This should reference a building ID in the organization's Resources database.",
        })
        .exactOptional(),
      deskId: z.string().meta({ description: 'An optional desk identifier.' }).exactOptional(),
      floorId: z.string().meta({ description: 'An optional floor identifier.' }).exactOptional(),
      floorSectionId: z
        .string()
        .meta({ description: 'An optional floor section identifier.' })
        .exactOptional(),
      label: z
        .string()
        .meta({
          description:
            "The office name that's displayed in Calendar Web and Mobile clients. We recommend you reference a building name in the organization's Resources database.",
        })
        .exactOptional(),
    })
    .meta({ description: 'If present, specifies that the user is working from an office.' })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Type of the working location. Possible values are:  \n- "homeOffice" - The user is working at home. \n- "officeLocation" - The user is working from an office. \n- "customLocation" - The user is working from a custom location.  Any details are specified in a sub-field of the specified name, but this field may be missing if empty. Any other fields are ignored.\nRequired when adding working location properties.',
    })
    .exactOptional(),
})

export type EventWorkingLocationProperties = z.infer<typeof EventWorkingLocationPropertiesSchema>

export const EventSchema = z.object({
  anyoneCanAddSelf: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
    })
    .exactOptional(),
  attachments: z
    .array(EventAttachmentSchema)
    .meta({
      description:
        'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
    })
    .exactOptional(),
  attendees: z
    .array(EventAttendeeSchema)
    .meta({
      description:
        'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
    })
    .exactOptional(),
  attendeesOmitted: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
    })
    .exactOptional(),
  colorId: z
    .string()
    .meta({
      description:
        'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
    })
    .exactOptional(),
  conferenceData: ConferenceDataSchema.meta({
    description:
      'The conference-related information, such as details of a Google Meet conference. To create new conference details use the createRequest field. To persist your changes, remember to set the conferenceDataVersion request parameter to 1 for all event modification requests.',
  }).exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation time of the event (as a RFC3339 timestamp). Read-only.' })
    .exactOptional(),
  creator: z
    .object({
      displayName: z
        .string()
        .meta({ description: "The creator's name, if available." })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: "The creator's email address, if available." })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: "The creator's Profile ID, if available." })
        .exactOptional(),
      self: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The creator of the event. Read-only.' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the event. Can contain HTML. Optional.' })
    .exactOptional(),
  end: EventDateTimeSchema.meta({
    description:
      'The (exclusive) end time of the event. For a recurring event, this is the end time of the first instance.',
  }).exactOptional(),
  endTimeUnspecified: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
    })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  eventType: z
    .string()
    .default('default')
    .meta({
      description:
        'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
    })
    .exactOptional(),
  extendedProperties: z
    .object({
      private: z
        .record(
          z.string(),
          z
            .string()
            .meta({ description: 'The name of the private property and the corresponding value.' }),
        )
        .meta({
          description:
            'Properties that are private to the copy of the event that appears on this calendar.',
        })
        .exactOptional(),
      shared: z
        .record(
          z.string(),
          z
            .string()
            .meta({ description: 'The name of the shared property and the corresponding value.' }),
        )
        .meta({
          description:
            "Properties that are shared between copies of the event on other attendees' calendars.",
        })
        .exactOptional(),
    })
    .meta({ description: 'Extended properties of the event.' })
    .exactOptional(),
  focusTimeProperties: EventFocusTimePropertiesSchema.meta({
    description: 'Focus Time event data. Used if eventType is focusTime.',
  }).exactOptional(),
  gadget: z
    .object({
      display: z
        .string()
        .meta({
          description:
            'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
        })
        .exactOptional(),
      height: z
        .int32()
        .meta({
          description:
            "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
        })
        .exactOptional(),
      iconLink: z
        .string()
        .meta({ description: "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated." })
        .exactOptional(),
      link: z
        .string()
        .meta({ description: "The gadget's URL. The URL scheme must be HTTPS. Deprecated." })
        .exactOptional(),
      preferences: z
        .record(
          z.string(),
          z.string().meta({ description: 'The preference name and corresponding value.' }),
        )
        .meta({ description: 'Preferences.' })
        .exactOptional(),
      title: z.string().meta({ description: "The gadget's title. Deprecated." }).exactOptional(),
      type: z.string().meta({ description: "The gadget's type. Deprecated." }).exactOptional(),
      width: z
        .int32()
        .meta({
          description:
            "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
    })
    .exactOptional(),
  guestsCanInviteOthers: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
    })
    .exactOptional(),
  guestsCanModify: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
    })
    .exactOptional(),
  guestsCanSeeOtherGuests: z
    .boolean()
    .default(true)
    .meta({
      description:
        "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
    })
    .exactOptional(),
  hangoutLink: z
    .string()
    .meta({
      description: 'An absolute link to the Google Hangout associated with this event. Read-only.',
    })
    .exactOptional(),
  htmlLink: z
    .string()
    .meta({
      description: 'An absolute link to this event in the Google Calendar Web UI. Read-only.',
    })
    .exactOptional(),
  iCalUID: z
    .string()
    .meta({
      description:
        'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#event')
    .meta({ description: 'Type of the resource ("calendar#event").' })
    .exactOptional(),
  location: z
    .string()
    .meta({ description: 'Geographic location of the event as free-form text. Optional.' })
    .exactOptional(),
  locked: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
    })
    .exactOptional(),
  organizer: z
    .object({
      displayName: z
        .string()
        .meta({ description: "The organizer's name, if available." })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: "The organizer's Profile ID, if available." })
        .exactOptional(),
      self: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
    })
    .exactOptional(),
  originalStartTime: EventDateTimeSchema.meta({
    description:
      'For an instance of a recurring event, this is the time at which this event would start according to the recurrence data in the recurring event identified by recurringEventId. It uniquely identifies the instance within the recurring event series even if the instance was moved to a different time. Immutable.',
  }).exactOptional(),
  outOfOfficeProperties: EventOutOfOfficePropertiesSchema.meta({
    description: 'Out of office event data. Used if eventType is outOfOffice.',
  }).exactOptional(),
  privateCopy: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
    })
    .exactOptional(),
  recurrence: z
    .array(z.string())
    .meta({
      description:
        'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
    })
    .exactOptional(),
  recurringEventId: z
    .string()
    .meta({
      description:
        'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
    })
    .exactOptional(),
  reminders: z
    .object({
      overrides: z
        .array(EventReminderSchema)
        .meta({
          description:
            "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
        })
        .exactOptional(),
      useDefault: z
        .boolean()
        .meta({ description: 'Whether the default reminders of the calendar apply to the event.' })
        .exactOptional(),
    })
    .meta({ description: "Information about the event's reminders for the authenticated user." })
    .exactOptional(),
  sequence: z.int32().meta({ description: 'Sequence number as per iCalendar.' }).exactOptional(),
  source: z
    .object({
      title: z
        .string()
        .meta({
          description:
            'Title of the source; for example a title of a web page or an email subject.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
    })
    .exactOptional(),
  start: EventDateTimeSchema.meta({
    description:
      'The (inclusive) start time of the event. For a recurring event, this is the start time of the first instance.',
  }).exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
    })
    .exactOptional(),
  summary: z.string().meta({ description: 'Title of the event.' }).exactOptional(),
  transparency: z
    .string()
    .default('opaque')
    .meta({
      description:
        'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
    })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
    })
    .exactOptional(),
  visibility: z
    .string()
    .default('default')
    .meta({
      description:
        'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
    })
    .exactOptional(),
  workingLocationProperties: EventWorkingLocationPropertiesSchema.meta({
    description: 'Working location event data.',
  }).exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const EventsSchema = z.object({
  accessRole: z
    .string()
    .meta({
      description:
        'The user\'s access role for this calendar. Read-only. Possible values are:  \n- "none" - The user has no access. \n- "freeBusyReader" - The user has read access to free/busy information. \n- "reader" - The user has read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - The user has read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - The user has ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
    })
    .exactOptional(),
  defaultReminders: z
    .array(EventReminderSchema)
    .meta({
      description:
        'The default reminders on the calendar for the authenticated user. These reminders apply to all events on this calendar that do not explicitly override them (i.e. do not have reminders.useDefault set to True).',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the calendar. Read-only.' })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the collection.' }).exactOptional(),
  items: z
    .array(EventSchema)
    .meta({ description: 'List of events on the calendar.' })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#events')
    .meta({ description: 'Type of the collection ("calendar#events").' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    })
    .exactOptional(),
  nextSyncToken: z
    .string()
    .meta({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    })
    .exactOptional(),
  summary: z.string().meta({ description: 'Title of the calendar. Read-only.' }).exactOptional(),
  timeZone: z
    .string()
    .meta({ description: 'The time zone of the calendar. Read-only.' })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Last modification time of the calendar (as a RFC3339 timestamp). Read-only.',
    })
    .exactOptional(),
})

export type Events = z.infer<typeof EventsSchema>

export const TimePeriodSchema = z.object({
  end: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The (exclusive) end of the time period.' })
    .exactOptional(),
  start: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The (inclusive) start of the time period.' })
    .exactOptional(),
})

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const FreeBusyCalendarSchema = z.object({
  busy: z
    .array(TimePeriodSchema)
    .meta({
      description: 'List of time ranges during which this calendar should be regarded as busy.',
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .meta({ description: 'Optional error(s) (if computation for the calendar failed).' })
    .exactOptional(),
})

export type FreeBusyCalendar = z.infer<typeof FreeBusyCalendarSchema>

export const FreeBusyGroupSchema = z.object({
  calendars: z
    .array(z.string())
    .meta({ description: "List of calendars' identifiers within a group." })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .meta({ description: 'Optional error(s) (if computation for the group failed).' })
    .exactOptional(),
})

export type FreeBusyGroup = z.infer<typeof FreeBusyGroupSchema>

export const FreeBusyRequestItemSchema = z.object({
  id: z.string().meta({ description: 'The identifier of a calendar or a group.' }).exactOptional(),
})

export type FreeBusyRequestItem = z.infer<typeof FreeBusyRequestItemSchema>

export const FreeBusyRequestSchema = z.object({
  calendarExpansionMax: z
    .int32()
    .meta({
      description:
        'Maximal number of calendars for which FreeBusy information is to be provided. Optional. Maximum value is 50.',
    })
    .exactOptional(),
  groupExpansionMax: z
    .int32()
    .meta({
      description:
        'Maximal number of calendar identifiers to be provided for a single group. Optional. An error is returned for a group with more members than this value. Maximum value is 100.',
    })
    .exactOptional(),
  items: z
    .array(FreeBusyRequestItemSchema)
    .meta({ description: 'List of calendars and/or groups to query.' })
    .exactOptional(),
  timeMax: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end of the interval for the query formatted as per RFC3339.' })
    .exactOptional(),
  timeMin: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start of the interval for the query formatted as per RFC3339.' })
    .exactOptional(),
  timeZone: z
    .string()
    .default('UTC')
    .meta({ description: 'Time zone used in the response. Optional. The default is UTC.' })
    .exactOptional(),
})

export type FreeBusyRequest = z.infer<typeof FreeBusyRequestSchema>

export const FreeBusyResponseSchema = z.object({
  calendars: z
    .record(
      z.string(),
      FreeBusyCalendarSchema.meta({ description: 'Free/busy expansions for a single calendar.' }),
    )
    .meta({ description: 'List of free/busy information for calendars.' })
    .exactOptional(),
  groups: z
    .record(
      z.string(),
      FreeBusyGroupSchema.meta({
        description: 'List of calendars that are members of this group.',
      }),
    )
    .meta({ description: 'Expansion of groups.' })
    .exactOptional(),
  kind: z
    .string()
    .default('calendar#freeBusy')
    .meta({ description: 'Type of the resource ("calendar#freeBusy").' })
    .exactOptional(),
  timeMax: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end of the interval.' })
    .exactOptional(),
  timeMin: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start of the interval.' })
    .exactOptional(),
})

export type FreeBusyResponse = z.infer<typeof FreeBusyResponseSchema>

export const SettingSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  id: z.string().meta({ description: 'The id of the user setting.' }).exactOptional(),
  kind: z
    .string()
    .default('calendar#setting')
    .meta({ description: 'Type of the resource ("calendar#setting").' })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'Value of the user setting. The format of the value depends on the ID of the setting. It must always be a UTF-8 string of length up to 1024 characters.',
    })
    .exactOptional(),
})

export type Setting = z.infer<typeof SettingSchema>

export const SettingsSchema = z.object({
  etag: z.string().meta({ description: 'Etag of the collection.' }).exactOptional(),
  items: z.array(SettingSchema).meta({ description: 'List of user settings.' }).exactOptional(),
  kind: z
    .string()
    .default('calendar#settings')
    .meta({ description: 'Type of the collection ("calendar#settings").' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token used to access the next page of this result. Omitted if no further results are available, in which case nextSyncToken is provided.',
    })
    .exactOptional(),
  nextSyncToken: z
    .string()
    .meta({
      description:
        'Token used at a later point in time to retrieve only the entries that have changed since this result was returned. Omitted if further results are available, in which case nextPageToken is provided.',
    })
    .exactOptional(),
})

export type Settings = z.infer<typeof SettingsSchema>

export const AltParamsSchema = z.literal('json')
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UserIpParamsSchema = z.string()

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
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: CalendarSchema,
  response: CalendarSchema,
})

export const getCalendarsCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: CalendarSchema,
})

export const putCalendarsCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: CalendarSchema,
  response: CalendarSchema,
})

export const deleteCalendarsCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const patchCalendarsCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: CalendarSchema,
  response: CalendarSchema,
})

export const getCalendarsCalendarIdAclHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    syncToken: z.string().exactOptional(),
  }),
  response: AclSchema,
})

export const postCalendarsCalendarIdAclHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
  }),
  json: AclRuleSchema,
  response: AclRuleSchema,
})

export const postCalendarsCalendarIdAclWatchHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    syncToken: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), ruleId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: AclRuleSchema,
})

export const putCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), ruleId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
  }),
  json: AclRuleSchema,
  response: AclRuleSchema,
})

export const deleteCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), ruleId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const patchCalendarsCalendarIdAclRuleIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), ruleId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
  }),
  json: AclRuleSchema,
  response: AclRuleSchema,
})

export const postCalendarsCalendarIdClearHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const getCalendarsCalendarIdEventsHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    alwaysIncludeEmail: z.stringbool().exactOptional(),
    eventTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['default', 'focusTime', 'outOfOffice', 'workingLocation'])),
      )
      .exactOptional(),
    iCalUID: z.string().exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    orderBy: z.enum(['startTime', 'updated']).exactOptional(),
    pageToken: z.string().exactOptional(),
    privateExtendedProperty: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    sharedExtendedProperty: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    showHiddenInvitations: z.stringbool().exactOptional(),
    singleEvents: z.stringbool().exactOptional(),
    syncToken: z.string().exactOptional(),
    timeMax: z.string().exactOptional(),
    timeMin: z.string().exactOptional(),
    timeZone: z.string().exactOptional(),
    updatedMin: z.string().exactOptional(),
  }),
  response: EventsSchema,
})

export const postCalendarsCalendarIdEventsHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    conferenceDataVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
    sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
    supportsAttachments: z.stringbool().exactOptional(),
  }),
  json: EventSchema,
  response: EventSchema,
})

export const postCalendarsCalendarIdEventsImportHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    conferenceDataVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .exactOptional(),
    supportsAttachments: z.stringbool().exactOptional(),
  }),
  json: EventSchema,
  response: EventSchema,
})

export const postCalendarsCalendarIdEventsQuickAddHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    text: z.string(),
    sendNotifications: z.stringbool().exactOptional(),
    sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
  }),
  response: EventSchema,
})

export const postCalendarsCalendarIdEventsWatchHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    alwaysIncludeEmail: z.stringbool().exactOptional(),
    eventTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['default', 'focusTime', 'outOfOffice', 'workingLocation'])),
      )
      .exactOptional(),
    iCalUID: z.string().exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    orderBy: z.enum(['startTime', 'updated']).exactOptional(),
    pageToken: z.string().exactOptional(),
    privateExtendedProperty: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    sharedExtendedProperty: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    showHiddenInvitations: z.stringbool().exactOptional(),
    singleEvents: z.stringbool().exactOptional(),
    syncToken: z.string().exactOptional(),
    timeMax: z.string().exactOptional(),
    timeMin: z.string().exactOptional(),
    timeZone: z.string().exactOptional(),
    updatedMin: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), eventId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    alwaysIncludeEmail: z.stringbool().exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    timeZone: z.string().exactOptional(),
  }),
  response: EventSchema,
})

export const putCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), eventId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    alwaysIncludeEmail: z.stringbool().exactOptional(),
    conferenceDataVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
    sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
    supportsAttachments: z.stringbool().exactOptional(),
  }),
  json: EventSchema,
  response: EventSchema,
})

export const deleteCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), eventId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
    sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
  }),
})

export const patchCalendarsCalendarIdEventsEventIdHandler = defineHandler({
  param: z.object({ calendarId: z.string(), eventId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    alwaysIncludeEmail: z.stringbool().exactOptional(),
    conferenceDataVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    sendNotifications: z.stringbool().exactOptional(),
    sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
    supportsAttachments: z.stringbool().exactOptional(),
  }),
  json: EventSchema,
  response: EventSchema,
})

export const getCalendarsCalendarIdEventsEventIdInstancesHandler = defineHandler({
  param: z.object({ calendarId: z.string(), eventId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    alwaysIncludeEmail: z.stringbool().exactOptional(),
    maxAttendees: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    originalStart: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    timeMax: z.string().exactOptional(),
    timeMin: z.string().exactOptional(),
    timeZone: z.string().exactOptional(),
  }),
  response: EventsSchema,
})

export const postCalendarsCalendarIdEventsEventIdMoveHandler = defineHandler({
  param: z.object({ calendarId: z.string(), eventId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    destination: z.string(),
    sendNotifications: z.stringbool().exactOptional(),
    sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
  }),
  response: EventSchema,
})

export const postChannelsStopHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: ChannelSchema,
})

export const getColorsHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: ColorsSchema,
})

export const postFreeBusyHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: FreeBusyRequestSchema,
  response: FreeBusyResponseSchema,
})

export const getUsersMeCalendarListHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    minAccessRole: z.enum(['freeBusyReader', 'owner', 'reader', 'writer']).exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    showHidden: z.stringbool().exactOptional(),
    syncToken: z.string().exactOptional(),
  }),
  response: CalendarListSchema,
})

export const postUsersMeCalendarListHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    colorRgbFormat: z.stringbool().exactOptional(),
  }),
  json: CalendarListEntrySchema,
  response: CalendarListEntrySchema,
})

export const postUsersMeCalendarListWatchHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    minAccessRole: z.enum(['freeBusyReader', 'owner', 'reader', 'writer']).exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    showHidden: z.stringbool().exactOptional(),
    syncToken: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: CalendarListEntrySchema,
})

export const putUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    colorRgbFormat: z.stringbool().exactOptional(),
  }),
  json: CalendarListEntrySchema,
  response: CalendarListEntrySchema,
})

export const deleteUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const patchUsersMeCalendarListCalendarIdHandler = defineHandler({
  param: z.object({ calendarId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    colorRgbFormat: z.stringbool().exactOptional(),
  }),
  json: CalendarListEntrySchema,
  response: CalendarListEntrySchema,
})

export const getUsersMeSettingsHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    syncToken: z.string().exactOptional(),
  }),
  response: SettingsSchema,
})

export const postUsersMeSettingsWatchHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    syncToken: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getUsersMeSettingsSettingHandler = defineHandler({
  param: z.object({ setting: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: SettingSchema,
})
