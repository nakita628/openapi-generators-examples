import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfString = typeof MapOfStringSchema.infer

export const ApplicationResponseSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application.'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the application. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the Application was created.'),
  ),
}).describe('Provides information about an application.')

export type ApplicationResponse = typeof ApplicationResponseSchema.infer

export const CreateAppResponseSchema = type({ ApplicationResponse: ApplicationResponseSchema })

export type CreateAppResponse = typeof CreateAppResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const PayloadTooLargeExceptionSchema = type('unknown')

export type PayloadTooLargeException = typeof PayloadTooLargeExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const MethodNotAllowedExceptionSchema = type('unknown')

export type MethodNotAllowedException = typeof MethodNotAllowedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const EndpointTypesElementSchema = type(
  "'PUSH' | 'GCM' | 'APNS' | 'APNS_SANDBOX' | 'APNS_VOIP' | 'APNS_VOIP_SANDBOX' | 'ADM' | 'SMS' | 'VOICE' | 'EMAIL' | 'BAIDU' | 'CUSTOM' | 'IN_APP'",
)

export type EndpointTypesElement = typeof EndpointTypesElementSchema.infer

export const ListOfEndpointTypesElementSchema = type(EndpointTypesElementSchema).array()

export type ListOfEndpointTypesElement = typeof ListOfEndpointTypesElementSchema.infer

export const CustomDeliveryConfigurationSchema = type({
  DeliveryUri: type(StringSchema).and(
    type('unknown').describe(
      '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul> ',
    ),
  ),
  'EndpointTypes?': type(ListOfEndpointTypesElementSchema).and(
    type('unknown').describe(
      'The types of endpoints to send the campaign or treatment to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
    ),
  ),
}).describe(
  'Specifies the delivery configuration settings for sending a campaign or campaign treatment through a custom channel. This object is required if you use the CampaignCustomMessage object to define the message to send for the campaign or campaign treatment.',
)

export type CustomDeliveryConfiguration = typeof CustomDeliveryConfigurationSchema.infer

export const ActionSchema = type("'OPEN_APP' | 'DEEP_LINK' | 'URL'")

export type Action = typeof ActionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const MessageSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of iOS and Android.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      'The body of the notification message. The maximum number of characters is 200.',
    ),
  ),
  'ImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the image to display as the push-notification icon, such as the icon for the app.',
    ),
  ),
  'ImageSmallIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the image to display as the small, push-notification icon, such as a small version of the icon for the app.',
    ),
  ),
  'ImageUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of an image to display in the push notification.'),
  ),
  'JsonBody?': type(StringSchema).and(
    type('unknown').describe('The JSON payload to use for a silent push notification.'),
  ),
  'MediaUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of the image or video to display in the push notification.'),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
    ),
  ),
  'SilentPush?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration, displaying messages in an in-app message center, or supporting phone home functionality.",
    ),
  ),
  'TimeToLive?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The number of seconds that the push-notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to display above the notification message on a recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
    ),
  ),
}).describe(
  "Specifies the content and settings for a push notification that's sent to recipients of a campaign.",
)

export type Message = typeof MessageSchema.infer

export const CampaignCustomMessageSchema = type({
  'Data?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the message. The maximum size is 5 KB.',
    ),
  ),
}).describe(
  "Specifies the contents of a message that's sent through a custom channel to recipients of a campaign.",
)

export type CampaignCustomMessage = typeof CampaignCustomMessageSchema.infer

export const CampaignEmailMessageSchema = type({
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      "The body of the email for recipients whose email clients don't render HTML content.",
    ),
  ),
  'FromAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The verified email address to send the email from. The default address is the FromAddress specified for the email channel for the application.',
    ),
  ),
  'HtmlBody?': type(StringSchema).and(
    type('unknown').describe(
      'The body of the email, in HTML format, for recipients whose email clients render HTML content.',
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe('The subject line, or title, of the email.'),
  ),
}).describe(
  'Specifies the content and "From" address for an email message that\'s sent to recipients of a campaign.',
)

export type CampaignEmailMessage = typeof CampaignEmailMessageSchema.infer

export const MessageTypeSchema = type("'TRANSACTIONAL' | 'PROMOTIONAL'")

export type MessageType = typeof MessageTypeSchema.infer

export const CampaignSmsMessageSchema = type({
  'Body?': type(StringSchema).and(type('unknown').describe('The body of the SMS message.')),
  'MessageType?': type(MessageTypeSchema).and(
    type('unknown').describe(
      "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
    ),
  ),
  'OriginationNumber?': type(StringSchema).and(
    type('unknown').describe(
      "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
    ),
  ),
  'SenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The sender ID to display on recipients' devices when they receive the SMS message.",
    ),
  ),
  'EntityId?': type(StringSchema).and(
    type('unknown').describe(
      'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      'The template ID received from the regulatory body for sending SMS in your country.',
    ),
  ),
}).describe(
  "Specifies the content and settings for an SMS message that's sent to recipients of a campaign.",
)

export type CampaignSmsMessage = typeof CampaignSmsMessageSchema.infer

export const AlignmentSchema = type("'LEFT' | 'CENTER' | 'RIGHT'")

export type Alignment = typeof AlignmentSchema.infer

export const InAppMessageBodyConfigSchema = type({
  Alignment: type(AlignmentSchema).and(
    type('unknown').describe('The alignment of the text. Valid values: LEFT, CENTER, RIGHT.'),
  ),
  Body: type(StringSchema).and(type('unknown').describe('Message Body.')),
  TextColor: type(StringSchema).and(type('unknown').describe('The text color.')),
}).describe('Text config for Message Body.')

export type InAppMessageBodyConfig = typeof InAppMessageBodyConfigSchema.infer

export const InAppMessageHeaderConfigSchema = type({
  Alignment: type(AlignmentSchema).and(
    type('unknown').describe('The alignment of the text. Valid values: LEFT, CENTER, RIGHT.'),
  ),
  Header: type(StringSchema).and(type('unknown').describe('Message Header.')),
  TextColor: type(StringSchema).and(type('unknown').describe('The text color.')),
}).describe('Text config for Message Header.')

export type InAppMessageHeaderConfig = typeof InAppMessageHeaderConfigSchema.infer

export const ButtonActionSchema = type("'LINK' | 'DEEP_LINK' | 'CLOSE'")

export type ButtonAction = typeof ButtonActionSchema.infer

export const OverrideButtonConfigurationSchema = type({
  ButtonAction: type(ButtonActionSchema).and(
    type('unknown').describe('Action triggered by the button.'),
  ),
  'Link?': type(StringSchema).and(type('unknown').describe('Button destination.')),
}).describe('Override button configuration.')

export type OverrideButtonConfiguration = typeof OverrideButtonConfigurationSchema.infer

export const DefaultButtonConfigurationSchema = type({
  'BackgroundColor?': type(StringSchema).and(
    type('unknown').describe('The background color of the button.'),
  ),
  'BorderRadius?': type(IntegerSchema).and(
    type('unknown').describe('The border radius of the button.'),
  ),
  ButtonAction: type(ButtonActionSchema).and(
    type('unknown').describe('Action triggered by the button.'),
  ),
  'Link?': type(StringSchema).and(type('unknown').describe('Button destination.')),
  Text: type(StringSchema).and(type('unknown').describe('Button text.')),
  'TextColor?': type(StringSchema).and(type('unknown').describe('The text color of the button.')),
}).describe('Default button configuration.')

export type DefaultButtonConfiguration = typeof DefaultButtonConfigurationSchema.infer

export const InAppMessageButtonSchema = type({
  'Android?': type(OverrideButtonConfigurationSchema).and(
    type('unknown').describe('Default button content.'),
  ),
  'DefaultConfig?': type(DefaultButtonConfigurationSchema).and(
    type('unknown').describe('Default button content.'),
  ),
  'IOS?': type(OverrideButtonConfigurationSchema).and(
    type('unknown').describe('Default button content.'),
  ),
  'Web?': type(OverrideButtonConfigurationSchema).and(
    type('unknown').describe('Default button content.'),
  ),
}).describe('Button Config for an in-app message.')

export type InAppMessageButton = typeof InAppMessageButtonSchema.infer

export const InAppMessageContentSchema = type({
  'BackgroundColor?': type(StringSchema).and(
    type('unknown').describe('The background color for the message.'),
  ),
  'BodyConfig?': type(InAppMessageBodyConfigSchema).and(
    type('unknown').describe('The configuration for the message body.'),
  ),
  'HeaderConfig?': type(InAppMessageHeaderConfigSchema).and(
    type('unknown').describe('The configuration for the message header.'),
  ),
  'ImageUrl?': type(StringSchema).and(
    type('unknown').describe('The image url for the background of message.'),
  ),
  'PrimaryBtn?': type(InAppMessageButtonSchema).and(
    type('unknown').describe('The first button inside the message.'),
  ),
  'SecondaryBtn?': type(InAppMessageButtonSchema).and(
    type('unknown').describe('The second button inside message.'),
  ),
}).describe('The configuration for the message content.')

export type InAppMessageContent = typeof InAppMessageContentSchema.infer

export const ListOfInAppMessageContentSchema = type(InAppMessageContentSchema).array()

export type ListOfInAppMessageContent = typeof ListOfInAppMessageContentSchema.infer

export const LayoutSchema = type(
  "'BOTTOM_BANNER' | 'TOP_BANNER' | 'OVERLAYS' | 'MOBILE_FEED' | 'MIDDLE_BANNER' | 'CAROUSEL'",
)

export type Layout = typeof LayoutSchema.infer

export const CampaignInAppMessageSchema = type({
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      'The message body of the notification, the email body or the text message.',
    ),
  ),
  'Content?': type(ListOfInAppMessageContentSchema).and(
    type('unknown').describe('In-app message content.'),
  ),
  'CustomConfig?': type(MapOfStringSchema).and(
    type('unknown').describe('Custom config to be sent to client.'),
  ),
  'Layout?': type(LayoutSchema).and(type('unknown').describe('In-app message layout.')),
}).describe('In-app message configuration.')

export type CampaignInAppMessage = typeof CampaignInAppMessageSchema.infer

export const MessageConfigurationSchema = type({
  'ADMMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The message that the campaign sends through the ADM (Amazon Device Messaging) channel. If specified, this message overrides the default message.',
    ),
  ),
  'APNSMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The message that the campaign sends through the APNs (Apple Push Notification service) channel. If specified, this message overrides the default message.',
    ),
  ),
  'BaiduMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The message that the campaign sends through the Baidu (Baidu Cloud Push) channel. If specified, this message overrides the default message.',
    ),
  ),
  'CustomMessage?': type(CampaignCustomMessageSchema).and(
    type('unknown').describe(
      '<p>The message that the campaign sends through a custom channel, as specified by the delivery configuration (CustomDeliveryConfiguration) settings for the campaign. If specified, this message overrides the default message.</p> ',
    ),
  ),
  'DefaultMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The default message that the campaign sends through all the channels that are configured for the campaign.',
    ),
  ),
  'EmailMessage?': type(CampaignEmailMessageSchema).and(
    type('unknown').describe(
      'The message that the campaign sends through the email channel. If specified, this message overrides the default message.',
    ),
  ),
  'GCMMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The message that the campaign sends through the GCM channel, which enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. If specified, this message overrides the default message.',
    ),
  ),
  'SMSMessage?': type(CampaignSmsMessageSchema).and(
    type('unknown').describe(
      'The message that the campaign sends through the SMS channel. If specified, this message overrides the default message.',
    ),
  ),
  'InAppMessage?': type(CampaignInAppMessageSchema).and(
    type('unknown').describe('The in-app message configuration.'),
  ),
}).describe('Specifies the message configuration settings for a campaign.')

export type MessageConfiguration = typeof MessageConfigurationSchema.infer

export const AttributeTypeSchema = type(
  "'INCLUSIVE' | 'EXCLUSIVE' | 'CONTAINS' | 'BEFORE' | 'AFTER' | 'ON' | 'BETWEEN'",
)

export type AttributeType = typeof AttributeTypeSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const AttributeDimensionSchema = type({
  'AttributeType?': type(AttributeTypeSchema).and(
    type('unknown').describe(
      "The type of segment dimension to use. Valid values are: <ul><li>INCLUSIVE - endpoints that have attributes matching the values are included in the segment.</li><li>EXCLUSIVE - endpoints that have attributes matching the values are excluded in the segment.</li><li>CONTAINS - endpoints that have attributes' substrings match the values are included in the segment.</li><li>BEFORE - endpoints with attributes read as ISO_INSTANT datetimes before the value are included in the segment.</li><li>AFTER - endpoints with attributes read as ISO_INSTANT datetimes after the value are included in the segment.</li><li>ON - endpoints with attributes read as ISO_INSTANT dates on the value are included in the segment. Time is ignored in this comparison.</li><li>BETWEEN - endpoints with attributes read as ISO_INSTANT datetimes between the values are included in the segment.</li>",
    ),
  ),
  Values: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The criteria values to use for the segment dimension. Depending on the value of the AttributeType property, endpoints are included or excluded from the segment if their attribute values match the criteria values.',
    ),
  ),
}).describe(
  'Specifies attribute-based criteria for including or excluding endpoints from a segment.',
)

export type AttributeDimension = typeof AttributeDimensionSchema.infer

export const MapOfAttributeDimensionSchema = type({ '[string]': AttributeDimensionSchema })

export type MapOfAttributeDimension = typeof MapOfAttributeDimensionSchema.infer

export const DimensionTypeSchema = type("'INCLUSIVE' | 'EXCLUSIVE'")

export type DimensionType = typeof DimensionTypeSchema.infer

export const SetDimensionSchema = type({
  'DimensionType?': type(DimensionTypeSchema).and(
    type('unknown').describe(
      'The type of segment dimension to use. Valid values are: INCLUSIVE, endpoints that match the criteria are included in the segment; and, EXCLUSIVE, endpoints that match the criteria are excluded from the segment.',
    ),
  ),
  Values: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The criteria values to use for the segment dimension. Depending on the value of the DimensionType property, endpoints are included or excluded from the segment if their values match the criteria values.',
    ),
  ),
}).describe('Specifies the dimension type and values for a segment dimension.')

export type SetDimension = typeof SetDimensionSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const MetricDimensionSchema = type({
  ComparisonOperator: type(StringSchema).and(
    type('unknown').describe(
      'The operator to use when comparing metric values. Valid values are: GREATER_THAN, LESS_THAN, GREATER_THAN_OR_EQUAL, LESS_THAN_OR_EQUAL, and EQUAL.',
    ),
  ),
  Value: type(DoubleSchema).and(type('unknown').describe('The value to compare.')),
}).describe(
  'Specifies metric-based criteria for including or excluding endpoints from a segment. These criteria derive from custom metrics that you define for endpoints.',
)

export type MetricDimension = typeof MetricDimensionSchema.infer

export const MapOfMetricDimensionSchema = type({ '[string]': MetricDimensionSchema })

export type MapOfMetricDimension = typeof MapOfMetricDimensionSchema.infer

export const EventDimensionsSchema = type({
  'Attributes?': type(MapOfAttributeDimensionSchema).and(
    type('unknown').describe(
      'One or more custom attributes that your application reports to Amazon Pinpoint. You can use these attributes as selection criteria when you create an event filter.',
    ),
  ),
  'EventType?': type(SetDimensionSchema).and(
    type('unknown').describe(
      'The name of the event that causes the campaign to be sent or the journey activity to be performed. This can be a standard event that Amazon Pinpoint generates, such as _email.delivered. For campaigns, this can also be a custom event that\'s specific to your application. For information about standard events, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/event-streams.html">Streaming Amazon Pinpoint Events</a> in the <i>Amazon Pinpoint Developer Guide</i>.',
    ),
  ),
  'Metrics?': type(MapOfMetricDimensionSchema).and(
    type('unknown').describe(
      'One or more custom metrics that your application reports to Amazon Pinpoint. You can use these metrics as selection criteria when you create an event filter.',
    ),
  ),
}).describe(
  'Specifies the dimensions for an event filter that determines when a campaign is sent or a journey activity is performed.',
)

export type EventDimensions = typeof EventDimensionsSchema.infer

export const FilterTypeSchema = type("'SYSTEM' | 'ENDPOINT'")

export type FilterType = typeof FilterTypeSchema.infer

export const CampaignEventFilterSchema = type({
  Dimensions: type(EventDimensionsSchema).and(
    type('unknown').describe('The dimension settings of the event filter for the campaign.'),
  ),
  FilterType: type(FilterTypeSchema).and(
    type('unknown').describe(
      'The type of event that causes the campaign to be sent. Valid values are: SYSTEM, sends the campaign when a system event occurs; and, ENDPOINT, sends the campaign when an endpoint event (<link  linkend="apps-application-id-events">Events</link> resource) occurs.',
    ),
  ),
}).describe('Specifies the settings for events that cause a campaign to be sent.')

export type CampaignEventFilter = typeof CampaignEventFilterSchema.infer

export const FrequencySchema = type(
  "'ONCE' | 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'EVENT' | 'IN_APP_EVENT'",
)

export type Frequency = typeof FrequencySchema.infer

export const QuietTimeSchema = type({
  'End?': type(StringSchema).and(
    type('unknown').describe(
      'The specific time when quiet time ends. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
    ),
  ),
  'Start?': type(StringSchema).and(
    type('unknown').describe(
      'The specific time when quiet time begins. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
    ),
  ),
}).describe(
  "Specifies the start and end times that define a time range when messages aren't sent to endpoints.",
)

export type QuietTime = typeof QuietTimeSchema.infer

export const ScheduleSchema = type({
  'EndTime?': type(StringSchema).and(
    type('unknown').describe(
      'The scheduled time, in ISO 8601 format, when the campaign ended or will end.',
    ),
  ),
  'EventFilter?': type(CampaignEventFilterSchema).and(
    type('unknown').describe(
      'The type of event that causes the campaign to be sent, if the value of the Frequency property is EVENT.',
    ),
  ),
  'Frequency?': type(FrequencySchema).and(
    type('unknown').describe(
      'Specifies how often the campaign is sent or whether the campaign is sent in response to a specific event.',
    ),
  ),
  'IsLocalTime?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the start and end times for the campaign schedule use each recipient's local time. To base the schedule on each recipient's local time, set this value to true.",
    ),
  ),
  'QuietTime?': type(QuietTimeSchema).and(
    type('unknown').describe(
      "<p>The default quiet time for the campaign. Quiet time is a specific time range when a campaign doesn't send messages to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the campaign.</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the campaign.</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from the campaign, even if quiet time is enabled.</p>",
    ),
  ),
  StartTime: type(StringSchema).and(
    type('unknown').describe(
      'The scheduled time when the campaign began or will begin. Valid values are: IMMEDIATE, to start the campaign immediately; or, a specific time in ISO 8601 format.',
    ),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe(
      'The starting UTC offset for the campaign schedule, if the value of the IsLocalTime property is true. Valid values are: UTC, UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05,\n                  UTC+05:30, UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+13, UTC-02, UTC-03, UTC-04, UTC-05, UTC-06,\n                  UTC-07, UTC-08, UTC-09, UTC-10, and UTC-11.',
    ),
  ),
}).describe('Specifies the schedule settings for a campaign.')

export type Schedule = typeof ScheduleSchema.infer

export const CampaignStatusSchema = type(
  "'SCHEDULED' | 'EXECUTING' | 'PENDING_NEXT_RUN' | 'COMPLETED' | 'PAUSED' | 'DELETED' | 'INVALID'",
)

export type CampaignStatus = typeof CampaignStatusSchema.infer

export const CampaignStateSchema = type({
  'CampaignStatus?': type(CampaignStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of the campaign, or the current status of a treatment that belongs to an A/B test campaign.</p> <p>If a campaign uses A/B testing, the campaign has a status of COMPLETED only if all campaign treatments have a status of COMPLETED. If you delete the segment that's associated with a campaign, the campaign fails and has a status of DELETED.</p>",
    ),
  ),
}).describe('Provides information about the status of a campaign.')

export type CampaignState = typeof CampaignStateSchema.infer

export const TemplateSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the message template to use for the message. If specified, this value must match the name of an existing message template.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
    ),
  ),
}).describe('Specifies the name and version of the message template to use for the message.')

export type Template = typeof TemplateSchema.infer

export const TemplateConfigurationSchema = type({
  'EmailTemplate?': type(TemplateSchema).and(
    type('unknown').describe('The email template to use for the message.'),
  ),
  'PushTemplate?': type(TemplateSchema).and(
    type('unknown').describe('The push notification template to use for the message.'),
  ),
  'SMSTemplate?': type(TemplateSchema).and(
    type('unknown').describe('The SMS template to use for the message.'),
  ),
  'VoiceTemplate?': type(TemplateSchema).and(
    type('unknown').describe(
      "The voice template to use for the message. This object isn't supported for campaigns.",
    ),
  ),
}).describe('Specifies the message template to use for the message, for each type of channel.')

export type TemplateConfiguration = typeof TemplateConfigurationSchema.infer

export const TreatmentResourceSchema = type({
  'CustomDeliveryConfiguration?': type(CustomDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
    ),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the treatment.')),
  'MessageConfiguration?': type(MessageConfigurationSchema).and(
    type('unknown').describe('The message configuration settings for the treatment.'),
  ),
  'Schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule settings for the treatment.'),
  ),
  SizePercent: type(IntegerSchema).and(
    type('unknown').describe(
      'The allocated percentage of users (segment members) that the treatment is sent to.',
    ),
  ),
  'State?': type(CampaignStateSchema).and(
    type('unknown').describe('The current status of the treatment.'),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe('The message template to use for the treatment.'),
  ),
  'TreatmentDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the treatment.'),
  ),
  'TreatmentName?': type(StringSchema).and(
    type('unknown').describe('The custom name of the treatment.'),
  ),
}).describe(
  "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
)

export type TreatmentResource = typeof TreatmentResourceSchema.infer

export const ListOfTreatmentResourceSchema = type(TreatmentResourceSchema).array()

export type ListOfTreatmentResource = typeof ListOfTreatmentResourceSchema.infer

export const ModeSchema = type("'DELIVERY' | 'FILTER'")

export type Mode = typeof ModeSchema.infer

export const CampaignHookSchema = type({
  'LambdaFunctionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to customize a segment for a campaign.',
    ),
  ),
  'Mode?': type(ModeSchema).and(
    type('unknown').describe(
      "<p>The mode that Amazon Pinpoint uses to invoke the AWS Lambda function. Possible values are:</p> <ul><li><p>FILTER - Invoke the function to customize the segment that's used by a campaign.</p></li> <li><p>DELIVERY - (Deprecated) Previously, invoked the function to send a campaign through a custom channel. This functionality is not supported anymore. To send a campaign through a custom channel, use the CustomDeliveryConfiguration and CampaignCustomMessage objects of the campaign.</p></li></ul>",
    ),
  ),
  'WebUrl?': type(StringSchema).and(
    type('unknown').describe(
      ' <p>The web URL that Amazon Pinpoint calls to invoke the AWS Lambda function over HTTPS.</p>',
    ),
  ),
}).describe(
  'Specifies settings for invoking an AWS Lambda function that customizes a segment for a campaign.',
)

export type CampaignHook = typeof CampaignHookSchema.infer

export const CampaignLimitsSchema = type({
  'Daily?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of messages that a campaign can send to a single endpoint during a 24-hour period. For an application, this value specifies the default limit for the number of messages that campaigns and journeys can send to a single endpoint during a 24-hour period. The maximum value is 100.',
    ),
  ),
  'MaximumDuration?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum amount of time, in seconds, that a campaign can attempt to deliver a message after the scheduled start time for the campaign. The minimum value is 60 seconds.',
    ),
  ),
  'MessagesPerSecond?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of messages that a campaign can send each second. For an application, this value specifies the default limit for the number of messages that campaigns can send each second. The minimum value is 50. The maximum value is 20,000.',
    ),
  ),
  'Total?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of messages that a campaign can send to a single endpoint during the course of the campaign. If a campaign recurs, this setting applies to all runs of the campaign. The maximum value is 100.',
    ),
  ),
  'Session?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum total number of messages that the campaign can send per user session.',
    ),
  ),
}).describe(
  'For a campaign, specifies limits on the messages that the campaign can send. For an application, specifies the default limits for messages that campaigns in the application can send.',
)

export type CampaignLimits = typeof CampaignLimitsSchema.infer

export const CampaignResponseSchema = type({
  'AdditionalTreatments?': type(ListOfTreatmentResourceSchema).and(
    type('unknown').describe(
      'An array of responses, one for each treatment that you defined for the campaign, in addition to the default treatment.',
    ),
  ),
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the campaign applies to.',
    ),
  ),
  Arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign.'),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the campaign was created.'),
  ),
  'CustomDeliveryConfiguration?': type(CustomDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The delivery configuration settings for sending the campaign through a custom channel.',
    ),
  ),
  'DefaultState?': type(CampaignStateSchema).and(
    type('unknown').describe(
      "The current status of the campaign's default treatment. This value exists only for campaigns that have more than one treatment.",
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the campaign.'),
  ),
  'HoldoutPercent?': type(IntegerSchema).and(
    type('unknown').describe(
      "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
    ),
  ),
  'Hook?': type(CampaignHookSchema).and(
    type('unknown').describe(
      "The settings for the AWS Lambda function to use as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
    ),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the campaign.')),
  'IsPaused?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the campaign is paused. A paused campaign doesn't run unless you resume it by changing this value to false.",
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the campaign was last modified.'),
  ),
  'Limits?': type(CampaignLimitsSchema).and(
    type('unknown').describe('The messaging limits for the campaign.'),
  ),
  'MessageConfiguration?': type(MessageConfigurationSchema).and(
    type('unknown').describe('The message configuration settings for the campaign.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the campaign.')),
  'Schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule settings for the campaign.'),
  ),
  SegmentId: type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the segment that's associated with the campaign.",
    ),
  ),
  SegmentVersion: type(IntegerSchema).and(
    type('unknown').describe(
      "The version number of the segment that's associated with the campaign.",
    ),
  ),
  'State?': type(CampaignStateSchema).and(
    type('unknown').describe('The current status of the campaign.'),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the campaign. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe('The message template that’s used for the campaign.'),
  ),
  'TreatmentDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the default treatment for the campaign.'),
  ),
  'TreatmentName?': type(StringSchema).and(
    type('unknown').describe(
      "The custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The version number of the campaign.'),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
    ),
  ),
}).describe(
  'Provides information about the status, configuration, and other settings for a campaign.',
)

export type CampaignResponse = typeof CampaignResponseSchema.infer

export const CreateCampaignResponseSchema = type({ CampaignResponse: CampaignResponseSchema })

export type CreateCampaignResponse = typeof CreateCampaignResponseSchema.infer

export const WriteTreatmentResourceSchema = type({
  'CustomDeliveryConfiguration?': type(CustomDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
    ),
  ),
  'MessageConfiguration?': type(MessageConfigurationSchema).and(
    type('unknown').describe('The message configuration settings for the treatment.'),
  ),
  'Schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule settings for the treatment.'),
  ),
  SizePercent: type(IntegerSchema).and(
    type('unknown').describe(
      'The allocated percentage of users (segment members) to send the treatment to.',
    ),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe('The message template to use for the treatment.'),
  ),
  'TreatmentDescription?': type(StringSchema).and(
    type('unknown').describe('A custom description of the treatment.'),
  ),
  'TreatmentName?': type(StringSchema).and(
    type('unknown').describe('A custom name for the treatment.'),
  ),
}).describe(
  "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
)

export type WriteTreatmentResource = typeof WriteTreatmentResourceSchema.infer

export const ListOfWriteTreatmentResourceSchema = type(WriteTreatmentResourceSchema).array()

export type ListOfWriteTreatmentResource = typeof ListOfWriteTreatmentResourceSchema.infer

export const CreateTemplateMessageBodySchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the message template that was created.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      "The message that's returned from the API for the request to create the message template.",
    ),
  ),
  'RequestID?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the request to create the message template.',
    ),
  ),
}).describe('Provides information about a request to create a message template.')

export type CreateTemplateMessageBody = typeof CreateTemplateMessageBodySchema.infer

export const CreateEmailTemplateResponseSchema = type({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateEmailTemplateResponse = typeof CreateEmailTemplateResponseSchema.infer

export const ExportJobResourceSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location where the endpoint definitions were exported to.',
    ),
  ),
  S3UrlPrefix: type(StringSchema).and(
    type('unknown').describe(
      'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where the endpoint definitions were exported to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
    ),
  ),
  'SegmentId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier for the segment that the endpoint definitions were exported from. If this value isn't present, Amazon Pinpoint exported definitions for all the endpoints that are associated with the application.",
    ),
  ),
  'SegmentVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      'The version of the segment that the endpoint definitions were exported from.',
    ),
  ),
}).describe(
  'Provides information about the resource settings for a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
)

export type ExportJobResource = typeof ExportJobResourceSchema.infer

export const JobStatusSchema = type(
  "'CREATED' | 'PREPARING_FOR_INITIALIZATION' | 'INITIALIZING' | 'PROCESSING' | 'PENDING_JOB' | 'COMPLETING' | 'COMPLETED' | 'FAILING' | 'FAILED'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const ExportJobResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the application that's associated with the export job.",
    ),
  ),
  'CompletedPieces?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of pieces that were processed successfully (completed) by the export job, as of the time of the request.',
    ),
  ),
  'CompletionDate?': type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the export job was completed.'),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the export job was created.'),
  ),
  Definition: type(ExportJobResourceSchema).and(
    type('unknown').describe('The resource settings that apply to the export job.'),
  ),
  'FailedPieces?': type(IntegerSchema).and(
    type('unknown').describe(
      "The number of pieces that weren't processed successfully (failed) by the export job, as of the time of the request.",
    ),
  ),
  'Failures?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the export job, if any.",
    ),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the export job.')),
  JobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "The status of the export job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
    ),
  ),
  'TotalFailures?': type(IntegerSchema).and(
    type('unknown').describe(
      "The total number of endpoint definitions that weren't processed successfully (failed) by the export job, typically because an error, such as a syntax error, occurred.",
    ),
  ),
  'TotalPieces?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of pieces that must be processed to complete the export job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the export job.',
    ),
  ),
  'TotalProcessed?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of endpoint definitions that were processed by the export job.',
    ),
  ),
  Type: type(StringSchema).and(
    type('unknown').describe('The job type. This value is EXPORT for export jobs.'),
  ),
}).describe(
  'Provides information about the status and settings of a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
)

export type ExportJobResponse = typeof ExportJobResponseSchema.infer

export const CreateExportJobResponseSchema = type({ ExportJobResponse: ExportJobResponseSchema })

export type CreateExportJobResponse = typeof CreateExportJobResponseSchema.infer

export const FormatSchema = type("'CSV' | 'JSON'")

export type Format = typeof FormatSchema.infer

export const ImportJobResourceSchema = type({
  'DefineSegment?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the import job creates a segment that contains the endpoints, when the endpoint definitions are imported.',
    ),
  ),
  'ExternalId?': type(StringSchema).and(
    type('unknown').describe(
      "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
    ),
  ),
  Format: type(FormatSchema).and(
    type('unknown').describe(
      '<p>The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.</p> <p>If the files are stored in an Amazon S3 location and that location contains multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.</p>',
    ),
  ),
  'RegisterEndpoints?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the import job registers the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
    ),
  ),
  S3Url: type(StringSchema).and(
    type('unknown').describe(
      '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
    ),
  ),
  'SegmentId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the segment that the import job updates or adds endpoint definitions to, if the import job updates an existing segment.',
    ),
  ),
  'SegmentName?': type(StringSchema).and(
    type('unknown').describe(
      "The custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
    ),
  ),
}).describe(
  'Provides information about the resource settings for a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
)

export type ImportJobResource = typeof ImportJobResourceSchema.infer

export const ImportJobResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the application that's associated with the import job.",
    ),
  ),
  'CompletedPieces?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of pieces that were processed successfully (completed) by the import job, as of the time of the request.',
    ),
  ),
  'CompletionDate?': type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the import job was completed.'),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the import job was created.'),
  ),
  Definition: type(ImportJobResourceSchema).and(
    type('unknown').describe('The resource settings that apply to the import job.'),
  ),
  'FailedPieces?': type(IntegerSchema).and(
    type('unknown').describe(
      "The number of pieces that weren't processed successfully (failed) by the import job, as of the time of the request.",
    ),
  ),
  'Failures?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the import job, if any.",
    ),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the import job.')),
  JobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "The status of the import job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
    ),
  ),
  'TotalFailures?': type(IntegerSchema).and(
    type('unknown').describe(
      "The total number of endpoint definitions that weren't processed successfully (failed) by the import job, typically because an error, such as a syntax error, occurred.",
    ),
  ),
  'TotalPieces?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of pieces that must be processed to complete the import job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the import job.',
    ),
  ),
  'TotalProcessed?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of endpoint definitions that were processed by the import job.',
    ),
  ),
  Type: type(StringSchema).and(
    type('unknown').describe('The job type. This value is IMPORT for import jobs.'),
  ),
}).describe(
  'Provides information about the status and settings of a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
)

export type ImportJobResponse = typeof ImportJobResponseSchema.infer

export const CreateImportJobResponseSchema = type({ ImportJobResponse: ImportJobResponseSchema })

export type CreateImportJobResponse = typeof CreateImportJobResponseSchema.infer

export const TemplateCreateMessageBodySchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the message template that was created.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      "The message that's returned from the API for the request to create the message template.",
    ),
  ),
  'RequestID?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the request to create the message template.',
    ),
  ),
}).describe('Provides information about a request to create a message template.')

export type TemplateCreateMessageBody = typeof TemplateCreateMessageBodySchema.infer

export const CreateInAppTemplateResponseSchema = type({
  TemplateCreateMessageBody: TemplateCreateMessageBodySchema,
})

export type CreateInAppTemplateResponse = typeof CreateInAppTemplateResponseSchema.infer

export const JourneyCustomMessageSchema = type({
  'Data?': type(StringSchema).and(
    type('unknown').describe(
      "The message content that's passed to an AWS Lambda function or to a web hook.",
    ),
  ),
}).describe(
  "Specifies the message content for a custom channel message that's sent to participants in a journey.",
)

export type JourneyCustomMessage = typeof JourneyCustomMessageSchema.infer

export const CustomMessageActivitySchema = type({
  'DeliveryUri?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul>',
    ),
  ),
  'EndpointTypes?': type(ListOfEndpointTypesElementSchema).and(
    type('unknown').describe(
      'The types of endpoints to send the custom message to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
    ),
  ),
  'MessageConfig?': type(JourneyCustomMessageSchema).and(
    type('unknown').describe(
      "Specifies the message data included in a custom channel message that's sent to participants in a journey.",
    ),
  ),
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after Amazon Pinpoint calls the AWS Lambda function or web hook.',
    ),
  ),
  'TemplateName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the custom message template to use for the message. If specified, this value must match the name of an existing message template.',
    ),
  ),
  'TemplateVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
    ),
  ),
}).describe(
  'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
)

export type CustomMessageActivity = typeof CustomMessageActivitySchema.infer

export const EventConditionSchema = type({
  'Dimensions?': type(EventDimensionsSchema).and(
    type('unknown').describe('The dimensions for the event filter to use for the activity.'),
  ),
  'MessageActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The message identifier (message_id) for the message to use when determining whether message events meet the condition.',
    ),
  ),
}).describe(
  'Specifies the conditions to evaluate for an event that applies to an activity in a journey.',
)

export type EventCondition = typeof EventConditionSchema.infer

export const SegmentConditionSchema = type({
  SegmentId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the segment to associate with the activity.',
    ),
  ),
}).describe('Specifies a segment to associate with an activity in a journey.')

export type SegmentCondition = typeof SegmentConditionSchema.infer

export const DurationSchema = type("'HR_24' | 'DAY_7' | 'DAY_14' | 'DAY_30'")

export type Duration = typeof DurationSchema.infer

export const RecencyTypeSchema = type("'ACTIVE' | 'INACTIVE'")

export type RecencyType = typeof RecencyTypeSchema.infer

export const RecencyDimensionSchema = type({
  Duration: type(DurationSchema).and(
    type('unknown').describe(
      'The duration to use when determining whether an endpoint is active or inactive.',
    ),
  ),
  RecencyType: type(RecencyTypeSchema).and(
    type('unknown').describe(
      "The type of recency dimension to use for the segment. Valid values are: ACTIVE, endpoints that were active within the specified duration are included in the segment; and, INACTIVE, endpoints that weren't active within the specified duration are included in the segment.",
    ),
  ),
}).describe(
  'Specifies criteria for including or excluding endpoints from a segment based on how recently an endpoint was active.',
)

export type RecencyDimension = typeof RecencyDimensionSchema.infer

export const SegmentBehaviorsSchema = type({
  'Recency?': type(RecencyDimensionSchema).and(
    type('unknown').describe(
      'The dimension settings that are based on how recently an endpoint was active.',
    ),
  ),
}).describe(
  'Specifies dimension settings for including or excluding endpoints from a segment based on how recently an endpoint was active.',
)

export type SegmentBehaviors = typeof SegmentBehaviorsSchema.infer

export const SegmentDemographicsSchema = type({
  'AppVersion?': type(SetDimensionSchema).and(
    type('unknown').describe('The app version criteria for the segment.'),
  ),
  'Channel?': type(SetDimensionSchema).and(
    type('unknown').describe('The channel criteria for the segment.'),
  ),
  'DeviceType?': type(SetDimensionSchema).and(
    type('unknown').describe('The device type criteria for the segment.'),
  ),
  'Make?': type(SetDimensionSchema).and(
    type('unknown').describe('The device make criteria for the segment.'),
  ),
  'Model?': type(SetDimensionSchema).and(
    type('unknown').describe('The device model criteria for the segment.'),
  ),
  'Platform?': type(SetDimensionSchema).and(
    type('unknown').describe('The device platform criteria for the segment.'),
  ),
}).describe(
  'Specifies demographic-based dimension settings for including or excluding endpoints from a segment. These settings derive from characteristics of endpoint devices, such as platform, make, and model.',
)

export type SegmentDemographics = typeof SegmentDemographicsSchema.infer

export const GPSCoordinatesSchema = type({
  Latitude: type(DoubleSchema).and(
    type('unknown').describe('The latitude coordinate of the location.'),
  ),
  Longitude: type(DoubleSchema).and(
    type('unknown').describe('The longitude coordinate of the location.'),
  ),
}).describe('Specifies the GPS coordinates of a location.')

export type GPSCoordinates = typeof GPSCoordinatesSchema.infer

export const GPSPointDimensionSchema = type({
  Coordinates: type(GPSCoordinatesSchema).and(
    type('unknown').describe('The GPS coordinates to measure distance from.'),
  ),
  'RangeInKilometers?': type(DoubleSchema).and(
    type('unknown').describe('The range, in kilometers, from the GPS coordinates.'),
  ),
}).describe('Specifies GPS-based criteria for including or excluding endpoints from a segment.')

export type GPSPointDimension = typeof GPSPointDimensionSchema.infer

export const SegmentLocationSchema = type({
  'Country?': type(SetDimensionSchema).and(
    type('unknown').describe(
      'The country or region code, in ISO 3166-1 alpha-2 format, for the segment.',
    ),
  ),
  'GPSPoint?': type(GPSPointDimensionSchema).and(
    type('unknown').describe('The GPS location and range for the segment.'),
  ),
}).describe('Specifies geographical dimension settings for a segment.')

export type SegmentLocation = typeof SegmentLocationSchema.infer

export const SegmentDimensionsSchema = type({
  'Attributes?': type(MapOfAttributeDimensionSchema).and(
    type('unknown').describe('One or more custom attributes to use as criteria for the segment.'),
  ),
  'Behavior?': type(SegmentBehaviorsSchema).and(
    type('unknown').describe(
      'The behavior-based criteria, such as how recently users have used your app, for the segment.',
    ),
  ),
  'Demographic?': type(SegmentDemographicsSchema).and(
    type('unknown').describe(
      'The demographic-based criteria, such as device platform, for the segment.',
    ),
  ),
  'Location?': type(SegmentLocationSchema).and(
    type('unknown').describe(
      'The location-based criteria, such as region or GPS coordinates, for the segment.',
    ),
  ),
  'Metrics?': type(MapOfMetricDimensionSchema).and(
    type('unknown').describe('One or more custom metrics to use as criteria for the segment.'),
  ),
  'UserAttributes?': type(MapOfAttributeDimensionSchema).and(
    type('unknown').describe(
      'One or more custom user attributes to use as criteria for the segment.',
    ),
  ),
}).describe('Specifies the dimension settings for a segment.')

export type SegmentDimensions = typeof SegmentDimensionsSchema.infer

export const SimpleConditionSchema = type({
  'EventCondition?': type(EventConditionSchema).and(
    type('unknown').describe(
      "The dimension settings for the event that's associated with the activity.",
    ),
  ),
  'SegmentCondition?': type(SegmentConditionSchema).and(
    type('unknown').describe("The segment that's associated with the activity."),
  ),
  'SegmentDimensions?': type(SegmentDimensionsSchema).and(
    type('unknown').describe(
      "The dimension settings for the segment that's associated with the activity.",
    ),
  ),
}).describe('Specifies a condition to evaluate for an activity in a journey.')

export type SimpleCondition = typeof SimpleConditionSchema.infer

export const ListOfSimpleConditionSchema = type(SimpleConditionSchema).array()

export type ListOfSimpleCondition = typeof ListOfSimpleConditionSchema.infer

export const OperatorSchema = type("'ALL' | 'ANY'")

export type Operator = typeof OperatorSchema.infer

export const ConditionSchema = type({
  'Conditions?': type(ListOfSimpleConditionSchema).and(
    type('unknown').describe('The conditions to evaluate for the activity.'),
  ),
  'Operator?': type(OperatorSchema).and(
    type('unknown').describe(
      'Specifies how to handle multiple conditions for the activity. For example, if you specify two conditions for an activity, whether both or only one of the conditions must be met for the activity to be performed.',
    ),
  ),
}).describe(
  'Specifies the conditions to evaluate for an activity in a journey, and how to evaluate those conditions.',
)

export type Condition = typeof ConditionSchema.infer

export const WaitTimeSchema = type({
  'WaitFor?': type(StringSchema).and(
    type('unknown').describe(
      "The amount of time to wait, as a duration in ISO 8601 format, before determining whether the activity's conditions have been met or moving participants to the next activity in the journey.",
    ),
  ),
  'WaitUntil?': type(StringSchema).and(
    type('unknown').describe(
      "The date and time, in ISO 8601 format, when Amazon Pinpoint determines whether the activity's conditions have been met or the activity moves participants to the next activity in the journey.",
    ),
  ),
}).describe(
  "Specifies a duration or a date and time that indicates when Amazon Pinpoint determines whether an activity's conditions have been met or an activity moves participants to the next activity in a journey.",
)

export type WaitTime = typeof WaitTimeSchema.infer

export const ConditionalSplitActivitySchema = type({
  'Condition?': type(ConditionSchema).and(
    type('unknown').describe(
      'The conditions that define the paths for the activity, and the relationship between the conditions.',
    ),
  ),
  'EvaluationWaitTime?': type(WaitTimeSchema).and(
    type('unknown').describe(
      'The amount of time to wait before determining whether the conditions are met, or the date and time when Amazon Pinpoint determines whether the conditions are met.',
    ),
  ),
  'FalseActivity?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the activity to perform if the conditions aren't met.",
    ),
  ),
  'TrueActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the activity to perform if the conditions are met.',
    ),
  ),
}).describe(
  '<p>Specifies the settings for a yes/no split activity in a journey. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.</p> <note><p>To create yes/no split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
)

export type ConditionalSplitActivity = typeof ConditionalSplitActivitySchema.infer

export const JourneyEmailMessageSchema = type({
  'FromAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The verified email address to send the email message from. The default address is the FromAddress specified for the email channel for the application.',
    ),
  ),
}).describe(
  'Specifies the "From" address for an email message that\'s sent to participants in a journey.',
)

export type JourneyEmailMessage = typeof JourneyEmailMessageSchema.infer

export const EmailMessageActivitySchema = type({
  'MessageConfig?': type(JourneyEmailMessageSchema).and(
    type('unknown').describe(
      "Specifies the sender address for an email message that's sent to participants in the journey.",
    ),
  ),
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after the message is sent.',
    ),
  ),
  'TemplateName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the email message template to use for the message. If specified, this value must match the name of an existing message template.',
    ),
  ),
  'TemplateVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for the version of the email template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
    ),
  ),
}).describe(
  'Specifies the settings for an email activity in a journey. This type of activity sends an email message to participants.',
)

export type EmailMessageActivity = typeof EmailMessageActivitySchema.infer

export const HoldoutActivitySchema = type({
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after performing the holdout activity.',
    ),
  ),
  Percentage: type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The percentage of participants who shouldn't continue the journey.</p> <p>To determine which participants are held out, Amazon Pinpoint applies a probability-based algorithm to the percentage that you specify. Therefore, the actual percentage of participants who are held out may not be equal to the percentage that you specify.</p>",
    ),
  ),
}).describe(
  'Specifies the settings for a holdout activity in a journey. This type of activity stops a journey for a specified percentage of participants.',
)

export type HoldoutActivity = typeof HoldoutActivitySchema.infer

export const MultiConditionalBranchSchema = type({
  'Condition?': type(SimpleConditionSchema).and(
    type('unknown').describe('The condition to evaluate for the activity path.'),
  ),
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after completing the activity for the path.',
    ),
  ),
}).describe('Specifies a condition to evaluate for an activity path in a journey.')

export type MultiConditionalBranch = typeof MultiConditionalBranchSchema.infer

export const ListOfMultiConditionalBranchSchema = type(MultiConditionalBranchSchema).array()

export type ListOfMultiConditionalBranch = typeof ListOfMultiConditionalBranchSchema.infer

export const MultiConditionalSplitActivitySchema = type({
  'Branches?': type(ListOfMultiConditionalBranchSchema).and(
    type('unknown').describe(
      'The paths for the activity, including the conditions for entering each path and the activity to perform for each path.',
    ),
  ),
  'DefaultActivity?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the activity to perform for participants who don't meet any of the conditions specified for other paths in the activity.",
    ),
  ),
  'EvaluationWaitTime?': type(WaitTimeSchema).and(
    type('unknown').describe(
      'The amount of time to wait or the date and time when Amazon Pinpoint determines whether the conditions are met.',
    ),
  ),
}).describe(
  '<p>Specifies the settings for a multivariate split activity in a journey. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.</p> <note><p>To create multivariate split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
)

export type MultiConditionalSplitActivity = typeof MultiConditionalSplitActivitySchema.infer

export const JourneyPushMessageSchema = type({
  'TimeToLive?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The number of seconds that the push notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
    ),
  ),
}).describe(
  "Specifies the message configuration for a push notification that's sent to participants in a journey.",
)

export type JourneyPushMessage = typeof JourneyPushMessageSchema.infer

export const PushMessageActivitySchema = type({
  'MessageConfig?': type(JourneyPushMessageSchema).and(
    type('unknown').describe(
      'Specifies the time to live (TTL) value for push notifications that are sent to participants in a journey.',
    ),
  ),
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after the message is sent.',
    ),
  ),
  'TemplateName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the push notification template to use for the message. If specified, this value must match the name of an existing message template.',
    ),
  ),
  'TemplateVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for the version of the push notification template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
    ),
  ),
}).describe(
  'Specifies the settings for a push notification activity in a journey. This type of activity sends a push notification to participants.',
)

export type PushMessageActivity = typeof PushMessageActivitySchema.infer

export const RandomSplitEntrySchema = type({
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after completing the activity for the path.',
    ),
  ),
  'Percentage?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The percentage of participants to send down the activity path.</p> <p>To determine which participants are sent down each path, Amazon Pinpoint applies a probability-based algorithm to the percentages that you specify for the paths. Therefore, the actual percentage of participants who are sent down a path may not be equal to the percentage that you specify.</p>',
    ),
  ),
}).describe('Specifies the settings for a path in a random split activity in a journey.')

export type RandomSplitEntry = typeof RandomSplitEntrySchema.infer

export const ListOfRandomSplitEntrySchema = type(RandomSplitEntrySchema).array()

export type ListOfRandomSplitEntry = typeof ListOfRandomSplitEntrySchema.infer

export const RandomSplitActivitySchema = type({
  'Branches?': type(ListOfRandomSplitEntrySchema).and(
    type('unknown').describe(
      'The paths for the activity, including the percentage of participants to enter each path and the activity to perform for each path.',
    ),
  ),
}).describe(
  'Specifies the settings for a random split activity in a journey. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
)

export type RandomSplitActivity = typeof RandomSplitActivitySchema.infer

export const JourneySMSMessageSchema = type({
  'MessageType?': type(MessageTypeSchema).and(
    type('unknown').describe(
      "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
    ),
  ),
  'OriginationNumber?': type(StringSchema).and(
    type('unknown').describe(
      "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
    ),
  ),
  'SenderId?': type(StringSchema).and(
    type('unknown').describe(
      'The sender ID to display as the sender of the message on a recipient\'s device. Support for sender IDs varies by country or region. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-sms-countries.html">Supported Countries and Regions</a> in the Amazon Pinpoint User Guide.',
    ),
  ),
  'EntityId?': type(StringSchema).and(
    type('unknown').describe(
      'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      'The template ID received from the regulatory body for sending SMS in your country.',
    ),
  ),
}).describe(
  "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
)

export type JourneySMSMessage = typeof JourneySMSMessageSchema.infer

export const SMSMessageActivitySchema = type({
  'MessageConfig?': type(JourneySMSMessageSchema).and(
    type('unknown').describe(
      "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
    ),
  ),
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after the message is sent.',
    ),
  ),
  'TemplateName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the SMS message template to use for the message. If specified, this value must match the name of an existing message template.',
    ),
  ),
  'TemplateVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for the version of the SMS template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
    ),
  ),
}).describe(
  'Specifies the settings for an SMS activity in a journey. This type of activity sends a text message to participants.',
)

export type SMSMessageActivity = typeof SMSMessageActivitySchema.infer

export const WaitActivitySchema = type({
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform, after performing the wait activity.',
    ),
  ),
  'WaitTime?': type(WaitTimeSchema).and(
    type('unknown').describe(
      'The amount of time to wait or the date and time when the activity moves participants to the next activity in the journey.',
    ),
  ),
}).describe(
  'Specifies the settings for a wait activity in a journey. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
)

export type WaitActivity = typeof WaitActivitySchema.infer

export const ContactCenterActivitySchema = type({
  'NextActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the next activity to perform after the this activity.',
    ),
  ),
})

export type ContactCenterActivity = typeof ContactCenterActivitySchema.infer

export const ActivitySchema = type({
  'CUSTOM?': type(CustomMessageActivitySchema).and(
    type('unknown').describe(
      'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
    ),
  ),
  'ConditionalSplit?': type(ConditionalSplitActivitySchema).and(
    type('unknown').describe(
      'The settings for a yes/no split activity. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the activity.'),
  ),
  'EMAIL?': type(EmailMessageActivitySchema).and(
    type('unknown').describe(
      'The settings for an email activity. This type of activity sends an email message to participants.',
    ),
  ),
  'Holdout?': type(HoldoutActivitySchema).and(
    type('unknown').describe(
      'The settings for a holdout activity. This type of activity stops a journey for a specified percentage of participants.',
    ),
  ),
  'MultiCondition?': type(MultiConditionalSplitActivitySchema).and(
    type('unknown').describe(
      'The settings for a multivariate split activity. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.',
    ),
  ),
  'PUSH?': type(PushMessageActivitySchema).and(
    type('unknown').describe(
      'The settings for a push notification activity. This type of activity sends a push notification to participants.',
    ),
  ),
  'RandomSplit?': type(RandomSplitActivitySchema).and(
    type('unknown').describe(
      'The settings for a random split activity. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
    ),
  ),
  'SMS?': type(SMSMessageActivitySchema).and(
    type('unknown').describe(
      'The settings for an SMS activity. This type of activity sends a text message to participants.',
    ),
  ),
  'Wait?': type(WaitActivitySchema).and(
    type('unknown').describe(
      'The settings for a wait activity. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
    ),
  ),
  'ContactCenter?': type(ContactCenterActivitySchema).and(
    type('unknown').describe(
      'The settings for a connect activity. This type of activity initiates a contact center call to participants.',
    ),
  ),
}).describe('Specifies the configuration and other settings for an activity in a journey.')

export type Activity = typeof ActivitySchema.infer

export const MapOfActivitySchema = type({ '[string]': ActivitySchema })

export type MapOfActivity = typeof MapOfActivitySchema.infer

export const JourneyLimitsSchema = type({
  'DailyCap?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of messages that the journey can send to a single participant during a 24-hour period. The maximum value is 100.',
    ),
  ),
  'EndpointReentryCap?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of times that a participant can enter the journey. The maximum value is 100. To allow participants to enter the journey an unlimited number of times, set this value to 0.',
    ),
  ),
  'MessagesPerSecond?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of messages that the journey can send each second.',
    ),
  ),
  'EndpointReentryInterval?': type(StringSchema).and(
    type('unknown').describe(
      'Minimum time that must pass before an endpoint can re-enter a given journey. The duration should use an ISO 8601 format, such as PT1H. ',
    ),
  ),
}).describe(
  'Specifies limits on the messages that a journey can send and the number of times participants can enter a journey.',
)

export type JourneyLimits = typeof JourneyLimitsSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const JourneyScheduleSchema = type({
  'EndTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The scheduled time, in ISO 8601 format, when the journey ended or will end.',
    ),
  ),
  'StartTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The scheduled time, in ISO 8601 format, when the journey began or will begin.',
    ),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe(
      "The starting UTC offset for the journey schedule, if the value of the journey's LocalTime property is true. Valid values are: UTC,\n                  UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05, UTC+05:30,\n                  UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+08:45, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+12:45, UTC+13, UTC+13:45, UTC-02,\n                  UTC-02:30, UTC-03, UTC-03:30, UTC-04, UTC-05, UTC-06, UTC-07, UTC-08, UTC-09,\n                  UTC-09:30, UTC-10, and UTC-11.",
    ),
  ),
}).describe('Specifies the schedule settings for a journey.')

export type JourneySchedule = typeof JourneyScheduleSchema.infer

export const EventFilterSchema = type({
  Dimensions: type(EventDimensionsSchema).and(
    type('unknown').describe(
      'The dimensions for the event filter to use for the campaign or the journey activity.',
    ),
  ),
  FilterType: type(FilterTypeSchema).and(
    type('unknown').describe(
      'The type of event that causes the campaign to be sent or the journey activity to be performed. Valid values are: SYSTEM, sends the campaign or performs the activity when a system event occurs; and, ENDPOINT, sends the campaign or performs the activity when an endpoint event (<link  linkend="apps-application-id-events">Events resource</link>) occurs.',
    ),
  ),
}).describe(
  'Specifies the settings for an event that causes a campaign to be sent or a journey activity to be performed.',
)

export type EventFilter = typeof EventFilterSchema.infer

export const EventStartConditionSchema = type({
  'EventFilter?': EventFilterSchema,
  'SegmentId?': StringSchema,
}).describe('Specifies the settings for an event that causes a journey activity to start.')

export type EventStartCondition = typeof EventStartConditionSchema.infer

export const StartConditionSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the condition.'),
  ),
  'EventStartCondition?': EventStartConditionSchema,
  'SegmentStartCondition?': type(SegmentConditionSchema).and(
    type('unknown').describe(
      "The segment that's associated with the first activity in the journey. This segment determines which users are participants in the journey.",
    ),
  ),
}).describe(
  'Specifies the conditions for the first activity in a journey. This activity and its conditions determine which users are participants in a journey.',
)

export type StartCondition = typeof StartConditionSchema.infer

export const StateSchema = type(
  "'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'CLOSED' | 'PAUSED'",
)

export type State = typeof StateSchema.infer

export const JourneyChannelSettingsSchema = type({
  'ConnectCampaignArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the Connect Campaign.'),
  ),
  'ConnectCampaignExecutionRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'IAM role ARN to be assumed when invoking Connect campaign execution APIs for dialing.',
    ),
  ),
}).describe('The channel-specific configurations for the journey.')

export type JourneyChannelSettings = typeof JourneyChannelSettingsSchema.infer

export const OpenHoursRuleSchema = type({
  'StartTime?': type(StringSchema).and(
    type('unknown').describe('Local start time in ISO 8601 format.'),
  ),
  'EndTime?': type(StringSchema).and(
    type('unknown').describe('Local start time in ISO 8601 format.'),
  ),
}).describe('List of OpenHours Rules.')

export type OpenHoursRule = typeof OpenHoursRuleSchema.infer

export const ListOfOpenHoursRulesSchema = type(
  type(OpenHoursRuleSchema).and(type('unknown').describe('Open Hour Rule Details.')),
).array()

export type ListOfOpenHoursRules = typeof ListOfOpenHoursRulesSchema.infer

export const MapOfListOfOpenHoursRulesSchema = type({ '[string]': ListOfOpenHoursRulesSchema })

export type MapOfListOfOpenHoursRules = typeof MapOfListOfOpenHoursRulesSchema.infer

export const OpenHoursSchema = type({
  'EMAIL?': type(MapOfListOfOpenHoursRulesSchema).and(
    type('unknown').describe('Rules for Email Channel.'),
  ),
  'SMS?': type(MapOfListOfOpenHoursRulesSchema).and(
    type('unknown').describe('Rules for SMS Channel.'),
  ),
  'PUSH?': type(MapOfListOfOpenHoursRulesSchema).and(
    type('unknown').describe('Rules for Push Channel.'),
  ),
  'VOICE?': type(MapOfListOfOpenHoursRulesSchema).and(
    type('unknown').describe('Rules for Voice Channel.'),
  ),
  'CUSTOM?': type(MapOfListOfOpenHoursRulesSchema).and(
    type('unknown').describe('Rules for Custom Channel.'),
  ),
}).describe(
  'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
)

export type OpenHours = typeof OpenHoursSchema.infer

export const ClosedDaysRuleSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the rule.')),
  'StartDateTime?': type(StringSchema).and(
    type('unknown').describe('Start Datetime in ISO 8601 format.'),
  ),
  'EndDateTime?': type(StringSchema).and(
    type('unknown').describe('End Datetime in ISO 8601 format.'),
  ),
}).describe('Closed Days Rule. Part of Journey sending schedule.')

export type ClosedDaysRule = typeof ClosedDaysRuleSchema.infer

export const ListOfClosedDaysRulesSchema = type(
  type(ClosedDaysRuleSchema).and(type('unknown').describe('ClosedDays rule details.')),
).array()

export type ListOfClosedDaysRules = typeof ListOfClosedDaysRulesSchema.infer

export const ClosedDaysSchema = type({
  'EMAIL?': type(ListOfClosedDaysRulesSchema).and(
    type('unknown').describe('Rules for Email Channel.'),
  ),
  'SMS?': type(ListOfClosedDaysRulesSchema).and(type('unknown').describe('Rules for SMS Channel.')),
  'PUSH?': type(ListOfClosedDaysRulesSchema).and(
    type('unknown').describe('Rules for Push Channel.'),
  ),
  'VOICE?': type(ListOfClosedDaysRulesSchema).and(
    type('unknown').describe('Rules for Voice Channel.'),
  ),
  'CUSTOM?': type(ListOfClosedDaysRulesSchema).and(
    type('unknown').describe('Rules for Custom Channel.'),
  ),
}).describe('The time when journey will stop sending messages.')

export type ClosedDays = typeof ClosedDaysSchema.infer

export const JourneyResponseSchema = type({
  'Activities?': type(MapOfActivitySchema).and(
    type('unknown').describe(
      'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity.',
    ),
  ),
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the journey applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the journey was created.'),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the journey.')),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the journey was last modified.'),
  ),
  'Limits?': type(JourneyLimitsSchema).and(
    type('unknown').describe('The messaging and entry limits for the journey.'),
  ),
  'LocalTime?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the journey's scheduled start and end times use each participant's local time. If this value is true, the schedule uses each participant's local time.",
    ),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the journey.')),
  'QuietTime?': type(QuietTimeSchema).and(
    type('unknown').describe(
      "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
    ),
  ),
  'RefreshFrequency?': type(StringSchema).and(
    type('unknown').describe(
      'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
    ),
  ),
  'Schedule?': type(JourneyScheduleSchema).and(
    type('unknown').describe('The schedule settings for the journey.'),
  ),
  'StartActivity?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the first activity in the journey.'),
  ),
  'StartCondition?': type(StartConditionSchema).and(
    type('unknown').describe(
      'The segment that defines which users are participants in the journey.',
    ),
  ),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      "<p>The current status of the journey. Possible values are:</p> <ul><li><p>DRAFT - The journey is being developed and hasn't been published yet.</p></li> <li><p>ACTIVE - The journey has been developed and published. Depending on the journey's schedule, the journey may currently be running or scheduled to start running at a later time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li> <li><p>COMPLETED - The journey has been published and has finished running. All participants have entered the journey and no participants are waiting to complete the journey or any activities in the journey.</p></li> <li><p>CANCELLED - The journey has been stopped. If a journey's status is CANCELLED, you can't add, change, or remove activities or segment settings from the journey.</p></li> <li><p>CLOSED - The journey has been published and has started running. It may have also passed its scheduled end time, or passed its scheduled start time and a refresh frequency hasn't been specified for it. If a journey's status is CLOSED, you can't add participants to it, and no existing participants can enter the journey for the first time. However, any existing participants who are currently waiting to start an activity may continue the journey.</p></li></ul>",
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe('This object is not used or supported.'),
  ),
  'WaitForQuietTime?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
    ),
  ),
  'RefreshOnSegmentUpdate?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a journey should be refreshed on segment update.'),
  ),
  'JourneyChannelSettings?': type(JourneyChannelSettingsSchema).and(
    type('unknown').describe('The channel-specific configurations for the journey.'),
  ),
  'SendingSchedule?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
    ),
  ),
  'OpenHours?': type(OpenHoursSchema).and(
    type('unknown').describe(
      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
    ),
  ),
  'ClosedDays?': type(ClosedDaysSchema).and(
    type('unknown').describe(
      'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
    ),
  ),
}).describe(
  'Provides information about the status, configuration, and other settings for a journey.',
)

export type JourneyResponse = typeof JourneyResponseSchema.infer

export const CreateJourneyResponseSchema = type({ JourneyResponse: JourneyResponseSchema })

export type CreateJourneyResponse = typeof CreateJourneyResponseSchema.infer

export const CreatePushTemplateResponseSchema = type({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreatePushTemplateResponse = typeof CreatePushTemplateResponseSchema.infer

export const AndroidPushNotificationTemplateSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      "The message body to use in a push notification that's based on the message template.",
    ),
  ),
  'ImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL of the large icon image to display in the content view of a push notification that's based on the message template.",
    ),
  ),
  'ImageUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL of an image to display in a push notification that's based on the message template.",
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      "The raw, JSON-formatted string to use as the payload for a push notification that's based on the message template. If specified, this value overrides all other content for the message template.",
    ),
  ),
  'SmallImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL of the small icon image to display in the status bar and the content view of a push notification that's based on the message template.",
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to use in a push notification that's based on the message template. This title appears above the notification message on a recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
    ),
  ),
}).describe(
  'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the ADM (Amazon Device Messaging), Baidu (Baidu Cloud Push), or GCM (Firebase Cloud Messaging, formerly Google Cloud Messaging) channel.',
)

export type AndroidPushNotificationTemplate = typeof AndroidPushNotificationTemplateSchema.infer

export const APNSPushNotificationTemplateSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      'The message body to use in push notifications that are based on the message template.',
    ),
  ),
  'MediaUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of an image or video to display in push notifications that are based on the message template.',
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for push notifications that are based on the message template. If specified, this value overrides all other content for the message template.',
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "The key for the sound to play when the recipient receives a push notification that's based on the message template. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in the recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
    ),
  ),
}).describe(
  'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the APNs (Apple Push Notification service) channel.',
)

export type APNSPushNotificationTemplate = typeof APNSPushNotificationTemplateSchema.infer

export const DefaultPushNotificationTemplateSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      'The message body to use in push notifications that are based on the message template.',
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.</p> <p>For an iOS platform, this value is the key for the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.</p>",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
    ),
  ),
}).describe(
  'Specifies the default settings and content for a message template that can be used in messages that are sent through a push notification channel.',
)

export type DefaultPushNotificationTemplate = typeof DefaultPushNotificationTemplateSchema.infer

export const RecommenderConfigurationResponseSchema = type({
  'Attributes?': type(MapOfStringSchema).and(
    type('unknown').describe(
      "<p>A map that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
    ),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in extended ISO 8601 format, when the configuration was created for the recommender model.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'The custom description of the configuration for the recommender model.',
    ),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the recommender model configuration.'),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in extended ISO 8601 format, when the configuration for the recommender model was last modified.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The custom name of the configuration for the recommender model.'),
  ),
  'RecommendationProviderIdType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of Amazon Pinpoint ID that's associated with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Possible values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Each user in the model is associated with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Each user in the model is associated with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If this value is specified, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
    ),
  ),
  RecommendationProviderRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
    ),
  ),
  RecommendationProviderUri: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recommender model that Amazon Pinpoint retrieves the recommendation data from. This value is the ARN of an Amazon Personalize campaign.',
    ),
  ),
  'RecommendationTransformerUri?': type(StringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to perform additional processing of recommendation data that it retrieves from the recommender model.',
    ),
  ),
  'RecommendationsDisplayName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
    ),
  ),
  'RecommendationsPerMessage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of recommended items that are retrieved from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables.',
    ),
  ),
}).describe(
  'Provides information about Amazon Pinpoint configuration settings for retrieving and processing data from a recommender model.',
)

export type RecommenderConfigurationResponse = typeof RecommenderConfigurationResponseSchema.infer

export const CreateRecommenderConfigurationResponseSchema = type({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type CreateRecommenderConfigurationResponse =
  typeof CreateRecommenderConfigurationResponseSchema.infer

export const MapOfIntegerSchema = type({ '[string]': IntegerSchema })

export type MapOfInteger = typeof MapOfIntegerSchema.infer

export const SegmentImportResourceSchema = type({
  'ChannelCounts?': type(MapOfIntegerSchema).and(
    type('unknown').describe(
      'The number of channel types in the endpoint definitions that were imported to create the segment.',
    ),
  ),
  ExternalId: type(StringSchema).and(
    type('unknown').describe(
      "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
    ),
  ),
  Format: type(FormatSchema).and(
    type('unknown').describe(
      'The format of the files that were imported to create the segment. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
    ),
  ),
  S3Url: type(StringSchema).and(
    type('unknown').describe(
      'The URL of the Amazon Simple Storage Service (Amazon S3) bucket that the endpoint definitions were imported from to create the segment.',
    ),
  ),
  Size: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of endpoint definitions that were imported successfully to create the segment.',
    ),
  ),
}).describe(
  'Provides information about the import job that created a segment. An import job is a job that creates a user segment by importing endpoint definitions.',
)

export type SegmentImportResource = typeof SegmentImportResourceSchema.infer

export const ListOfSegmentDimensionsSchema = type(SegmentDimensionsSchema).array()

export type ListOfSegmentDimensions = typeof ListOfSegmentDimensionsSchema.infer

export const SegmentReferenceSchema = type({
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the segment.')),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The version number of the segment.'),
  ),
}).describe('Specifies the segment identifier and version of a segment.')

export type SegmentReference = typeof SegmentReferenceSchema.infer

export const ListOfSegmentReferenceSchema = type(SegmentReferenceSchema).array()

export type ListOfSegmentReference = typeof ListOfSegmentReferenceSchema.infer

export const SourceTypeSchema = type("'ALL' | 'ANY' | 'NONE'")

export type SourceType = typeof SourceTypeSchema.infer

export const TypeSchema = type("'ALL' | 'ANY' | 'NONE'")

export type Type = typeof TypeSchema.infer

export const SegmentGroupSchema = type({
  'Dimensions?': type(ListOfSegmentDimensionsSchema).and(
    type('unknown').describe('An array that defines the dimensions for the segment.'),
  ),
  'SourceSegments?': type(ListOfSegmentReferenceSchema).and(
    type('unknown').describe(
      '<p>The base segment to build the segment on. A base segment, also referred to as a <i>source segment</i>, defines the initial population of endpoints for a segment. When you add dimensions to a segment, Amazon Pinpoint filters the base segment by using the dimensions that you specify.</p> <p>You can specify more than one dimensional segment or only one imported segment. If you specify an imported segment, the Amazon Pinpoint console displays a segment size estimate that indicates the size of the imported segment without any filters applied to it.</p>',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'Specifies how to handle multiple base segments for the segment. For example, if you specify three base segments for the segment, whether the resulting segment is based on all, any, or none of the base segments.',
    ),
  ),
  'Type?': type(TypeSchema).and(
    type('unknown').describe(
      'Specifies how to handle multiple dimensions for the segment. For example, if you specify three dimensions for the segment, whether the resulting segment includes endpoints that match all, any, or none of the dimensions.',
    ),
  ),
}).describe(
  'Specifies the base segments and dimensions for a segment, and the relationships between these base segments and dimensions.',
)

export type SegmentGroup = typeof SegmentGroupSchema.infer

export const ListOfSegmentGroupSchema = type(SegmentGroupSchema).array()

export type ListOfSegmentGroup = typeof ListOfSegmentGroupSchema.infer

export const IncludeSchema = type("'ALL' | 'ANY' | 'NONE'")

export type Include = typeof IncludeSchema.infer

export const SegmentGroupListSchema = type({
  'Groups?': type(ListOfSegmentGroupSchema).and(
    type('unknown').describe(
      'An array that defines the set of segment criteria to evaluate when handling segment groups for the segment.',
    ),
  ),
  'Include?': type(IncludeSchema).and(
    type('unknown').describe(
      'Specifies how to handle multiple segment groups for the segment. For example, if the segment includes three segment groups, whether the resulting segment includes endpoints that match all, any, or none of the segment groups.',
    ),
  ),
}).describe(
  'Specifies the settings that define the relationships between segment groups for a segment.',
)

export type SegmentGroupList = typeof SegmentGroupListSchema.infer

export const SegmentTypeSchema = type("'DIMENSIONAL' | 'IMPORT'")

export type SegmentType = typeof SegmentTypeSchema.infer

export const SegmentResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the segment is associated with.',
    ),
  ),
  Arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the segment.'),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe('The date and time when the segment was created.'),
  ),
  'Dimensions?': type(SegmentDimensionsSchema).and(
    type('unknown').describe('The dimension settings for the segment.'),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the segment.')),
  'ImportDefinition?': type(SegmentImportResourceSchema).and(
    type('unknown').describe("The settings for the import job that's associated with the segment."),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the segment was last modified.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the segment.')),
  'SegmentGroups?': type(SegmentGroupListSchema).and(
    type('unknown').describe(
      'A list of one or more segment groups that apply to the segment. Each segment group consists of zero or more base segments and the dimensions that are applied to those base segments.',
    ),
  ),
  SegmentType: type(SegmentTypeSchema).and(
    type('unknown').describe(
      "<p>The segment type. Valid values are:</p> <ul><li><p>DIMENSIONAL - A dynamic segment, which is a segment that uses selection criteria that you specify and is based on endpoint data that's reported by your app. Dynamic segments can change over time.</p></li> <li><p>IMPORT - A static segment, which is a segment that uses selection criteria that you specify and is based on endpoint definitions that you import from a file. Imported segments are static; they don't change over time.</p></li></ul>",
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the segment. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The version number of the segment.'),
  ),
}).describe(
  'Provides information about the configuration, dimension, and other settings for a segment.',
)

export type SegmentResponse = typeof SegmentResponseSchema.infer

export const CreateSegmentResponseSchema = type({ SegmentResponse: SegmentResponseSchema })

export type CreateSegmentResponse = typeof CreateSegmentResponseSchema.infer

export const CreateSmsTemplateResponseSchema = type({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateSmsTemplateResponse = typeof CreateSmsTemplateResponseSchema.infer

export const CreateVoiceTemplateResponseSchema = type({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateVoiceTemplateResponse = typeof CreateVoiceTemplateResponseSchema.infer

export const ADMChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the ADM channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the ADM channel was enabled.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the ADM channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the ADM channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the ADM channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the ADM channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the ADM channel was last modified.'),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the ADM channel, this value is ADM.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the ADM channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
)

export type ADMChannelResponse = typeof ADMChannelResponseSchema.infer

export const DeleteAdmChannelResponseSchema = type({ ADMChannelResponse: ADMChannelResponseSchema })

export type DeleteAdmChannelResponse = typeof DeleteAdmChannelResponseSchema.infer

export const APNSChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the APNs channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs channel was enabled.'),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the APNs channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'HasTokenKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the APNs channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the APNs channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the APNs channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs channel was last modified.'),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      ' <p>The type of messaging or notification platform for the channel. For the APNs channel, this value is APNS.</p>',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the APNs channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the APNs (Apple Push Notification service) channel for an application.',
)

export type APNSChannelResponse = typeof APNSChannelResponseSchema.infer

export const DeleteApnsChannelResponseSchema = type({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type DeleteApnsChannelResponse = typeof DeleteApnsChannelResponseSchema.infer

export const APNSSandboxChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the APNs sandbox channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs sandbox channel was enabled.'),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs sandbox channel is enabled for the application.',
    ),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'HasTokenKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the APNs sandbox channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the APNs sandbox channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the APNs sandbox channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs sandbox channel was last modified.'),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the APNs sandbox channel, this value is APNS_SANDBOX.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the APNs sandbox channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
)

export type APNSSandboxChannelResponse = typeof APNSSandboxChannelResponseSchema.infer

export const DeleteApnsSandboxChannelResponseSchema = type({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type DeleteApnsSandboxChannelResponse = typeof DeleteApnsSandboxChannelResponseSchema.infer

export const APNSVoipChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the APNs VoIP channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs VoIP channel was enabled.'),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs VoIP channel is enabled for the application.',
    ),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'HasTokenKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs VoIP channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the APNs VoIP channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the APNs VoIP channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the APNs VoIP channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs VoIP channel was last modified.'),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the APNs VoIP channel, this value is APNS_VOIP.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the APNs VoIP channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
)

export type APNSVoipChannelResponse = typeof APNSVoipChannelResponseSchema.infer

export const DeleteApnsVoipChannelResponseSchema = type({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type DeleteApnsVoipChannelResponse = typeof DeleteApnsVoipChannelResponseSchema.infer

export const APNSVoipSandboxChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the APNs VoIP sandbox channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the APNs VoIP sandbox channel was enabled.'),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
    ),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'HasTokenKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs VoIP sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the APNs VoIP sandbox channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the APNs VoIP sandbox channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the APNs VoIP sandbox channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time when the APNs VoIP sandbox channel was last modified.',
    ),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the APNs VoIP sandbox channel, this value is APNS_VOIP_SANDBOX.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the APNs VoIP sandbox channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
)

export type APNSVoipSandboxChannelResponse = typeof APNSVoipSandboxChannelResponseSchema.infer

export const DeleteApnsVoipSandboxChannelResponseSchema = type({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type DeleteApnsVoipSandboxChannelResponse =
  typeof DeleteApnsVoipSandboxChannelResponseSchema.infer

export const DeleteAppResponseSchema = type({ ApplicationResponse: ApplicationResponseSchema })

export type DeleteAppResponse = typeof DeleteAppResponseSchema.infer

export const BaiduChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the Baidu channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the Baidu channel was enabled.'),
  ),
  Credential: type(StringSchema).and(
    type('unknown').describe(
      'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the Baidu channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the Baidu channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the Baidu channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the Baidu channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the Baidu channel was last modified.'),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the Baidu channel, this value is BAIDU.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the Baidu channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
)

export type BaiduChannelResponse = typeof BaiduChannelResponseSchema.infer

export const DeleteBaiduChannelResponseSchema = type({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type DeleteBaiduChannelResponse = typeof DeleteBaiduChannelResponseSchema.infer

export const DeleteCampaignResponseSchema = type({ CampaignResponse: CampaignResponseSchema })

export type DeleteCampaignResponse = typeof DeleteCampaignResponseSchema.infer

export const EmailChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the email channel applies to.',
    ),
  ),
  'ConfigurationSet?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that\'s applied to messages that are sent through the channel.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the email channel was enabled.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the email channel is enabled for the application.'),
  ),
  'FromAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The verified email address that email is sent from when you send email through the channel.',
    ),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the email channel. This property is retained only for backward compatibility.',
    ),
  ),
  'Identity?': type(StringSchema).and(
    type('unknown').describe(
      " <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that's used when you send email through the channel.</p>",
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the email channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the email channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the email channel was last modified.',
    ),
  ),
  'MessagesPerSecond?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of emails that can be sent through the channel each second.',
    ),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the email channel, this value is EMAIL.',
    ),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      ' <p>The ARN of the AWS Identity and Access Management (IAM) role that Amazon Pinpoint uses to submit email-related event data for the channel.</p>',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the email channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the email channel for an application.',
)

export type EmailChannelResponse = typeof EmailChannelResponseSchema.infer

export const DeleteEmailChannelResponseSchema = type({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type DeleteEmailChannelResponse = typeof DeleteEmailChannelResponseSchema.infer

export const MessageBodySchema = type({
  'Message?': type(StringSchema).and(
    type('unknown').describe("The message that's returned from the API."),
  ),
  'RequestID?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the request or response.'),
  ),
}).describe('Provides information about an API request or response.')

export type MessageBody = typeof MessageBodySchema.infer

export const DeleteEmailTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type DeleteEmailTemplateResponse = typeof DeleteEmailTemplateResponseSchema.infer

export const MapOfListOfStringSchema = type({ '[string]': ListOfStringSchema })

export type MapOfListOfString = typeof MapOfListOfStringSchema.infer

export const ChannelTypeSchema = type(
  "'PUSH' | 'GCM' | 'APNS' | 'APNS_SANDBOX' | 'APNS_VOIP' | 'APNS_VOIP_SANDBOX' | 'ADM' | 'SMS' | 'VOICE' | 'EMAIL' | 'BAIDU' | 'CUSTOM' | 'IN_APP'",
)

export type ChannelType = typeof ChannelTypeSchema.infer

export const EndpointDemographicSchema = type({
  'AppVersion?': type(StringSchema).and(
    type('unknown').describe("The version of the app that's associated with the endpoint."),
  ),
  'Locale?': type(StringSchema).and(
    type('unknown').describe(
      'The locale of the endpoint, in the following format: the ISO 639-1 alpha-2 code, followed by an underscore (_), followed by an ISO 3166-1 alpha-2 value.',
    ),
  ),
  'Make?': type(StringSchema).and(
    type('unknown').describe('The manufacturer of the endpoint device, such as apple or samsung.'),
  ),
  'Model?': type(StringSchema).and(
    type('unknown').describe(
      'The model name or number of the endpoint device, such as iPhone or SM-G900F.',
    ),
  ),
  'ModelVersion?': type(StringSchema).and(
    type('unknown').describe('The model version of the endpoint device.'),
  ),
  'Platform?': type(StringSchema).and(
    type('unknown').describe('The platform of the endpoint device, such as ios.'),
  ),
  'PlatformVersion?': type(StringSchema).and(
    type('unknown').describe('The platform version of the endpoint device.'),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe(
      'The time zone of the endpoint, specified as a tz database name value, such as America/Los_Angeles.',
    ),
  ),
}).describe(
  'Specifies demographic information about an endpoint, such as the applicable time zone and platform.',
)

export type EndpointDemographic = typeof EndpointDemographicSchema.infer

export const EndpointLocationSchema = type({
  'City?': type(StringSchema).and(
    type('unknown').describe('The name of the city where the endpoint is located.'),
  ),
  'Country?': type(StringSchema).and(
    type('unknown').describe(
      'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the endpoint is located. For example, US for the United States.',
    ),
  ),
  'Latitude?': type(DoubleSchema).and(
    type('unknown').describe(
      'The latitude coordinate of the endpoint location, rounded to one decimal place.',
    ),
  ),
  'Longitude?': type(DoubleSchema).and(
    type('unknown').describe(
      'The longitude coordinate of the endpoint location, rounded to one decimal place.',
    ),
  ),
  'PostalCode?': type(StringSchema).and(
    type('unknown').describe('The postal or ZIP code for the area where the endpoint is located.'),
  ),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the region where the endpoint is located. For locations in the United States, this value is the name of a state.',
    ),
  ),
}).describe('Specifies geographic information about an endpoint.')

export type EndpointLocation = typeof EndpointLocationSchema.infer

export const MapOfDoubleSchema = type({ '[string]': DoubleSchema })

export type MapOfDouble = typeof MapOfDoubleSchema.infer

export const EndpointUserSchema = type({
  'UserAttributes?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      '<p>One or more custom attributes that describe the user by associating a name with an array of values. For example, the value of an attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
    ),
  ),
  'UserId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the user.'),
  ),
}).describe(
  "Specifies data for one or more attributes that describe the user who's associated with an endpoint.",
)

export type EndpointUser = typeof EndpointUserSchema.infer

export const EndpointResponseSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe(
      'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For example, the address for a push-notification channel is typically the token provided by a push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. The address for the SMS channel is a phone number in E.164 format, such as +12065550100. The address for the email channel is an email address.',
    ),
  ),
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the application that's associated with the endpoint.",
    ),
  ),
  'Attributes?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments.',
    ),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      "The channel that's used when sending messages or push notifications to the endpoint.",
    ),
  ),
  'CohortId?': type(StringSchema).and(
    type('unknown').describe(
      'A number from 0-99 that represents the cohort that the endpoint is assigned to. Endpoints are grouped into cohorts randomly, and each cohort contains approximately 1 percent of the endpoints for an application. Amazon Pinpoint assigns cohorts to the holdout or treatment allocations for campaigns.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the endpoint was created.',
    ),
  ),
  'Demographic?': type(EndpointDemographicSchema).and(
    type('unknown').describe(
      'The demographic information for the endpoint, such as the time zone and platform.',
    ),
  ),
  'EffectiveDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the endpoint was last updated.',
    ),
  ),
  'EndpointStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies whether messages or push notifications are sent to the endpoint. Possible values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier that you assigned to the endpoint. The identifier should be a globally unique identifier (GUID) to ensure that it doesn't conflict with other endpoint identifiers that are associated with the application.",
    ),
  ),
  'Location?': type(EndpointLocationSchema).and(
    type('unknown').describe('The geographic information for the endpoint.'),
  ),
  'Metrics?': type(MapOfDoubleSchema).and(
    type('unknown').describe(
      'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
    ),
  ),
  'OptOut?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the most recent request to update the endpoint.',
    ),
  ),
  'User?': type(EndpointUserSchema).and(
    type('unknown').describe(
      "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
    ),
  ),
}).describe('Provides information about the channel type and other settings for an endpoint.')

export type EndpointResponse = typeof EndpointResponseSchema.infer

export const DeleteEndpointResponseSchema = type({ EndpointResponse: EndpointResponseSchema })

export type DeleteEndpointResponse = typeof DeleteEndpointResponseSchema.infer

export const EventStreamSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application to publish event data for.',
    ),
  ),
  DestinationStreamArn: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
    ),
  ),
  'ExternalId?': type(StringSchema).and(
    type('unknown').describe(
      "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when publishing event data, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
    ),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the event stream was last modified.',
    ),
  ),
  'LastUpdatedBy?': type(StringSchema).and(
    type('unknown').describe('The IAM user who last modified the event stream.'),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
    ),
  ),
}).describe(
  'Specifies settings for publishing event data to an Amazon Kinesis data stream or an Amazon Kinesis Data Firehose delivery stream.',
)

export type EventStream = typeof EventStreamSchema.infer

export const DeleteEventStreamResponseSchema = type({ EventStream: EventStreamSchema })

export type DeleteEventStreamResponse = typeof DeleteEventStreamResponseSchema.infer

export const GCMChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the GCM channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the GCM channel was enabled.'),
  ),
  Credential: type(StringSchema).and(
    type('unknown').describe(
      'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the GCM channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the GCM channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the GCM channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the GCM channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date and time when the GCM channel was last modified.'),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the GCM channel, this value is GCM.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the GCM channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the GCM channel for an application. The GCM channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
)

export type GCMChannelResponse = typeof GCMChannelResponseSchema.infer

export const DeleteGcmChannelResponseSchema = type({ GCMChannelResponse: GCMChannelResponseSchema })

export type DeleteGcmChannelResponse = typeof DeleteGcmChannelResponseSchema.infer

export const DeleteInAppTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type DeleteInAppTemplateResponse = typeof DeleteInAppTemplateResponseSchema.infer

export const DeleteJourneyResponseSchema = type({ JourneyResponse: JourneyResponseSchema })

export type DeleteJourneyResponse = typeof DeleteJourneyResponseSchema.infer

export const DeletePushTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type DeletePushTemplateResponse = typeof DeletePushTemplateResponseSchema.infer

export const DeleteRecommenderConfigurationResponseSchema = type({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type DeleteRecommenderConfigurationResponse =
  typeof DeleteRecommenderConfigurationResponseSchema.infer

export const DeleteSegmentResponseSchema = type({ SegmentResponse: SegmentResponseSchema })

export type DeleteSegmentResponse = typeof DeleteSegmentResponseSchema.infer

export const SMSChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the SMS channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the SMS channel was enabled.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the SMS channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the SMS channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the SMS channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the SMS channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the SMS channel was last modified.',
    ),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the SMS channel, this value is SMS.',
    ),
  ),
  'PromotionalMessagesPerSecond?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of promotional messages that you can send through the SMS channel each second.',
    ),
  ),
  'SenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The identity that displays on recipients' devices when they receive messages from the SMS channel.",
    ),
  ),
  'ShortCode?': type(StringSchema).and(
    type('unknown').describe(
      'The registered short code to use when you send messages through the SMS channel.',
    ),
  ),
  'TransactionalMessagesPerSecond?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of transactional messages that you can send through the SMS channel each second.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the SMS channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the SMS channel for an application.',
)

export type SMSChannelResponse = typeof SMSChannelResponseSchema.infer

export const DeleteSmsChannelResponseSchema = type({ SMSChannelResponse: SMSChannelResponseSchema })

export type DeleteSmsChannelResponse = typeof DeleteSmsChannelResponseSchema.infer

export const DeleteSmsTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type DeleteSmsTemplateResponse = typeof DeleteSmsTemplateResponseSchema.infer

export const ListOfEndpointResponseSchema = type(EndpointResponseSchema).array()

export type ListOfEndpointResponse = typeof ListOfEndpointResponseSchema.infer

export const EndpointsResponseSchema = type({
  Item: type(ListOfEndpointResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each endpoint that's associated with the user ID.",
    ),
  ),
}).describe('Provides information about all the endpoints that are associated with a user ID.')

export type EndpointsResponse = typeof EndpointsResponseSchema.infer

export const DeleteUserEndpointsResponseSchema = type({
  EndpointsResponse: EndpointsResponseSchema,
})

export type DeleteUserEndpointsResponse = typeof DeleteUserEndpointsResponseSchema.infer

export const VoiceChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the voice channel applies to.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the voice channel was enabled.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the voice channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the voice channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the voice channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the voice channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the voice channel was last modified.',
    ),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The type of messaging or notification platform for the channel. For the voice channel, this value is VOICE.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the voice channel.'),
  ),
}).describe(
  'Provides information about the status and settings of the voice channel for an application.',
)

export type VoiceChannelResponse = typeof VoiceChannelResponseSchema.infer

export const DeleteVoiceChannelResponseSchema = type({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type DeleteVoiceChannelResponse = typeof DeleteVoiceChannelResponseSchema.infer

export const DeleteVoiceTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type DeleteVoiceTemplateResponse = typeof DeleteVoiceTemplateResponseSchema.infer

export const GetAdmChannelResponseSchema = type({ ADMChannelResponse: ADMChannelResponseSchema })

export type GetAdmChannelResponse = typeof GetAdmChannelResponseSchema.infer

export const GetApnsChannelResponseSchema = type({ APNSChannelResponse: APNSChannelResponseSchema })

export type GetApnsChannelResponse = typeof GetApnsChannelResponseSchema.infer

export const GetApnsSandboxChannelResponseSchema = type({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type GetApnsSandboxChannelResponse = typeof GetApnsSandboxChannelResponseSchema.infer

export const GetApnsVoipChannelResponseSchema = type({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type GetApnsVoipChannelResponse = typeof GetApnsVoipChannelResponseSchema.infer

export const GetApnsVoipSandboxChannelResponseSchema = type({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type GetApnsVoipSandboxChannelResponse = typeof GetApnsVoipSandboxChannelResponseSchema.infer

export const GetAppResponseSchema = type({ ApplicationResponse: ApplicationResponseSchema })

export type GetAppResponse = typeof GetAppResponseSchema.infer

export const ResultRowValueSchema = type({
  Key: type(StringSchema).and(
    type('unknown').describe(
      'The friendly name of the metric whose value is specified by the Value property.',
    ),
  ),
  Type: type(StringSchema).and(
    type('unknown').describe('The data type of the value specified by the Value property.'),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'In a Values object, the value for the metric that the query retrieved data for. In a GroupedBys object, the value for the field that was used to group data in a result set that contains multiple results (Values objects).',
    ),
  ),
}).describe(
  'Provides a single value and metadata about that value as part of an array of query results for a standard metric that applies to an application, campaign, or journey.',
)

export type ResultRowValue = typeof ResultRowValueSchema.infer

export const ListOfResultRowValueSchema = type(ResultRowValueSchema).array()

export type ListOfResultRowValue = typeof ListOfResultRowValueSchema.infer

export const ResultRowSchema = type({
  GroupedBys: type(ListOfResultRowValueSchema).and(
    type('unknown').describe(
      'An array of objects that defines the field and field values that were used to group data in a result set that contains multiple results. This value is null if the data in a result set isn’t grouped.',
    ),
  ),
  Values: type(ListOfResultRowValueSchema).and(
    type('unknown').describe(
      'An array of objects that provides pre-aggregated values for a standard metric that applies to an application, campaign, or journey.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
)

export type ResultRow = typeof ResultRowSchema.infer

export const ListOfResultRowSchema = type(ResultRowSchema).array()

export type ListOfResultRow = typeof ListOfResultRowSchema.infer

export const BaseKpiResultSchema = type({
  Rows: type(ListOfResultRowSchema).and(
    type('unknown').describe(
      'An array of objects that provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
)

export type BaseKpiResult = typeof BaseKpiResultSchema.infer

export const ApplicationDateRangeKpiResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the metric applies to.',
    ),
  ),
  EndTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
    ),
  ),
  KpiName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
    ),
  ),
  KpiResult: type(BaseKpiResultSchema).and(
    type('unknown').describe(
      'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Application Metrics resource because the resource returns all results in a single page.',
    ),
  ),
  StartTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard metric that applies to an application, and provides information about that query.',
)

export type ApplicationDateRangeKpiResponse = typeof ApplicationDateRangeKpiResponseSchema.infer

export const GetApplicationDateRangeKpiResponseSchema = type({
  ApplicationDateRangeKpiResponse: ApplicationDateRangeKpiResponseSchema,
})

export type GetApplicationDateRangeKpiResponse =
  typeof GetApplicationDateRangeKpiResponseSchema.infer

export const ApplicationSettingsResourceSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
    ),
  ),
  'CampaignHook?': type(CampaignHookSchema).and(
    type('unknown').describe(
      'The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.',
    ),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      "The date and time, in ISO 8601 format, when the application's settings were last modified.",
    ),
  ),
  'Limits?': type(CampaignLimitsSchema).and(
    type('unknown').describe('The default sending limits for campaigns in the application.'),
  ),
  'QuietTime?': type(QuietTimeSchema).and(
    type('unknown').describe(
      "<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren't sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p>",
    ),
  ),
}).describe(
  'Provides information about an application, including the default settings for an application.',
)

export type ApplicationSettingsResource = typeof ApplicationSettingsResourceSchema.infer

export const GetApplicationSettingsResponseSchema = type({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export type GetApplicationSettingsResponse = typeof GetApplicationSettingsResponseSchema.infer

export const ListOfApplicationResponseSchema = type(ApplicationResponseSchema).array()

export type ListOfApplicationResponse = typeof ListOfApplicationResponseSchema.infer

export const ApplicationsResponseSchema = type({
  'Item?': type(ListOfApplicationResponseSchema).and(
    type('unknown').describe('An array of responses, one for each application that was returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe('Provides information about all of your applications.')

export type ApplicationsResponse = typeof ApplicationsResponseSchema.infer

export const GetAppsResponseSchema = type({ ApplicationsResponse: ApplicationsResponseSchema })

export type GetAppsResponse = typeof GetAppsResponseSchema.infer

export const GetBaiduChannelResponseSchema = type({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type GetBaiduChannelResponse = typeof GetBaiduChannelResponseSchema.infer

export const GetCampaignResponseSchema = type({ CampaignResponse: CampaignResponseSchema })

export type GetCampaignResponse = typeof GetCampaignResponseSchema.infer

export const ActivityResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the campaign applies to.',
    ),
  ),
  CampaignId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the campaign that the activity applies to.',
    ),
  ),
  'End?': type(StringSchema).and(
    type('unknown').describe(
      'The actual time, in ISO 8601 format, when the activity was marked CANCELLED or COMPLETED.',
    ),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the activity.')),
  'Result?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies whether the activity succeeded. Possible values are SUCCESS and FAIL.',
    ),
  ),
  'ScheduledStart?': type(StringSchema).and(
    type('unknown').describe('The scheduled start time, in ISO 8601 format, for the activity.'),
  ),
  'Start?': type(StringSchema).and(
    type('unknown').describe('The actual start time, in ISO 8601 format, of the activity.'),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe(
      'The current status of the activity. Possible values are: PENDING, INITIALIZING, RUNNING, PAUSED, CANCELLED, and COMPLETED.',
    ),
  ),
  'SuccessfulEndpointCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of endpoints that the campaign successfully delivered messages to.',
    ),
  ),
  'TimezonesCompletedCount?': type(IntegerSchema).and(
    type('unknown').describe('The total number of time zones that were completed.'),
  ),
  'TimezonesTotalCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of unique time zones that are in the segment for the campaign.',
    ),
  ),
  'TotalEndpointCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of endpoints that the campaign attempted to deliver messages to.',
    ),
  ),
  'TreatmentId?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the campaign treatment that the activity applies to. A treatment is a variation of a campaign that's used for A/B testing of a campaign.",
    ),
  ),
}).describe('Provides information about an activity that was performed by a campaign.')

export type ActivityResponse = typeof ActivityResponseSchema.infer

export const ListOfActivityResponseSchema = type(ActivityResponseSchema).array()

export type ListOfActivityResponse = typeof ListOfActivityResponseSchema.infer

export const ActivitiesResponseSchema = type({
  Item: type(ListOfActivityResponseSchema).and(
    type('unknown').describe(
      'An array of responses, one for each activity that was performed by the campaign.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe('Provides information about the activities that were performed by a campaign.')

export type ActivitiesResponse = typeof ActivitiesResponseSchema.infer

export const GetCampaignActivitiesResponseSchema = type({
  ActivitiesResponse: ActivitiesResponseSchema,
})

export type GetCampaignActivitiesResponse = typeof GetCampaignActivitiesResponseSchema.infer

export const CampaignDateRangeKpiResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the metric applies to.',
    ),
  ),
  CampaignId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the campaign that the metric applies to.'),
  ),
  EndTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
    ),
  ),
  KpiName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
    ),
  ),
  KpiResult: type(BaseKpiResultSchema).and(
    type('unknown').describe(
      'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Campaign Metrics resource because the resource returns all results in a single page.',
    ),
  ),
  StartTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard metric that applies to a campaign, and provides information about that query.',
)

export type CampaignDateRangeKpiResponse = typeof CampaignDateRangeKpiResponseSchema.infer

export const GetCampaignDateRangeKpiResponseSchema = type({
  CampaignDateRangeKpiResponse: CampaignDateRangeKpiResponseSchema,
})

export type GetCampaignDateRangeKpiResponse = typeof GetCampaignDateRangeKpiResponseSchema.infer

export const GetCampaignVersionResponseSchema = type({ CampaignResponse: CampaignResponseSchema })

export type GetCampaignVersionResponse = typeof GetCampaignVersionResponseSchema.infer

export const ListOfCampaignResponseSchema = type(CampaignResponseSchema).array()

export type ListOfCampaignResponse = typeof ListOfCampaignResponseSchema.infer

export const CampaignsResponseSchema = type({
  Item: type(ListOfCampaignResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each campaign that's associated with the application.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe(
  'Provides information about the configuration and other settings for all the campaigns that are associated with an application.',
)

export type CampaignsResponse = typeof CampaignsResponseSchema.infer

export const GetCampaignVersionsResponseSchema = type({
  CampaignsResponse: CampaignsResponseSchema,
})

export type GetCampaignVersionsResponse = typeof GetCampaignVersionsResponseSchema.infer

export const GetCampaignsResponseSchema = type({ CampaignsResponse: CampaignsResponseSchema })

export type GetCampaignsResponse = typeof GetCampaignsResponseSchema.infer

export const ChannelResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the application.'),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the channel was enabled.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the channel is enabled for the application.'),
  ),
  'HasCredential?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Not used) This property is retained only for backward compatibility.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) An identifier for the channel. This property is retained only for backward compatibility.',
    ),
  ),
  'IsArchived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the channel is archived.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user who last modified the channel.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the channel was last modified.',
    ),
  ),
  'Version?': type(IntegerSchema).and(
    type('unknown').describe('The current version of the channel.'),
  ),
}).describe(
  'Provides information about the general settings and status of a channel for an application.',
)

export type ChannelResponse = typeof ChannelResponseSchema.infer

export const MapOfChannelResponseSchema = type({ '[string]': ChannelResponseSchema })

export type MapOfChannelResponse = typeof MapOfChannelResponseSchema.infer

export const ChannelsResponseSchema = type({
  Channels: type(MapOfChannelResponseSchema).and(
    type('unknown').describe(
      'A map that contains a multipart response for each channel. For each item in this object, the ChannelType is the key and the Channel is the value.',
    ),
  ),
}).describe(
  "Provides information about the general settings and status of all channels for an application, including channels that aren't enabled for the application.",
)

export type ChannelsResponse = typeof ChannelsResponseSchema.infer

export const GetChannelsResponseSchema = type({ ChannelsResponse: ChannelsResponseSchema })

export type GetChannelsResponse = typeof GetChannelsResponseSchema.infer

export const GetEmailChannelResponseSchema = type({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type GetEmailChannelResponse = typeof GetEmailChannelResponseSchema.infer

export const TemplateTypeSchema = type("'EMAIL' | 'SMS' | 'VOICE' | 'PUSH' | 'INAPP'")

export type TemplateType = typeof TemplateTypeSchema.infer

export const EmailTemplateResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the message template.'),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was created.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
    ),
  ),
  'HtmlPart?': type(StringSchema).and(
    type('unknown').describe(
      "The message body, in HTML format, that's used in email messages that are based on the message template.",
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was last modified.',
    ),
  ),
  'RecommenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the recommender model that's used by the message template.",
    ),
  ),
  'Subject?': type(StringSchema).and(
    type('unknown').describe(
      "The subject line, or title, that's used in email messages that are based on the message template.",
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the message template.'),
  ),
  TemplateName: type(StringSchema).and(
    type('unknown').describe('The name of the message template.'),
  ),
  TemplateType: type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type of channel that the message template is designed for. For an email template, this value is EMAIL.',
    ),
  ),
  'TextPart?': type(StringSchema).and(
    type('unknown').describe(
      "The message body, in plain text format, that's used in email messages that are based on the message template.",
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
    ),
  ),
}).describe(
  'Provides information about the content and settings for a message template that can be used in messages that are sent through the email channel.',
)

export type EmailTemplateResponse = typeof EmailTemplateResponseSchema.infer

export const GetEmailTemplateResponseSchema = type({
  EmailTemplateResponse: EmailTemplateResponseSchema,
})

export type GetEmailTemplateResponse = typeof GetEmailTemplateResponseSchema.infer

export const GetEndpointResponseSchema = type({ EndpointResponse: EndpointResponseSchema })

export type GetEndpointResponse = typeof GetEndpointResponseSchema.infer

export const GetEventStreamResponseSchema = type({ EventStream: EventStreamSchema })

export type GetEventStreamResponse = typeof GetEventStreamResponseSchema.infer

export const GetExportJobResponseSchema = type({ ExportJobResponse: ExportJobResponseSchema })

export type GetExportJobResponse = typeof GetExportJobResponseSchema.infer

export const ListOfExportJobResponseSchema = type(ExportJobResponseSchema).array()

export type ListOfExportJobResponse = typeof ListOfExportJobResponseSchema.infer

export const ExportJobsResponseSchema = type({
  Item: type(ListOfExportJobResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each export job that's associated with the application (Export Jobs resource) or segment (Segment Export Jobs resource).",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe(
  'Provides information about all the export jobs that are associated with an application or segment. An export job is a job that exports endpoint definitions to a file.',
)

export type ExportJobsResponse = typeof ExportJobsResponseSchema.infer

export const GetExportJobsResponseSchema = type({ ExportJobsResponse: ExportJobsResponseSchema })

export type GetExportJobsResponse = typeof GetExportJobsResponseSchema.infer

export const GetGcmChannelResponseSchema = type({ GCMChannelResponse: GCMChannelResponseSchema })

export type GetGcmChannelResponse = typeof GetGcmChannelResponseSchema.infer

export const GetImportJobResponseSchema = type({ ImportJobResponse: ImportJobResponseSchema })

export type GetImportJobResponse = typeof GetImportJobResponseSchema.infer

export const ListOfImportJobResponseSchema = type(ImportJobResponseSchema).array()

export type ListOfImportJobResponse = typeof ListOfImportJobResponseSchema.infer

export const ImportJobsResponseSchema = type({
  Item: type(ListOfImportJobResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each import job that's associated with the application (Import Jobs resource) or segment (Segment Import Jobs resource).",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe(
  'Provides information about the status and settings of all the import jobs that are associated with an application or segment. An import job is a job that imports endpoint definitions from one or more files.',
)

export type ImportJobsResponse = typeof ImportJobsResponseSchema.infer

export const GetImportJobsResponseSchema = type({ ImportJobsResponse: ImportJobsResponseSchema })

export type GetImportJobsResponse = typeof GetImportJobsResponseSchema.infer

export const InAppMessageSchema = type({
  'Content?': type(ListOfInAppMessageContentSchema).and(
    type('unknown').describe('In-app message content.'),
  ),
  'CustomConfig?': type(MapOfStringSchema).and(
    type('unknown').describe('Custom config to be sent to SDK.'),
  ),
  'Layout?': type(LayoutSchema).and(type('unknown').describe('The layout of the message.')),
}).describe('Provides all fields required for building an in-app message.')

export type InAppMessage = typeof InAppMessageSchema.infer

export const InAppCampaignScheduleSchema = type({
  'EndDate?': type(StringSchema).and(
    type('unknown').describe(
      'The scheduled time after which the in-app message should not be shown. Timestamp is in ISO 8601 format.',
    ),
  ),
  'EventFilter?': type(CampaignEventFilterSchema).and(
    type('unknown').describe(
      'The event filter the SDK has to use to show the in-app message in the application.',
    ),
  ),
  'QuietTime?': type(QuietTimeSchema).and(
    type('unknown').describe(
      'Time during which the in-app message should not be shown to the user.',
    ),
  ),
}).describe('Schedule of the campaign.')

export type InAppCampaignSchedule = typeof InAppCampaignScheduleSchema.infer

export const InAppMessageCampaignSchema = type({
  'CampaignId?': type(StringSchema).and(
    type('unknown').describe('Campaign id of the corresponding campaign.'),
  ),
  'DailyCap?': type(IntegerSchema).and(
    type('unknown').describe(
      'Daily cap which controls the number of times any in-app messages can be shown to the endpoint during a day.',
    ),
  ),
  'InAppMessage?': type(InAppMessageSchema).and(
    type('unknown').describe(
      'In-app message content with all fields required for rendering an in-app message.',
    ),
  ),
  'Priority?': type(IntegerSchema).and(type('unknown').describe('Priority of the in-app message.')),
  'Schedule?': type(InAppCampaignScheduleSchema).and(
    type('unknown').describe('Schedule of the campaign.'),
  ),
  'SessionCap?': type(IntegerSchema).and(
    type('unknown').describe(
      'Session cap which controls the number of times an in-app message can be shown to the endpoint during an application session.',
    ),
  ),
  'TotalCap?': type(IntegerSchema).and(
    type('unknown').describe(
      'Total cap which controls the number of times an in-app message can be shown to the endpoint.',
    ),
  ),
  'TreatmentId?': type(StringSchema).and(type('unknown').describe('Treatment id of the campaign.')),
}).describe('Targeted in-app message campaign.')

export type InAppMessageCampaign = typeof InAppMessageCampaignSchema.infer

export const ListOfInAppMessageCampaignSchema = type(InAppMessageCampaignSchema).array()

export type ListOfInAppMessageCampaign = typeof ListOfInAppMessageCampaignSchema.infer

export const InAppMessagesResponseSchema = type({
  'InAppMessageCampaigns?': type(ListOfInAppMessageCampaignSchema).and(
    type('unknown').describe('List of targeted in-app message campaigns.'),
  ),
}).describe('Get in-app messages response object.')

export type InAppMessagesResponse = typeof InAppMessagesResponseSchema.infer

export const GetInAppMessagesResponseSchema = type({
  InAppMessagesResponse: InAppMessagesResponseSchema,
})

export type GetInAppMessagesResponse = typeof GetInAppMessagesResponseSchema.infer

export const InAppTemplateResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The resource arn of the template.')),
  'Content?': type(ListOfInAppMessageContentSchema).and(
    type('unknown').describe(
      'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
    ),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe('The creation date of the template.'),
  ),
  'CustomConfig?': type(MapOfStringSchema).and(
    type('unknown').describe('Custom config to be sent to client.'),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe('The last modified date of the template.'),
  ),
  'Layout?': type(LayoutSchema).and(type('unknown').describe('The layout of the message.')),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the template.'),
  ),
  TemplateName: type(StringSchema).and(type('unknown').describe('The name of the template.')),
  TemplateType: type(TemplateTypeSchema).and(type('unknown').describe('The type of the template.')),
  'Version?': type(StringSchema).and(type('unknown').describe('The version id of the template.')),
}).describe('In-App Template Response.')

export type InAppTemplateResponse = typeof InAppTemplateResponseSchema.infer

export const GetInAppTemplateResponseSchema = type({
  InAppTemplateResponse: InAppTemplateResponseSchema,
})

export type GetInAppTemplateResponse = typeof GetInAppTemplateResponseSchema.infer

export const GetJourneyResponseSchema = type({ JourneyResponse: JourneyResponseSchema })

export type GetJourneyResponse = typeof GetJourneyResponseSchema.infer

export const JourneyDateRangeKpiResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the metric applies to.',
    ),
  ),
  EndTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
    ),
  ),
  JourneyId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the journey that the metric applies to.'),
  ),
  KpiName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
    ),
  ),
  KpiResult: type(BaseKpiResultSchema).and(
    type('unknown').describe(
      'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Journey Engagement Metrics resource because the resource returns all results in a single page.',
    ),
  ),
  StartTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard engagement metric that applies to a journey, and provides information about that query.',
)

export type JourneyDateRangeKpiResponse = typeof JourneyDateRangeKpiResponseSchema.infer

export const GetJourneyDateRangeKpiResponseSchema = type({
  JourneyDateRangeKpiResponse: JourneyDateRangeKpiResponseSchema,
})

export type GetJourneyDateRangeKpiResponse = typeof GetJourneyDateRangeKpiResponseSchema.infer

export const JourneyExecutionActivityMetricsResponseSchema = type({
  ActivityType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of activity that the metric applies to. Possible values are:</p> <ul><li><p>CONDITIONAL_SPLIT - For a yes/no split activity, which is an activity that sends participants down one of two paths in a journey.</p></li> <li><p>HOLDOUT - For a holdout activity, which is an activity that stops a journey for a specified percentage of participants.</p></li> <li><p>MESSAGE - For an email activity, which is an activity that sends an email message to participants.</p></li> <li><p>MULTI_CONDITIONAL_SPLIT - For a multivariate split activity, which is an activity that sends participants down one of as many as five paths in a journey.</p></li> <li><p>RANDOM_SPLIT - For a random split activity, which is an activity that sends specified percentages of participants down one of as many as five paths in a journey.</p></li> <li><p>WAIT - For a wait activity, which is an activity that waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.</p></li></ul>',
    ),
  ),
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the metric applies to.',
    ),
  ),
  JourneyActivityId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the activity that the metric applies to.'),
  ),
  JourneyId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the journey that the metric applies to.'),
  ),
  LastEvaluatedTime: type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the execution status of the activity and updated the data for the metric.',
    ),
  ),
  Metrics: type(MapOfStringSchema).and(
    type('unknown').describe(
      'A JSON object that contains the results of the query. The results vary depending on the type of activity (ActivityType). For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey activity, and provides information about that query.',
)

export type JourneyExecutionActivityMetricsResponse =
  typeof JourneyExecutionActivityMetricsResponseSchema.infer

export const GetJourneyExecutionActivityMetricsResponseSchema = type({
  JourneyExecutionActivityMetricsResponse: JourneyExecutionActivityMetricsResponseSchema,
})

export type GetJourneyExecutionActivityMetricsResponse =
  typeof GetJourneyExecutionActivityMetricsResponseSchema.infer

export const JourneyExecutionMetricsResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that the metric applies to.',
    ),
  ),
  JourneyId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the journey that the metric applies to.'),
  ),
  LastEvaluatedTime: type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the journey and updated the data for the metric.',
    ),
  ),
  Metrics: type(MapOfStringSchema).and(
    type('unknown').describe(
      'A JSON object that contains the results of the query. For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com//pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
    ),
  ),
}).describe(
  'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey, and provides information about that query.',
)

export type JourneyExecutionMetricsResponse = typeof JourneyExecutionMetricsResponseSchema.infer

export const GetJourneyExecutionMetricsResponseSchema = type({
  JourneyExecutionMetricsResponse: JourneyExecutionMetricsResponseSchema,
})

export type GetJourneyExecutionMetricsResponse =
  typeof GetJourneyExecutionMetricsResponseSchema.infer

export const PushNotificationTemplateResponseSchema = type({
  'ADM?': type(AndroidPushNotificationTemplateSchema).and(
    type('unknown').describe(
      "The message template that's used for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
    ),
  ),
  'APNS?': type(APNSPushNotificationTemplateSchema).and(
    type('unknown').describe(
      "The message template that's used for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
    ),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the message template.'),
  ),
  'Baidu?': type(AndroidPushNotificationTemplateSchema).and(
    type('unknown').describe(
      "The message template that's used for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
    ),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was created.',
    ),
  ),
  'Default?': type(DefaultPushNotificationTemplateSchema).and(
    type('unknown').describe(
      "The default message template that's used for push notification channels.",
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
    ),
  ),
  'GCM?': type(AndroidPushNotificationTemplateSchema).and(
    type('unknown').describe(
      "The message template that's used for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was last modified.',
    ),
  ),
  'RecommenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the recommender model that's used by the message template.",
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the message template.'),
  ),
  TemplateName: type(StringSchema).and(
    type('unknown').describe('The name of the message template.'),
  ),
  TemplateType: type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type of channel that the message template is designed for. For a push notification template, this value is PUSH.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
    ),
  ),
}).describe(
  'Provides information about the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
)

export type PushNotificationTemplateResponse = typeof PushNotificationTemplateResponseSchema.infer

export const GetPushTemplateResponseSchema = type({
  PushNotificationTemplateResponse: PushNotificationTemplateResponseSchema,
})

export type GetPushTemplateResponse = typeof GetPushTemplateResponseSchema.infer

export const GetRecommenderConfigurationResponseSchema = type({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type GetRecommenderConfigurationResponse =
  typeof GetRecommenderConfigurationResponseSchema.infer

export const ListOfRecommenderConfigurationResponseSchema = type(
  RecommenderConfigurationResponseSchema,
).array()

export type ListOfRecommenderConfigurationResponse =
  typeof ListOfRecommenderConfigurationResponseSchema.infer

export const ListRecommenderConfigurationsResponseSchema = type({
  Item: type(ListOfRecommenderConfigurationResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each recommender model configuration that's associated with your Amazon Pinpoint account.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe(
  'Provides information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
)

export type ListRecommenderConfigurationsResponse =
  typeof ListRecommenderConfigurationsResponseSchema.infer

export const GetRecommenderConfigurationsResponseSchema = type({
  ListRecommenderConfigurationsResponse: ListRecommenderConfigurationsResponseSchema,
})

export type GetRecommenderConfigurationsResponse =
  typeof GetRecommenderConfigurationsResponseSchema.infer

export const GetSegmentResponseSchema = type({ SegmentResponse: SegmentResponseSchema })

export type GetSegmentResponse = typeof GetSegmentResponseSchema.infer

export const GetSegmentExportJobsResponseSchema = type({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export type GetSegmentExportJobsResponse = typeof GetSegmentExportJobsResponseSchema.infer

export const GetSegmentImportJobsResponseSchema = type({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export type GetSegmentImportJobsResponse = typeof GetSegmentImportJobsResponseSchema.infer

export const GetSegmentVersionResponseSchema = type({ SegmentResponse: SegmentResponseSchema })

export type GetSegmentVersionResponse = typeof GetSegmentVersionResponseSchema.infer

export const ListOfSegmentResponseSchema = type(SegmentResponseSchema).array()

export type ListOfSegmentResponse = typeof ListOfSegmentResponseSchema.infer

export const SegmentsResponseSchema = type({
  Item: type(ListOfSegmentResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each segment that's associated with the application (Segments resource) or each version of a segment that's associated with the application (Segment Versions resource).",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe('Provides information about all the segments that are associated with an application.')

export type SegmentsResponse = typeof SegmentsResponseSchema.infer

export const GetSegmentVersionsResponseSchema = type({ SegmentsResponse: SegmentsResponseSchema })

export type GetSegmentVersionsResponse = typeof GetSegmentVersionsResponseSchema.infer

export const GetSegmentsResponseSchema = type({ SegmentsResponse: SegmentsResponseSchema })

export type GetSegmentsResponse = typeof GetSegmentsResponseSchema.infer

export const GetSmsChannelResponseSchema = type({ SMSChannelResponse: SMSChannelResponseSchema })

export type GetSmsChannelResponse = typeof GetSmsChannelResponseSchema.infer

export const SMSTemplateResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the message template.'),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      "The message body that's used in text messages that are based on the message template.",
    ),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was created.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was last modified.',
    ),
  ),
  'RecommenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the recommender model that's used by the message template.",
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the message template.'),
  ),
  TemplateName: type(StringSchema).and(
    type('unknown').describe('The name of the message template.'),
  ),
  TemplateType: type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type of channel that the message template is designed for. For an SMS template, this value is SMS.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
    ),
  ),
}).describe(
  'Provides information about the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
)

export type SMSTemplateResponse = typeof SMSTemplateResponseSchema.infer

export const GetSmsTemplateResponseSchema = type({ SMSTemplateResponse: SMSTemplateResponseSchema })

export type GetSmsTemplateResponse = typeof GetSmsTemplateResponseSchema.infer

export const GetUserEndpointsResponseSchema = type({ EndpointsResponse: EndpointsResponseSchema })

export type GetUserEndpointsResponse = typeof GetUserEndpointsResponseSchema.infer

export const GetVoiceChannelResponseSchema = type({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type GetVoiceChannelResponse = typeof GetVoiceChannelResponseSchema.infer

export const VoiceTemplateResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the message template.'),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      "The text of the script that's used in messages that are based on the message template, in plain text format.",
    ),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was created.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
    ),
  ),
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'The code for the language that\'s used when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was last modified.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the message template.'),
  ),
  TemplateName: type(StringSchema).and(
    type('unknown').describe('The name of the message template.'),
  ),
  TemplateType: type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type of channel that the message template is designed for. For a voice template, this value is VOICE.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
    ),
  ),
  'VoiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the voice that\'s used when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
    ),
  ),
}).describe(
  'Provides information about the content and settings for a message template that can be used in messages that are sent through the voice channel.',
)

export type VoiceTemplateResponse = typeof VoiceTemplateResponseSchema.infer

export const GetVoiceTemplateResponseSchema = type({
  VoiceTemplateResponse: VoiceTemplateResponseSchema,
})

export type GetVoiceTemplateResponse = typeof GetVoiceTemplateResponseSchema.infer

export const ListOfJourneyResponseSchema = type(JourneyResponseSchema).array()

export type ListOfJourneyResponse = typeof ListOfJourneyResponseSchema.infer

export const JourneysResponseSchema = type({
  Item: type(ListOfJourneyResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each journey that's associated with the application.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe(
  'Provides information about the status, configuration, and other settings for all the journeys that are associated with an application.',
)

export type JourneysResponse = typeof JourneysResponseSchema.infer

export const ListJourneysResponseSchema = type({ JourneysResponse: JourneysResponseSchema })

export type ListJourneysResponse = typeof ListJourneysResponseSchema.infer

export const TagsModelSchema = type({
  tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
}).describe(
  'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
)

export type TagsModel = typeof TagsModelSchema.infer

export const ListTagsForResourceResponseSchema = type({ TagsModel: TagsModelSchema })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TemplateVersionResponseSchema = type({
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the version of the message template was created.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON object that specifies the default values that are used for message variables in the version of the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the version of the message template was last modified.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The custom description of the version of the message template.'),
  ),
  TemplateName: type(StringSchema).and(
    type('unknown').describe('The name of the message template.'),
  ),
  TemplateType: type(StringSchema).and(
    type('unknown').describe(
      'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the version of the message template. This value is an integer that Amazon Pinpoint automatically increments and assigns to each new version of a template.',
    ),
  ),
}).describe('Provides information about a specific version of a message template.')

export type TemplateVersionResponse = typeof TemplateVersionResponseSchema.infer

export const ListOfTemplateVersionResponseSchema = type(TemplateVersionResponseSchema).array()

export type ListOfTemplateVersionResponse = typeof ListOfTemplateVersionResponseSchema.infer

export const TemplateVersionsResponseSchema = type({
  Item: type(ListOfTemplateVersionResponseSchema).and(
    type('unknown').describe(
      'An array of responses, one for each version of the message template.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      "The message that's returned from the API for the request to retrieve information about all the versions of the message template.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
  'RequestID?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the request to retrieve information about all the versions of the message template.',
    ),
  ),
}).describe('Provides information about all the versions of a specific message template.')

export type TemplateVersionsResponse = typeof TemplateVersionsResponseSchema.infer

export const ListTemplateVersionsResponseSchema = type({
  TemplateVersionsResponse: TemplateVersionsResponseSchema,
})

export type ListTemplateVersionsResponse = typeof ListTemplateVersionsResponseSchema.infer

export const TemplateResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the message template. This value isn't included in a TemplateResponse object. To retrieve the ARN of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the ARN for.",
    ),
  ),
  CreationDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was created.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      "The JSON object that specifies the default values that are used for message variables in the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
    ),
  ),
  LastModifiedDate: type(StringSchema).and(
    type('unknown').describe(
      'The date, in ISO 8601 format, when the message template was last modified.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      "A map of key-value pairs that identifies the tags that are associated with the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe(
      "The custom description of the message template. This value isn't included in a TemplateResponse object. To retrieve the description of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the description for.",
    ),
  ),
  TemplateName: type(StringSchema).and(
    type('unknown').describe('The name of the message template.'),
  ),
  TemplateType: type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier, as an integer, for the active version of the message template.',
    ),
  ),
}).describe(
  "Provides information about a message template that's associated with your Amazon Pinpoint account.",
)

export type TemplateResponse = typeof TemplateResponseSchema.infer

export const ListOfTemplateResponseSchema = type(TemplateResponseSchema).array()

export type ListOfTemplateResponse = typeof ListOfTemplateResponseSchema.infer

export const TemplatesResponseSchema = type({
  Item: type(ListOfTemplateResponseSchema).and(
    type('unknown').describe(
      "An array of responses, one for each message template that's associated with your Amazon Pinpoint account and meets any filter criteria that you specified in the request.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
}).describe(
  'Provides information about all the message templates that are associated with your Amazon Pinpoint account.',
)

export type TemplatesResponse = typeof TemplatesResponseSchema.infer

export const ListTemplatesResponseSchema = type({ TemplatesResponse: TemplatesResponseSchema })

export type ListTemplatesResponse = typeof ListTemplatesResponseSchema.infer

export const NumberValidateResponseSchema = type({
  'Carrier?': type(StringSchema).and(
    type('unknown').describe(
      'The carrier or service provider that the phone number is currently registered with. In some countries and regions, this value may be the carrier or service provider that the phone number was originally registered with.',
    ),
  ),
  'City?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the city where the phone number was originally registered.',
    ),
  ),
  'CleansedPhoneNumberE164?': type(StringSchema).and(
    type('unknown').describe(
      'The cleansed phone number, in E.164 format, for the location where the phone number was originally registered.',
    ),
  ),
  'CleansedPhoneNumberNational?': type(StringSchema).and(
    type('unknown').describe(
      'The cleansed phone number, in the format for the location where the phone number was originally registered.',
    ),
  ),
  'Country?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the country or region where the phone number was originally registered.',
    ),
  ),
  'CountryCodeIso2?': type(StringSchema).and(
    type('unknown').describe(
      'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
    ),
  ),
  'CountryCodeNumeric?': type(StringSchema).and(
    type('unknown').describe(
      'The numeric code for the country or region where the phone number was originally registered.',
    ),
  ),
  'County?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the county where the phone number was originally registered.',
    ),
  ),
  'OriginalCountryCodeIso2?': type(StringSchema).and(
    type('unknown').describe(
      'The two-character code, in ISO 3166-1 alpha-2 format, that was sent in the request body.',
    ),
  ),
  'OriginalPhoneNumber?': type(StringSchema).and(
    type('unknown').describe('The phone number that was sent in the request body.'),
  ),
  'PhoneType?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the phone type. Valid values are: MOBILE, LANDLINE, VOIP,\n                  INVALID, PREPAID, and OTHER.',
    ),
  ),
  'PhoneTypeCode?': type(IntegerSchema).and(
    type('unknown').describe(
      'The phone type, represented by an integer. Valid values are: 0 (mobile), 1 (landline), 2 (VoIP), 3 (invalid), 4 (other), and 5 (prepaid).',
    ),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe(
      'The time zone for the location where the phone number was originally registered.',
    ),
  ),
  'ZipCode?': type(StringSchema).and(
    type('unknown').describe(
      'The postal or ZIP code for the location where the phone number was originally registered.',
    ),
  ),
}).describe('Provides information about a phone number.')

export type NumberValidateResponse = typeof NumberValidateResponseSchema.infer

export const PhoneNumberValidateResponseSchema = type({
  NumberValidateResponse: NumberValidateResponseSchema,
})

export type PhoneNumberValidateResponse = typeof PhoneNumberValidateResponseSchema.infer

export const PutEventStreamResponseSchema = type({ EventStream: EventStreamSchema })

export type PutEventStreamResponse = typeof PutEventStreamResponseSchema.infer

export const EndpointItemResponseSchema = type({
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      "The custom message that's returned in the response as a result of processing the endpoint data.",
    ),
  ),
  'StatusCode?': type(IntegerSchema).and(
    type('unknown').describe(
      "The status code that's returned in the response as a result of processing the endpoint data.",
    ),
  ),
}).describe(
  'Provides the status code and message that result from processing data for an endpoint.',
)

export type EndpointItemResponse = typeof EndpointItemResponseSchema.infer

export const EventItemResponseSchema = type({
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      "A custom message that's returned in the response as a result of processing the event.",
    ),
  ),
  'StatusCode?': type(IntegerSchema).and(
    type('unknown').describe(
      "The status code that's returned in the response as a result of processing the event. Possible values are: 202, for events that were accepted; and, 400, for events that weren't valid.",
    ),
  ),
}).describe('Provides the status code and message that result from processing an event.')

export type EventItemResponse = typeof EventItemResponseSchema.infer

export const MapOfEventItemResponseSchema = type({ '[string]': EventItemResponseSchema })

export type MapOfEventItemResponse = typeof MapOfEventItemResponseSchema.infer

export const ItemResponseSchema = type({
  'EndpointItemResponse?': type(EndpointItemResponseSchema).and(
    type('unknown').describe(
      'The response that was received after the endpoint data was accepted.',
    ),
  ),
  'EventsItemResponse?': type(MapOfEventItemResponseSchema).and(
    type('unknown').describe(
      'A multipart response object that contains a key and a value for each event in the request. In each object, the event ID is the key and an EventItemResponse object is the value.',
    ),
  ),
}).describe(
  "Provides information about the results of a request to create or update an endpoint that's associated with an event.",
)

export type ItemResponse = typeof ItemResponseSchema.infer

export const MapOfItemResponseSchema = type({ '[string]': ItemResponseSchema })

export type MapOfItemResponse = typeof MapOfItemResponseSchema.infer

export const EventsResponseSchema = type({
  'Results?': type(MapOfItemResponseSchema).and(
    type('unknown').describe(
      "A map that contains a multipart response for each endpoint. For each item in this object, the endpoint ID is the key and the item response is the value. If no item response exists, the value can also be one of the following: 202, the request was processed successfully; or 400, the payload wasn't valid or required fields were missing.",
    ),
  ),
}).describe("Provides information about endpoints and the events that they're associated with.")

export type EventsResponse = typeof EventsResponseSchema.infer

export const PutEventsResponseSchema = type({ EventsResponse: EventsResponseSchema })

export type PutEventsResponse = typeof PutEventsResponseSchema.infer

export const PublicEndpointSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the recipient, such as a device token, email address, or mobile phone number.',
    ),
  ),
  'Attributes?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'One or more custom attributes that describe the endpoint by associating a name with an array of values. You can use these attributes as filter criteria when you create segments.',
    ),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      "The channel that's used when sending messages or push notifications to the endpoint.",
    ),
  ),
  'Demographic?': type(EndpointDemographicSchema).and(
    type('unknown').describe(
      'The demographic information for the endpoint, such as the time zone and platform.',
    ),
  ),
  'EffectiveDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the endpoint was last updated.',
    ),
  ),
  'EndpointStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
    ),
  ),
  'Location?': type(EndpointLocationSchema).and(
    type('unknown').describe('The geographic information for the endpoint.'),
  ),
  'Metrics?': type(MapOfDoubleSchema).and(
    type('unknown').describe(
      'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
    ),
  ),
  'OptOut?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      "A unique identifier that's generated each time the endpoint is updated.",
    ),
  ),
  'User?': type(EndpointUserSchema).and(
    type('unknown').describe(
      "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
    ),
  ),
}).describe(
  "Specifies the properties and attributes of an endpoint that's associated with an event.",
)

export type PublicEndpoint = typeof PublicEndpointSchema.infer

export const SessionSchema = type({
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe('The duration of the session, in milliseconds.'),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the session.')),
  StartTimestamp: type(StringSchema).and(
    type('unknown').describe('The date and time when the session began.'),
  ),
  'StopTimestamp?': type(StringSchema).and(
    type('unknown').describe('The date and time when the session ended.'),
  ),
}).describe('Provides information about a session.')

export type Session = typeof SessionSchema.infer

export const EventSchema = type({
  'AppPackageName?': type(StringSchema).and(
    type('unknown').describe("The package name of the app that's recording the event."),
  ),
  'AppTitle?': type(StringSchema).and(
    type('unknown').describe("The title of the app that's recording the event."),
  ),
  'AppVersionCode?': type(StringSchema).and(
    type('unknown').describe("The version number of the app that's recording the event."),
  ),
  'Attributes?': type(MapOfStringSchema).and(
    type('unknown').describe('One or more custom attributes that are associated with the event.'),
  ),
  'ClientSdkVersion?': type(StringSchema).and(
    type('unknown').describe("The version of the SDK that's running on the client device."),
  ),
  EventType: type(StringSchema).and(type('unknown').describe('The name of the event.')),
  'Metrics?': type(MapOfDoubleSchema).and(
    type('unknown').describe('One or more custom metrics that are associated with the event.'),
  ),
  'SdkName?': type(StringSchema).and(
    type('unknown').describe("The name of the SDK that's being used to record the event."),
  ),
  'Session?': type(SessionSchema).and(
    type('unknown').describe('Information about the session in which the event occurred.'),
  ),
  Timestamp: type(StringSchema).and(
    type('unknown').describe('The date and time, in ISO 8601 format, when the event occurred.'),
  ),
}).describe('Specifies information about an event that reports data to Amazon Pinpoint.')

export type Event = typeof EventSchema.infer

export const MapOfEventSchema = type({ '[string]': EventSchema })

export type MapOfEvent = typeof MapOfEventSchema.infer

export const EventsBatchSchema = type({
  Endpoint: type(PublicEndpointSchema).and(
    type('unknown').describe(
      'A set of properties and attributes that are associated with the endpoint.',
    ),
  ),
  Events: type(MapOfEventSchema).and(
    type('unknown').describe('A set of properties that are associated with the event.'),
  ),
}).describe('Specifies a batch of endpoints and events to process.')

export type EventsBatch = typeof EventsBatchSchema.infer

export const MapOfEventsBatchSchema = type({ '[string]': EventsBatchSchema })

export type MapOfEventsBatch = typeof MapOfEventsBatchSchema.infer

export const AttributesResourceSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the application.'),
  ),
  AttributeType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of attribute or attributes that were removed from the endpoints. Valid values are:</p> <ul><li><p>endpoint-custom-attributes - Custom attributes that describe endpoints.</p></li> <li><p>endpoint-metric-attributes - Custom metrics that your app reports to Amazon Pinpoint for endpoints.</p></li> <li><p>endpoint-user-attributes - Custom attributes that describe users.</p></li></ul>',
    ),
  ),
  'Attributes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that specifies the names of the attributes that were removed from the endpoints.',
    ),
  ),
}).describe(
  'Provides information about the type and the names of attributes that were removed from all the endpoints that are associated with an application.',
)

export type AttributesResource = typeof AttributesResourceSchema.infer

export const RemoveAttributesResponseSchema = type({ AttributesResource: AttributesResourceSchema })

export type RemoveAttributesResponse = typeof RemoveAttributesResponseSchema.infer

export const DeliveryStatusSchema = type(
  "'SUCCESSFUL' | 'THROTTLED' | 'TEMPORARY_FAILURE' | 'PERMANENT_FAILURE' | 'UNKNOWN_FAILURE' | 'OPT_OUT' | 'DUPLICATE'",
)

export type DeliveryStatus = typeof DeliveryStatusSchema.infer

export const EndpointMessageResultSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe('The endpoint address that the message was delivered to.'),
  ),
  DeliveryStatus: type(DeliveryStatusSchema).and(
    type('unknown').describe(
      "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>OPT_OUT - The user who's associated with the endpoint has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint. Amazon Pinpoint won't attempt to send the message again.</p></li>    <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
    ),
  ),
  'MessageId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the message that was sent.'),
  ),
  StatusCode: type(IntegerSchema).and(
    type('unknown').describe('The downstream service status code for delivering the message.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for delivering the message.'),
  ),
  'UpdatedToken?': type(StringSchema).and(
    type('unknown').describe(
      "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
    ),
  ),
}).describe(
  'Provides information about the delivery status and results of sending a message directly to an endpoint.',
)

export type EndpointMessageResult = typeof EndpointMessageResultSchema.infer

export const MapOfEndpointMessageResultSchema = type({ '[string]': EndpointMessageResultSchema })

export type MapOfEndpointMessageResult = typeof MapOfEndpointMessageResultSchema.infer

export const MessageResultSchema = type({
  DeliveryStatus: type(DeliveryStatusSchema).and(
    type('unknown').describe(
      "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>OPT_OUT - The user who's associated with the endpoint address has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint address.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint address.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
    ),
  ),
  'MessageId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the message that was sent.'),
  ),
  StatusCode: type(IntegerSchema).and(
    type('unknown').describe('The downstream service status code for delivering the message.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for delivering the message.'),
  ),
  'UpdatedToken?': type(StringSchema).and(
    type('unknown').describe(
      "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
    ),
  ),
}).describe(
  'Provides information about the results of sending a message directly to an endpoint address.',
)

export type MessageResult = typeof MessageResultSchema.infer

export const MapOfMessageResultSchema = type({ '[string]': MessageResultSchema })

export type MapOfMessageResult = typeof MapOfMessageResultSchema.infer

export const MessageResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that was used to send the message.',
    ),
  ),
  'EndpointResult?': type(MapOfEndpointMessageResultSchema).and(
    type('unknown').describe(
      'A map that contains a multipart response for each address that the message was sent to. In the map, the endpoint ID is the key and the result is the value.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the original request that the message was delivered for.',
    ),
  ),
  'Result?': type(MapOfMessageResultSchema).and(
    type('unknown').describe(
      'A map that contains a multipart response for each address (email address, phone number, or push notification token) that the message was sent to. In the map, the address is the key and the result is the value.',
    ),
  ),
}).describe(
  'Provides information about the results of a request to send a message to an endpoint address.',
)

export type MessageResponse = typeof MessageResponseSchema.infer

export const SendMessagesResponseSchema = type({ MessageResponse: MessageResponseSchema })

export type SendMessagesResponse = typeof SendMessagesResponseSchema.infer

export const AddressConfigurationSchema = type({
  'BodyOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The message body to use instead of the default message body. This value overrides the default message body.',
    ),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe('The channel to use when sending the message.'),
  ),
  'Context?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>An object that maps custom attributes to attributes for the address and is attached to the message. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'A map of the message variables to merge with the variables specified by properties of the DefaultMessage object. The variables specified in this map take precedence over all other variables.',
    ),
  ),
  'TitleOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The message title to use instead of the default message title. This value overrides the default message title.',
    ),
  ),
}).describe(
  "Specifies address-based configuration settings for a message that's sent directly to an endpoint.",
)

export type AddressConfiguration = typeof AddressConfigurationSchema.infer

export const MapOfAddressConfigurationSchema = type({ '[string]': AddressConfigurationSchema })

export type MapOfAddressConfiguration = typeof MapOfAddressConfigurationSchema.infer

export const EndpointSendConfigurationSchema = type({
  'BodyOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The body of the message. If specified, this value overrides the default message body.',
    ),
  ),
  'Context?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A map of custom attributes to attach to the message for the address. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'A map of the message variables to merge with the variables specified for the default message (DefaultMessage.Substitutions). The variables specified in this map take precedence over all other variables.',
    ),
  ),
  'TitleOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The title or subject line of the message. If specified, this value overrides the default message title or subject line.',
    ),
  ),
}).describe(
  "Specifies the content, including message variables and attributes, to use in a message that's sent directly to an endpoint.",
)

export type EndpointSendConfiguration = typeof EndpointSendConfigurationSchema.infer

export const MapOfEndpointSendConfigurationSchema = type({
  '[string]': EndpointSendConfigurationSchema,
})

export type MapOfEndpointSendConfiguration = typeof MapOfEndpointSendConfigurationSchema.infer

export const ADMMessageSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe('The body of the notification message.'),
  ),
  'ConsolidationKey?': type(StringSchema).and(
    type('unknown').describe(
      'An arbitrary string that indicates that multiple messages are logically the same and that Amazon Device Messaging (ADM) can drop previously enqueued messages in favor of this message.',
    ),
  ),
  'Data?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
    ),
  ),
  'ExpiresAfter?': type(StringSchema).and(
    type('unknown').describe(
      "The amount of time, in seconds, that ADM should store the message if the recipient's device is offline. Amazon Pinpoint specifies this value in the expiresAfter parameter when it sends the notification message to ADM.",
    ),
  ),
  'IconReference?': type(StringSchema).and(
    type('unknown').describe('The icon image name of the asset saved in your app.'),
  ),
  'ImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the large icon image to display in the content view of the push notification.',
    ),
  ),
  'ImageUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of an image to display in the push notification.'),
  ),
  'MD5?': type(StringSchema).and(
    type('unknown').describe(
      'The base64-encoded, MD5 checksum of the value specified by the Data property. ADM uses the MD5 value to verify the integrity of the data.',
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
    ),
  ),
  'SilentPush?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
    ),
  ),
  'SmallImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the small icon image to display in the status bar and the content view of the push notification.',
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to display above the notification message on the recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
    ),
  ),
}).describe(
  "Specifies the settings for a one-time message that's sent directly to an endpoint through the ADM (Amazon Device Messaging) channel.",
)

export type ADMMessage = typeof ADMMessageSchema.infer

export const APNSMessageSchema = type({
  'APNSPushType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of push notification to send. Valid values are:</p> <ul><li><p>alert - For a standard notification that's displayed on recipients' devices and prompts a recipient to interact with the notification.</p></li> <li><p>background - For a silent notification that delivers content in the background and isn't displayed on recipients' devices.</p></li> <li><p>complication - For a notification that contains update information for an app’s complication timeline.</p></li> <li><p>fileprovider - For a notification that signals changes to a File Provider extension.</p></li> <li><p>mdm - For a notification that tells managed devices to contact the MDM server.</p></li> <li><p>voip - For a notification that provides information about an incoming VoIP call.</p></li></ul> <p>Amazon Pinpoint specifies this value in the apns-push-type request header when it sends the notification message to APNs. If you don't specify a value for this property, Amazon Pinpoint sets the value to alert or background automatically, based on the value that you specify for the SilentPush or RawContent property of the message.</p> <p>For more information about the apns-push-type request header, see <a href=\"https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/sending_notification_requests_to_apns\">Sending Notification Requests to APNs</a> on the Apple Developer website.</p>",
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Badge?': type(IntegerSchema).and(
    type('unknown').describe(
      "The key that indicates whether and how to modify the badge of your app's icon when the recipient receives the push notification. If this key isn't included in the dictionary, the badge doesn't change. To remove the badge, set this value to 0.",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe('The body of the notification message.'),
  ),
  'Category?': type(StringSchema).and(
    type('unknown').describe(
      "The key that indicates the notification type for the push notification. This key is a value that's defined by the identifier property of one of your app's registered categories.",
    ),
  ),
  'CollapseId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>An arbitrary identifier that, if assigned to multiple messages, APNs uses to coalesce the messages into a single push notification instead of delivering each message individually. This value can't exceed 64 bytes.</p> <p>Amazon Pinpoint specifies this value in the apns-collapse-id request header when it sends the notification message to APNs.</p>",
    ),
  ),
  'Data?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The JSON payload to use for a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
    ),
  ),
  'MediaUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of an image or video to display in the push notification.'),
  ),
  'PreferredAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The authentication method that you want Amazon Pinpoint to use when authenticating with APNs, CERTIFICATE or TOKEN.',
    ),
  ),
  'Priority?': type(StringSchema).and(
    type('unknown').describe(
      "<p>para>5 - Low priority, the notification might be delayed, delivered as part of a group, or throttled.</p>/listitem> <li><p>10 - High priority, the notification is sent immediately. This is the default value. A high priority notification should trigger an alert, play a sound, or badge your app's icon on the recipient's device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the apns-priority request header when it sends the notification message to APNs.</p> <p>The equivalent values for Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), are normal, for 5, and high, for 10. If you specify an FCM value for this property, Amazon Pinpoint accepts and converts the value to the corresponding APNs value.</p>",
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. The value of the content-available key has to be an integer, and can only be 0 or 1. If you\'re sending a standard notification, set the value of content-available to 0. If you\'re sending a silent (background) notification, set the value of content-available to 1. Additionally, silent notification payloads can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p></note>',
    ),
  ),
  'SilentPush?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the notification is a silent push notification. A silent (or background) push notification isn\'t displayed on recipients\' devices. You can use silent push notifications to make small updates to your app, or to display messages in an in-app message center.</p> <p>Amazon Pinpoint uses this property to determine the correct value for the apns-push-type request header when it sends the notification message to APNs. If you specify a value of true for this property, Amazon Pinpoint sets the value for the apns-push-type header field to background.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. For silent (background) notifications, set the value of content-available to 1. Additionally, the message payload for a silent notification can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p> <p>Apple has indicated that they will throttle "excessive" background notifications based on current traffic volumes. To prevent your notifications being throttled, Apple recommends that you send no more than 3 silent push notifications to each recipient per hour.</p></note>',
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "The key for the sound to play when the recipient receives the push notification. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the notification message. You can override these default variables with individual address variables.',
    ),
  ),
  'ThreadId?': type(StringSchema).and(
    type('unknown').describe(
      'The key that represents your app-specific identifier for grouping notifications. If you provide a Notification Content app extension, you can use this value to group your notifications together.',
    ),
  ),
  'TimeToLive?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of time, in seconds, that APNs should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If this value is 0, APNs treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>Amazon Pinpoint specifies this value in the apns-expiration request header when it sends the notification message to APNs.</p>",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to display above the notification message on the recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
    ),
  ),
}).describe(
  "Specifies the settings for a one-time message that's sent directly to an endpoint through the APNs (Apple Push Notification service) channel.",
)

export type APNSMessage = typeof APNSMessageSchema.infer

export const BaiduMessageSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe('The body of the notification message.'),
  ),
  'Data?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
    ),
  ),
  'IconReference?': type(StringSchema).and(
    type('unknown').describe('The icon image name of the asset saved in your app.'),
  ),
  'ImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the large icon image to display in the content view of the push notification.',
    ),
  ),
  'ImageUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of an image to display in the push notification.'),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
    ),
  ),
  'SilentPush?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
    ),
  ),
  'SmallImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the small icon image to display in the status bar and the content view of the push notification.',
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
    ),
  ),
  'TimeToLive?': type(IntegerSchema).and(
    type('unknown').describe(
      "The amount of time, in seconds, that the Baidu Cloud Push service should store the message if the recipient's device is offline. The default value and maximum supported time is 604,800 seconds (7 days).",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to display above the notification message on the recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
    ),
  ),
}).describe(
  "Specifies the settings for a one-time message that's sent directly to an endpoint through the Baidu (Baidu Cloud Push) channel.",
)

export type BaiduMessage = typeof BaiduMessageSchema.infer

export const DefaultMessageSchema = type({
  'Body?': type(StringSchema).and(type('unknown').describe('The default body of the message.')),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the message. You can override these default variables with individual address variables.',
    ),
  ),
}).describe('Specifies the default message for all channels.')

export type DefaultMessage = typeof DefaultMessageSchema.infer

export const DefaultPushNotificationMessageSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The default action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe('The default body of the notification message.'),
  ),
  'Data?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The JSON data payload to use for the default push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
    ),
  ),
  'SilentPush?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the default notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or delivering messages to an in-app notification center.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The default title to display above the notification message on a recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The default URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
    ),
  ),
}).describe(
  "Specifies the default settings and content for a push notification that's sent directly to an endpoint.",
)

export type DefaultPushNotificationMessage = typeof DefaultPushNotificationMessageSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const RawEmailSchema = type({
  'Data?': type(BlobSchema).and(
    type('unknown').describe(
      'The email message, represented as a raw MIME message. The entire message must be base64 encoded.',
    ),
  ),
}).describe('Specifies the contents of an email message, represented as a raw MIME message.')

export type RawEmail = typeof RawEmailSchema.infer

export const SimpleEmailPartSchema = type({
  'Charset?': type(StringSchema).and(
    type('unknown').describe('The applicable character set for the message content.'),
  ),
  'Data?': type(StringSchema).and(
    type('unknown').describe('The textual data of the message content.'),
  ),
}).describe(
  'Specifies the subject or body of an email message, represented as textual email data and the applicable character set.',
)

export type SimpleEmailPart = typeof SimpleEmailPartSchema.infer

export const SimpleEmailSchema = type({
  'HtmlPart?': type(SimpleEmailPartSchema).and(
    type('unknown').describe(
      'The body of the email message, in HTML format. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
    ),
  ),
  'Subject?': type(SimpleEmailPartSchema).and(
    type('unknown').describe('The subject line, or title, of the email.'),
  ),
  'TextPart?': type(SimpleEmailPartSchema).and(
    type('unknown').describe(
      "The body of the email message, in plain text format. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
    ),
  ),
}).describe(
  'Specifies the contents of an email message, composed of a subject, a text part, and an HTML part.',
)

export type SimpleEmail = typeof SimpleEmailSchema.infer

export const EmailMessageSchema = type({
  'Body?': type(StringSchema).and(type('unknown').describe('The body of the email message.')),
  'FeedbackForwardingAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The email address to forward bounces and complaints to, if feedback forwarding is enabled.',
    ),
  ),
  'FromAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The verified email address to send the email message from. The default value is the FromAddress specified for the email channel.',
    ),
  ),
  'RawEmail?': type(RawEmailSchema).and(
    type('unknown').describe('The email message, represented as a raw MIME message.'),
  ),
  'ReplyToAddresses?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The reply-to email address(es) for the email message. If a recipient replies to the email, each reply-to address receives the reply.',
    ),
  ),
  'SimpleEmail?': type(SimpleEmailSchema).and(
    type('unknown').describe(
      'The email message, composed of a subject, a text part, and an HTML part.',
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the email message. You can override the default variables with individual address variables.',
    ),
  ),
}).describe(
  "Specifies the default settings and content for a one-time email message that's sent directly to an endpoint.",
)

export type EmailMessage = typeof EmailMessageSchema.infer

export const GCMMessageSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
    ),
  ),
  'Body?': type(StringSchema).and(
    type('unknown').describe('The body of the notification message.'),
  ),
  'CollapseKey?': type(StringSchema).and(
    type('unknown').describe(
      "<p>An arbitrary string that identifies a group of messages that can be collapsed to ensure that only the last message is sent when delivery can resume. This helps avoid sending too many instances of the same messages when the recipient's device comes online again or becomes active.</p> <p>Amazon Pinpoint specifies this value in the Firebase Cloud Messaging (FCM) collapse_key parameter when it sends the notification message to FCM.</p>",
    ),
  ),
  'Data?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
    ),
  ),
  'IconReference?': type(StringSchema).and(
    type('unknown').describe('The icon image name of the asset saved in your app.'),
  ),
  'ImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the large icon image to display in the content view of the push notification.',
    ),
  ),
  'ImageUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of an image to display in the push notification.'),
  ),
  'Priority?': type(StringSchema).and(
    type('unknown').describe(
      "<p>para>normal - The notification might be delayed. Delivery is optimized for battery usage on the recipient's device. Use this value unless immediate delivery is required.</p>/listitem> <li><p>high - The notification is sent immediately and might wake a sleeping device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the FCM priority parameter when it sends the notification message to FCM.</p> <p>The equivalent values for Apple Push Notification service (APNs) are 5, for normal, and 10, for high. If you specify an APNs value for this property, Amazon Pinpoint accepts and converts the value to the corresponding FCM value.</p>",
    ),
  ),
  'RawContent?': type(StringSchema).and(
    type('unknown').describe(
      'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
    ),
  ),
  'RestrictedPackageName?': type(StringSchema).and(
    type('unknown').describe(
      'The package name of the application where registration tokens must match in order for the recipient to receive the message.',
    ),
  ),
  'SilentPush?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
    ),
  ),
  'SmallImageIconUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the small icon image to display in the status bar and the content view of the push notification.',
    ),
  ),
  'Sound?': type(StringSchema).and(
    type('unknown').describe(
      "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
    ),
  ),
  'TimeToLive?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of time, in seconds, that FCM should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If you don't specify this value, FCM defaults to the maximum value, which is 2,419,200 seconds (28 days).</p> <p>Amazon Pinpoint specifies this value in the FCM time_to_live parameter when it sends the notification message to FCM.</p>",
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      "The title to display above the notification message on the recipient's device.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
    ),
  ),
}).describe(
  "Specifies the settings for a one-time message that's sent directly to an endpoint through the GCM channel. The GCM channel enables Amazon Pinpoint to send messages to the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.",
)

export type GCMMessage = typeof GCMMessageSchema.infer

export const SMSMessageSchema = type({
  'Body?': type(StringSchema).and(type('unknown').describe('The body of the SMS message.')),
  'Keyword?': type(StringSchema).and(
    type('unknown').describe(
      'The SMS program name that you provided to AWS Support when you requested your dedicated number.',
    ),
  ),
  'MediaUrl?': type(StringSchema).and(
    type('unknown').describe('This field is reserved for future use.'),
  ),
  'MessageType?': type(MessageTypeSchema).and(
    type('unknown').describe(
      "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
    ),
  ),
  'OriginationNumber?': type(StringSchema).and(
    type('unknown').describe(
      "The number to send the SMS message from. This value should be one of the dedicated long or short codes that's assigned to your AWS account. If you don't specify a long or short code, Amazon Pinpoint assigns a random long code to the SMS message and sends the message from that code.",
    ),
  ),
  'SenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The sender ID to display as the sender of the message on a recipient's device. Support for sender IDs varies by country or region.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The message variables to use in the SMS message. You can override the default variables with individual address variables.',
    ),
  ),
  'EntityId?': type(StringSchema).and(
    type('unknown').describe(
      'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      'The template ID received from the regulatory body for sending SMS in your country.',
    ),
  ),
}).describe(
  "Specifies the default settings for a one-time SMS message that's sent directly to an endpoint.",
)

export type SMSMessage = typeof SMSMessageSchema.infer

export const VoiceMessageSchema = type({
  'Body?': type(StringSchema).and(
    type('unknown').describe('The text of the script to use for the voice message.'),
  ),
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'The code for the language to use when synthesizing the text of the message script. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
    ),
  ),
  'OriginationNumber?': type(StringSchema).and(
    type('unknown').describe(
      "The long code to send the voice message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code in E.164 format, for example +12065550100, to ensure prompt and accurate delivery of the message.",
    ),
  ),
  'Substitutions?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      'The default message variables to use in the voice message. You can override the default variables with individual address variables.',
    ),
  ),
  'VoiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the voice to use when delivering the message. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
    ),
  ),
}).describe(
  "Specifies the settings for a one-time voice message that's sent directly to an endpoint through the voice channel.",
)

export type VoiceMessage = typeof VoiceMessageSchema.infer

export const DirectMessageConfigurationSchema = type({
  'ADMMessage?': type(ADMMessageSchema).and(
    type('unknown').describe(
      'The default push notification message for the ADM (Amazon Device Messaging) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
    ),
  ),
  'APNSMessage?': type(APNSMessageSchema).and(
    type('unknown').describe(
      'The default push notification message for the APNs (Apple Push Notification service) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
    ),
  ),
  'BaiduMessage?': type(BaiduMessageSchema).and(
    type('unknown').describe(
      'The default push notification message for the Baidu (Baidu Cloud Push) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
    ),
  ),
  'DefaultMessage?': type(DefaultMessageSchema).and(
    type('unknown').describe('The default message for all channels.'),
  ),
  'DefaultPushNotificationMessage?': type(DefaultPushNotificationMessageSchema).and(
    type('unknown').describe(
      'The default push notification message for all push notification channels.',
    ),
  ),
  'EmailMessage?': type(EmailMessageSchema).and(
    type('unknown').describe(
      'The default message for the email channel. This message overrides the default message (DefaultMessage).',
    ),
  ),
  'GCMMessage?': type(GCMMessageSchema).and(
    type('unknown').describe(
      'The default push notification message for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message overrides the default push notification message (DefaultPushNotificationMessage).',
    ),
  ),
  'SMSMessage?': type(SMSMessageSchema).and(
    type('unknown').describe(
      'The default message for the SMS channel. This message overrides the default message (DefaultMessage).',
    ),
  ),
  'VoiceMessage?': type(VoiceMessageSchema).and(
    type('unknown').describe(
      'The default message for the voice channel. This message overrides the default message (DefaultMessage).',
    ),
  ),
}).describe(
  'Specifies the settings and content for the default message and any default messages that you tailored for specific channels.',
)

export type DirectMessageConfiguration = typeof DirectMessageConfigurationSchema.infer

export const SendOTPMessageResponseSchema = type({ MessageResponse: MessageResponseSchema })

export type SendOTPMessageResponse = typeof SendOTPMessageResponseSchema.infer

export const MapOfMapOfEndpointMessageResultSchema = type({
  '[string]': MapOfEndpointMessageResultSchema,
})

export type MapOfMapOfEndpointMessageResult = typeof MapOfMapOfEndpointMessageResultSchema.infer

export const SendUsersMessageResponseSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the application that was used to send the message.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier that was assigned to the message request.'),
  ),
  'Result?': type(MapOfMapOfEndpointMessageResultSchema).and(
    type('unknown').describe(
      'An object that indicates which endpoints the message was sent to, for each user. The object lists user IDs and, for each user ID, provides the endpoint IDs that the message was sent to. For each endpoint ID, it provides an EndpointMessageResult object.',
    ),
  ),
}).describe('Provides information about which users and endpoints a message was sent to.')

export type SendUsersMessageResponse = typeof SendUsersMessageResponseSchema.infer

export const SendUsersMessagesResponseSchema = type({
  SendUsersMessageResponse: SendUsersMessageResponseSchema,
})

export type SendUsersMessagesResponse = typeof SendUsersMessagesResponseSchema.infer

export const UpdateAdmChannelResponseSchema = type({ ADMChannelResponse: ADMChannelResponseSchema })

export type UpdateAdmChannelResponse = typeof UpdateAdmChannelResponseSchema.infer

export const UpdateApnsChannelResponseSchema = type({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type UpdateApnsChannelResponse = typeof UpdateApnsChannelResponseSchema.infer

export const UpdateApnsSandboxChannelResponseSchema = type({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type UpdateApnsSandboxChannelResponse = typeof UpdateApnsSandboxChannelResponseSchema.infer

export const UpdateApnsVoipChannelResponseSchema = type({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type UpdateApnsVoipChannelResponse = typeof UpdateApnsVoipChannelResponseSchema.infer

export const UpdateApnsVoipSandboxChannelResponseSchema = type({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type UpdateApnsVoipSandboxChannelResponse =
  typeof UpdateApnsVoipSandboxChannelResponseSchema.infer

export const UpdateApplicationSettingsResponseSchema = type({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export type UpdateApplicationSettingsResponse = typeof UpdateApplicationSettingsResponseSchema.infer

export const UpdateBaiduChannelResponseSchema = type({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type UpdateBaiduChannelResponse = typeof UpdateBaiduChannelResponseSchema.infer

export const UpdateCampaignResponseSchema = type({ CampaignResponse: CampaignResponseSchema })

export type UpdateCampaignResponse = typeof UpdateCampaignResponseSchema.infer

export const UpdateEmailChannelResponseSchema = type({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type UpdateEmailChannelResponse = typeof UpdateEmailChannelResponseSchema.infer

export const UpdateEmailTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateEmailTemplateResponse = typeof UpdateEmailTemplateResponseSchema.infer

export const UpdateEndpointResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateEndpointResponse = typeof UpdateEndpointResponseSchema.infer

export const UpdateEndpointsBatchResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateEndpointsBatchResponse = typeof UpdateEndpointsBatchResponseSchema.infer

export const EndpointBatchItemSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe(
      'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
    ),
  ),
  'Attributes?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
    ),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      'The channel to use when sending messages or push notifications to the endpoint.',
    ),
  ),
  'Demographic?': type(EndpointDemographicSchema).and(
    type('unknown').describe(
      'The demographic information for the endpoint, such as the time zone and platform.',
    ),
  ),
  'EffectiveDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the endpoint was created or updated.',
    ),
  ),
  'EndpointStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the endpoint in the context of the batch.'),
  ),
  'Location?': type(EndpointLocationSchema).and(
    type('unknown').describe('The geographic information for the endpoint.'),
  ),
  'Metrics?': type(MapOfDoubleSchema).and(
    type('unknown').describe(
      'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
    ),
  ),
  'OptOut?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the request to create or update the endpoint.',
    ),
  ),
  'User?': type(EndpointUserSchema).and(
    type('unknown').describe(
      "One or more custom attributes that describe the user who's associated with the endpoint.",
    ),
  ),
}).describe(
  'Specifies an endpoint to create or update and the settings and attributes to set or change for the endpoint.',
)

export type EndpointBatchItem = typeof EndpointBatchItemSchema.infer

export const ListOfEndpointBatchItemSchema = type(EndpointBatchItemSchema).array()

export type ListOfEndpointBatchItem = typeof ListOfEndpointBatchItemSchema.infer

export const UpdateGcmChannelResponseSchema = type({ GCMChannelResponse: GCMChannelResponseSchema })

export type UpdateGcmChannelResponse = typeof UpdateGcmChannelResponseSchema.infer

export const UpdateInAppTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateInAppTemplateResponse = typeof UpdateInAppTemplateResponseSchema.infer

export const UpdateJourneyResponseSchema = type({ JourneyResponse: JourneyResponseSchema })

export type UpdateJourneyResponse = typeof UpdateJourneyResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const UpdateJourneyStateResponseSchema = type({ JourneyResponse: JourneyResponseSchema })

export type UpdateJourneyStateResponse = typeof UpdateJourneyStateResponseSchema.infer

export const UpdatePushTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdatePushTemplateResponse = typeof UpdatePushTemplateResponseSchema.infer

export const UpdateRecommenderConfigurationResponseSchema = type({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type UpdateRecommenderConfigurationResponse =
  typeof UpdateRecommenderConfigurationResponseSchema.infer

export const UpdateSegmentResponseSchema = type({ SegmentResponse: SegmentResponseSchema })

export type UpdateSegmentResponse = typeof UpdateSegmentResponseSchema.infer

export const UpdateSmsChannelResponseSchema = type({ SMSChannelResponse: SMSChannelResponseSchema })

export type UpdateSmsChannelResponse = typeof UpdateSmsChannelResponseSchema.infer

export const UpdateSmsTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateSmsTemplateResponse = typeof UpdateSmsTemplateResponseSchema.infer

export const UpdateTemplateActiveVersionResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateTemplateActiveVersionResponse =
  typeof UpdateTemplateActiveVersionResponseSchema.infer

export const UpdateVoiceChannelResponseSchema = type({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type UpdateVoiceChannelResponse = typeof UpdateVoiceChannelResponseSchema.infer

export const UpdateVoiceTemplateResponseSchema = type({ MessageBody: MessageBodySchema })

export type UpdateVoiceTemplateResponse = typeof UpdateVoiceTemplateResponseSchema.infer

export const VerificationResponseSchema = type({
  'Valid?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the OTP is valid or not.'),
  ),
}).describe('Verify OTP Message Response.')

export type VerificationResponse = typeof VerificationResponseSchema.infer

export const VerifyOTPMessageResponseSchema = type({
  VerificationResponse: VerificationResponseSchema,
})

export type VerifyOTPMessageResponse = typeof VerifyOTPMessageResponseSchema.infer

export const ADMChannelRequestSchema = type({
  ClientId: type(StringSchema).and(
    type('unknown').describe(
      'The Client ID that you received from Amazon to send messages by using ADM.',
    ),
  ),
  ClientSecret: type(StringSchema).and(
    type('unknown').describe(
      'The Client Secret that you received from Amazon to send messages by using ADM.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the ADM channel for the application.'),
  ),
}).describe(
  'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
)

export type ADMChannelRequest = typeof ADMChannelRequestSchema.infer

export const APNSChannelRequestSchema = type({
  'BundleId?': type(StringSchema).and(
    type('unknown').describe(
      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
    ),
  ),
  'Certificate?': type(StringSchema).and(
    type('unknown').describe(
      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
    ),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the APNs channel for the application.'),
  ),
  'PrivateKey?': type(StringSchema).and(
    type('unknown').describe(
      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
    ),
  ),
  'TeamId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
    ),
  ),
  'TokenKey?': type(StringSchema).and(
    type('unknown').describe('The authentication key to use for APNs tokens.'),
  ),
  'TokenKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
    ),
  ),
}).describe(
  'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
)

export type APNSChannelRequest = typeof APNSChannelRequestSchema.infer

export const APNSSandboxChannelRequestSchema = type({
  'BundleId?': type(StringSchema).and(
    type('unknown').describe(
      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
    ),
  ),
  'Certificate?': type(StringSchema).and(
    type('unknown').describe(
      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
    ),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to enable the APNs sandbox channel for the application.',
    ),
  ),
  'PrivateKey?': type(StringSchema).and(
    type('unknown').describe(
      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
    ),
  ),
  'TeamId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
    ),
  ),
  'TokenKey?': type(StringSchema).and(
    type('unknown').describe('The authentication key to use for APNs tokens.'),
  ),
  'TokenKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
    ),
  ),
}).describe(
  'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
)

export type APNSSandboxChannelRequest = typeof APNSSandboxChannelRequestSchema.infer

export const APNSVoipChannelRequestSchema = type({
  'BundleId?': type(StringSchema).and(
    type('unknown').describe(
      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
    ),
  ),
  'Certificate?': type(StringSchema).and(
    type('unknown').describe(
      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
    ),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to enable the APNs VoIP channel for the application.',
    ),
  ),
  'PrivateKey?': type(StringSchema).and(
    type('unknown').describe(
      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
    ),
  ),
  'TeamId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
    ),
  ),
  'TokenKey?': type(StringSchema).and(
    type('unknown').describe('The authentication key to use for APNs tokens.'),
  ),
  'TokenKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
    ),
  ),
}).describe(
  'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
)

export type APNSVoipChannelRequest = typeof APNSVoipChannelRequestSchema.infer

export const APNSVoipSandboxChannelRequestSchema = type({
  'BundleId?': type(StringSchema).and(
    type('unknown').describe(
      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
    ),
  ),
  'Certificate?': type(StringSchema).and(
    type('unknown').describe(
      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
    ),
  ),
  'DefaultAuthenticationMethod?': type(StringSchema).and(
    type('unknown').describe(
      'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
    ),
  ),
  'PrivateKey?': type(StringSchema).and(
    type('unknown').describe(
      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
    ),
  ),
  'TeamId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
    ),
  ),
  'TokenKey?': type(StringSchema).and(
    type('unknown').describe('The authentication key to use for APNs tokens.'),
  ),
  'TokenKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
    ),
  ),
}).describe(
  'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
)

export type APNSVoipSandboxChannelRequest = typeof APNSVoipSandboxChannelRequestSchema.infer

export const BaiduChannelRequestSchema = type({
  ApiKey: type(StringSchema).and(
    type('unknown').describe(
      'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the Baidu channel for the application.'),
  ),
  SecretKey: type(StringSchema).and(
    type('unknown').describe(
      'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
    ),
  ),
}).describe(
  'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
)

export type BaiduChannelRequest = typeof BaiduChannelRequestSchema.infer

export const CreateApplicationRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
}).describe(
  'Specifies the display name of an application and the tags to associate with the application.',
)

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const CreateAppRequestSchema = type({
  CreateApplicationRequest: CreateApplicationRequestSchema,
})

export type CreateAppRequest = typeof CreateAppRequestSchema.infer

export const WriteCampaignRequestSchema = type({
  'AdditionalTreatments?': type(ListOfWriteTreatmentResourceSchema).and(
    type('unknown').describe(
      'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
    ),
  ),
  'CustomDeliveryConfiguration?': type(CustomDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A custom description of the campaign.'),
  ),
  'HoldoutPercent?': type(IntegerSchema).and(
    type('unknown').describe(
      "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
    ),
  ),
  'Hook?': type(CampaignHookSchema).and(
    type('unknown').describe(
      "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
    ),
  ),
  'IsPaused?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
    ),
  ),
  'Limits?': type(CampaignLimitsSchema).and(
    type('unknown').describe('The messaging limits for the campaign.'),
  ),
  'MessageConfiguration?': type(MessageConfigurationSchema).and(
    type('unknown').describe('The message configuration settings for the campaign.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('A custom name for the campaign.')),
  'Schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule settings for the campaign.'),
  ),
  'SegmentId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the segment to associate with the campaign.',
    ),
  ),
  'SegmentVersion?': type(IntegerSchema).and(
    type('unknown').describe('The version of the segment to associate with the campaign.'),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe('The message template to use for the campaign.'),
  ),
  'TreatmentDescription?': type(StringSchema).and(
    type('unknown').describe('A custom description of the default treatment for the campaign.'),
  ),
  'TreatmentName?': type(StringSchema).and(
    type('unknown').describe(
      "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
    ),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
    ),
  ),
}).describe('Specifies the configuration and other settings for a campaign.')

export type WriteCampaignRequest = typeof WriteCampaignRequestSchema.infer

export const CreateCampaignRequestSchema = type({
  WriteCampaignRequest: WriteCampaignRequestSchema,
})

export type CreateCampaignRequest = typeof CreateCampaignRequestSchema.infer

export const EmailTemplateRequestSchema = type({
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
    ),
  ),
  'HtmlPart?': type(StringSchema).and(
    type('unknown').describe(
      'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
    ),
  ),
  'RecommenderId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
    ),
  ),
  'Subject?': type(StringSchema).and(
    type('unknown').describe(
      'The subject line, or title, to use in email messages that are based on the message template.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('A custom description of the message template.'),
  ),
  'TextPart?': type(StringSchema).and(
    type('unknown').describe(
      "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
    ),
  ),
}).describe(
  'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
)

export type EmailTemplateRequest = typeof EmailTemplateRequestSchema.infer

export const CreateEmailTemplateRequestSchema = type({
  EmailTemplateRequest: EmailTemplateRequestSchema,
})

export type CreateEmailTemplateRequest = typeof CreateEmailTemplateRequestSchema.infer

export const ExportJobRequestSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
    ),
  ),
  S3UrlPrefix: type(StringSchema).and(
    type('unknown').describe(
      'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
    ),
  ),
  'SegmentId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
    ),
  ),
  'SegmentVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      'The version of the segment to export endpoint definitions from, if specified.',
    ),
  ),
}).describe(
  'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
)

export type ExportJobRequest = typeof ExportJobRequestSchema.infer

export const CreateExportJobRequestSchema = type({ ExportJobRequest: ExportJobRequestSchema })

export type CreateExportJobRequest = typeof CreateExportJobRequestSchema.infer

export const ImportJobRequestSchema = type({
  'DefineSegment?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
    ),
  ),
  'ExternalId?': type(StringSchema).and(
    type('unknown').describe(
      "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
    ),
  ),
  Format: type(FormatSchema).and(
    type('unknown').describe(
      'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
    ),
  ),
  'RegisterEndpoints?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
    ),
  ),
  S3Url: type(StringSchema).and(
    type('unknown').describe(
      '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
    ),
  ),
  'SegmentId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
    ),
  ),
  'SegmentName?': type(StringSchema).and(
    type('unknown').describe(
      "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
    ),
  ),
}).describe(
  'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
)

export type ImportJobRequest = typeof ImportJobRequestSchema.infer

export const CreateImportJobRequestSchema = type({ ImportJobRequest: ImportJobRequestSchema })

export type CreateImportJobRequest = typeof CreateImportJobRequestSchema.infer

export const InAppTemplateRequestSchema = type({
  'Content?': type(ListOfInAppMessageContentSchema).and(
    type('unknown').describe(
      'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
    ),
  ),
  'CustomConfig?': type(MapOfStringSchema).and(
    type('unknown').describe('Custom config to be sent to client.'),
  ),
  'Layout?': type(LayoutSchema).and(type('unknown').describe('The layout of the message.')),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the template.'),
  ),
}).describe('InApp Template Request.')

export type InAppTemplateRequest = typeof InAppTemplateRequestSchema.infer

export const CreateInAppTemplateRequestSchema = type({
  InAppTemplateRequest: InAppTemplateRequestSchema,
})

export type CreateInAppTemplateRequest = typeof CreateInAppTemplateRequestSchema.infer

export const WriteJourneyRequestSchema = type({
  'Activities?': type(MapOfActivitySchema).and(
    type('unknown').describe(
      'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the journey was created.'),
  ),
  'LastModifiedDate?': type(StringSchema).and(
    type('unknown').describe('The date, in ISO 8601 format, when the journey was last modified.'),
  ),
  'Limits?': type(JourneyLimitsSchema).and(
    type('unknown').describe('The messaging and entry limits for the journey.'),
  ),
  'LocalTime?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
    ),
  ),
  'QuietTime?': type(QuietTimeSchema).and(
    type('unknown').describe(
      "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
    ),
  ),
  'RefreshFrequency?': type(StringSchema).and(
    type('unknown').describe(
      'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
    ),
  ),
  'Schedule?': type(JourneyScheduleSchema).and(
    type('unknown').describe('The schedule settings for the journey.'),
  ),
  'StartActivity?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
    ),
  ),
  'StartCondition?': type(StartConditionSchema).and(
    type('unknown').describe(
      'The segment that defines which users are participants in the journey.',
    ),
  ),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
    ),
  ),
  'WaitForQuietTime?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
    ),
  ),
  'RefreshOnSegmentUpdate?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a journey should be refreshed on segment update.'),
  ),
  'JourneyChannelSettings?': type(JourneyChannelSettingsSchema).and(
    type('unknown').describe('The channel-specific configurations for the journey.'),
  ),
  'SendingSchedule?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
    ),
  ),
  'OpenHours?': type(OpenHoursSchema).and(
    type('unknown').describe(
      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
    ),
  ),
  'ClosedDays?': type(ClosedDaysSchema).and(
    type('unknown').describe(
      'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
    ),
  ),
}).describe('Specifies the configuration and other settings for a journey.')

export type WriteJourneyRequest = typeof WriteJourneyRequestSchema.infer

export const CreateJourneyRequestSchema = type({ WriteJourneyRequest: WriteJourneyRequestSchema })

export type CreateJourneyRequest = typeof CreateJourneyRequestSchema.infer

export const PushNotificationTemplateRequestSchema = type({
  'ADM?': type(AndroidPushNotificationTemplateSchema).and(
    type('unknown').describe(
      'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
    ),
  ),
  'APNS?': type(APNSPushNotificationTemplateSchema).and(
    type('unknown').describe(
      'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
    ),
  ),
  'Baidu?': type(AndroidPushNotificationTemplateSchema).and(
    type('unknown').describe(
      'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
    ),
  ),
  'Default?': type(DefaultPushNotificationTemplateSchema).and(
    type('unknown').describe('The default message template to use for push notification channels.'),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
    ),
  ),
  'GCM?': type(AndroidPushNotificationTemplateSchema).and(
    type('unknown').describe(
      'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
    ),
  ),
  'RecommenderId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('A custom description of the message template.'),
  ),
}).describe(
  'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
)

export type PushNotificationTemplateRequest = typeof PushNotificationTemplateRequestSchema.infer

export const CreatePushTemplateRequestSchema = type({
  PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema,
})

export type CreatePushTemplateRequest = typeof CreatePushTemplateRequestSchema.infer

export const CreateRecommenderConfigurationSchema = type({
  'Attributes?': type(MapOfStringSchema).and(
    type('unknown').describe(
      "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
    ),
  ),
  'RecommendationProviderIdType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
    ),
  ),
  RecommendationProviderRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
    ),
  ),
  RecommendationProviderUri: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
    ),
  ),
  'RecommendationTransformerUri?': type(StringSchema).and(
    type('unknown').describe(
      "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
    ),
  ),
  'RecommendationsDisplayName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
    ),
  ),
  'RecommendationsPerMessage?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
    ),
  ),
}).describe(
  'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
)

export type CreateRecommenderConfiguration = typeof CreateRecommenderConfigurationSchema.infer

export const CreateRecommenderConfigurationRequestSchema = type({
  CreateRecommenderConfiguration: CreateRecommenderConfigurationSchema,
})

export type CreateRecommenderConfigurationRequest =
  typeof CreateRecommenderConfigurationRequestSchema.infer

export const WriteSegmentRequestSchema = type({
  'Dimensions?': type(SegmentDimensionsSchema).and(
    type('unknown').describe('The criteria that define the dimensions for the segment.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the segment.')),
  'SegmentGroups?': type(SegmentGroupListSchema).and(
    type('unknown').describe(
      "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
}).describe(
  'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
)

export type WriteSegmentRequest = typeof WriteSegmentRequestSchema.infer

export const CreateSegmentRequestSchema = type({ WriteSegmentRequest: WriteSegmentRequestSchema })

export type CreateSegmentRequest = typeof CreateSegmentRequestSchema.infer

export const SMSTemplateRequestSchema = type({
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      'The message body to use in text messages that are based on the message template.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
    ),
  ),
  'RecommenderId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('A custom description of the message template.'),
  ),
}).describe(
  'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
)

export type SMSTemplateRequest = typeof SMSTemplateRequestSchema.infer

export const CreateSmsTemplateRequestSchema = type({ SMSTemplateRequest: SMSTemplateRequestSchema })

export type CreateSmsTemplateRequest = typeof CreateSmsTemplateRequestSchema.infer

export const VoiceTemplateRequestSchema = type({
  'Body?': type(StringSchema).and(
    type('unknown').describe(
      'The text of the script to use in messages that are based on the message template, in plain text format.',
    ),
  ),
  'DefaultSubstitutions?': type(StringSchema).and(
    type('unknown').describe(
      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
    ),
  ),
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
    ),
  ),
  'tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
    ),
  ),
  'TemplateDescription?': type(StringSchema).and(
    type('unknown').describe('A custom description of the message template.'),
  ),
  'VoiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
    ),
  ),
}).describe(
  'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
)

export type VoiceTemplateRequest = typeof VoiceTemplateRequestSchema.infer

export const CreateVoiceTemplateRequestSchema = type({
  VoiceTemplateRequest: VoiceTemplateRequestSchema,
})

export type CreateVoiceTemplateRequest = typeof CreateVoiceTemplateRequestSchema.infer

export const DeleteAdmChannelRequestSchema = type({})

export type DeleteAdmChannelRequest = typeof DeleteAdmChannelRequestSchema.infer

export const DeleteApnsChannelRequestSchema = type({})

export type DeleteApnsChannelRequest = typeof DeleteApnsChannelRequestSchema.infer

export const DeleteApnsSandboxChannelRequestSchema = type({})

export type DeleteApnsSandboxChannelRequest = typeof DeleteApnsSandboxChannelRequestSchema.infer

export const DeleteApnsVoipChannelRequestSchema = type({})

export type DeleteApnsVoipChannelRequest = typeof DeleteApnsVoipChannelRequestSchema.infer

export const DeleteApnsVoipSandboxChannelRequestSchema = type({})

export type DeleteApnsVoipSandboxChannelRequest =
  typeof DeleteApnsVoipSandboxChannelRequestSchema.infer

export const DeleteAppRequestSchema = type({})

export type DeleteAppRequest = typeof DeleteAppRequestSchema.infer

export const DeleteBaiduChannelRequestSchema = type({})

export type DeleteBaiduChannelRequest = typeof DeleteBaiduChannelRequestSchema.infer

export const DeleteCampaignRequestSchema = type({})

export type DeleteCampaignRequest = typeof DeleteCampaignRequestSchema.infer

export const DeleteEmailChannelRequestSchema = type({})

export type DeleteEmailChannelRequest = typeof DeleteEmailChannelRequestSchema.infer

export const DeleteEmailTemplateRequestSchema = type({})

export type DeleteEmailTemplateRequest = typeof DeleteEmailTemplateRequestSchema.infer

export const DeleteEndpointRequestSchema = type({})

export type DeleteEndpointRequest = typeof DeleteEndpointRequestSchema.infer

export const DeleteEventStreamRequestSchema = type({})

export type DeleteEventStreamRequest = typeof DeleteEventStreamRequestSchema.infer

export const DeleteGcmChannelRequestSchema = type({})

export type DeleteGcmChannelRequest = typeof DeleteGcmChannelRequestSchema.infer

export const DeleteInAppTemplateRequestSchema = type({})

export type DeleteInAppTemplateRequest = typeof DeleteInAppTemplateRequestSchema.infer

export const DeleteJourneyRequestSchema = type({})

export type DeleteJourneyRequest = typeof DeleteJourneyRequestSchema.infer

export const DeletePushTemplateRequestSchema = type({})

export type DeletePushTemplateRequest = typeof DeletePushTemplateRequestSchema.infer

export const DeleteRecommenderConfigurationRequestSchema = type({})

export type DeleteRecommenderConfigurationRequest =
  typeof DeleteRecommenderConfigurationRequestSchema.infer

export const DeleteSegmentRequestSchema = type({})

export type DeleteSegmentRequest = typeof DeleteSegmentRequestSchema.infer

export const DeleteSmsChannelRequestSchema = type({})

export type DeleteSmsChannelRequest = typeof DeleteSmsChannelRequestSchema.infer

export const DeleteSmsTemplateRequestSchema = type({})

export type DeleteSmsTemplateRequest = typeof DeleteSmsTemplateRequestSchema.infer

export const DeleteUserEndpointsRequestSchema = type({})

export type DeleteUserEndpointsRequest = typeof DeleteUserEndpointsRequestSchema.infer

export const DeleteVoiceChannelRequestSchema = type({})

export type DeleteVoiceChannelRequest = typeof DeleteVoiceChannelRequestSchema.infer

export const DeleteVoiceTemplateRequestSchema = type({})

export type DeleteVoiceTemplateRequest = typeof DeleteVoiceTemplateRequestSchema.infer

export const EmailChannelRequestSchema = type({
  'ConfigurationSet?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the email channel for the application.'),
  ),
  FromAddress: type(StringSchema).and(
    type('unknown').describe(
      ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
    ),
  ),
  Identity: type(StringSchema).and(
    type('unknown').describe(
      ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
    ),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
    ),
  ),
}).describe('Specifies the status and settings of the email channel for an application.')

export type EmailChannelRequest = typeof EmailChannelRequestSchema.infer

export const EndpointBatchRequestSchema = type({
  Item: type(ListOfEndpointBatchItemSchema).and(
    type('unknown').describe(
      'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
    ),
  ),
}).describe(
  'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
)

export type EndpointBatchRequest = typeof EndpointBatchRequestSchema.infer

export const EndpointRequestSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe(
      'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
    ),
  ),
  'Attributes?': type(MapOfListOfStringSchema).and(
    type('unknown').describe(
      '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
    ),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      'The channel to use when sending messages or push notifications to the endpoint.',
    ),
  ),
  'Demographic?': type(EndpointDemographicSchema).and(
    type('unknown').describe(
      'The demographic information for the endpoint, such as the time zone and platform.',
    ),
  ),
  'EffectiveDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format, when the endpoint is updated.',
    ),
  ),
  'EndpointStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
    ),
  ),
  'Location?': type(EndpointLocationSchema).and(
    type('unknown').describe('The geographic information for the endpoint.'),
  ),
  'Metrics?': type(MapOfDoubleSchema).and(
    type('unknown').describe(
      'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
    ),
  ),
  'OptOut?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the most recent request to update the endpoint.',
    ),
  ),
  'User?': type(EndpointUserSchema).and(
    type('unknown').describe(
      "One or more custom attributes that describe the user who's associated with the endpoint.",
    ),
  ),
}).describe('Specifies the channel type and other settings for an endpoint.')

export type EndpointRequest = typeof EndpointRequestSchema.infer

export const EventsRequestSchema = type({
  BatchItem: type(MapOfEventsBatchSchema).and(
    type('unknown').describe(
      'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
    ),
  ),
}).describe('Specifies a batch of events to process.')

export type EventsRequest = typeof EventsRequestSchema.infer

export const GCMChannelRequestSchema = type({
  ApiKey: type(StringSchema).and(
    type('unknown').describe(
      'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the GCM channel for the application.'),
  ),
}).describe(
  'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
)

export type GCMChannelRequest = typeof GCMChannelRequestSchema.infer

export const GetAdmChannelRequestSchema = type({})

export type GetAdmChannelRequest = typeof GetAdmChannelRequestSchema.infer

export const GetApnsChannelRequestSchema = type({})

export type GetApnsChannelRequest = typeof GetApnsChannelRequestSchema.infer

export const GetApnsSandboxChannelRequestSchema = type({})

export type GetApnsSandboxChannelRequest = typeof GetApnsSandboxChannelRequestSchema.infer

export const GetApnsVoipChannelRequestSchema = type({})

export type GetApnsVoipChannelRequest = typeof GetApnsVoipChannelRequestSchema.infer

export const GetApnsVoipSandboxChannelRequestSchema = type({})

export type GetApnsVoipSandboxChannelRequest = typeof GetApnsVoipSandboxChannelRequestSchema.infer

export const GetAppRequestSchema = type({})

export type GetAppRequest = typeof GetAppRequestSchema.infer

export const GetApplicationDateRangeKpiRequestSchema = type({})

export type GetApplicationDateRangeKpiRequest = typeof GetApplicationDateRangeKpiRequestSchema.infer

export const GetApplicationSettingsRequestSchema = type({})

export type GetApplicationSettingsRequest = typeof GetApplicationSettingsRequestSchema.infer

export const GetAppsRequestSchema = type({})

export type GetAppsRequest = typeof GetAppsRequestSchema.infer

export const GetBaiduChannelRequestSchema = type({})

export type GetBaiduChannelRequest = typeof GetBaiduChannelRequestSchema.infer

export const GetCampaignActivitiesRequestSchema = type({})

export type GetCampaignActivitiesRequest = typeof GetCampaignActivitiesRequestSchema.infer

export const GetCampaignDateRangeKpiRequestSchema = type({})

export type GetCampaignDateRangeKpiRequest = typeof GetCampaignDateRangeKpiRequestSchema.infer

export const GetCampaignRequestSchema = type({})

export type GetCampaignRequest = typeof GetCampaignRequestSchema.infer

export const GetCampaignVersionRequestSchema = type({})

export type GetCampaignVersionRequest = typeof GetCampaignVersionRequestSchema.infer

export const GetCampaignVersionsRequestSchema = type({})

export type GetCampaignVersionsRequest = typeof GetCampaignVersionsRequestSchema.infer

export const GetCampaignsRequestSchema = type({})

export type GetCampaignsRequest = typeof GetCampaignsRequestSchema.infer

export const GetChannelsRequestSchema = type({})

export type GetChannelsRequest = typeof GetChannelsRequestSchema.infer

export const GetEmailChannelRequestSchema = type({})

export type GetEmailChannelRequest = typeof GetEmailChannelRequestSchema.infer

export const GetEmailTemplateRequestSchema = type({})

export type GetEmailTemplateRequest = typeof GetEmailTemplateRequestSchema.infer

export const GetEndpointRequestSchema = type({})

export type GetEndpointRequest = typeof GetEndpointRequestSchema.infer

export const GetEventStreamRequestSchema = type({})

export type GetEventStreamRequest = typeof GetEventStreamRequestSchema.infer

export const GetExportJobRequestSchema = type({})

export type GetExportJobRequest = typeof GetExportJobRequestSchema.infer

export const GetExportJobsRequestSchema = type({})

export type GetExportJobsRequest = typeof GetExportJobsRequestSchema.infer

export const GetGcmChannelRequestSchema = type({})

export type GetGcmChannelRequest = typeof GetGcmChannelRequestSchema.infer

export const GetImportJobRequestSchema = type({})

export type GetImportJobRequest = typeof GetImportJobRequestSchema.infer

export const GetImportJobsRequestSchema = type({})

export type GetImportJobsRequest = typeof GetImportJobsRequestSchema.infer

export const GetInAppMessagesRequestSchema = type({})

export type GetInAppMessagesRequest = typeof GetInAppMessagesRequestSchema.infer

export const GetInAppTemplateRequestSchema = type({})

export type GetInAppTemplateRequest = typeof GetInAppTemplateRequestSchema.infer

export const GetJourneyDateRangeKpiRequestSchema = type({})

export type GetJourneyDateRangeKpiRequest = typeof GetJourneyDateRangeKpiRequestSchema.infer

export const GetJourneyExecutionActivityMetricsRequestSchema = type({})

export type GetJourneyExecutionActivityMetricsRequest =
  typeof GetJourneyExecutionActivityMetricsRequestSchema.infer

export const GetJourneyExecutionMetricsRequestSchema = type({})

export type GetJourneyExecutionMetricsRequest = typeof GetJourneyExecutionMetricsRequestSchema.infer

export const GetJourneyRequestSchema = type({})

export type GetJourneyRequest = typeof GetJourneyRequestSchema.infer

export const GetPushTemplateRequestSchema = type({})

export type GetPushTemplateRequest = typeof GetPushTemplateRequestSchema.infer

export const GetRecommenderConfigurationRequestSchema = type({})

export type GetRecommenderConfigurationRequest =
  typeof GetRecommenderConfigurationRequestSchema.infer

export const GetRecommenderConfigurationsRequestSchema = type({})

export type GetRecommenderConfigurationsRequest =
  typeof GetRecommenderConfigurationsRequestSchema.infer

export const GetSegmentExportJobsRequestSchema = type({})

export type GetSegmentExportJobsRequest = typeof GetSegmentExportJobsRequestSchema.infer

export const GetSegmentImportJobsRequestSchema = type({})

export type GetSegmentImportJobsRequest = typeof GetSegmentImportJobsRequestSchema.infer

export const GetSegmentRequestSchema = type({})

export type GetSegmentRequest = typeof GetSegmentRequestSchema.infer

export const GetSegmentVersionRequestSchema = type({})

export type GetSegmentVersionRequest = typeof GetSegmentVersionRequestSchema.infer

export const GetSegmentVersionsRequestSchema = type({})

export type GetSegmentVersionsRequest = typeof GetSegmentVersionsRequestSchema.infer

export const GetSegmentsRequestSchema = type({})

export type GetSegmentsRequest = typeof GetSegmentsRequestSchema.infer

export const GetSmsChannelRequestSchema = type({})

export type GetSmsChannelRequest = typeof GetSmsChannelRequestSchema.infer

export const GetSmsTemplateRequestSchema = type({})

export type GetSmsTemplateRequest = typeof GetSmsTemplateRequestSchema.infer

export const GetUserEndpointsRequestSchema = type({})

export type GetUserEndpointsRequest = typeof GetUserEndpointsRequestSchema.infer

export const GetVoiceChannelRequestSchema = type({})

export type GetVoiceChannelRequest = typeof GetVoiceChannelRequestSchema.infer

export const GetVoiceTemplateRequestSchema = type({})

export type GetVoiceTemplateRequest = typeof GetVoiceTemplateRequestSchema.infer

export const JourneyStateRequestSchema = type({
  'State?': type(StateSchema).and(
    type('unknown').describe(
      "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
    ),
  ),
}).describe('Changes the status of a journey.')

export type JourneyStateRequest = typeof JourneyStateRequestSchema.infer

export const ListJourneysRequestSchema = type({})

export type ListJourneysRequest = typeof ListJourneysRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTemplateVersionsRequestSchema = type({})

export type ListTemplateVersionsRequest = typeof ListTemplateVersionsRequestSchema.infer

export const ListTemplatesRequestSchema = type({})

export type ListTemplatesRequest = typeof ListTemplatesRequestSchema.infer

export const MessageRequestSchema = type({
  'Addresses?': type(MapOfAddressConfigurationSchema).and(
    type('unknown').describe(
      'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
    ),
  ),
  'Context?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
    ),
  ),
  'Endpoints?': type(MapOfEndpointSendConfigurationSchema).and(
    type('unknown').describe(
      'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
    ),
  ),
  MessageConfiguration: type(DirectMessageConfigurationSchema).and(
    type('unknown').describe(
      'The settings and content for the default message and any default messages that you defined for specific channels.',
    ),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe('The message template to use for the message.'),
  ),
  'TraceId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for tracing the message. This identifier is visible to message recipients.',
    ),
  ),
}).describe('Specifies the configuration and other settings for a message.')

export type MessageRequest = typeof MessageRequestSchema.infer

export const NumberValidateRequestSchema = type({
  'IsoCountryCode?': type(StringSchema).and(
    type('unknown').describe(
      'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
    ),
  ),
  'PhoneNumber?': type(StringSchema).and(
    type('unknown').describe(
      'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
    ),
  ),
}).describe('Specifies a phone number to validate and retrieve information about.')

export type NumberValidateRequest = typeof NumberValidateRequestSchema.infer

export const PhoneNumberValidateRequestSchema = type({
  NumberValidateRequest: NumberValidateRequestSchema,
})

export type PhoneNumberValidateRequest = typeof PhoneNumberValidateRequestSchema.infer

export const WriteEventStreamSchema = type({
  DestinationStreamArn: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
    ),
  ),
}).describe(
  'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
)

export type WriteEventStream = typeof WriteEventStreamSchema.infer

export const PutEventStreamRequestSchema = type({ WriteEventStream: WriteEventStreamSchema })

export type PutEventStreamRequest = typeof PutEventStreamRequestSchema.infer

export const PutEventsRequestSchema = type({ EventsRequest: EventsRequestSchema })

export type PutEventsRequest = typeof PutEventsRequestSchema.infer

export const UpdateAttributesRequestSchema = type({
  'Blacklist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
    ),
  ),
}).describe(
  'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
)

export type UpdateAttributesRequest = typeof UpdateAttributesRequestSchema.infer

export const RemoveAttributesRequestSchema = type({
  UpdateAttributesRequest: UpdateAttributesRequestSchema,
})

export type RemoveAttributesRequest = typeof RemoveAttributesRequestSchema.infer

export const SMSChannelRequestSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the SMS channel for the application.'),
  ),
  'SenderId?': type(StringSchema).and(
    type('unknown').describe(
      "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
    ),
  ),
  'ShortCode?': type(StringSchema).and(
    type('unknown').describe(
      'The registered short code that you want to use when you send messages through the SMS channel.',
    ),
  ),
}).describe('Specifies the status and settings of the SMS channel for an application.')

export type SMSChannelRequest = typeof SMSChannelRequestSchema.infer

export const SendMessagesRequestSchema = type({ MessageRequest: MessageRequestSchema })

export type SendMessagesRequest = typeof SendMessagesRequestSchema.infer

export const SendOTPMessageRequestParametersSchema = type({
  'AllowedAttempts?': type(IntegerSchema).and(
    type('unknown').describe('The attempts allowed to validate an OTP.'),
  ),
  BrandName: type(StringSchema).and(
    type('unknown').describe(
      'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
    ),
  ),
  Channel: type(StringSchema).and(
    type('unknown').describe('Channel type for the OTP message. Supported values: [SMS].'),
  ),
  'CodeLength?': type(IntegerSchema).and(
    type('unknown').describe('The number of characters in the generated OTP.'),
  ),
  DestinationIdentity: type(StringSchema).and(
    type('unknown').describe('The destination identity to send OTP to.'),
  ),
  'EntityId?': type(StringSchema).and(
    type('unknown').describe(
      'A unique Entity ID received from DLT after entity registration is approved.',
    ),
  ),
  'Language?': type(StringSchema).and(
    type('unknown').describe(
      'The language to be used for the outgoing message body containing the OTP.',
    ),
  ),
  OriginationIdentity: type(StringSchema).and(
    type('unknown').describe('The origination identity used to send OTP from.'),
  ),
  ReferenceId: type(StringSchema).and(
    type('unknown').describe(
      'Developer-specified reference identifier. Required to match during OTP verification.',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      'A unique Template ID received from DLT after entity registration is approved.',
    ),
  ),
  'ValidityPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The time in minutes before the OTP is no longer valid.'),
  ),
}).describe('Send OTP message request parameters.')

export type SendOTPMessageRequestParameters = typeof SendOTPMessageRequestParametersSchema.infer

export const SendOTPMessageRequestSchema = type({
  SendOTPMessageRequestParameters: SendOTPMessageRequestParametersSchema,
})

export type SendOTPMessageRequest = typeof SendOTPMessageRequestSchema.infer

export const SendUsersMessageRequestSchema = type({
  'Context?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
    ),
  ),
  MessageConfiguration: type(DirectMessageConfigurationSchema).and(
    type('unknown').describe(
      'The settings and content for the default message and any default messages that you defined for specific channels.',
    ),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe('The message template to use for the message.'),
  ),
  'TraceId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for tracing the message. This identifier is visible to message recipients.',
    ),
  ),
  Users: type(MapOfEndpointSendConfigurationSchema).and(
    type('unknown').describe(
      'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
    ),
  ),
}).describe(
  'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
)

export type SendUsersMessageRequest = typeof SendUsersMessageRequestSchema.infer

export const SendUsersMessagesRequestSchema = type({
  SendUsersMessageRequest: SendUsersMessageRequestSchema,
})

export type SendUsersMessagesRequest = typeof SendUsersMessagesRequestSchema.infer

export const TagResourceRequestSchema = type({ TagsModel: TagsModelSchema })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TemplateActiveVersionRequestSchema = type({
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
    ),
  ),
}).describe(
  'Specifies which version of a message template to use as the active version of the template.',
)

export type TemplateActiveVersionRequest = typeof TemplateActiveVersionRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAdmChannelRequestSchema = type({ ADMChannelRequest: ADMChannelRequestSchema })

export type UpdateAdmChannelRequest = typeof UpdateAdmChannelRequestSchema.infer

export const UpdateApnsChannelRequestSchema = type({ APNSChannelRequest: APNSChannelRequestSchema })

export type UpdateApnsChannelRequest = typeof UpdateApnsChannelRequestSchema.infer

export const UpdateApnsSandboxChannelRequestSchema = type({
  APNSSandboxChannelRequest: APNSSandboxChannelRequestSchema,
})

export type UpdateApnsSandboxChannelRequest = typeof UpdateApnsSandboxChannelRequestSchema.infer

export const UpdateApnsVoipChannelRequestSchema = type({
  APNSVoipChannelRequest: APNSVoipChannelRequestSchema,
})

export type UpdateApnsVoipChannelRequest = typeof UpdateApnsVoipChannelRequestSchema.infer

export const UpdateApnsVoipSandboxChannelRequestSchema = type({
  APNSVoipSandboxChannelRequest: APNSVoipSandboxChannelRequestSchema,
})

export type UpdateApnsVoipSandboxChannelRequest =
  typeof UpdateApnsVoipSandboxChannelRequestSchema.infer

export const WriteApplicationSettingsRequestSchema = type({
  'CampaignHook?': type(CampaignHookSchema).and(
    type('unknown').describe(
      '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
    ),
  ),
  'CloudWatchMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
    ),
  ),
  'EventTaggingEnabled?': BooleanSchema,
  'Limits?': type(CampaignLimitsSchema).and(
    type('unknown').describe(
      'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
    ),
  ),
  'QuietTime?': type(QuietTimeSchema).and(
    type('unknown').describe(
      '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
    ),
  ),
}).describe('Specifies the default settings for an application.')

export type WriteApplicationSettingsRequest = typeof WriteApplicationSettingsRequestSchema.infer

export const UpdateApplicationSettingsRequestSchema = type({
  WriteApplicationSettingsRequest: WriteApplicationSettingsRequestSchema,
})

export type UpdateApplicationSettingsRequest = typeof UpdateApplicationSettingsRequestSchema.infer

export const UpdateBaiduChannelRequestSchema = type({
  BaiduChannelRequest: BaiduChannelRequestSchema,
})

export type UpdateBaiduChannelRequest = typeof UpdateBaiduChannelRequestSchema.infer

export const UpdateCampaignRequestSchema = type({
  WriteCampaignRequest: WriteCampaignRequestSchema,
})

export type UpdateCampaignRequest = typeof UpdateCampaignRequestSchema.infer

export const UpdateEmailChannelRequestSchema = type({
  EmailChannelRequest: EmailChannelRequestSchema,
})

export type UpdateEmailChannelRequest = typeof UpdateEmailChannelRequestSchema.infer

export const UpdateEmailTemplateRequestSchema = type({
  EmailTemplateRequest: EmailTemplateRequestSchema,
})

export type UpdateEmailTemplateRequest = typeof UpdateEmailTemplateRequestSchema.infer

export const UpdateEndpointRequestSchema = type({ EndpointRequest: EndpointRequestSchema })

export type UpdateEndpointRequest = typeof UpdateEndpointRequestSchema.infer

export const UpdateEndpointsBatchRequestSchema = type({
  EndpointBatchRequest: EndpointBatchRequestSchema,
})

export type UpdateEndpointsBatchRequest = typeof UpdateEndpointsBatchRequestSchema.infer

export const UpdateGcmChannelRequestSchema = type({ GCMChannelRequest: GCMChannelRequestSchema })

export type UpdateGcmChannelRequest = typeof UpdateGcmChannelRequestSchema.infer

export const UpdateInAppTemplateRequestSchema = type({
  InAppTemplateRequest: InAppTemplateRequestSchema,
})

export type UpdateInAppTemplateRequest = typeof UpdateInAppTemplateRequestSchema.infer

export const UpdateJourneyRequestSchema = type({ WriteJourneyRequest: WriteJourneyRequestSchema })

export type UpdateJourneyRequest = typeof UpdateJourneyRequestSchema.infer

export const UpdateJourneyStateRequestSchema = type({
  JourneyStateRequest: JourneyStateRequestSchema,
})

export type UpdateJourneyStateRequest = typeof UpdateJourneyStateRequestSchema.infer

export const UpdatePushTemplateRequestSchema = type({
  PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema,
})

export type UpdatePushTemplateRequest = typeof UpdatePushTemplateRequestSchema.infer

export const UpdateRecommenderConfigurationSchema = type({
  'Attributes?': type(MapOfStringSchema).and(
    type('unknown').describe(
      "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
    ),
  ),
  'RecommendationProviderIdType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
    ),
  ),
  RecommendationProviderRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
    ),
  ),
  RecommendationProviderUri: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
    ),
  ),
  'RecommendationTransformerUri?': type(StringSchema).and(
    type('unknown').describe(
      "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
    ),
  ),
  'RecommendationsDisplayName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
    ),
  ),
  'RecommendationsPerMessage?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
    ),
  ),
}).describe(
  'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
)

export type UpdateRecommenderConfiguration = typeof UpdateRecommenderConfigurationSchema.infer

export const UpdateRecommenderConfigurationRequestSchema = type({
  UpdateRecommenderConfiguration: UpdateRecommenderConfigurationSchema,
})

export type UpdateRecommenderConfigurationRequest =
  typeof UpdateRecommenderConfigurationRequestSchema.infer

export const UpdateSegmentRequestSchema = type({ WriteSegmentRequest: WriteSegmentRequestSchema })

export type UpdateSegmentRequest = typeof UpdateSegmentRequestSchema.infer

export const UpdateSmsChannelRequestSchema = type({ SMSChannelRequest: SMSChannelRequestSchema })

export type UpdateSmsChannelRequest = typeof UpdateSmsChannelRequestSchema.infer

export const UpdateSmsTemplateRequestSchema = type({ SMSTemplateRequest: SMSTemplateRequestSchema })

export type UpdateSmsTemplateRequest = typeof UpdateSmsTemplateRequestSchema.infer

export const UpdateTemplateActiveVersionRequestSchema = type({
  TemplateActiveVersionRequest: TemplateActiveVersionRequestSchema,
})

export type UpdateTemplateActiveVersionRequest =
  typeof UpdateTemplateActiveVersionRequestSchema.infer

export const VoiceChannelRequestSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to enable the voice channel for the application.'),
  ),
}).describe('Specifies the status and settings of the voice channel for an application.')

export type VoiceChannelRequest = typeof VoiceChannelRequestSchema.infer

export const UpdateVoiceChannelRequestSchema = type({
  VoiceChannelRequest: VoiceChannelRequestSchema,
})

export type UpdateVoiceChannelRequest = typeof UpdateVoiceChannelRequestSchema.infer

export const UpdateVoiceTemplateRequestSchema = type({
  VoiceTemplateRequest: VoiceTemplateRequestSchema,
})

export type UpdateVoiceTemplateRequest = typeof UpdateVoiceTemplateRequestSchema.infer

export const VerifyOTPMessageRequestParametersSchema = type({
  DestinationIdentity: type(StringSchema).and(
    type('unknown').describe('The destination identity to send OTP to.'),
  ),
  Otp: type(StringSchema).and(
    type('unknown').describe('The OTP the end user provided for verification.'),
  ),
  ReferenceId: type(StringSchema).and(
    type('unknown').describe('The reference identifier provided when the OTP was previously sent.'),
  ),
}).describe('Verify OTP message request.')

export type VerifyOTPMessageRequestParameters = typeof VerifyOTPMessageRequestParametersSchema.infer

export const VerifyOTPMessageRequestSchema = type({
  VerifyOTPMessageRequestParameters: VerifyOTPMessageRequestParametersSchema,
})

export type VerifyOTPMessageRequest = typeof VerifyOTPMessageRequestSchema.infer

export const DayOfWeekSchema = type(
  "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
)

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1AppsHandler = defineHandler({
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAppsResponseSchema['~standard'] },
})

export const postV1AppsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      CreateApplicationRequest: type({
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      }).describe(
        'Specifies the display name of an application and the tags to associate with the application.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAppResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCampaignsResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteCampaignRequest: type({
        'AdditionalTreatments?': type(ListOfWriteTreatmentResourceSchema).and(
          type('unknown').describe(
            'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
          ),
        ),
        'CustomDeliveryConfiguration?': type(CustomDeliveryConfigurationSchema).and(
          type('unknown').describe(
            'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
          ),
        ),
        'Description?': type(StringSchema).and(
          type('unknown').describe('A custom description of the campaign.'),
        ),
        'HoldoutPercent?': type(IntegerSchema).and(
          type('unknown').describe(
            "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
          ),
        ),
        'Hook?': type(CampaignHookSchema).and(
          type('unknown').describe(
            "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
          ),
        ),
        'IsPaused?': type(BooleanSchema).and(
          type('unknown').describe(
            "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
          ),
        ),
        'Limits?': type(CampaignLimitsSchema).and(
          type('unknown').describe('The messaging limits for the campaign.'),
        ),
        'MessageConfiguration?': type(MessageConfigurationSchema).and(
          type('unknown').describe('The message configuration settings for the campaign.'),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe('A custom name for the campaign.'),
        ),
        'Schedule?': type(ScheduleSchema).and(
          type('unknown').describe('The schedule settings for the campaign.'),
        ),
        'SegmentId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the segment to associate with the campaign.',
          ),
        ),
        'SegmentVersion?': type(IntegerSchema).and(
          type('unknown').describe('The version of the segment to associate with the campaign.'),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
          type('unknown').describe('The message template to use for the campaign.'),
        ),
        'TreatmentDescription?': type(StringSchema).and(
          type('unknown').describe(
            'A custom description of the default treatment for the campaign.',
          ),
        ),
        'TreatmentName?': type(StringSchema).and(
          type('unknown').describe(
            "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
          ),
        ),
        'Priority?': type(IntegerSchema).and(
          type('unknown').describe(
            'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
          ),
        ),
      }).describe('Specifies the configuration and other settings for a campaign.'),
    })['~standard'],
  },
  response: { '~standard': CreateCampaignResponseSchema['~standard'] },
})

export const getV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEmailTemplateResponseSchema['~standard'] },
})

export const putV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'create-new-version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      EmailTemplateRequest: type({
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'HtmlPart?': type(StringSchema).and(
          type('unknown').describe(
            'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
          ),
        ),
        'RecommenderId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
        'Subject?': type(StringSchema).and(
          type('unknown').describe(
            'The subject line, or title, to use in email messages that are based on the message template.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
        'TextPart?': type(StringSchema).and(
          type('unknown').describe(
            "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
          ),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateEmailTemplateResponseSchema['~standard'] },
})

export const postV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      EmailTemplateRequest: type({
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'HtmlPart?': type(StringSchema).and(
          type('unknown').describe(
            'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
          ),
        ),
        'RecommenderId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
        'Subject?': type(StringSchema).and(
          type('unknown').describe(
            'The subject line, or title, to use in email messages that are based on the message template.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
        'TextPart?': type(StringSchema).and(
          type('unknown').describe(
            "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
          ),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateEmailTemplateResponseSchema['~standard'] },
})

export const deleteV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteEmailTemplateResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJobsExportHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExportJobsResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdJobsExportHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ExportJobRequest: type({
        'RoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
          ),
        ),
        'S3UrlPrefix?': type(StringSchema).and(
          type('unknown').describe(
            'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
          ),
        ),
        'SegmentId?': type(StringSchema).and(
          type('unknown').describe(
            "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
          ),
        ),
        'SegmentVersion?': type(IntegerSchema).and(
          type('unknown').describe(
            'The version of the segment to export endpoint definitions from, if specified.',
          ),
        ),
      }).describe(
        'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateExportJobResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJobsImportHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImportJobsResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdJobsImportHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ImportJobRequest: type({
        'DefineSegment?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
          ),
        ),
        'ExternalId?': type(StringSchema).and(
          type('unknown').describe(
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          ),
        ),
        'Format?': type(FormatSchema).and(
          type('unknown').describe(
            'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
          ),
        ),
        'RegisterEndpoints?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
          ),
        ),
        'RoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
          ),
        ),
        'S3Url?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
          ),
        ),
        'SegmentId?': type(StringSchema).and(
          type('unknown').describe(
            'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
          ),
        ),
        'SegmentName?': type(StringSchema).and(
          type('unknown').describe(
            "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
          ),
        ),
      }).describe(
        'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateImportJobResponseSchema['~standard'] },
})

export const getV1TemplatesTemplateNameInappHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetInAppTemplateResponseSchema['~standard'] },
})

export const putV1TemplatesTemplateNameInappHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'create-new-version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      InAppTemplateRequest: type({
        'Content?': type(ListOfInAppMessageContentSchema).and(
          type('unknown').describe(
            'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
          ),
        ),
        'CustomConfig?': type(MapOfStringSchema).and(
          type('unknown').describe('Custom config to be sent to client.'),
        ),
        'Layout?': type(LayoutSchema).and(type('unknown').describe('The layout of the message.')),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('The description of the template.'),
        ),
      }).describe('InApp Template Request.'),
    })['~standard'],
  },
  response: { '~standard': UpdateInAppTemplateResponseSchema['~standard'] },
})

export const postV1TemplatesTemplateNameInappHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      InAppTemplateRequest: type({
        'Content?': type(ListOfInAppMessageContentSchema).and(
          type('unknown').describe(
            'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
          ),
        ),
        'CustomConfig?': type(MapOfStringSchema).and(
          type('unknown').describe('Custom config to be sent to client.'),
        ),
        'Layout?': type(LayoutSchema).and(type('unknown').describe('The layout of the message.')),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('The description of the template.'),
        ),
      }).describe('InApp Template Request.'),
    })['~standard'],
  },
  response: { '~standard': CreateInAppTemplateResponseSchema['~standard'] },
})

export const deleteV1TemplatesTemplateNameInappHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteInAppTemplateResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJourneysHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJourneysResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdJourneysHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteJourneyRequest: type({
        'Activities?': type(MapOfActivitySchema).and(
          type('unknown').describe(
            'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
          ),
        ),
        'CreationDate?': type(StringSchema).and(
          type('unknown').describe('The date, in ISO 8601 format, when the journey was created.'),
        ),
        'LastModifiedDate?': type(StringSchema).and(
          type('unknown').describe(
            'The date, in ISO 8601 format, when the journey was last modified.',
          ),
        ),
        'Limits?': type(JourneyLimitsSchema).and(
          type('unknown').describe('The messaging and entry limits for the journey.'),
        ),
        'LocalTime?': type(BooleanSchema).and(
          type('unknown').describe(
            "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
          ),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
          ),
        ),
        'QuietTime?': type(QuietTimeSchema).and(
          type('unknown').describe(
            "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
          ),
        ),
        'RefreshFrequency?': type(StringSchema).and(
          type('unknown').describe(
            'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
          ),
        ),
        'Schedule?': type(JourneyScheduleSchema).and(
          type('unknown').describe('The schedule settings for the journey.'),
        ),
        'StartActivity?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
          ),
        ),
        'StartCondition?': type(StartConditionSchema).and(
          type('unknown').describe(
            'The segment that defines which users are participants in the journey.',
          ),
        ),
        'State?': type(StateSchema).and(
          type('unknown').describe(
            "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
          ),
        ),
        'WaitForQuietTime?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
          ),
        ),
        'RefreshOnSegmentUpdate?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether a journey should be refreshed on segment update.',
          ),
        ),
        'JourneyChannelSettings?': type(JourneyChannelSettingsSchema).and(
          type('unknown').describe('The channel-specific configurations for the journey.'),
        ),
        'SendingSchedule?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
          ),
        ),
        'OpenHours?': type(OpenHoursSchema).and(
          type('unknown').describe(
            'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
        'ClosedDays?': type(ClosedDaysSchema).and(
          type('unknown').describe(
            'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
      }).describe('Specifies the configuration and other settings for a journey.'),
    })['~standard'],
  },
  response: { '~standard': CreateJourneyResponseSchema['~standard'] },
})

export const getV1TemplatesTemplateNamePushHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPushTemplateResponseSchema['~standard'] },
})

export const putV1TemplatesTemplateNamePushHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'create-new-version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      PushNotificationTemplateRequest: type({
        'ADM?': type(AndroidPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'APNS?': type(APNSPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'Baidu?': type(AndroidPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'Default?': type(DefaultPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The default message template to use for push notification channels.',
          ),
        ),
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'GCM?': type(AndroidPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'RecommenderId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdatePushTemplateResponseSchema['~standard'] },
})

export const postV1TemplatesTemplateNamePushHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      PushNotificationTemplateRequest: type({
        'ADM?': type(AndroidPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'APNS?': type(APNSPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'Baidu?': type(AndroidPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'Default?': type(DefaultPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The default message template to use for push notification channels.',
          ),
        ),
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'GCM?': type(AndroidPushNotificationTemplateSchema).and(
          type('unknown').describe(
            'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
        'RecommenderId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePushTemplateResponseSchema['~standard'] },
})

export const deleteV1TemplatesTemplateNamePushHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePushTemplateResponseSchema['~standard'] },
})

export const getV1RecommendersHandler = defineHandler({
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRecommenderConfigurationsResponseSchema['~standard'] },
})

export const postV1RecommendersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      CreateRecommenderConfiguration: type({
        'Attributes?': type(MapOfStringSchema).and(
          type('unknown').describe(
            "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
          ),
        ),
        'Description?': type(StringSchema).and(
          type('unknown').describe(
            'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
          ),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
          ),
        ),
        'RecommendationProviderIdType?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          ),
        ),
        'RecommendationProviderRoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
          ),
        ),
        'RecommendationProviderUri?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
          ),
        ),
        'RecommendationTransformerUri?': type(StringSchema).and(
          type('unknown').describe(
            "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
          ),
        ),
        'RecommendationsDisplayName?': type(StringSchema).and(
          type('unknown').describe(
            "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
          ),
        ),
        'RecommendationsPerMessage?': type(IntegerSchema).and(
          type('unknown').describe(
            '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
          ),
        ),
      }).describe(
        'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateRecommenderConfigurationResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSegmentsResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteSegmentRequest: type({
        'Dimensions?': type(SegmentDimensionsSchema).and(
          type('unknown').describe('The criteria that define the dimensions for the segment.'),
        ),
        'Name?': type(StringSchema).and(type('unknown').describe('The name of the segment.')),
        'SegmentGroups?': type(SegmentGroupListSchema).and(
          type('unknown').describe(
            "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      }).describe(
        'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSegmentResponseSchema['~standard'] },
})

export const getV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSmsTemplateResponseSchema['~standard'] },
})

export const putV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'create-new-version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SMSTemplateRequest: type({
        'Body?': type(StringSchema).and(
          type('unknown').describe(
            'The message body to use in text messages that are based on the message template.',
          ),
        ),
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'RecommenderId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSmsTemplateResponseSchema['~standard'] },
})

export const postV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SMSTemplateRequest: type({
        'Body?': type(StringSchema).and(
          type('unknown').describe(
            'The message body to use in text messages that are based on the message template.',
          ),
        ),
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'RecommenderId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSmsTemplateResponseSchema['~standard'] },
})

export const deleteV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSmsTemplateResponseSchema['~standard'] },
})

export const getV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetVoiceTemplateResponseSchema['~standard'] },
})

export const putV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'create-new-version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      VoiceTemplateRequest: type({
        'Body?': type(StringSchema).and(
          type('unknown').describe(
            'The text of the script to use in messages that are based on the message template, in plain text format.',
          ),
        ),
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'LanguageCode?': type(StringSchema).and(
          type('unknown').describe(
            'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
        'VoiceId?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateVoiceTemplateResponseSchema['~standard'] },
})

export const postV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      VoiceTemplateRequest: type({
        'Body?': type(StringSchema).and(
          type('unknown').describe(
            'The text of the script to use in messages that are based on the message template, in plain text format.',
          ),
        ),
        'DefaultSubstitutions?': type(StringSchema).and(
          type('unknown').describe(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
        'LanguageCode?': type(StringSchema).and(
          type('unknown').describe(
            'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateDescription?': type(StringSchema).and(
          type('unknown').describe('A custom description of the message template.'),
        ),
        'VoiceId?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      }).describe(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateVoiceTemplateResponseSchema['~standard'] },
})

export const deleteV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: { '~standard': type({ 'template-name': 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteVoiceTemplateResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAdmChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ADMChannelRequest: type({
        'ClientId?': type(StringSchema).and(
          type('unknown').describe(
            'The Client ID that you received from Amazon to send messages by using ADM.',
          ),
        ),
        'ClientSecret?': type(StringSchema).and(
          type('unknown').describe(
            'The Client Secret that you received from Amazon to send messages by using ADM.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the ADM channel for the application.',
          ),
        ),
      }).describe(
        'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAdmChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAdmChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApnsChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      APNSChannelRequest: type({
        'BundleId?': type(StringSchema).and(
          type('unknown').describe(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
        'Certificate?': type(StringSchema).and(
          type('unknown').describe(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
          ),
        ),
        'DefaultAuthenticationMethod?': type(StringSchema).and(
          type('unknown').describe(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the APNs channel for the application.',
          ),
        ),
        'PrivateKey?': type(StringSchema).and(
          type('unknown').describe(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
          ),
        ),
        'TeamId?': type(StringSchema).and(
          type('unknown').describe(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
        'TokenKey?': type(StringSchema).and(
          type('unknown').describe('The authentication key to use for APNs tokens.'),
        ),
        'TokenKeyId?': type(StringSchema).and(
          type('unknown').describe(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
          ),
        ),
      }).describe(
        'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateApnsChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteApnsChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApnsSandboxChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      APNSSandboxChannelRequest: type({
        'BundleId?': type(StringSchema).and(
          type('unknown').describe(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
        'Certificate?': type(StringSchema).and(
          type('unknown').describe(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
          ),
        ),
        'DefaultAuthenticationMethod?': type(StringSchema).and(
          type('unknown').describe(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the APNs sandbox channel for the application.',
          ),
        ),
        'PrivateKey?': type(StringSchema).and(
          type('unknown').describe(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
          ),
        ),
        'TeamId?': type(StringSchema).and(
          type('unknown').describe(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
        'TokenKey?': type(StringSchema).and(
          type('unknown').describe('The authentication key to use for APNs tokens.'),
        ),
        'TokenKeyId?': type(StringSchema).and(
          type('unknown').describe(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
          ),
        ),
      }).describe(
        'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateApnsSandboxChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteApnsSandboxChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApnsVoipChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      APNSVoipChannelRequest: type({
        'BundleId?': type(StringSchema).and(
          type('unknown').describe(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
        'Certificate?': type(StringSchema).and(
          type('unknown').describe(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
          ),
        ),
        'DefaultAuthenticationMethod?': type(StringSchema).and(
          type('unknown').describe(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the APNs VoIP channel for the application.',
          ),
        ),
        'PrivateKey?': type(StringSchema).and(
          type('unknown').describe(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
          ),
        ),
        'TeamId?': type(StringSchema).and(
          type('unknown').describe(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
        'TokenKey?': type(StringSchema).and(
          type('unknown').describe('The authentication key to use for APNs tokens.'),
        ),
        'TokenKeyId?': type(StringSchema).and(
          type('unknown').describe(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
          ),
        ),
      }).describe(
        'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateApnsVoipChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteApnsVoipChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApnsVoipSandboxChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      APNSVoipSandboxChannelRequest: type({
        'BundleId?': type(StringSchema).and(
          type('unknown').describe(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
        'Certificate?': type(StringSchema).and(
          type('unknown').describe(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
          ),
        ),
        'DefaultAuthenticationMethod?': type(StringSchema).and(
          type('unknown').describe(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
          ),
        ),
        'PrivateKey?': type(StringSchema).and(
          type('unknown').describe(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
          ),
        ),
        'TeamId?': type(StringSchema).and(
          type('unknown').describe(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
        'TokenKey?': type(StringSchema).and(
          type('unknown').describe('The authentication key to use for APNs tokens.'),
        ),
        'TokenKeyId?': type(StringSchema).and(
          type('unknown').describe(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
          ),
        ),
      }).describe(
        'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateApnsVoipSandboxChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteApnsVoipSandboxChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAppResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAppResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBaiduChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      BaiduChannelRequest: type({
        'ApiKey?': type(StringSchema).and(
          type('unknown').describe(
            'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the Baidu channel for the application.',
          ),
        ),
        'SecretKey?': type(StringSchema).and(
          type('unknown').describe(
            'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
          ),
        ),
      }).describe(
        'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateBaiduChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteBaiduChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'campaign-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCampaignResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'campaign-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteCampaignRequest: type({
        'AdditionalTreatments?': type(ListOfWriteTreatmentResourceSchema).and(
          type('unknown').describe(
            'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
          ),
        ),
        'CustomDeliveryConfiguration?': type(CustomDeliveryConfigurationSchema).and(
          type('unknown').describe(
            'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
          ),
        ),
        'Description?': type(StringSchema).and(
          type('unknown').describe('A custom description of the campaign.'),
        ),
        'HoldoutPercent?': type(IntegerSchema).and(
          type('unknown').describe(
            "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
          ),
        ),
        'Hook?': type(CampaignHookSchema).and(
          type('unknown').describe(
            "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
          ),
        ),
        'IsPaused?': type(BooleanSchema).and(
          type('unknown').describe(
            "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
          ),
        ),
        'Limits?': type(CampaignLimitsSchema).and(
          type('unknown').describe('The messaging limits for the campaign.'),
        ),
        'MessageConfiguration?': type(MessageConfigurationSchema).and(
          type('unknown').describe('The message configuration settings for the campaign.'),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe('A custom name for the campaign.'),
        ),
        'Schedule?': type(ScheduleSchema).and(
          type('unknown').describe('The schedule settings for the campaign.'),
        ),
        'SegmentId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the segment to associate with the campaign.',
          ),
        ),
        'SegmentVersion?': type(IntegerSchema).and(
          type('unknown').describe('The version of the segment to associate with the campaign.'),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
        'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
          type('unknown').describe('The message template to use for the campaign.'),
        ),
        'TreatmentDescription?': type(StringSchema).and(
          type('unknown').describe(
            'A custom description of the default treatment for the campaign.',
          ),
        ),
        'TreatmentName?': type(StringSchema).and(
          type('unknown').describe(
            "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
          ),
        ),
        'Priority?': type(IntegerSchema).and(
          type('unknown').describe(
            'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
          ),
        ),
      }).describe('Specifies the configuration and other settings for a campaign.'),
    })['~standard'],
  },
  response: { '~standard': UpdateCampaignResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'campaign-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteCampaignResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEmailChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      EmailChannelRequest: type({
        'ConfigurationSet?': type(StringSchema).and(
          type('unknown').describe(
            'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the email channel for the application.',
          ),
        ),
        'FromAddress?': type(StringSchema).and(
          type('unknown').describe(
            ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
          ),
        ),
        'Identity?': type(StringSchema).and(
          type('unknown').describe(
            ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
          ),
        ),
        'RoleArn?': type(StringSchema).and(
          type('unknown').describe(
            ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
          ),
        ),
      }).describe('Specifies the status and settings of the email channel for an application.'),
    })['~standard'],
  },
  response: { '~standard': UpdateEmailChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteEmailChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'endpoint-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEndpointResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'endpoint-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      EndpointRequest: type({
        'Address?': type(StringSchema).and(
          type('unknown').describe(
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
          ),
        ),
        'Attributes?': type(MapOfListOfStringSchema).and(
          type('unknown').describe(
            '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          ),
        ),
        'ChannelType?': type(ChannelTypeSchema).and(
          type('unknown').describe(
            'The channel to use when sending messages or push notifications to the endpoint.',
          ),
        ),
        'Demographic?': type(EndpointDemographicSchema).and(
          type('unknown').describe(
            'The demographic information for the endpoint, such as the time zone and platform.',
          ),
        ),
        'EffectiveDate?': type(StringSchema).and(
          type('unknown').describe(
            'The date and time, in ISO 8601 format, when the endpoint is updated.',
          ),
        ),
        'EndpointStatus?': type(StringSchema).and(
          type('unknown').describe(
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          ),
        ),
        'Location?': type(EndpointLocationSchema).and(
          type('unknown').describe('The geographic information for the endpoint.'),
        ),
        'Metrics?': type(MapOfDoubleSchema).and(
          type('unknown').describe(
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          ),
        ),
        'OptOut?': type(StringSchema).and(
          type('unknown').describe(
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          ),
        ),
        'RequestId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the most recent request to update the endpoint.',
          ),
        ),
        'User?': type(EndpointUserSchema).and(
          type('unknown').describe(
            "One or more custom attributes that describe the user who's associated with the endpoint.",
          ),
        ),
      }).describe('Specifies the channel type and other settings for an endpoint.'),
    })['~standard'],
  },
  response: { '~standard': UpdateEndpointResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'endpoint-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteEndpointResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEventStreamResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteEventStream: type({
        'DestinationStreamArn?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
          ),
        ),
        'RoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
          ),
        ),
      }).describe(
        'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutEventStreamResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteEventStreamResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGcmChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GCMChannelRequest: type({
        'ApiKey?': type(StringSchema).and(
          type('unknown').describe(
            'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the GCM channel for the application.',
          ),
        ),
      }).describe(
        'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateGcmChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteGcmChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'journey-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetJourneyResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'journey-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteJourneyRequest: type({
        'Activities?': type(MapOfActivitySchema).and(
          type('unknown').describe(
            'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
          ),
        ),
        'CreationDate?': type(StringSchema).and(
          type('unknown').describe('The date, in ISO 8601 format, when the journey was created.'),
        ),
        'LastModifiedDate?': type(StringSchema).and(
          type('unknown').describe(
            'The date, in ISO 8601 format, when the journey was last modified.',
          ),
        ),
        'Limits?': type(JourneyLimitsSchema).and(
          type('unknown').describe('The messaging and entry limits for the journey.'),
        ),
        'LocalTime?': type(BooleanSchema).and(
          type('unknown').describe(
            "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
          ),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
          ),
        ),
        'QuietTime?': type(QuietTimeSchema).and(
          type('unknown').describe(
            "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
          ),
        ),
        'RefreshFrequency?': type(StringSchema).and(
          type('unknown').describe(
            'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
          ),
        ),
        'Schedule?': type(JourneyScheduleSchema).and(
          type('unknown').describe('The schedule settings for the journey.'),
        ),
        'StartActivity?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
          ),
        ),
        'StartCondition?': type(StartConditionSchema).and(
          type('unknown').describe(
            'The segment that defines which users are participants in the journey.',
          ),
        ),
        'State?': type(StateSchema).and(
          type('unknown').describe(
            "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
          ),
        ),
        'WaitForQuietTime?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
          ),
        ),
        'RefreshOnSegmentUpdate?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether a journey should be refreshed on segment update.',
          ),
        ),
        'JourneyChannelSettings?': type(JourneyChannelSettingsSchema).and(
          type('unknown').describe('The channel-specific configurations for the journey.'),
        ),
        'SendingSchedule?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
          ),
        ),
        'OpenHours?': type(OpenHoursSchema).and(
          type('unknown').describe(
            'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
        'ClosedDays?': type(ClosedDaysSchema).and(
          type('unknown').describe(
            'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
      }).describe('Specifies the configuration and other settings for a journey.'),
    })['~standard'],
  },
  response: { '~standard': UpdateJourneyResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'journey-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteJourneyResponseSchema['~standard'] },
})

export const getV1RecommendersRecommenderIdHandler = defineHandler({
  param: { '~standard': type({ 'recommender-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRecommenderConfigurationResponseSchema['~standard'] },
})

export const putV1RecommendersRecommenderIdHandler = defineHandler({
  param: { '~standard': type({ 'recommender-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      UpdateRecommenderConfiguration: type({
        'Attributes?': type(MapOfStringSchema).and(
          type('unknown').describe(
            "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
          ),
        ),
        'Description?': type(StringSchema).and(
          type('unknown').describe(
            'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
          ),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
          ),
        ),
        'RecommendationProviderIdType?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          ),
        ),
        'RecommendationProviderRoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
          ),
        ),
        'RecommendationProviderUri?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
          ),
        ),
        'RecommendationTransformerUri?': type(StringSchema).and(
          type('unknown').describe(
            "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
          ),
        ),
        'RecommendationsDisplayName?': type(StringSchema).and(
          type('unknown').describe(
            "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
          ),
        ),
        'RecommendationsPerMessage?': type(IntegerSchema).and(
          type('unknown').describe(
            '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
          ),
        ),
      }).describe(
        'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateRecommenderConfigurationResponseSchema['~standard'] },
})

export const deleteV1RecommendersRecommenderIdHandler = defineHandler({
  param: { '~standard': type({ 'recommender-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteRecommenderConfigurationResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'segment-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSegmentResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'segment-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteSegmentRequest: type({
        'Dimensions?': type(SegmentDimensionsSchema).and(
          type('unknown').describe('The criteria that define the dimensions for the segment.'),
        ),
        'Name?': type(StringSchema).and(type('unknown').describe('The name of the segment.')),
        'SegmentGroups?': type(SegmentGroupListSchema).and(
          type('unknown').describe(
            "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
          ),
        ),
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      }).describe(
        'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSegmentResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'segment-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSegmentResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSmsChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SMSChannelRequest: type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the SMS channel for the application.',
          ),
        ),
        'SenderId?': type(StringSchema).and(
          type('unknown').describe(
            "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
          ),
        ),
        'ShortCode?': type(StringSchema).and(
          type('unknown').describe(
            'The registered short code that you want to use when you send messages through the SMS channel.',
          ),
        ),
      }).describe('Specifies the status and settings of the SMS channel for an application.'),
    })['~standard'],
  },
  response: { '~standard': UpdateSmsChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSmsChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'user-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetUserEndpointsResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'user-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteUserEndpointsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetVoiceChannelResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      VoiceChannelRequest: type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable the voice channel for the application.',
          ),
        ),
      }).describe('Specifies the status and settings of the voice channel for an application.'),
    })['~standard'],
  },
  response: { '~standard': UpdateVoiceChannelResponseSchema['~standard'] },
})

export const deleteV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteVoiceChannelResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdKpisDaterangeKpiNameHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'kpi-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'end-time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'next-token?': 'string',
      'page-size?': 'string',
      'start-time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApplicationDateRangeKpiResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSettingsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApplicationSettingsResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdSettingsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WriteApplicationSettingsRequest: type({
        'CampaignHook?': type(CampaignHookSchema).and(
          type('unknown').describe(
            '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
          ),
        ),
        'CloudWatchMetricsEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
          ),
        ),
        'EventTaggingEnabled?': BooleanSchema,
        'Limits?': type(CampaignLimitsSchema).and(
          type('unknown').describe(
            'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
          ),
        ),
        'QuietTime?': type(QuietTimeSchema).and(
          type('unknown').describe(
            '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
          ),
        ),
      }).describe('Specifies the default settings for an application.'),
    })['~standard'],
  },
  response: { '~standard': UpdateApplicationSettingsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdCampaignsCampaignIdActivitiesHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'campaign-id': 'string' })['~standard'],
  },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCampaignActivitiesResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameHandler = defineHandler({
  param: {
    '~standard': type({
      'application-id': 'string',
      'campaign-id': 'string',
      'kpi-name': 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'end-time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'next-token?': 'string',
      'page-size?': 'string',
      'start-time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCampaignDateRangeKpiResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'campaign-id': 'string', version: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCampaignVersionResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'campaign-id': 'string' })['~standard'],
  },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCampaignVersionsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdChannelsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChannelsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJobsExportJobIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'job-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExportJobResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJobsImportJobIdHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'job-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImportJobResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdEndpointsEndpointIdInappmessagesHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'endpoint-id': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetInAppMessagesResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'journey-id': 'string', 'kpi-name': 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'end-time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'next-token?': 'string',
      'page-size?': 'string',
      'start-time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetJourneyDateRangeKpiResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsHandler =
  defineHandler({
    param: {
      '~standard': type({
        'application-id': 'string',
        'journey-activity-id': 'string',
        'journey-id': 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'next-token?': 'string', 'page-size?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetJourneyExecutionActivityMetricsResponseSchema['~standard'] },
  })

export const getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'journey-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'next-token?': 'string', 'page-size?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetJourneyExecutionMetricsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSegmentsSegmentIdJobsExportHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'segment-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSegmentExportJobsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSegmentsSegmentIdJobsImportHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'segment-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSegmentImportJobsResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'segment-id': 'string', version: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSegmentVersionResponseSchema['~standard'] },
})

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'segment-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-size?': 'string', 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSegmentVersionsResponseSchema['~standard'] },
})

export const getV1TagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postV1TagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TagsModel: type({
        'tags?': type(MapOfStringSchema).and(
          type('unknown').describe(
            '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
          ),
        ),
      }).describe(
        'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
      ),
    })['~standard'],
  },
})

export const getV1TemplatesTemplateNameTemplateTypeVersionsHandler = defineHandler({
  param: {
    '~standard': type({ 'template-name': 'string', 'template-type': 'string' })['~standard'],
  },
  query: { '~standard': type({ 'next-token?': 'string', 'page-size?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTemplateVersionsResponseSchema['~standard'] },
})

export const getV1TemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'next-token?': 'string',
      'page-size?': 'string',
      'prefix?': 'string',
      'template-type?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTemplatesResponseSchema['~standard'] },
})

export const postV1PhoneNumberValidateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      NumberValidateRequest: type({
        'IsoCountryCode?': type(StringSchema).and(
          type('unknown').describe(
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
          ),
        ),
        'PhoneNumber?': type(StringSchema).and(
          type('unknown').describe(
            'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
          ),
        ),
      }).describe('Specifies a phone number to validate and retrieve information about.'),
    })['~standard'],
  },
  response: { '~standard': PhoneNumberValidateResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdEventsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      EventsRequest: type({
        'BatchItem?': type(MapOfEventsBatchSchema).and(
          type('unknown').describe(
            'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
          ),
        ),
      }).describe('Specifies a batch of events to process.'),
    })['~standard'],
  },
  response: { '~standard': PutEventsResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdAttributesAttributeTypeHandler = defineHandler({
  param: {
    '~standard': type({ 'application-id': 'string', 'attribute-type': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      UpdateAttributesRequest: type({
        'Blacklist?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
          ),
        ),
      }).describe(
        'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
      ),
    })['~standard'],
  },
  response: { '~standard': RemoveAttributesResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdMessagesHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      MessageRequest: type({
        'Addresses?': type(MapOfAddressConfigurationSchema).and(
          type('unknown').describe(
            'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
          ),
        ),
        'Context?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
          ),
        ),
        'Endpoints?': type(MapOfEndpointSendConfigurationSchema).and(
          type('unknown').describe(
            'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
          ),
        ),
        'MessageConfiguration?': type(DirectMessageConfigurationSchema).and(
          type('unknown').describe(
            'The settings and content for the default message and any default messages that you defined for specific channels.',
          ),
        ),
        'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
          type('unknown').describe('The message template to use for the message.'),
        ),
        'TraceId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for tracing the message. This identifier is visible to message recipients.',
          ),
        ),
      }).describe('Specifies the configuration and other settings for a message.'),
    })['~standard'],
  },
  response: { '~standard': SendMessagesResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdOtpHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SendOTPMessageRequestParameters: type({
        'AllowedAttempts?': type(IntegerSchema).and(
          type('unknown').describe('The attempts allowed to validate an OTP.'),
        ),
        'BrandName?': type(StringSchema).and(
          type('unknown').describe(
            'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
          ),
        ),
        'Channel?': type(StringSchema).and(
          type('unknown').describe('Channel type for the OTP message. Supported values: [SMS].'),
        ),
        'CodeLength?': type(IntegerSchema).and(
          type('unknown').describe('The number of characters in the generated OTP.'),
        ),
        'DestinationIdentity?': type(StringSchema).and(
          type('unknown').describe('The destination identity to send OTP to.'),
        ),
        'EntityId?': type(StringSchema).and(
          type('unknown').describe(
            'A unique Entity ID received from DLT after entity registration is approved.',
          ),
        ),
        'Language?': type(StringSchema).and(
          type('unknown').describe(
            'The language to be used for the outgoing message body containing the OTP.',
          ),
        ),
        'OriginationIdentity?': type(StringSchema).and(
          type('unknown').describe('The origination identity used to send OTP from.'),
        ),
        'ReferenceId?': type(StringSchema).and(
          type('unknown').describe(
            'Developer-specified reference identifier. Required to match during OTP verification.',
          ),
        ),
        'TemplateId?': type(StringSchema).and(
          type('unknown').describe(
            'A unique Template ID received from DLT after entity registration is approved.',
          ),
        ),
        'ValidityPeriod?': type(IntegerSchema).and(
          type('unknown').describe('The time in minutes before the OTP is no longer valid.'),
        ),
      }).describe('Send OTP message request parameters.'),
    })['~standard'],
  },
  response: { '~standard': SendOTPMessageResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdUsersMessagesHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SendUsersMessageRequest: type({
        'Context?': type(MapOfStringSchema).and(
          type('unknown').describe(
            'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
          ),
        ),
        'MessageConfiguration?': type(DirectMessageConfigurationSchema).and(
          type('unknown').describe(
            'The settings and content for the default message and any default messages that you defined for specific channels.',
          ),
        ),
        'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
          type('unknown').describe('The message template to use for the message.'),
        ),
        'TraceId?': type(StringSchema).and(
          type('unknown').describe(
            'The unique identifier for tracing the message. This identifier is visible to message recipients.',
          ),
        ),
        'Users?': type(MapOfEndpointSendConfigurationSchema).and(
          type('unknown').describe(
            'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
          ),
        ),
      }).describe(
        'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
      ),
    })['~standard'],
  },
  response: { '~standard': SendUsersMessagesResponseSchema['~standard'] },
})

export const deleteV1TagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const putV1AppsApplicationIdEndpointsHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      EndpointBatchRequest: type({
        'Item?': type(ListOfEndpointBatchItemSchema).and(
          type('unknown').describe(
            'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
          ),
        ),
      }).describe(
        'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateEndpointsBatchResponseSchema['~standard'] },
})

export const putV1AppsApplicationIdJourneysJourneyIdStateHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string', 'journey-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      JourneyStateRequest: type({
        'State?': type(StateSchema).and(
          type('unknown').describe(
            "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
          ),
        ),
      }).describe('Changes the status of a journey.'),
    })['~standard'],
  },
  response: { '~standard': UpdateJourneyStateResponseSchema['~standard'] },
})

export const putV1TemplatesTemplateNameTemplateTypeActiveVersionHandler = defineHandler({
  param: {
    '~standard': type({ 'template-name': 'string', 'template-type': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TemplateActiveVersionRequest: type({
        'Version?': type(StringSchema).and(
          type('unknown').describe(
            'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
          ),
        ),
      }).describe(
        'Specifies which version of a message template to use as the active version of the template.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateTemplateActiveVersionResponseSchema['~standard'] },
})

export const postV1AppsApplicationIdVerifyOtpHandler = defineHandler({
  param: { '~standard': type({ 'application-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      VerifyOTPMessageRequestParameters: type({
        'DestinationIdentity?': type(StringSchema).and(
          type('unknown').describe('The destination identity to send OTP to.'),
        ),
        'Otp?': type(StringSchema).and(
          type('unknown').describe('The OTP the end user provided for verification.'),
        ),
        'ReferenceId?': type(StringSchema).and(
          type('unknown').describe(
            'The reference identifier provided when the OTP was previously sent.',
          ),
        ),
      }).describe('Verify OTP message request.'),
    })['~standard'],
  },
  response: { '~standard': VerifyOTPMessageResponseSchema['~standard'] },
})
