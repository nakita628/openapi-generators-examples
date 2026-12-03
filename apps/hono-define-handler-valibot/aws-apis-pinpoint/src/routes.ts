import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const ApplicationResponseSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the application.')),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the application. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the Application was created.')),
      ]),
    ),
  }),
  v.description('Provides information about an application.'),
)

export type ApplicationResponse = v.InferOutput<typeof ApplicationResponseSchema>

export const CreateAppResponseSchema = v.object({ ApplicationResponse: ApplicationResponseSchema })

export type CreateAppResponse = v.InferOutput<typeof CreateAppResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const PayloadTooLargeExceptionSchema = v.any()

export type PayloadTooLargeException = v.InferOutput<typeof PayloadTooLargeExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const MethodNotAllowedExceptionSchema = v.any()

export type MethodNotAllowedException = v.InferOutput<typeof MethodNotAllowedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const EndpointTypesElementSchema = v.picklist([
  'PUSH',
  'GCM',
  'APNS',
  'APNS_SANDBOX',
  'APNS_VOIP',
  'APNS_VOIP_SANDBOX',
  'ADM',
  'SMS',
  'VOICE',
  'EMAIL',
  'BAIDU',
  'CUSTOM',
  'IN_APP',
])

export type EndpointTypesElement = v.InferOutput<typeof EndpointTypesElementSchema>

export const ListOfEndpointTypesElementSchema = v.array(EndpointTypesElementSchema)

export type ListOfEndpointTypesElement = v.InferOutput<typeof ListOfEndpointTypesElementSchema>

export const CustomDeliveryConfigurationSchema = v.pipe(
  v.object({
    DeliveryUri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul> ',
        ),
      ),
    ]),
    EndpointTypes: v.optional(
      v.intersect([
        ListOfEndpointTypesElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of endpoints to send the campaign or treatment to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the delivery configuration settings for sending a campaign or campaign treatment through a custom channel. This object is required if you use the CampaignCustomMessage object to define the message to send for the campaign or campaign treatment.',
  ),
)

export type CustomDeliveryConfiguration = v.InferOutput<typeof CustomDeliveryConfigurationSchema>

export const ActionSchema = v.picklist(['OPEN_APP', 'DEEP_LINK', 'URL'])

export type Action = v.InferOutput<typeof ActionSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of iOS and Android.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The body of the notification message. The maximum number of characters is 200.',
          ),
        ),
      ]),
      ImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the image to display as the push-notification icon, such as the icon for the app.',
          ),
        ),
      ]),
      ImageSmallIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the image to display as the small, push-notification icon, such as a small version of the icon for the app.',
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of an image to display in the push notification.')),
      ]),
      JsonBody: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The JSON payload to use for a silent push notification.')),
      ]),
      MediaUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The URL of the image or video to display in the push notification.'),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          ),
        ),
      ]),
      SilentPush: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration, displaying messages in an in-app message center, or supporting phone home functionality.",
          ),
        ),
      ]),
      TimeToLive: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of seconds that the push-notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to display above the notification message on a recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the content and settings for a push notification that's sent to recipients of a campaign.",
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const CampaignCustomMessageSchema = v.pipe(
  v.partial(
    v.object({
      Data: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the message. The maximum size is 5 KB.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the contents of a message that's sent through a custom channel to recipients of a campaign.",
  ),
)

export type CampaignCustomMessage = v.InferOutput<typeof CampaignCustomMessageSchema>

export const CampaignEmailMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The body of the email for recipients whose email clients don't render HTML content.",
          ),
        ),
      ]),
      FromAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The verified email address to send the email from. The default address is the FromAddress specified for the email channel for the application.',
          ),
        ),
      ]),
      HtmlBody: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The body of the email, in HTML format, for recipients whose email clients render HTML content.',
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The subject line, or title, of the email.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the content and "From" address for an email message that\'s sent to recipients of a campaign.',
  ),
)

export type CampaignEmailMessage = v.InferOutput<typeof CampaignEmailMessageSchema>

export const MessageTypeSchema = v.picklist(['TRANSACTIONAL', 'PROMOTIONAL'])

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const CampaignSmsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the SMS message.')),
      ]),
      MessageType: v.intersect([
        MessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
          ),
        ),
      ]),
      OriginationNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
          ),
        ),
      ]),
      SenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sender ID to display on recipients' devices when they receive the SMS message.",
          ),
        ),
      ]),
      EntityId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
          ),
        ),
      ]),
      TemplateId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template ID received from the regulatory body for sending SMS in your country.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the content and settings for an SMS message that's sent to recipients of a campaign.",
  ),
)

export type CampaignSmsMessage = v.InferOutput<typeof CampaignSmsMessageSchema>

export const AlignmentSchema = v.picklist(['LEFT', 'CENTER', 'RIGHT'])

export type Alignment = v.InferOutput<typeof AlignmentSchema>

export const InAppMessageBodyConfigSchema = v.pipe(
  v.object({
    Alignment: v.intersect([
      AlignmentSchema,
      v.pipe(
        v.any(),
        v.description('The alignment of the text. Valid values: LEFT, CENTER, RIGHT.'),
      ),
    ]),
    Body: v.intersect([StringSchema, v.pipe(v.any(), v.description('Message Body.'))]),
    TextColor: v.intersect([StringSchema, v.pipe(v.any(), v.description('The text color.'))]),
  }),
  v.description('Text config for Message Body.'),
)

export type InAppMessageBodyConfig = v.InferOutput<typeof InAppMessageBodyConfigSchema>

export const InAppMessageHeaderConfigSchema = v.pipe(
  v.object({
    Alignment: v.intersect([
      AlignmentSchema,
      v.pipe(
        v.any(),
        v.description('The alignment of the text. Valid values: LEFT, CENTER, RIGHT.'),
      ),
    ]),
    Header: v.intersect([StringSchema, v.pipe(v.any(), v.description('Message Header.'))]),
    TextColor: v.intersect([StringSchema, v.pipe(v.any(), v.description('The text color.'))]),
  }),
  v.description('Text config for Message Header.'),
)

export type InAppMessageHeaderConfig = v.InferOutput<typeof InAppMessageHeaderConfigSchema>

export const ButtonActionSchema = v.picklist(['LINK', 'DEEP_LINK', 'CLOSE'])

export type ButtonAction = v.InferOutput<typeof ButtonActionSchema>

export const OverrideButtonConfigurationSchema = v.pipe(
  v.object({
    ButtonAction: v.intersect([
      ButtonActionSchema,
      v.pipe(v.any(), v.description('Action triggered by the button.')),
    ]),
    Link: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Button destination.'))]),
    ),
  }),
  v.description('Override button configuration.'),
)

export type OverrideButtonConfiguration = v.InferOutput<typeof OverrideButtonConfigurationSchema>

export const DefaultButtonConfigurationSchema = v.pipe(
  v.object({
    BackgroundColor: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The background color of the button.')),
      ]),
    ),
    BorderRadius: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The border radius of the button.')),
      ]),
    ),
    ButtonAction: v.intersect([
      ButtonActionSchema,
      v.pipe(v.any(), v.description('Action triggered by the button.')),
    ]),
    Link: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Button destination.'))]),
    ),
    Text: v.intersect([StringSchema, v.pipe(v.any(), v.description('Button text.'))]),
    TextColor: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The text color of the button.'))]),
    ),
  }),
  v.description('Default button configuration.'),
)

export type DefaultButtonConfiguration = v.InferOutput<typeof DefaultButtonConfigurationSchema>

export const InAppMessageButtonSchema = v.pipe(
  v.partial(
    v.object({
      Android: v.intersect([
        OverrideButtonConfigurationSchema,
        v.pipe(v.any(), v.description('Default button content.')),
      ]),
      DefaultConfig: v.intersect([
        DefaultButtonConfigurationSchema,
        v.pipe(v.any(), v.description('Default button content.')),
      ]),
      IOS: v.intersect([
        OverrideButtonConfigurationSchema,
        v.pipe(v.any(), v.description('Default button content.')),
      ]),
      Web: v.intersect([
        OverrideButtonConfigurationSchema,
        v.pipe(v.any(), v.description('Default button content.')),
      ]),
    }),
  ),
  v.description('Button Config for an in-app message.'),
)

export type InAppMessageButton = v.InferOutput<typeof InAppMessageButtonSchema>

export const InAppMessageContentSchema = v.pipe(
  v.partial(
    v.object({
      BackgroundColor: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The background color for the message.')),
      ]),
      BodyConfig: v.intersect([
        InAppMessageBodyConfigSchema,
        v.pipe(v.any(), v.description('The configuration for the message body.')),
      ]),
      HeaderConfig: v.intersect([
        InAppMessageHeaderConfigSchema,
        v.pipe(v.any(), v.description('The configuration for the message header.')),
      ]),
      ImageUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The image url for the background of message.')),
      ]),
      PrimaryBtn: v.intersect([
        InAppMessageButtonSchema,
        v.pipe(v.any(), v.description('The first button inside the message.')),
      ]),
      SecondaryBtn: v.intersect([
        InAppMessageButtonSchema,
        v.pipe(v.any(), v.description('The second button inside message.')),
      ]),
    }),
  ),
  v.description('The configuration for the message content.'),
)

export type InAppMessageContent = v.InferOutput<typeof InAppMessageContentSchema>

export const ListOfInAppMessageContentSchema = v.array(InAppMessageContentSchema)

export type ListOfInAppMessageContent = v.InferOutput<typeof ListOfInAppMessageContentSchema>

export const LayoutSchema = v.picklist([
  'BOTTOM_BANNER',
  'TOP_BANNER',
  'OVERLAYS',
  'MOBILE_FEED',
  'MIDDLE_BANNER',
  'CAROUSEL',
])

export type Layout = v.InferOutput<typeof LayoutSchema>

export const CampaignInAppMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message body of the notification, the email body or the text message.',
          ),
        ),
      ]),
      Content: v.intersect([
        ListOfInAppMessageContentSchema,
        v.pipe(v.any(), v.description('In-app message content.')),
      ]),
      CustomConfig: v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('Custom config to be sent to client.')),
      ]),
      Layout: v.intersect([LayoutSchema, v.pipe(v.any(), v.description('In-app message layout.'))]),
    }),
  ),
  v.description('In-app message configuration.'),
)

export type CampaignInAppMessage = v.InferOutput<typeof CampaignInAppMessageSchema>

export const MessageConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ADMMessage: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that the campaign sends through the ADM (Amazon Device Messaging) channel. If specified, this message overrides the default message.',
          ),
        ),
      ]),
      APNSMessage: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that the campaign sends through the APNs (Apple Push Notification service) channel. If specified, this message overrides the default message.',
          ),
        ),
      ]),
      BaiduMessage: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that the campaign sends through the Baidu (Baidu Cloud Push) channel. If specified, this message overrides the default message.',
          ),
        ),
      ]),
      CustomMessage: v.intersect([
        CampaignCustomMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The message that the campaign sends through a custom channel, as specified by the delivery configuration (CustomDeliveryConfiguration) settings for the campaign. If specified, this message overrides the default message.</p> ',
          ),
        ),
      ]),
      DefaultMessage: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message that the campaign sends through all the channels that are configured for the campaign.',
          ),
        ),
      ]),
      EmailMessage: v.intersect([
        CampaignEmailMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that the campaign sends through the email channel. If specified, this message overrides the default message.',
          ),
        ),
      ]),
      GCMMessage: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that the campaign sends through the GCM channel, which enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. If specified, this message overrides the default message.',
          ),
        ),
      ]),
      SMSMessage: v.intersect([
        CampaignSmsMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that the campaign sends through the SMS channel. If specified, this message overrides the default message.',
          ),
        ),
      ]),
      InAppMessage: v.intersect([
        CampaignInAppMessageSchema,
        v.pipe(v.any(), v.description('The in-app message configuration.')),
      ]),
    }),
  ),
  v.description('Specifies the message configuration settings for a campaign.'),
)

export type MessageConfiguration = v.InferOutput<typeof MessageConfigurationSchema>

export const AttributeTypeSchema = v.picklist([
  'INCLUSIVE',
  'EXCLUSIVE',
  'CONTAINS',
  'BEFORE',
  'AFTER',
  'ON',
  'BETWEEN',
])

export type AttributeType = v.InferOutput<typeof AttributeTypeSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const AttributeDimensionSchema = v.pipe(
  v.object({
    AttributeType: v.optional(
      v.intersect([
        AttributeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of segment dimension to use. Valid values are: <ul><li>INCLUSIVE - endpoints that have attributes matching the values are included in the segment.</li><li>EXCLUSIVE - endpoints that have attributes matching the values are excluded in the segment.</li><li>CONTAINS - endpoints that have attributes' substrings match the values are included in the segment.</li><li>BEFORE - endpoints with attributes read as ISO_INSTANT datetimes before the value are included in the segment.</li><li>AFTER - endpoints with attributes read as ISO_INSTANT datetimes after the value are included in the segment.</li><li>ON - endpoints with attributes read as ISO_INSTANT dates on the value are included in the segment. Time is ignored in this comparison.</li><li>BETWEEN - endpoints with attributes read as ISO_INSTANT datetimes between the values are included in the segment.</li>",
          ),
        ),
      ]),
    ),
    Values: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The criteria values to use for the segment dimension. Depending on the value of the AttributeType property, endpoints are included or excluded from the segment if their attribute values match the criteria values.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies attribute-based criteria for including or excluding endpoints from a segment.',
  ),
)

export type AttributeDimension = v.InferOutput<typeof AttributeDimensionSchema>

export const MapOfAttributeDimensionSchema = v.record(v.string(), AttributeDimensionSchema)

export type MapOfAttributeDimension = v.InferOutput<typeof MapOfAttributeDimensionSchema>

export const DimensionTypeSchema = v.picklist(['INCLUSIVE', 'EXCLUSIVE'])

export type DimensionType = v.InferOutput<typeof DimensionTypeSchema>

export const SetDimensionSchema = v.pipe(
  v.object({
    DimensionType: v.optional(
      v.intersect([
        DimensionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of segment dimension to use. Valid values are: INCLUSIVE, endpoints that match the criteria are included in the segment; and, EXCLUSIVE, endpoints that match the criteria are excluded from the segment.',
          ),
        ),
      ]),
    ),
    Values: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The criteria values to use for the segment dimension. Depending on the value of the DimensionType property, endpoints are included or excluded from the segment if their values match the criteria values.',
        ),
      ),
    ]),
  }),
  v.description('Specifies the dimension type and values for a segment dimension.'),
)

export type SetDimension = v.InferOutput<typeof SetDimensionSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const MetricDimensionSchema = v.pipe(
  v.object({
    ComparisonOperator: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operator to use when comparing metric values. Valid values are: GREATER_THAN, LESS_THAN, GREATER_THAN_OR_EQUAL, LESS_THAN_OR_EQUAL, and EQUAL.',
        ),
      ),
    ]),
    Value: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The value to compare.'))]),
  }),
  v.description(
    'Specifies metric-based criteria for including or excluding endpoints from a segment. These criteria derive from custom metrics that you define for endpoints.',
  ),
)

export type MetricDimension = v.InferOutput<typeof MetricDimensionSchema>

export const MapOfMetricDimensionSchema = v.record(v.string(), MetricDimensionSchema)

export type MapOfMetricDimension = v.InferOutput<typeof MapOfMetricDimensionSchema>

export const EventDimensionsSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        MapOfAttributeDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom attributes that your application reports to Amazon Pinpoint. You can use these attributes as selection criteria when you create an event filter.',
          ),
        ),
      ]),
      EventType: v.intersect([
        SetDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the event that causes the campaign to be sent or the journey activity to be performed. This can be a standard event that Amazon Pinpoint generates, such as _email.delivered. For campaigns, this can also be a custom event that\'s specific to your application. For information about standard events, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/event-streams.html">Streaming Amazon Pinpoint Events</a> in the <i>Amazon Pinpoint Developer Guide</i>.',
          ),
        ),
      ]),
      Metrics: v.intersect([
        MapOfMetricDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom metrics that your application reports to Amazon Pinpoint. You can use these metrics as selection criteria when you create an event filter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the dimensions for an event filter that determines when a campaign is sent or a journey activity is performed.',
  ),
)

export type EventDimensions = v.InferOutput<typeof EventDimensionsSchema>

export const FilterTypeSchema = v.picklist(['SYSTEM', 'ENDPOINT'])

export type FilterType = v.InferOutput<typeof FilterTypeSchema>

export const CampaignEventFilterSchema = v.pipe(
  v.object({
    Dimensions: v.intersect([
      EventDimensionsSchema,
      v.pipe(
        v.any(),
        v.description('The dimension settings of the event filter for the campaign.'),
      ),
    ]),
    FilterType: v.intersect([
      FilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of event that causes the campaign to be sent. Valid values are: SYSTEM, sends the campaign when a system event occurs; and, ENDPOINT, sends the campaign when an endpoint event (<link  linkend="apps-application-id-events">Events</link> resource) occurs.',
        ),
      ),
    ]),
  }),
  v.description('Specifies the settings for events that cause a campaign to be sent.'),
)

export type CampaignEventFilter = v.InferOutput<typeof CampaignEventFilterSchema>

export const FrequencySchema = v.picklist([
  'ONCE',
  'HOURLY',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
  'EVENT',
  'IN_APP_EVENT',
])

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const QuietTimeSchema = v.pipe(
  v.partial(
    v.object({
      End: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific time when quiet time ends. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
          ),
        ),
      ]),
      Start: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific time when quiet time begins. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the start and end times that define a time range when messages aren't sent to endpoints.",
  ),
)

export type QuietTime = v.InferOutput<typeof QuietTimeSchema>

export const ScheduleSchema = v.pipe(
  v.object({
    EndTime: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The scheduled time, in ISO 8601 format, when the campaign ended or will end.',
          ),
        ),
      ]),
    ),
    EventFilter: v.optional(
      v.intersect([
        CampaignEventFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of event that causes the campaign to be sent, if the value of the Frequency property is EVENT.',
          ),
        ),
      ]),
    ),
    Frequency: v.optional(
      v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how often the campaign is sent or whether the campaign is sent in response to a specific event.',
          ),
        ),
      ]),
    ),
    IsLocalTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the start and end times for the campaign schedule use each recipient's local time. To base the schedule on each recipient's local time, set this value to true.",
          ),
        ),
      ]),
    ),
    QuietTime: v.optional(
      v.intersect([
        QuietTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default quiet time for the campaign. Quiet time is a specific time range when a campaign doesn't send messages to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the campaign.</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the campaign.</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from the campaign, even if quiet time is enabled.</p>",
          ),
        ),
      ]),
    ),
    StartTime: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scheduled time when the campaign began or will begin. Valid values are: IMMEDIATE, to start the campaign immediately; or, a specific time in ISO 8601 format.',
        ),
      ),
    ]),
    Timezone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting UTC offset for the campaign schedule, if the value of the IsLocalTime property is true. Valid values are: UTC, UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05,\n                  UTC+05:30, UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+13, UTC-02, UTC-03, UTC-04, UTC-05, UTC-06,\n                  UTC-07, UTC-08, UTC-09, UTC-10, and UTC-11.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the schedule settings for a campaign.'),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const CampaignStatusSchema = v.picklist([
  'SCHEDULED',
  'EXECUTING',
  'PENDING_NEXT_RUN',
  'COMPLETED',
  'PAUSED',
  'DELETED',
  'INVALID',
])

export type CampaignStatus = v.InferOutput<typeof CampaignStatusSchema>

export const CampaignStateSchema = v.pipe(
  v.partial(
    v.object({
      CampaignStatus: v.intersect([
        CampaignStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the campaign, or the current status of a treatment that belongs to an A/B test campaign.</p> <p>If a campaign uses A/B testing, the campaign has a status of COMPLETED only if all campaign treatments have a status of COMPLETED. If you delete the segment that's associated with a campaign, the campaign fails and has a status of DELETED.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the status of a campaign.'),
)

export type CampaignState = v.InferOutput<typeof CampaignStateSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the message template to use for the message. If specified, this value must match the name of an existing message template.',
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the name and version of the message template to use for the message.'),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EmailTemplate: v.intersect([
        TemplateSchema,
        v.pipe(v.any(), v.description('The email template to use for the message.')),
      ]),
      PushTemplate: v.intersect([
        TemplateSchema,
        v.pipe(v.any(), v.description('The push notification template to use for the message.')),
      ]),
      SMSTemplate: v.intersect([
        TemplateSchema,
        v.pipe(v.any(), v.description('The SMS template to use for the message.')),
      ]),
      VoiceTemplate: v.intersect([
        TemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The voice template to use for the message. This object isn't supported for campaigns.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the message template to use for the message, for each type of channel.'),
)

export type TemplateConfiguration = v.InferOutput<typeof TemplateConfigurationSchema>

export const TreatmentResourceSchema = v.pipe(
  v.object({
    CustomDeliveryConfiguration: v.optional(
      v.intersect([
        CustomDeliveryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the treatment.')),
    ]),
    MessageConfiguration: v.optional(
      v.intersect([
        MessageConfigurationSchema,
        v.pipe(v.any(), v.description('The message configuration settings for the treatment.')),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        ScheduleSchema,
        v.pipe(v.any(), v.description('The schedule settings for the treatment.')),
      ]),
    ),
    SizePercent: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The allocated percentage of users (segment members) that the treatment is sent to.',
        ),
      ),
    ]),
    State: v.optional(
      v.intersect([
        CampaignStateSchema,
        v.pipe(v.any(), v.description('The current status of the treatment.')),
      ]),
    ),
    TemplateConfiguration: v.optional(
      v.intersect([
        TemplateConfigurationSchema,
        v.pipe(v.any(), v.description('The message template to use for the treatment.')),
      ]),
    ),
    TreatmentDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the treatment.')),
      ]),
    ),
    TreatmentName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom name of the treatment.')),
      ]),
    ),
  }),
  v.description(
    "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  ),
)

export type TreatmentResource = v.InferOutput<typeof TreatmentResourceSchema>

export const ListOfTreatmentResourceSchema = v.array(TreatmentResourceSchema)

export type ListOfTreatmentResource = v.InferOutput<typeof ListOfTreatmentResourceSchema>

export const ModeSchema = v.picklist(['DELIVERY', 'FILTER'])

export type Mode = v.InferOutput<typeof ModeSchema>

export const CampaignHookSchema = v.pipe(
  v.partial(
    v.object({
      LambdaFunctionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to customize a segment for a campaign.',
          ),
        ),
      ]),
      Mode: v.intersect([
        ModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The mode that Amazon Pinpoint uses to invoke the AWS Lambda function. Possible values are:</p> <ul><li><p>FILTER - Invoke the function to customize the segment that's used by a campaign.</p></li> <li><p>DELIVERY - (Deprecated) Previously, invoked the function to send a campaign through a custom channel. This functionality is not supported anymore. To send a campaign through a custom channel, use the CustomDeliveryConfiguration and CampaignCustomMessage objects of the campaign.</p></li></ul>",
          ),
        ),
      ]),
      WebUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <p>The web URL that Amazon Pinpoint calls to invoke the AWS Lambda function over HTTPS.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies settings for invoking an AWS Lambda function that customizes a segment for a campaign.',
  ),
)

export type CampaignHook = v.InferOutput<typeof CampaignHookSchema>

export const CampaignLimitsSchema = v.pipe(
  v.partial(
    v.object({
      Daily: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of messages that a campaign can send to a single endpoint during a 24-hour period. For an application, this value specifies the default limit for the number of messages that campaigns and journeys can send to a single endpoint during a 24-hour period. The maximum value is 100.',
          ),
        ),
      ]),
      MaximumDuration: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of time, in seconds, that a campaign can attempt to deliver a message after the scheduled start time for the campaign. The minimum value is 60 seconds.',
          ),
        ),
      ]),
      MessagesPerSecond: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of messages that a campaign can send each second. For an application, this value specifies the default limit for the number of messages that campaigns can send each second. The minimum value is 50. The maximum value is 20,000.',
          ),
        ),
      ]),
      Total: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of messages that a campaign can send to a single endpoint during the course of the campaign. If a campaign recurs, this setting applies to all runs of the campaign. The maximum value is 100.',
          ),
        ),
      ]),
      Session: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum total number of messages that the campaign can send per user session.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'For a campaign, specifies limits on the messages that the campaign can send. For an application, specifies the default limits for messages that campaigns in the application can send.',
  ),
)

export type CampaignLimits = v.InferOutput<typeof CampaignLimitsSchema>

export const CampaignResponseSchema = v.pipe(
  v.object({
    AdditionalTreatments: v.optional(
      v.intersect([
        ListOfTreatmentResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of responses, one for each treatment that you defined for the campaign, in addition to the default treatment.',
          ),
        ),
      ]),
    ),
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the campaign applies to.'),
      ),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign.')),
    ]),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the campaign was created.'),
      ),
    ]),
    CustomDeliveryConfiguration: v.optional(
      v.intersect([
        CustomDeliveryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delivery configuration settings for sending the campaign through a custom channel.',
          ),
        ),
      ]),
    ),
    DefaultState: v.optional(
      v.intersect([
        CampaignStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the campaign's default treatment. This value exists only for campaigns that have more than one treatment.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the campaign.')),
      ]),
    ),
    HoldoutPercent: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
          ),
        ),
      ]),
    ),
    Hook: v.optional(
      v.intersect([
        CampaignHookSchema,
        v.pipe(
          v.any(),
          v.description(
            "The settings for the AWS Lambda function to use as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the campaign.')),
    ]),
    IsPaused: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the campaign is paused. A paused campaign doesn't run unless you resume it by changing this value to false.",
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the campaign was last modified.'),
      ),
    ]),
    Limits: v.optional(
      v.intersect([
        CampaignLimitsSchema,
        v.pipe(v.any(), v.description('The messaging limits for the campaign.')),
      ]),
    ),
    MessageConfiguration: v.optional(
      v.intersect([
        MessageConfigurationSchema,
        v.pipe(v.any(), v.description('The message configuration settings for the campaign.')),
      ]),
    ),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the campaign.'))]),
    ),
    Schedule: v.optional(
      v.intersect([
        ScheduleSchema,
        v.pipe(v.any(), v.description('The schedule settings for the campaign.')),
      ]),
    ),
    SegmentId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description("The unique identifier for the segment that's associated with the campaign."),
      ),
    ]),
    SegmentVersion: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description("The version number of the segment that's associated with the campaign."),
      ),
    ]),
    State: v.optional(
      v.intersect([
        CampaignStateSchema,
        v.pipe(v.any(), v.description('The current status of the campaign.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the campaign. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    TemplateConfiguration: v.optional(
      v.intersect([
        TemplateConfigurationSchema,
        v.pipe(v.any(), v.description('The message template that’s used for the campaign.')),
      ]),
    ),
    TreatmentDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The custom description of the default treatment for the campaign.'),
        ),
      ]),
    ),
    TreatmentName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
          ),
        ),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The version number of the campaign.')),
      ]),
    ),
    Priority: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status, configuration, and other settings for a campaign.',
  ),
)

export type CampaignResponse = v.InferOutput<typeof CampaignResponseSchema>

export const CreateCampaignResponseSchema = v.object({ CampaignResponse: CampaignResponseSchema })

export type CreateCampaignResponse = v.InferOutput<typeof CreateCampaignResponseSchema>

export const WriteTreatmentResourceSchema = v.pipe(
  v.object({
    CustomDeliveryConfiguration: v.optional(
      v.intersect([
        CustomDeliveryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
          ),
        ),
      ]),
    ),
    MessageConfiguration: v.optional(
      v.intersect([
        MessageConfigurationSchema,
        v.pipe(v.any(), v.description('The message configuration settings for the treatment.')),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        ScheduleSchema,
        v.pipe(v.any(), v.description('The schedule settings for the treatment.')),
      ]),
    ),
    SizePercent: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The allocated percentage of users (segment members) to send the treatment to.',
        ),
      ),
    ]),
    TemplateConfiguration: v.optional(
      v.intersect([
        TemplateConfigurationSchema,
        v.pipe(v.any(), v.description('The message template to use for the treatment.')),
      ]),
    ),
    TreatmentDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom description of the treatment.')),
      ]),
    ),
    TreatmentName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom name for the treatment.')),
      ]),
    ),
  }),
  v.description(
    "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  ),
)

export type WriteTreatmentResource = v.InferOutput<typeof WriteTreatmentResourceSchema>

export const ListOfWriteTreatmentResourceSchema = v.array(WriteTreatmentResourceSchema)

export type ListOfWriteTreatmentResource = v.InferOutput<typeof ListOfWriteTreatmentResourceSchema>

export const CreateTemplateMessageBodySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the message template that was created.'),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message that's returned from the API for the request to create the message template.",
          ),
        ),
      ]),
      RequestID: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the request to create the message template.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a request to create a message template.'),
)

export type CreateTemplateMessageBody = v.InferOutput<typeof CreateTemplateMessageBodySchema>

export const CreateEmailTemplateResponseSchema = v.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateEmailTemplateResponse = v.InferOutput<typeof CreateEmailTemplateResponseSchema>

export const ExportJobResourceSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location where the endpoint definitions were exported to.',
        ),
      ),
    ]),
    S3UrlPrefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where the endpoint definitions were exported to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
        ),
      ),
    ]),
    SegmentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier for the segment that the endpoint definitions were exported from. If this value isn't present, Amazon Pinpoint exported definitions for all the endpoints that are associated with the application.",
          ),
        ),
      ]),
    ),
    SegmentVersion: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the segment that the endpoint definitions were exported from.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the resource settings for a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  ),
)

export type ExportJobResource = v.InferOutput<typeof ExportJobResourceSchema>

export const JobStatusSchema = v.picklist([
  'CREATED',
  'PREPARING_FOR_INITIALIZATION',
  'INITIALIZING',
  'PROCESSING',
  'PENDING_JOB',
  'COMPLETING',
  'COMPLETED',
  'FAILING',
  'FAILED',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const ExportJobResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unique identifier for the application that's associated with the export job.",
        ),
      ),
    ]),
    CompletedPieces: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of pieces that were processed successfully (completed) by the export job, as of the time of the request.',
          ),
        ),
      ]),
    ),
    CompletionDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the export job was completed.'),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the export job was created.'),
      ),
    ]),
    Definition: v.intersect([
      ExportJobResourceSchema,
      v.pipe(v.any(), v.description('The resource settings that apply to the export job.')),
    ]),
    FailedPieces: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of pieces that weren't processed successfully (failed) by the export job, as of the time of the request.",
          ),
        ),
      ]),
    ),
    Failures: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the export job, if any.",
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the export job.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the export job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
        ),
      ),
    ]),
    TotalFailures: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of endpoint definitions that weren't processed successfully (failed) by the export job, typically because an error, such as a syntax error, occurred.",
          ),
        ),
      ]),
    ),
    TotalPieces: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of pieces that must be processed to complete the export job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the export job.',
          ),
        ),
      ]),
    ),
    TotalProcessed: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of endpoint definitions that were processed by the export job.',
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The job type. This value is EXPORT for export jobs.')),
    ]),
  }),
  v.description(
    'Provides information about the status and settings of a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  ),
)

export type ExportJobResponse = v.InferOutput<typeof ExportJobResponseSchema>

export const CreateExportJobResponseSchema = v.object({
  ExportJobResponse: ExportJobResponseSchema,
})

export type CreateExportJobResponse = v.InferOutput<typeof CreateExportJobResponseSchema>

export const FormatSchema = v.picklist(['CSV', 'JSON'])

export type Format = v.InferOutput<typeof FormatSchema>

export const ImportJobResourceSchema = v.pipe(
  v.object({
    DefineSegment: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the import job creates a segment that contains the endpoints, when the endpoint definitions are imported.',
          ),
        ),
      ]),
    ),
    ExternalId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          ),
        ),
      ]),
    ),
    Format: v.intersect([
      FormatSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.</p> <p>If the files are stored in an Amazon S3 location and that location contains multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.</p>',
        ),
      ),
    ]),
    RegisterEndpoints: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the import job registers the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
          ),
        ),
      ]),
    ),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
        ),
      ),
    ]),
    S3Url: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
        ),
      ),
    ]),
    SegmentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the segment that the import job updates or adds endpoint definitions to, if the import job updates an existing segment.',
          ),
        ),
      ]),
    ),
    SegmentName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the resource settings for a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  ),
)

export type ImportJobResource = v.InferOutput<typeof ImportJobResourceSchema>

export const ImportJobResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unique identifier for the application that's associated with the import job.",
        ),
      ),
    ]),
    CompletedPieces: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of pieces that were processed successfully (completed) by the import job, as of the time of the request.',
          ),
        ),
      ]),
    ),
    CompletionDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the import job was completed.'),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the import job was created.'),
      ),
    ]),
    Definition: v.intersect([
      ImportJobResourceSchema,
      v.pipe(v.any(), v.description('The resource settings that apply to the import job.')),
    ]),
    FailedPieces: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of pieces that weren't processed successfully (failed) by the import job, as of the time of the request.",
          ),
        ),
      ]),
    ),
    Failures: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the import job, if any.",
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the import job.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the import job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
        ),
      ),
    ]),
    TotalFailures: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of endpoint definitions that weren't processed successfully (failed) by the import job, typically because an error, such as a syntax error, occurred.",
          ),
        ),
      ]),
    ),
    TotalPieces: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of pieces that must be processed to complete the import job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the import job.',
          ),
        ),
      ]),
    ),
    TotalProcessed: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of endpoint definitions that were processed by the import job.',
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The job type. This value is IMPORT for import jobs.')),
    ]),
  }),
  v.description(
    'Provides information about the status and settings of a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  ),
)

export type ImportJobResponse = v.InferOutput<typeof ImportJobResponseSchema>

export const CreateImportJobResponseSchema = v.object({
  ImportJobResponse: ImportJobResponseSchema,
})

export type CreateImportJobResponse = v.InferOutput<typeof CreateImportJobResponseSchema>

export const TemplateCreateMessageBodySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the message template that was created.'),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message that's returned from the API for the request to create the message template.",
          ),
        ),
      ]),
      RequestID: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the request to create the message template.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a request to create a message template.'),
)

export type TemplateCreateMessageBody = v.InferOutput<typeof TemplateCreateMessageBodySchema>

export const CreateInAppTemplateResponseSchema = v.object({
  TemplateCreateMessageBody: TemplateCreateMessageBodySchema,
})

export type CreateInAppTemplateResponse = v.InferOutput<typeof CreateInAppTemplateResponseSchema>

export const JourneyCustomMessageSchema = v.pipe(
  v.partial(
    v.object({
      Data: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message content that's passed to an AWS Lambda function or to a web hook.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the message content for a custom channel message that's sent to participants in a journey.",
  ),
)

export type JourneyCustomMessage = v.InferOutput<typeof JourneyCustomMessageSchema>

export const CustomMessageActivitySchema = v.pipe(
  v.partial(
    v.object({
      DeliveryUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul>',
          ),
        ),
      ]),
      EndpointTypes: v.intersect([
        ListOfEndpointTypesElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of endpoints to send the custom message to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
          ),
        ),
      ]),
      MessageConfig: v.intersect([
        JourneyCustomMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the message data included in a custom channel message that's sent to participants in a journey.",
          ),
        ),
      ]),
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after Amazon Pinpoint calls the AWS Lambda function or web hook.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the custom message template to use for the message. If specified, this value must match the name of an existing message template.',
          ),
        ),
      ]),
      TemplateVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
  ),
)

export type CustomMessageActivity = v.InferOutput<typeof CustomMessageActivitySchema>

export const EventConditionSchema = v.pipe(
  v.partial(
    v.object({
      Dimensions: v.intersect([
        EventDimensionsSchema,
        v.pipe(
          v.any(),
          v.description('The dimensions for the event filter to use for the activity.'),
        ),
      ]),
      MessageActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message identifier (message_id) for the message to use when determining whether message events meet the condition.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the conditions to evaluate for an event that applies to an activity in a journey.',
  ),
)

export type EventCondition = v.InferOutput<typeof EventConditionSchema>

export const SegmentConditionSchema = v.pipe(
  v.object({
    SegmentId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the segment to associate with the activity.'),
      ),
    ]),
  }),
  v.description('Specifies a segment to associate with an activity in a journey.'),
)

export type SegmentCondition = v.InferOutput<typeof SegmentConditionSchema>

export const DurationSchema = v.picklist(['HR_24', 'DAY_7', 'DAY_14', 'DAY_30'])

export type Duration = v.InferOutput<typeof DurationSchema>

export const RecencyTypeSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type RecencyType = v.InferOutput<typeof RecencyTypeSchema>

export const RecencyDimensionSchema = v.pipe(
  v.object({
    Duration: v.intersect([
      DurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The duration to use when determining whether an endpoint is active or inactive.',
        ),
      ),
    ]),
    RecencyType: v.intersect([
      RecencyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of recency dimension to use for the segment. Valid values are: ACTIVE, endpoints that were active within the specified duration are included in the segment; and, INACTIVE, endpoints that weren't active within the specified duration are included in the segment.",
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies criteria for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  ),
)

export type RecencyDimension = v.InferOutput<typeof RecencyDimensionSchema>

export const SegmentBehaviorsSchema = v.pipe(
  v.partial(
    v.object({
      Recency: v.intersect([
        RecencyDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dimension settings that are based on how recently an endpoint was active.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies dimension settings for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  ),
)

export type SegmentBehaviors = v.InferOutput<typeof SegmentBehaviorsSchema>

export const SegmentDemographicsSchema = v.pipe(
  v.partial(
    v.object({
      AppVersion: v.intersect([
        SetDimensionSchema,
        v.pipe(v.any(), v.description('The app version criteria for the segment.')),
      ]),
      Channel: v.intersect([
        SetDimensionSchema,
        v.pipe(v.any(), v.description('The channel criteria for the segment.')),
      ]),
      DeviceType: v.intersect([
        SetDimensionSchema,
        v.pipe(v.any(), v.description('The device type criteria for the segment.')),
      ]),
      Make: v.intersect([
        SetDimensionSchema,
        v.pipe(v.any(), v.description('The device make criteria for the segment.')),
      ]),
      Model: v.intersect([
        SetDimensionSchema,
        v.pipe(v.any(), v.description('The device model criteria for the segment.')),
      ]),
      Platform: v.intersect([
        SetDimensionSchema,
        v.pipe(v.any(), v.description('The device platform criteria for the segment.')),
      ]),
    }),
  ),
  v.description(
    'Specifies demographic-based dimension settings for including or excluding endpoints from a segment. These settings derive from characteristics of endpoint devices, such as platform, make, and model.',
  ),
)

export type SegmentDemographics = v.InferOutput<typeof SegmentDemographicsSchema>

export const GPSCoordinatesSchema = v.pipe(
  v.object({
    Latitude: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The latitude coordinate of the location.')),
    ]),
    Longitude: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The longitude coordinate of the location.')),
    ]),
  }),
  v.description('Specifies the GPS coordinates of a location.'),
)

export type GPSCoordinates = v.InferOutput<typeof GPSCoordinatesSchema>

export const GPSPointDimensionSchema = v.pipe(
  v.object({
    Coordinates: v.intersect([
      GPSCoordinatesSchema,
      v.pipe(v.any(), v.description('The GPS coordinates to measure distance from.')),
    ]),
    RangeInKilometers: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The range, in kilometers, from the GPS coordinates.')),
      ]),
    ),
  }),
  v.description(
    'Specifies GPS-based criteria for including or excluding endpoints from a segment.',
  ),
)

export type GPSPointDimension = v.InferOutput<typeof GPSPointDimensionSchema>

export const SegmentLocationSchema = v.pipe(
  v.partial(
    v.object({
      Country: v.intersect([
        SetDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The country or region code, in ISO 3166-1 alpha-2 format, for the segment.',
          ),
        ),
      ]),
      GPSPoint: v.intersect([
        GPSPointDimensionSchema,
        v.pipe(v.any(), v.description('The GPS location and range for the segment.')),
      ]),
    }),
  ),
  v.description('Specifies geographical dimension settings for a segment.'),
)

export type SegmentLocation = v.InferOutput<typeof SegmentLocationSchema>

export const SegmentDimensionsSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        MapOfAttributeDimensionSchema,
        v.pipe(
          v.any(),
          v.description('One or more custom attributes to use as criteria for the segment.'),
        ),
      ]),
      Behavior: v.intersect([
        SegmentBehaviorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The behavior-based criteria, such as how recently users have used your app, for the segment.',
          ),
        ),
      ]),
      Demographic: v.intersect([
        SegmentDemographicsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The demographic-based criteria, such as device platform, for the segment.',
          ),
        ),
      ]),
      Location: v.intersect([
        SegmentLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location-based criteria, such as region or GPS coordinates, for the segment.',
          ),
        ),
      ]),
      Metrics: v.intersect([
        MapOfMetricDimensionSchema,
        v.pipe(
          v.any(),
          v.description('One or more custom metrics to use as criteria for the segment.'),
        ),
      ]),
      UserAttributes: v.intersect([
        MapOfAttributeDimensionSchema,
        v.pipe(
          v.any(),
          v.description('One or more custom user attributes to use as criteria for the segment.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the dimension settings for a segment.'),
)

export type SegmentDimensions = v.InferOutput<typeof SegmentDimensionsSchema>

export const SimpleConditionSchema = v.pipe(
  v.partial(
    v.object({
      EventCondition: v.intersect([
        EventConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The dimension settings for the event that's associated with the activity.",
          ),
        ),
      ]),
      SegmentCondition: v.intersect([
        SegmentConditionSchema,
        v.pipe(v.any(), v.description("The segment that's associated with the activity.")),
      ]),
      SegmentDimensions: v.intersect([
        SegmentDimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The dimension settings for the segment that's associated with the activity.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a condition to evaluate for an activity in a journey.'),
)

export type SimpleCondition = v.InferOutput<typeof SimpleConditionSchema>

export const ListOfSimpleConditionSchema = v.array(SimpleConditionSchema)

export type ListOfSimpleCondition = v.InferOutput<typeof ListOfSimpleConditionSchema>

export const OperatorSchema = v.picklist(['ALL', 'ANY'])

export type Operator = v.InferOutput<typeof OperatorSchema>

export const ConditionSchema = v.pipe(
  v.partial(
    v.object({
      Conditions: v.intersect([
        ListOfSimpleConditionSchema,
        v.pipe(v.any(), v.description('The conditions to evaluate for the activity.')),
      ]),
      Operator: v.intersect([
        OperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to handle multiple conditions for the activity. For example, if you specify two conditions for an activity, whether both or only one of the conditions must be met for the activity to be performed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the conditions to evaluate for an activity in a journey, and how to evaluate those conditions.',
  ),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const WaitTimeSchema = v.pipe(
  v.partial(
    v.object({
      WaitFor: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The amount of time to wait, as a duration in ISO 8601 format, before determining whether the activity's conditions have been met or moving participants to the next activity in the journey.",
          ),
        ),
      ]),
      WaitUntil: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in ISO 8601 format, when Amazon Pinpoint determines whether the activity's conditions have been met or the activity moves participants to the next activity in the journey.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies a duration or a date and time that indicates when Amazon Pinpoint determines whether an activity's conditions have been met or an activity moves participants to the next activity in a journey.",
  ),
)

export type WaitTime = v.InferOutput<typeof WaitTimeSchema>

export const ConditionalSplitActivitySchema = v.pipe(
  v.partial(
    v.object({
      Condition: v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditions that define the paths for the activity, and the relationship between the conditions.',
          ),
        ),
      ]),
      EvaluationWaitTime: v.intersect([
        WaitTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time to wait before determining whether the conditions are met, or the date and time when Amazon Pinpoint determines whether the conditions are met.',
          ),
        ),
      ]),
      FalseActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the activity to perform if the conditions aren't met.",
          ),
        ),
      ]),
      TrueActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the activity to perform if the conditions are met.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies the settings for a yes/no split activity in a journey. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.</p> <note><p>To create yes/no split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  ),
)

export type ConditionalSplitActivity = v.InferOutput<typeof ConditionalSplitActivitySchema>

export const JourneyEmailMessageSchema = v.pipe(
  v.partial(
    v.object({
      FromAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The verified email address to send the email message from. The default address is the FromAddress specified for the email channel for the application.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the "From" address for an email message that\'s sent to participants in a journey.',
  ),
)

export type JourneyEmailMessage = v.InferOutput<typeof JourneyEmailMessageSchema>

export const EmailMessageActivitySchema = v.pipe(
  v.partial(
    v.object({
      MessageConfig: v.intersect([
        JourneyEmailMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the sender address for an email message that's sent to participants in the journey.",
          ),
        ),
      ]),
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after the message is sent.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the email message template to use for the message. If specified, this value must match the name of an existing message template.',
          ),
        ),
      ]),
      TemplateVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique identifier for the version of the email template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings for an email activity in a journey. This type of activity sends an email message to participants.',
  ),
)

export type EmailMessageActivity = v.InferOutput<typeof EmailMessageActivitySchema>

export const HoldoutActivitySchema = v.pipe(
  v.object({
    NextActivity: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after performing the holdout activity.',
          ),
        ),
      ]),
    ),
    Percentage: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The percentage of participants who shouldn't continue the journey.</p> <p>To determine which participants are held out, Amazon Pinpoint applies a probability-based algorithm to the percentage that you specify. Therefore, the actual percentage of participants who are held out may not be equal to the percentage that you specify.</p>",
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the settings for a holdout activity in a journey. This type of activity stops a journey for a specified percentage of participants.',
  ),
)

export type HoldoutActivity = v.InferOutput<typeof HoldoutActivitySchema>

export const MultiConditionalBranchSchema = v.pipe(
  v.partial(
    v.object({
      Condition: v.intersect([
        SimpleConditionSchema,
        v.pipe(v.any(), v.description('The condition to evaluate for the activity path.')),
      ]),
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after completing the activity for the path.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a condition to evaluate for an activity path in a journey.'),
)

export type MultiConditionalBranch = v.InferOutput<typeof MultiConditionalBranchSchema>

export const ListOfMultiConditionalBranchSchema = v.array(MultiConditionalBranchSchema)

export type ListOfMultiConditionalBranch = v.InferOutput<typeof ListOfMultiConditionalBranchSchema>

export const MultiConditionalSplitActivitySchema = v.pipe(
  v.partial(
    v.object({
      Branches: v.intersect([
        ListOfMultiConditionalBranchSchema,
        v.pipe(
          v.any(),
          v.description(
            'The paths for the activity, including the conditions for entering each path and the activity to perform for each path.',
          ),
        ),
      ]),
      DefaultActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the activity to perform for participants who don't meet any of the conditions specified for other paths in the activity.",
          ),
        ),
      ]),
      EvaluationWaitTime: v.intersect([
        WaitTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time to wait or the date and time when Amazon Pinpoint determines whether the conditions are met.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies the settings for a multivariate split activity in a journey. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.</p> <note><p>To create multivariate split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  ),
)

export type MultiConditionalSplitActivity = v.InferOutput<
  typeof MultiConditionalSplitActivitySchema
>

export const JourneyPushMessageSchema = v.pipe(
  v.partial(
    v.object({
      TimeToLive: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of seconds that the push notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the message configuration for a push notification that's sent to participants in a journey.",
  ),
)

export type JourneyPushMessage = v.InferOutput<typeof JourneyPushMessageSchema>

export const PushMessageActivitySchema = v.pipe(
  v.partial(
    v.object({
      MessageConfig: v.intersect([
        JourneyPushMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time to live (TTL) value for push notifications that are sent to participants in a journey.',
          ),
        ),
      ]),
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after the message is sent.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the push notification template to use for the message. If specified, this value must match the name of an existing message template.',
          ),
        ),
      ]),
      TemplateVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique identifier for the version of the push notification template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings for a push notification activity in a journey. This type of activity sends a push notification to participants.',
  ),
)

export type PushMessageActivity = v.InferOutput<typeof PushMessageActivitySchema>

export const RandomSplitEntrySchema = v.pipe(
  v.partial(
    v.object({
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after completing the activity for the path.',
          ),
        ),
      ]),
      Percentage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The percentage of participants to send down the activity path.</p> <p>To determine which participants are sent down each path, Amazon Pinpoint applies a probability-based algorithm to the percentages that you specify for the paths. Therefore, the actual percentage of participants who are sent down a path may not be equal to the percentage that you specify.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the settings for a path in a random split activity in a journey.'),
)

export type RandomSplitEntry = v.InferOutput<typeof RandomSplitEntrySchema>

export const ListOfRandomSplitEntrySchema = v.array(RandomSplitEntrySchema)

export type ListOfRandomSplitEntry = v.InferOutput<typeof ListOfRandomSplitEntrySchema>

export const RandomSplitActivitySchema = v.pipe(
  v.partial(
    v.object({
      Branches: v.intersect([
        ListOfRandomSplitEntrySchema,
        v.pipe(
          v.any(),
          v.description(
            'The paths for the activity, including the percentage of participants to enter each path and the activity to perform for each path.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings for a random split activity in a journey. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
  ),
)

export type RandomSplitActivity = v.InferOutput<typeof RandomSplitActivitySchema>

export const JourneySMSMessageSchema = v.pipe(
  v.partial(
    v.object({
      MessageType: v.intersect([
        MessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
          ),
        ),
      ]),
      OriginationNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
          ),
        ),
      ]),
      SenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sender ID to display as the sender of the message on a recipient\'s device. Support for sender IDs varies by country or region. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-sms-countries.html">Supported Countries and Regions</a> in the Amazon Pinpoint User Guide.',
          ),
        ),
      ]),
      EntityId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
          ),
        ),
      ]),
      TemplateId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template ID received from the regulatory body for sending SMS in your country.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
  ),
)

export type JourneySMSMessage = v.InferOutput<typeof JourneySMSMessageSchema>

export const SMSMessageActivitySchema = v.pipe(
  v.partial(
    v.object({
      MessageConfig: v.intersect([
        JourneySMSMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
          ),
        ),
      ]),
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after the message is sent.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the SMS message template to use for the message. If specified, this value must match the name of an existing message template.',
          ),
        ),
      ]),
      TemplateVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique identifier for the version of the SMS template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings for an SMS activity in a journey. This type of activity sends a text message to participants.',
  ),
)

export type SMSMessageActivity = v.InferOutput<typeof SMSMessageActivitySchema>

export const WaitActivitySchema = v.pipe(
  v.partial(
    v.object({
      NextActivity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the next activity to perform, after performing the wait activity.',
          ),
        ),
      ]),
      WaitTime: v.intersect([
        WaitTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time to wait or the date and time when the activity moves participants to the next activity in the journey.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings for a wait activity in a journey. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
  ),
)

export type WaitActivity = v.InferOutput<typeof WaitActivitySchema>

export const ContactCenterActivitySchema = v.partial(
  v.object({
    NextActivity: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the next activity to perform after the this activity.',
        ),
      ),
    ]),
  }),
)

export type ContactCenterActivity = v.InferOutput<typeof ContactCenterActivitySchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      CUSTOM: v.intersect([
        CustomMessageActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
          ),
        ),
      ]),
      ConditionalSplit: v.intersect([
        ConditionalSplitActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a yes/no split activity. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the activity.')),
      ]),
      EMAIL: v.intersect([
        EmailMessageActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for an email activity. This type of activity sends an email message to participants.',
          ),
        ),
      ]),
      Holdout: v.intersect([
        HoldoutActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a holdout activity. This type of activity stops a journey for a specified percentage of participants.',
          ),
        ),
      ]),
      MultiCondition: v.intersect([
        MultiConditionalSplitActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a multivariate split activity. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.',
          ),
        ),
      ]),
      PUSH: v.intersect([
        PushMessageActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a push notification activity. This type of activity sends a push notification to participants.',
          ),
        ),
      ]),
      RandomSplit: v.intersect([
        RandomSplitActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a random split activity. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
          ),
        ),
      ]),
      SMS: v.intersect([
        SMSMessageActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for an SMS activity. This type of activity sends a text message to participants.',
          ),
        ),
      ]),
      Wait: v.intersect([
        WaitActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a wait activity. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
          ),
        ),
      ]),
      ContactCenter: v.intersect([
        ContactCenterActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a connect activity. This type of activity initiates a contact center call to participants.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the configuration and other settings for an activity in a journey.'),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const MapOfActivitySchema = v.record(v.string(), ActivitySchema)

export type MapOfActivity = v.InferOutput<typeof MapOfActivitySchema>

export const JourneyLimitsSchema = v.pipe(
  v.partial(
    v.object({
      DailyCap: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of messages that the journey can send to a single participant during a 24-hour period. The maximum value is 100.',
          ),
        ),
      ]),
      EndpointReentryCap: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of times that a participant can enter the journey. The maximum value is 100. To allow participants to enter the journey an unlimited number of times, set this value to 0.',
          ),
        ),
      ]),
      MessagesPerSecond: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of messages that the journey can send each second.'),
        ),
      ]),
      EndpointReentryInterval: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum time that must pass before an endpoint can re-enter a given journey. The duration should use an ISO 8601 format, such as PT1H. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies limits on the messages that a journey can send and the number of times participants can enter a journey.',
  ),
)

export type JourneyLimits = v.InferOutput<typeof JourneyLimitsSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const JourneyScheduleSchema = v.pipe(
  v.partial(
    v.object({
      EndTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The scheduled time, in ISO 8601 format, when the journey ended or will end.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The scheduled time, in ISO 8601 format, when the journey began or will begin.',
          ),
        ),
      ]),
      Timezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The starting UTC offset for the journey schedule, if the value of the journey's LocalTime property is true. Valid values are: UTC,\n                  UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05, UTC+05:30,\n                  UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+08:45, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+12:45, UTC+13, UTC+13:45, UTC-02,\n                  UTC-02:30, UTC-03, UTC-03:30, UTC-04, UTC-05, UTC-06, UTC-07, UTC-08, UTC-09,\n                  UTC-09:30, UTC-10, and UTC-11.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the schedule settings for a journey.'),
)

export type JourneySchedule = v.InferOutput<typeof JourneyScheduleSchema>

export const EventFilterSchema = v.pipe(
  v.object({
    Dimensions: v.intersect([
      EventDimensionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The dimensions for the event filter to use for the campaign or the journey activity.',
        ),
      ),
    ]),
    FilterType: v.intersect([
      FilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of event that causes the campaign to be sent or the journey activity to be performed. Valid values are: SYSTEM, sends the campaign or performs the activity when a system event occurs; and, ENDPOINT, sends the campaign or performs the activity when an endpoint event (<link  linkend="apps-application-id-events">Events resource</link>) occurs.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the settings for an event that causes a campaign to be sent or a journey activity to be performed.',
  ),
)

export type EventFilter = v.InferOutput<typeof EventFilterSchema>

export const EventStartConditionSchema = v.pipe(
  v.partial(v.object({ EventFilter: EventFilterSchema, SegmentId: StringSchema })),
  v.description('Specifies the settings for an event that causes a journey activity to start.'),
)

export type EventStartCondition = v.InferOutput<typeof EventStartConditionSchema>

export const StartConditionSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the condition.')),
      ]),
      EventStartCondition: EventStartConditionSchema,
      SegmentStartCondition: v.intersect([
        SegmentConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The segment that's associated with the first activity in the journey. This segment determines which users are participants in the journey.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the conditions for the first activity in a journey. This activity and its conditions determine which users are participants in a journey.',
  ),
)

export type StartCondition = v.InferOutput<typeof StartConditionSchema>

export const StateSchema = v.picklist([
  'DRAFT',
  'ACTIVE',
  'COMPLETED',
  'CANCELLED',
  'CLOSED',
  'PAUSED',
])

export type State = v.InferOutput<typeof StateSchema>

export const JourneyChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConnectCampaignArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the Connect Campaign.')),
      ]),
      ConnectCampaignExecutionRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'IAM role ARN to be assumed when invoking Connect campaign execution APIs for dialing.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The channel-specific configurations for the journey.'),
)

export type JourneyChannelSettings = v.InferOutput<typeof JourneyChannelSettingsSchema>

export const OpenHoursRuleSchema = v.pipe(
  v.partial(
    v.object({
      StartTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Local start time in ISO 8601 format.')),
      ]),
      EndTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Local start time in ISO 8601 format.')),
      ]),
    }),
  ),
  v.description('List of OpenHours Rules.'),
)

export type OpenHoursRule = v.InferOutput<typeof OpenHoursRuleSchema>

export const ListOfOpenHoursRulesSchema = v.array(
  v.intersect([OpenHoursRuleSchema, v.pipe(v.any(), v.description('Open Hour Rule Details.'))]),
)

export type ListOfOpenHoursRules = v.InferOutput<typeof ListOfOpenHoursRulesSchema>

export const MapOfListOfOpenHoursRulesSchema = v.record(v.string(), ListOfOpenHoursRulesSchema)

export type MapOfListOfOpenHoursRules = v.InferOutput<typeof MapOfListOfOpenHoursRulesSchema>

export const OpenHoursSchema = v.pipe(
  v.partial(
    v.object({
      EMAIL: v.intersect([
        MapOfListOfOpenHoursRulesSchema,
        v.pipe(v.any(), v.description('Rules for Email Channel.')),
      ]),
      SMS: v.intersect([
        MapOfListOfOpenHoursRulesSchema,
        v.pipe(v.any(), v.description('Rules for SMS Channel.')),
      ]),
      PUSH: v.intersect([
        MapOfListOfOpenHoursRulesSchema,
        v.pipe(v.any(), v.description('Rules for Push Channel.')),
      ]),
      VOICE: v.intersect([
        MapOfListOfOpenHoursRulesSchema,
        v.pipe(v.any(), v.description('Rules for Voice Channel.')),
      ]),
      CUSTOM: v.intersect([
        MapOfListOfOpenHoursRulesSchema,
        v.pipe(v.any(), v.description('Rules for Custom Channel.')),
      ]),
    }),
  ),
  v.description(
    'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
  ),
)

export type OpenHours = v.InferOutput<typeof OpenHoursSchema>

export const ClosedDaysRuleSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the rule.'))]),
      StartDateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Start Datetime in ISO 8601 format.')),
      ]),
      EndDateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('End Datetime in ISO 8601 format.')),
      ]),
    }),
  ),
  v.description('Closed Days Rule. Part of Journey sending schedule.'),
)

export type ClosedDaysRule = v.InferOutput<typeof ClosedDaysRuleSchema>

export const ListOfClosedDaysRulesSchema = v.array(
  v.intersect([ClosedDaysRuleSchema, v.pipe(v.any(), v.description('ClosedDays rule details.'))]),
)

export type ListOfClosedDaysRules = v.InferOutput<typeof ListOfClosedDaysRulesSchema>

export const ClosedDaysSchema = v.pipe(
  v.partial(
    v.object({
      EMAIL: v.intersect([
        ListOfClosedDaysRulesSchema,
        v.pipe(v.any(), v.description('Rules for Email Channel.')),
      ]),
      SMS: v.intersect([
        ListOfClosedDaysRulesSchema,
        v.pipe(v.any(), v.description('Rules for SMS Channel.')),
      ]),
      PUSH: v.intersect([
        ListOfClosedDaysRulesSchema,
        v.pipe(v.any(), v.description('Rules for Push Channel.')),
      ]),
      VOICE: v.intersect([
        ListOfClosedDaysRulesSchema,
        v.pipe(v.any(), v.description('Rules for Voice Channel.')),
      ]),
      CUSTOM: v.intersect([
        ListOfClosedDaysRulesSchema,
        v.pipe(v.any(), v.description('Rules for Custom Channel.')),
      ]),
    }),
  ),
  v.description('The time when journey will stop sending messages.'),
)

export type ClosedDays = v.InferOutput<typeof ClosedDaysSchema>

export const JourneyResponseSchema = v.pipe(
  v.object({
    Activities: v.optional(
      v.intersect([
        MapOfActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity.',
          ),
        ),
      ]),
    ),
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the journey applies to.'),
      ),
    ]),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the journey was created.'),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the journey.')),
    ]),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the journey was last modified.'),
        ),
      ]),
    ),
    Limits: v.optional(
      v.intersect([
        JourneyLimitsSchema,
        v.pipe(v.any(), v.description('The messaging and entry limits for the journey.')),
      ]),
    ),
    LocalTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the journey's scheduled start and end times use each participant's local time. If this value is true, the schedule uses each participant's local time.",
          ),
        ),
      ]),
    ),
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the journey.'))]),
    QuietTime: v.optional(
      v.intersect([
        QuietTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
          ),
        ),
      ]),
    ),
    RefreshFrequency: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
          ),
        ),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        JourneyScheduleSchema,
        v.pipe(v.any(), v.description('The schedule settings for the journey.')),
      ]),
    ),
    StartActivity: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the first activity in the journey.'),
        ),
      ]),
    ),
    StartCondition: v.optional(
      v.intersect([
        StartConditionSchema,
        v.pipe(
          v.any(),
          v.description('The segment that defines which users are participants in the journey.'),
        ),
      ]),
    ),
    State: v.optional(
      v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the journey. Possible values are:</p> <ul><li><p>DRAFT - The journey is being developed and hasn't been published yet.</p></li> <li><p>ACTIVE - The journey has been developed and published. Depending on the journey's schedule, the journey may currently be running or scheduled to start running at a later time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li> <li><p>COMPLETED - The journey has been published and has finished running. All participants have entered the journey and no participants are waiting to complete the journey or any activities in the journey.</p></li> <li><p>CANCELLED - The journey has been stopped. If a journey's status is CANCELLED, you can't add, change, or remove activities or segment settings from the journey.</p></li> <li><p>CLOSED - The journey has been published and has started running. It may have also passed its scheduled end time, or passed its scheduled start time and a refresh frequency hasn't been specified for it. If a journey's status is CLOSED, you can't add participants to it, and no existing participants can enter the journey for the first time. However, any existing participants who are currently waiting to start an activity may continue the journey.</p></li></ul>",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('This object is not used or supported.')),
      ]),
    ),
    WaitForQuietTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
          ),
        ),
      ]),
    ),
    RefreshOnSegmentUpdate: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether a journey should be refreshed on segment update.'),
        ),
      ]),
    ),
    JourneyChannelSettings: v.optional(
      v.intersect([
        JourneyChannelSettingsSchema,
        v.pipe(v.any(), v.description('The channel-specific configurations for the journey.')),
      ]),
    ),
    SendingSchedule: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
          ),
        ),
      ]),
    ),
    OpenHours: v.optional(
      v.intersect([
        OpenHoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
      ]),
    ),
    ClosedDays: v.optional(
      v.intersect([
        ClosedDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status, configuration, and other settings for a journey.',
  ),
)

export type JourneyResponse = v.InferOutput<typeof JourneyResponseSchema>

export const CreateJourneyResponseSchema = v.object({ JourneyResponse: JourneyResponseSchema })

export type CreateJourneyResponse = v.InferOutput<typeof CreateJourneyResponseSchema>

export const CreatePushTemplateResponseSchema = v.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreatePushTemplateResponse = v.InferOutput<typeof CreatePushTemplateResponseSchema>

export const AndroidPushNotificationTemplateSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message body to use in a push notification that's based on the message template.",
          ),
        ),
      ]),
      ImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL of the large icon image to display in the content view of a push notification that's based on the message template.",
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL of an image to display in a push notification that's based on the message template.",
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The raw, JSON-formatted string to use as the payload for a push notification that's based on the message template. If specified, this value overrides all other content for the message template.",
          ),
        ),
      ]),
      SmallImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL of the small icon image to display in the status bar and the content view of a push notification that's based on the message template.",
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to use in a push notification that's based on the message template. This title appears above the notification message on a recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the ADM (Amazon Device Messaging), Baidu (Baidu Cloud Push), or GCM (Firebase Cloud Messaging, formerly Google Cloud Messaging) channel.',
  ),
)

export type AndroidPushNotificationTemplate = v.InferOutput<
  typeof AndroidPushNotificationTemplateSchema
>

export const APNSPushNotificationTemplateSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message body to use in push notifications that are based on the message template.',
          ),
        ),
      ]),
      MediaUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of an image or video to display in push notifications that are based on the message template.',
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for push notifications that are based on the message template. If specified, this value overrides all other content for the message template.',
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key for the sound to play when the recipient receives a push notification that's based on the message template. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in the recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the APNs (Apple Push Notification service) channel.',
  ),
)

export type APNSPushNotificationTemplate = v.InferOutput<typeof APNSPushNotificationTemplateSchema>

export const DefaultPushNotificationTemplateSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message body to use in push notifications that are based on the message template.',
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.</p> <p>For an iOS platform, this value is the key for the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.</p>",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the default settings and content for a message template that can be used in messages that are sent through a push notification channel.',
  ),
)

export type DefaultPushNotificationTemplate = v.InferOutput<
  typeof DefaultPushNotificationTemplateSchema
>

export const RecommenderConfigurationResponseSchema = v.pipe(
  v.object({
    Attributes: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
          ),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date, in extended ISO 8601 format, when the configuration was created for the recommender model.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The custom description of the configuration for the recommender model.'),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the recommender model configuration.'),
      ),
    ]),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date, in extended ISO 8601 format, when the configuration for the recommender model was last modified.',
        ),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The custom name of the configuration for the recommender model.'),
        ),
      ]),
    ),
    RecommendationProviderIdType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of Amazon Pinpoint ID that's associated with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Possible values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Each user in the model is associated with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Each user in the model is associated with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If this value is specified, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          ),
        ),
      ]),
    ),
    RecommendationProviderRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
        ),
      ),
    ]),
    RecommendationProviderUri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the recommender model that Amazon Pinpoint retrieves the recommendation data from. This value is the ARN of an Amazon Personalize campaign.',
        ),
      ),
    ]),
    RecommendationTransformerUri: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to perform additional processing of recommendation data that it retrieves from the recommender model.',
          ),
        ),
      ]),
    ),
    RecommendationsDisplayName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
          ),
        ),
      ]),
    ),
    RecommendationsPerMessage: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of recommended items that are retrieved from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about Amazon Pinpoint configuration settings for retrieving and processing data from a recommender model.',
  ),
)

export type RecommenderConfigurationResponse = v.InferOutput<
  typeof RecommenderConfigurationResponseSchema
>

export const CreateRecommenderConfigurationResponseSchema = v.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type CreateRecommenderConfigurationResponse = v.InferOutput<
  typeof CreateRecommenderConfigurationResponseSchema
>

export const MapOfIntegerSchema = v.record(v.string(), IntegerSchema)

export type MapOfInteger = v.InferOutput<typeof MapOfIntegerSchema>

export const SegmentImportResourceSchema = v.pipe(
  v.object({
    ChannelCounts: v.optional(
      v.intersect([
        MapOfIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of channel types in the endpoint definitions that were imported to create the segment.',
          ),
        ),
      ]),
    ),
    ExternalId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
        ),
      ),
    ]),
    Format: v.intersect([
      FormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The format of the files that were imported to create the segment. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
        ),
      ),
    ]),
    S3Url: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the Amazon Simple Storage Service (Amazon S3) bucket that the endpoint definitions were imported from to create the segment.',
        ),
      ),
    ]),
    Size: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of endpoint definitions that were imported successfully to create the segment.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides information about the import job that created a segment. An import job is a job that creates a user segment by importing endpoint definitions.',
  ),
)

export type SegmentImportResource = v.InferOutput<typeof SegmentImportResourceSchema>

export const ListOfSegmentDimensionsSchema = v.array(SegmentDimensionsSchema)

export type ListOfSegmentDimensions = v.InferOutput<typeof ListOfSegmentDimensionsSchema>

export const SegmentReferenceSchema = v.pipe(
  v.object({
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the segment.')),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The version number of the segment.')),
      ]),
    ),
  }),
  v.description('Specifies the segment identifier and version of a segment.'),
)

export type SegmentReference = v.InferOutput<typeof SegmentReferenceSchema>

export const ListOfSegmentReferenceSchema = v.array(SegmentReferenceSchema)

export type ListOfSegmentReference = v.InferOutput<typeof ListOfSegmentReferenceSchema>

export const SourceTypeSchema = v.picklist(['ALL', 'ANY', 'NONE'])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const TypeSchema = v.picklist(['ALL', 'ANY', 'NONE'])

export type Type = v.InferOutput<typeof TypeSchema>

export const SegmentGroupSchema = v.pipe(
  v.partial(
    v.object({
      Dimensions: v.intersect([
        ListOfSegmentDimensionsSchema,
        v.pipe(v.any(), v.description('An array that defines the dimensions for the segment.')),
      ]),
      SourceSegments: v.intersect([
        ListOfSegmentReferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The base segment to build the segment on. A base segment, also referred to as a <i>source segment</i>, defines the initial population of endpoints for a segment. When you add dimensions to a segment, Amazon Pinpoint filters the base segment by using the dimensions that you specify.</p> <p>You can specify more than one dimensional segment or only one imported segment. If you specify an imported segment, the Amazon Pinpoint console displays a segment size estimate that indicates the size of the imported segment without any filters applied to it.</p>',
          ),
        ),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to handle multiple base segments for the segment. For example, if you specify three base segments for the segment, whether the resulting segment is based on all, any, or none of the base segments.',
          ),
        ),
      ]),
      Type: v.intersect([
        TypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to handle multiple dimensions for the segment. For example, if you specify three dimensions for the segment, whether the resulting segment includes endpoints that match all, any, or none of the dimensions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the base segments and dimensions for a segment, and the relationships between these base segments and dimensions.',
  ),
)

export type SegmentGroup = v.InferOutput<typeof SegmentGroupSchema>

export const ListOfSegmentGroupSchema = v.array(SegmentGroupSchema)

export type ListOfSegmentGroup = v.InferOutput<typeof ListOfSegmentGroupSchema>

export const IncludeSchema = v.picklist(['ALL', 'ANY', 'NONE'])

export type Include = v.InferOutput<typeof IncludeSchema>

export const SegmentGroupListSchema = v.pipe(
  v.partial(
    v.object({
      Groups: v.intersect([
        ListOfSegmentGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that defines the set of segment criteria to evaluate when handling segment groups for the segment.',
          ),
        ),
      ]),
      Include: v.intersect([
        IncludeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to handle multiple segment groups for the segment. For example, if the segment includes three segment groups, whether the resulting segment includes endpoints that match all, any, or none of the segment groups.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings that define the relationships between segment groups for a segment.',
  ),
)

export type SegmentGroupList = v.InferOutput<typeof SegmentGroupListSchema>

export const SegmentTypeSchema = v.picklist(['DIMENSIONAL', 'IMPORT'])

export type SegmentType = v.InferOutput<typeof SegmentTypeSchema>

export const SegmentResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the application that the segment is associated with.',
        ),
      ),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the segment.')),
    ]),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time when the segment was created.')),
    ]),
    Dimensions: v.optional(
      v.intersect([
        SegmentDimensionsSchema,
        v.pipe(v.any(), v.description('The dimension settings for the segment.')),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the segment.')),
    ]),
    ImportDefinition: v.optional(
      v.intersect([
        SegmentImportResourceSchema,
        v.pipe(
          v.any(),
          v.description("The settings for the import job that's associated with the segment."),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the segment was last modified.')),
      ]),
    ),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the segment.'))]),
    ),
    SegmentGroups: v.optional(
      v.intersect([
        SegmentGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of one or more segment groups that apply to the segment. Each segment group consists of zero or more base segments and the dimensions that are applied to those base segments.',
          ),
        ),
      ]),
    ),
    SegmentType: v.intersect([
      SegmentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The segment type. Valid values are:</p> <ul><li><p>DIMENSIONAL - A dynamic segment, which is a segment that uses selection criteria that you specify and is based on endpoint data that's reported by your app. Dynamic segments can change over time.</p></li> <li><p>IMPORT - A static segment, which is a segment that uses selection criteria that you specify and is based on endpoint definitions that you import from a file. Imported segments are static; they don't change over time.</p></li></ul>",
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the segment. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The version number of the segment.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the configuration, dimension, and other settings for a segment.',
  ),
)

export type SegmentResponse = v.InferOutput<typeof SegmentResponseSchema>

export const CreateSegmentResponseSchema = v.object({ SegmentResponse: SegmentResponseSchema })

export type CreateSegmentResponse = v.InferOutput<typeof CreateSegmentResponseSchema>

export const CreateSmsTemplateResponseSchema = v.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateSmsTemplateResponse = v.InferOutput<typeof CreateSmsTemplateResponseSchema>

export const CreateVoiceTemplateResponseSchema = v.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateVoiceTemplateResponse = v.InferOutput<typeof CreateVoiceTemplateResponseSchema>

export const ADMChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the ADM channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the ADM channel was enabled.')),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the ADM channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the ADM channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the ADM channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the ADM channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the ADM channel was last modified.')),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the ADM channel, this value is ADM.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the ADM channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  ),
)

export type ADMChannelResponse = v.InferOutput<typeof ADMChannelResponseSchema>

export const DeleteAdmChannelResponseSchema = v.object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export type DeleteAdmChannelResponse = v.InferOutput<typeof DeleteAdmChannelResponseSchema>

export const APNSChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the APNs channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the APNs channel was enabled.')),
      ]),
    ),
    DefaultAuthenticationMethod: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the APNs channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    HasTokenKey: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          ),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the APNs channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the APNs channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the APNs channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the APNs channel was last modified.'),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <p>The type of messaging or notification platform for the channel. For the APNs channel, this value is APNS.</p>',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the APNs channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  ),
)

export type APNSChannelResponse = v.InferOutput<typeof APNSChannelResponseSchema>

export const DeleteApnsChannelResponseSchema = v.object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type DeleteApnsChannelResponse = v.InferOutput<typeof DeleteApnsChannelResponseSchema>

export const APNSSandboxChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the APNs sandbox channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the APNs sandbox channel was enabled.'),
        ),
      ]),
    ),
    DefaultAuthenticationMethod: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs sandbox channel is enabled for the application.',
          ),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    HasTokenKey: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          ),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the APNs sandbox channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the APNs sandbox channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the APNs sandbox channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the APNs sandbox channel was last modified.'),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the APNs sandbox channel, this value is APNS_SANDBOX.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the APNs sandbox channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  ),
)

export type APNSSandboxChannelResponse = v.InferOutput<typeof APNSSandboxChannelResponseSchema>

export const DeleteApnsSandboxChannelResponseSchema = v.object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type DeleteApnsSandboxChannelResponse = v.InferOutput<
  typeof DeleteApnsSandboxChannelResponseSchema
>

export const APNSVoipChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the APNs VoIP channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the APNs VoIP channel was enabled.')),
      ]),
    ),
    DefaultAuthenticationMethod: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the APNs VoIP channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    HasTokenKey: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs VoIP channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          ),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the APNs VoIP channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the APNs VoIP channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the APNs VoIP channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the APNs VoIP channel was last modified.'),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the APNs VoIP channel, this value is APNS_VOIP.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the APNs VoIP channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  ),
)

export type APNSVoipChannelResponse = v.InferOutput<typeof APNSVoipChannelResponseSchema>

export const DeleteApnsVoipChannelResponseSchema = v.object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type DeleteApnsVoipChannelResponse = v.InferOutput<
  typeof DeleteApnsVoipChannelResponseSchema
>

export const APNSVoipSandboxChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the APNs VoIP sandbox channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the APNs VoIP sandbox channel was enabled.'),
        ),
      ]),
    ),
    DefaultAuthenticationMethod: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
          ),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    HasTokenKey: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs VoIP sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          ),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the APNs VoIP sandbox channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the APNs VoIP sandbox channel is archived.'),
        ),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the APNs VoIP sandbox channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the APNs VoIP sandbox channel was last modified.'),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the APNs VoIP sandbox channel, this value is APNS_VOIP_SANDBOX.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the APNs VoIP sandbox channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  ),
)

export type APNSVoipSandboxChannelResponse = v.InferOutput<
  typeof APNSVoipSandboxChannelResponseSchema
>

export const DeleteApnsVoipSandboxChannelResponseSchema = v.object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type DeleteApnsVoipSandboxChannelResponse = v.InferOutput<
  typeof DeleteApnsVoipSandboxChannelResponseSchema
>

export const DeleteAppResponseSchema = v.object({ ApplicationResponse: ApplicationResponseSchema })

export type DeleteAppResponse = v.InferOutput<typeof DeleteAppResponseSchema>

export const BaiduChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the Baidu channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the Baidu channel was enabled.')),
      ]),
    ),
    Credential: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the Baidu channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the Baidu channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the Baidu channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the Baidu channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the Baidu channel was last modified.'),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the Baidu channel, this value is BAIDU.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the Baidu channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  ),
)

export type BaiduChannelResponse = v.InferOutput<typeof BaiduChannelResponseSchema>

export const DeleteBaiduChannelResponseSchema = v.object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type DeleteBaiduChannelResponse = v.InferOutput<typeof DeleteBaiduChannelResponseSchema>

export const DeleteCampaignResponseSchema = v.object({ CampaignResponse: CampaignResponseSchema })

export type DeleteCampaignResponse = v.InferOutput<typeof DeleteCampaignResponseSchema>

export const EmailChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the email channel applies to.',
          ),
        ),
      ]),
    ),
    ConfigurationSet: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that\'s applied to messages that are sent through the channel.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the email channel was enabled.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the email channel is enabled for the application.'),
        ),
      ]),
    ),
    FromAddress: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The verified email address that email is sent from when you send email through the channel.',
          ),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the email channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    Identity: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that's used when you send email through the channel.</p>",
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the email channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the email channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the email channel was last modified.',
          ),
        ),
      ]),
    ),
    MessagesPerSecond: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of emails that can be sent through the channel each second.',
          ),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the email channel, this value is EMAIL.',
        ),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <p>The ARN of the AWS Identity and Access Management (IAM) role that Amazon Pinpoint uses to submit email-related event data for the channel.</p>',
          ),
        ),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the email channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the email channel for an application.',
  ),
)

export type EmailChannelResponse = v.InferOutput<typeof EmailChannelResponseSchema>

export const DeleteEmailChannelResponseSchema = v.object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type DeleteEmailChannelResponse = v.InferOutput<typeof DeleteEmailChannelResponseSchema>

export const MessageBodySchema = v.pipe(
  v.partial(
    v.object({
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The message that's returned from the API.")),
      ]),
      RequestID: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the request or response.')),
      ]),
    }),
  ),
  v.description('Provides information about an API request or response.'),
)

export type MessageBody = v.InferOutput<typeof MessageBodySchema>

export const DeleteEmailTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type DeleteEmailTemplateResponse = v.InferOutput<typeof DeleteEmailTemplateResponseSchema>

export const MapOfListOfStringSchema = v.record(v.string(), ListOfStringSchema)

export type MapOfListOfString = v.InferOutput<typeof MapOfListOfStringSchema>

export const ChannelTypeSchema = v.picklist([
  'PUSH',
  'GCM',
  'APNS',
  'APNS_SANDBOX',
  'APNS_VOIP',
  'APNS_VOIP_SANDBOX',
  'ADM',
  'SMS',
  'VOICE',
  'EMAIL',
  'BAIDU',
  'CUSTOM',
  'IN_APP',
])

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const EndpointDemographicSchema = v.pipe(
  v.partial(
    v.object({
      AppVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The version of the app that's associated with the endpoint."),
        ),
      ]),
      Locale: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The locale of the endpoint, in the following format: the ISO 639-1 alpha-2 code, followed by an underscore (_), followed by an ISO 3166-1 alpha-2 value.',
          ),
        ),
      ]),
      Make: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The manufacturer of the endpoint device, such as apple or samsung.'),
        ),
      ]),
      Model: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model name or number of the endpoint device, such as iPhone or SM-G900F.',
          ),
        ),
      ]),
      ModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The model version of the endpoint device.')),
      ]),
      Platform: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The platform of the endpoint device, such as ios.')),
      ]),
      PlatformVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The platform version of the endpoint device.')),
      ]),
      Timezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone of the endpoint, specified as a tz database name value, such as America/Los_Angeles.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies demographic information about an endpoint, such as the applicable time zone and platform.',
  ),
)

export type EndpointDemographic = v.InferOutput<typeof EndpointDemographicSchema>

export const EndpointLocationSchema = v.pipe(
  v.partial(
    v.object({
      City: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the city where the endpoint is located.')),
      ]),
      Country: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the endpoint is located. For example, US for the United States.',
          ),
        ),
      ]),
      Latitude: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latitude coordinate of the endpoint location, rounded to one decimal place.',
          ),
        ),
      ]),
      Longitude: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The longitude coordinate of the endpoint location, rounded to one decimal place.',
          ),
        ),
      ]),
      PostalCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The postal or ZIP code for the area where the endpoint is located.'),
        ),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the region where the endpoint is located. For locations in the United States, this value is the name of a state.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies geographic information about an endpoint.'),
)

export type EndpointLocation = v.InferOutput<typeof EndpointLocationSchema>

export const MapOfDoubleSchema = v.record(v.string(), DoubleSchema)

export type MapOfDouble = v.InferOutput<typeof MapOfDoubleSchema>

export const EndpointUserSchema = v.pipe(
  v.partial(
    v.object({
      UserAttributes: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more custom attributes that describe the user by associating a name with an array of values. For example, the value of an attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          ),
        ),
      ]),
      UserId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the user.')),
      ]),
    }),
  ),
  v.description(
    "Specifies data for one or more attributes that describe the user who's associated with an endpoint.",
  ),
)

export type EndpointUser = v.InferOutput<typeof EndpointUserSchema>

export const EndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For example, the address for a push-notification channel is typically the token provided by a push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. The address for the SMS channel is a phone number in E.164 format, such as +12065550100. The address for the email channel is an email address.',
          ),
        ),
      ]),
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the application that's associated with the endpoint.",
          ),
        ),
      ]),
      Attributes: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments.',
          ),
        ),
      ]),
      ChannelType: v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The channel that's used when sending messages or push notifications to the endpoint.",
          ),
        ),
      ]),
      CohortId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A number from 0-99 that represents the cohort that the endpoint is assigned to. Endpoints are grouped into cohorts randomly, and each cohort contains approximately 1 percent of the endpoints for an application. Amazon Pinpoint assigns cohorts to the holdout or treatment allocations for campaigns.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time, in ISO 8601 format, when the endpoint was created.'),
        ),
      ]),
      Demographic: v.intersect([
        EndpointDemographicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The demographic information for the endpoint, such as the time zone and platform.',
          ),
        ),
      ]),
      EffectiveDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the endpoint was last updated.',
          ),
        ),
      ]),
      EndpointStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether messages or push notifications are sent to the endpoint. Possible values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          ),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier that you assigned to the endpoint. The identifier should be a globally unique identifier (GUID) to ensure that it doesn't conflict with other endpoint identifiers that are associated with the application.",
          ),
        ),
      ]),
      Location: v.intersect([
        EndpointLocationSchema,
        v.pipe(v.any(), v.description('The geographic information for the endpoint.')),
      ]),
      Metrics: v.intersect([
        MapOfDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          ),
        ),
      ]),
      OptOut: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          ),
        ),
      ]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the most recent request to update the endpoint.',
          ),
        ),
      ]),
      User: v.intersect([
        EndpointUserSchema,
        v.pipe(
          v.any(),
          v.description(
            "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the channel type and other settings for an endpoint.'),
)

export type EndpointResponse = v.InferOutput<typeof EndpointResponseSchema>

export const DeleteEndpointResponseSchema = v.object({ EndpointResponse: EndpointResponseSchema })

export type DeleteEndpointResponse = v.InferOutput<typeof DeleteEndpointResponseSchema>

export const EventStreamSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application to publish event data for.'),
      ),
    ]),
    DestinationStreamArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
        ),
      ),
    ]),
    ExternalId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when publishing event data, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the event stream was last modified.'),
        ),
      ]),
    ),
    LastUpdatedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IAM user who last modified the event stream.')),
      ]),
    ),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies settings for publishing event data to an Amazon Kinesis data stream or an Amazon Kinesis Data Firehose delivery stream.',
  ),
)

export type EventStream = v.InferOutput<typeof EventStreamSchema>

export const DeleteEventStreamResponseSchema = v.object({ EventStream: EventStreamSchema })

export type DeleteEventStreamResponse = v.InferOutput<typeof DeleteEventStreamResponseSchema>

export const GCMChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the GCM channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the GCM channel was enabled.')),
      ]),
    ),
    Credential: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the GCM channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the GCM channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the GCM channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the GCM channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the GCM channel was last modified.')),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the GCM channel, this value is GCM.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the GCM channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the GCM channel for an application. The GCM channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  ),
)

export type GCMChannelResponse = v.InferOutput<typeof GCMChannelResponseSchema>

export const DeleteGcmChannelResponseSchema = v.object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export type DeleteGcmChannelResponse = v.InferOutput<typeof DeleteGcmChannelResponseSchema>

export const DeleteInAppTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type DeleteInAppTemplateResponse = v.InferOutput<typeof DeleteInAppTemplateResponseSchema>

export const DeleteJourneyResponseSchema = v.object({ JourneyResponse: JourneyResponseSchema })

export type DeleteJourneyResponse = v.InferOutput<typeof DeleteJourneyResponseSchema>

export const DeletePushTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type DeletePushTemplateResponse = v.InferOutput<typeof DeletePushTemplateResponseSchema>

export const DeleteRecommenderConfigurationResponseSchema = v.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type DeleteRecommenderConfigurationResponse = v.InferOutput<
  typeof DeleteRecommenderConfigurationResponseSchema
>

export const DeleteSegmentResponseSchema = v.object({ SegmentResponse: SegmentResponseSchema })

export type DeleteSegmentResponse = v.InferOutput<typeof DeleteSegmentResponseSchema>

export const SMSChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the SMS channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time, in ISO 8601 format, when the SMS channel was enabled.'),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the SMS channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the SMS channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the SMS channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the SMS channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the SMS channel was last modified.',
          ),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the SMS channel, this value is SMS.',
        ),
      ),
    ]),
    PromotionalMessagesPerSecond: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of promotional messages that you can send through the SMS channel each second.',
          ),
        ),
      ]),
    ),
    SenderId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identity that displays on recipients' devices when they receive messages from the SMS channel.",
          ),
        ),
      ]),
    ),
    ShortCode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The registered short code to use when you send messages through the SMS channel.',
          ),
        ),
      ]),
    ),
    TransactionalMessagesPerSecond: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of transactional messages that you can send through the SMS channel each second.',
          ),
        ),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the SMS channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the SMS channel for an application.',
  ),
)

export type SMSChannelResponse = v.InferOutput<typeof SMSChannelResponseSchema>

export const DeleteSmsChannelResponseSchema = v.object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export type DeleteSmsChannelResponse = v.InferOutput<typeof DeleteSmsChannelResponseSchema>

export const DeleteSmsTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type DeleteSmsTemplateResponse = v.InferOutput<typeof DeleteSmsTemplateResponseSchema>

export const ListOfEndpointResponseSchema = v.array(EndpointResponseSchema)

export type ListOfEndpointResponse = v.InferOutput<typeof ListOfEndpointResponseSchema>

export const EndpointsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfEndpointResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each endpoint that's associated with the user ID.",
        ),
      ),
    ]),
  }),
  v.description('Provides information about all the endpoints that are associated with a user ID.'),
)

export type EndpointsResponse = v.InferOutput<typeof EndpointsResponseSchema>

export const DeleteUserEndpointsResponseSchema = v.object({
  EndpointsResponse: EndpointsResponseSchema,
})

export type DeleteUserEndpointsResponse = v.InferOutput<typeof DeleteUserEndpointsResponseSchema>

export const VoiceChannelResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the application that the voice channel applies to.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the voice channel was enabled.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the voice channel is enabled for the application.'),
        ),
      ]),
    ),
    HasCredential: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
    ),
    Id: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the voice channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
    ),
    IsArchived: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the voice channel is archived.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the voice channel.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the voice channel was last modified.',
          ),
        ),
      ]),
    ),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of messaging or notification platform for the channel. For the voice channel, this value is VOICE.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the voice channel.')),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of the voice channel for an application.',
  ),
)

export type VoiceChannelResponse = v.InferOutput<typeof VoiceChannelResponseSchema>

export const DeleteVoiceChannelResponseSchema = v.object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type DeleteVoiceChannelResponse = v.InferOutput<typeof DeleteVoiceChannelResponseSchema>

export const DeleteVoiceTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type DeleteVoiceTemplateResponse = v.InferOutput<typeof DeleteVoiceTemplateResponseSchema>

export const GetAdmChannelResponseSchema = v.object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export type GetAdmChannelResponse = v.InferOutput<typeof GetAdmChannelResponseSchema>

export const GetApnsChannelResponseSchema = v.object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type GetApnsChannelResponse = v.InferOutput<typeof GetApnsChannelResponseSchema>

export const GetApnsSandboxChannelResponseSchema = v.object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type GetApnsSandboxChannelResponse = v.InferOutput<
  typeof GetApnsSandboxChannelResponseSchema
>

export const GetApnsVoipChannelResponseSchema = v.object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type GetApnsVoipChannelResponse = v.InferOutput<typeof GetApnsVoipChannelResponseSchema>

export const GetApnsVoipSandboxChannelResponseSchema = v.object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type GetApnsVoipSandboxChannelResponse = v.InferOutput<
  typeof GetApnsVoipSandboxChannelResponseSchema
>

export const GetAppResponseSchema = v.object({ ApplicationResponse: ApplicationResponseSchema })

export type GetAppResponse = v.InferOutput<typeof GetAppResponseSchema>

export const ResultRowValueSchema = v.pipe(
  v.object({
    Key: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The friendly name of the metric whose value is specified by the Value property.',
        ),
      ),
    ]),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The data type of the value specified by the Value property.')),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'In a Values object, the value for the metric that the query retrieved data for. In a GroupedBys object, the value for the field that was used to group data in a result set that contains multiple results (Values objects).',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides a single value and metadata about that value as part of an array of query results for a standard metric that applies to an application, campaign, or journey.',
  ),
)

export type ResultRowValue = v.InferOutput<typeof ResultRowValueSchema>

export const ListOfResultRowValueSchema = v.array(ResultRowValueSchema)

export type ListOfResultRowValue = v.InferOutput<typeof ListOfResultRowValueSchema>

export const ResultRowSchema = v.pipe(
  v.object({
    GroupedBys: v.intersect([
      ListOfResultRowValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that defines the field and field values that were used to group data in a result set that contains multiple results. This value is null if the data in a result set isn’t grouped.',
        ),
      ),
    ]),
    Values: v.intersect([
      ListOfResultRowValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that provides pre-aggregated values for a standard metric that applies to an application, campaign, or journey.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  ),
)

export type ResultRow = v.InferOutput<typeof ResultRowSchema>

export const ListOfResultRowSchema = v.array(ResultRowSchema)

export type ListOfResultRow = v.InferOutput<typeof ListOfResultRowSchema>

export const BaseKpiResultSchema = v.pipe(
  v.object({
    Rows: v.intersect([
      ListOfResultRowSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  ),
)

export type BaseKpiResult = v.InferOutput<typeof BaseKpiResultSchema>

export const ApplicationDateRangeKpiResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the metric applies to.'),
      ),
    ]),
    EndTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        ),
      ),
    ]),
    KpiName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        ),
      ),
    ]),
    KpiResult: v.intersect([
      BaseKpiResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Application Metrics resource because the resource returns all results in a single page.',
          ),
        ),
      ]),
    ),
    StartTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard metric that applies to an application, and provides information about that query.',
  ),
)

export type ApplicationDateRangeKpiResponse = v.InferOutput<
  typeof ApplicationDateRangeKpiResponseSchema
>

export const GetApplicationDateRangeKpiResponseSchema = v.object({
  ApplicationDateRangeKpiResponse: ApplicationDateRangeKpiResponseSchema,
})

export type GetApplicationDateRangeKpiResponse = v.InferOutput<
  typeof GetApplicationDateRangeKpiResponseSchema
>

export const ApplicationSettingsResourceSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
        ),
      ),
    ]),
    CampaignHook: v.optional(
      v.intersect([
        CampaignHookSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.',
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in ISO 8601 format, when the application's settings were last modified.",
          ),
        ),
      ]),
    ),
    Limits: v.optional(
      v.intersect([
        CampaignLimitsSchema,
        v.pipe(
          v.any(),
          v.description('The default sending limits for campaigns in the application.'),
        ),
      ]),
    ),
    QuietTime: v.optional(
      v.intersect([
        QuietTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren't sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about an application, including the default settings for an application.',
  ),
)

export type ApplicationSettingsResource = v.InferOutput<typeof ApplicationSettingsResourceSchema>

export const GetApplicationSettingsResponseSchema = v.object({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export type GetApplicationSettingsResponse = v.InferOutput<
  typeof GetApplicationSettingsResponseSchema
>

export const ListOfApplicationResponseSchema = v.array(ApplicationResponseSchema)

export type ListOfApplicationResponse = v.InferOutput<typeof ListOfApplicationResponseSchema>

export const ApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Item: v.intersect([
        ListOfApplicationResponseSchema,
        v.pipe(
          v.any(),
          v.description('An array of responses, one for each application that was returned.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about all of your applications.'),
)

export type ApplicationsResponse = v.InferOutput<typeof ApplicationsResponseSchema>

export const GetAppsResponseSchema = v.object({ ApplicationsResponse: ApplicationsResponseSchema })

export type GetAppsResponse = v.InferOutput<typeof GetAppsResponseSchema>

export const GetBaiduChannelResponseSchema = v.object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type GetBaiduChannelResponse = v.InferOutput<typeof GetBaiduChannelResponseSchema>

export const GetCampaignResponseSchema = v.object({ CampaignResponse: CampaignResponseSchema })

export type GetCampaignResponse = v.InferOutput<typeof GetCampaignResponseSchema>

export const ActivityResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the campaign applies to.'),
      ),
    ]),
    CampaignId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the campaign that the activity applies to.'),
      ),
    ]),
    End: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actual time, in ISO 8601 format, when the activity was marked CANCELLED or COMPLETED.',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the activity.')),
    ]),
    Result: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the activity succeeded. Possible values are SUCCESS and FAIL.',
          ),
        ),
      ]),
    ),
    ScheduledStart: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The scheduled start time, in ISO 8601 format, for the activity.'),
        ),
      ]),
    ),
    Start: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The actual start time, in ISO 8601 format, of the activity.'),
        ),
      ]),
    ),
    State: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the activity. Possible values are: PENDING, INITIALIZING, RUNNING, PAUSED, CANCELLED, and COMPLETED.',
          ),
        ),
      ]),
    ),
    SuccessfulEndpointCount: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of endpoints that the campaign successfully delivered messages to.',
          ),
        ),
      ]),
    ),
    TimezonesCompletedCount: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total number of time zones that were completed.')),
      ]),
    ),
    TimezonesTotalCount: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of unique time zones that are in the segment for the campaign.',
          ),
        ),
      ]),
    ),
    TotalEndpointCount: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of endpoints that the campaign attempted to deliver messages to.',
          ),
        ),
      ]),
    ),
    TreatmentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the campaign treatment that the activity applies to. A treatment is a variation of a campaign that's used for A/B testing of a campaign.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information about an activity that was performed by a campaign.'),
)

export type ActivityResponse = v.InferOutput<typeof ActivityResponseSchema>

export const ListOfActivityResponseSchema = v.array(ActivityResponseSchema)

export type ListOfActivityResponse = v.InferOutput<typeof ListOfActivityResponseSchema>

export const ActivitiesResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfActivityResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of responses, one for each activity that was performed by the campaign.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information about the activities that were performed by a campaign.'),
)

export type ActivitiesResponse = v.InferOutput<typeof ActivitiesResponseSchema>

export const GetCampaignActivitiesResponseSchema = v.object({
  ActivitiesResponse: ActivitiesResponseSchema,
})

export type GetCampaignActivitiesResponse = v.InferOutput<
  typeof GetCampaignActivitiesResponseSchema
>

export const CampaignDateRangeKpiResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the metric applies to.'),
      ),
    ]),
    CampaignId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the campaign that the metric applies to.'),
      ),
    ]),
    EndTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        ),
      ),
    ]),
    KpiName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        ),
      ),
    ]),
    KpiResult: v.intersect([
      BaseKpiResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Campaign Metrics resource because the resource returns all results in a single page.',
          ),
        ),
      ]),
    ),
    StartTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard metric that applies to a campaign, and provides information about that query.',
  ),
)

export type CampaignDateRangeKpiResponse = v.InferOutput<typeof CampaignDateRangeKpiResponseSchema>

export const GetCampaignDateRangeKpiResponseSchema = v.object({
  CampaignDateRangeKpiResponse: CampaignDateRangeKpiResponseSchema,
})

export type GetCampaignDateRangeKpiResponse = v.InferOutput<
  typeof GetCampaignDateRangeKpiResponseSchema
>

export const GetCampaignVersionResponseSchema = v.object({
  CampaignResponse: CampaignResponseSchema,
})

export type GetCampaignVersionResponse = v.InferOutput<typeof GetCampaignVersionResponseSchema>

export const ListOfCampaignResponseSchema = v.array(CampaignResponseSchema)

export type ListOfCampaignResponse = v.InferOutput<typeof ListOfCampaignResponseSchema>

export const CampaignsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfCampaignResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each campaign that's associated with the application.",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the configuration and other settings for all the campaigns that are associated with an application.',
  ),
)

export type CampaignsResponse = v.InferOutput<typeof CampaignsResponseSchema>

export const GetCampaignVersionsResponseSchema = v.object({
  CampaignsResponse: CampaignsResponseSchema,
})

export type GetCampaignVersionsResponse = v.InferOutput<typeof GetCampaignVersionsResponseSchema>

export const GetCampaignsResponseSchema = v.object({ CampaignsResponse: CampaignsResponseSchema })

export type GetCampaignsResponse = v.InferOutput<typeof GetCampaignsResponseSchema>

export const ChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the application.')),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time, in ISO 8601 format, when the channel was enabled.'),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the channel is enabled for the application.'),
        ),
      ]),
      HasCredential: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('(Not used) This property is retained only for backward compatibility.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) An identifier for the channel. This property is retained only for backward compatibility.',
          ),
        ),
      ]),
      IsArchived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the channel is archived.')),
      ]),
      LastModifiedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user who last modified the channel.')),
      ]),
      LastModifiedDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the channel was last modified.',
          ),
        ),
      ]),
      Version: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The current version of the channel.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about the general settings and status of a channel for an application.',
  ),
)

export type ChannelResponse = v.InferOutput<typeof ChannelResponseSchema>

export const MapOfChannelResponseSchema = v.record(v.string(), ChannelResponseSchema)

export type MapOfChannelResponse = v.InferOutput<typeof MapOfChannelResponseSchema>

export const ChannelsResponseSchema = v.pipe(
  v.object({
    Channels: v.intersect([
      MapOfChannelResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains a multipart response for each channel. For each item in this object, the ChannelType is the key and the Channel is the value.',
        ),
      ),
    ]),
  }),
  v.description(
    "Provides information about the general settings and status of all channels for an application, including channels that aren't enabled for the application.",
  ),
)

export type ChannelsResponse = v.InferOutput<typeof ChannelsResponseSchema>

export const GetChannelsResponseSchema = v.object({ ChannelsResponse: ChannelsResponseSchema })

export type GetChannelsResponse = v.InferOutput<typeof GetChannelsResponseSchema>

export const GetEmailChannelResponseSchema = v.object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type GetEmailChannelResponse = v.InferOutput<typeof GetEmailChannelResponseSchema>

export const TemplateTypeSchema = v.picklist(['EMAIL', 'SMS', 'VOICE', 'PUSH', 'INAPP'])

export type TemplateType = v.InferOutput<typeof TemplateTypeSchema>

export const EmailTemplateResponseSchema = v.pipe(
  v.object({
    Arn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the message template.')),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was created.'),
      ),
    ]),
    DefaultSubstitutions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          ),
        ),
      ]),
    ),
    HtmlPart: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message body, in HTML format, that's used in email messages that are based on the message template.",
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was last modified.'),
      ),
    ]),
    RecommenderId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the recommender model that's used by the message template.",
          ),
        ),
      ]),
    ),
    Subject: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The subject line, or title, that's used in email messages that are based on the message template.",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the message template.')),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the message template.')),
    ]),
    TemplateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of channel that the message template is designed for. For an email template, this value is EMAIL.',
        ),
      ),
    ]),
    TextPart: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message body, in plain text format, that's used in email messages that are based on the message template.",
          ),
        ),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the content and settings for a message template that can be used in messages that are sent through the email channel.',
  ),
)

export type EmailTemplateResponse = v.InferOutput<typeof EmailTemplateResponseSchema>

export const GetEmailTemplateResponseSchema = v.object({
  EmailTemplateResponse: EmailTemplateResponseSchema,
})

export type GetEmailTemplateResponse = v.InferOutput<typeof GetEmailTemplateResponseSchema>

export const GetEndpointResponseSchema = v.object({ EndpointResponse: EndpointResponseSchema })

export type GetEndpointResponse = v.InferOutput<typeof GetEndpointResponseSchema>

export const GetEventStreamResponseSchema = v.object({ EventStream: EventStreamSchema })

export type GetEventStreamResponse = v.InferOutput<typeof GetEventStreamResponseSchema>

export const GetExportJobResponseSchema = v.object({ ExportJobResponse: ExportJobResponseSchema })

export type GetExportJobResponse = v.InferOutput<typeof GetExportJobResponseSchema>

export const ListOfExportJobResponseSchema = v.array(ExportJobResponseSchema)

export type ListOfExportJobResponse = v.InferOutput<typeof ListOfExportJobResponseSchema>

export const ExportJobsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfExportJobResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each export job that's associated with the application (Export Jobs resource) or segment (Segment Export Jobs resource).",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about all the export jobs that are associated with an application or segment. An export job is a job that exports endpoint definitions to a file.',
  ),
)

export type ExportJobsResponse = v.InferOutput<typeof ExportJobsResponseSchema>

export const GetExportJobsResponseSchema = v.object({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export type GetExportJobsResponse = v.InferOutput<typeof GetExportJobsResponseSchema>

export const GetGcmChannelResponseSchema = v.object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export type GetGcmChannelResponse = v.InferOutput<typeof GetGcmChannelResponseSchema>

export const GetImportJobResponseSchema = v.object({ ImportJobResponse: ImportJobResponseSchema })

export type GetImportJobResponse = v.InferOutput<typeof GetImportJobResponseSchema>

export const ListOfImportJobResponseSchema = v.array(ImportJobResponseSchema)

export type ListOfImportJobResponse = v.InferOutput<typeof ListOfImportJobResponseSchema>

export const ImportJobsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfImportJobResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each import job that's associated with the application (Import Jobs resource) or segment (Segment Import Jobs resource).",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status and settings of all the import jobs that are associated with an application or segment. An import job is a job that imports endpoint definitions from one or more files.',
  ),
)

export type ImportJobsResponse = v.InferOutput<typeof ImportJobsResponseSchema>

export const GetImportJobsResponseSchema = v.object({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export type GetImportJobsResponse = v.InferOutput<typeof GetImportJobsResponseSchema>

export const InAppMessageSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        ListOfInAppMessageContentSchema,
        v.pipe(v.any(), v.description('In-app message content.')),
      ]),
      CustomConfig: v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('Custom config to be sent to SDK.')),
      ]),
      Layout: v.intersect([
        LayoutSchema,
        v.pipe(v.any(), v.description('The layout of the message.')),
      ]),
    }),
  ),
  v.description('Provides all fields required for building an in-app message.'),
)

export type InAppMessage = v.InferOutput<typeof InAppMessageSchema>

export const InAppCampaignScheduleSchema = v.pipe(
  v.partial(
    v.object({
      EndDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The scheduled time after which the in-app message should not be shown. Timestamp is in ISO 8601 format.',
          ),
        ),
      ]),
      EventFilter: v.intersect([
        CampaignEventFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The event filter the SDK has to use to show the in-app message in the application.',
          ),
        ),
      ]),
      QuietTime: v.intersect([
        QuietTimeSchema,
        v.pipe(
          v.any(),
          v.description('Time during which the in-app message should not be shown to the user.'),
        ),
      ]),
    }),
  ),
  v.description('Schedule of the campaign.'),
)

export type InAppCampaignSchedule = v.InferOutput<typeof InAppCampaignScheduleSchema>

export const InAppMessageCampaignSchema = v.pipe(
  v.partial(
    v.object({
      CampaignId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Campaign id of the corresponding campaign.')),
      ]),
      DailyCap: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Daily cap which controls the number of times any in-app messages can be shown to the endpoint during a day.',
          ),
        ),
      ]),
      InAppMessage: v.intersect([
        InAppMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'In-app message content with all fields required for rendering an in-app message.',
          ),
        ),
      ]),
      Priority: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Priority of the in-app message.')),
      ]),
      Schedule: v.intersect([
        InAppCampaignScheduleSchema,
        v.pipe(v.any(), v.description('Schedule of the campaign.')),
      ]),
      SessionCap: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Session cap which controls the number of times an in-app message can be shown to the endpoint during an application session.',
          ),
        ),
      ]),
      TotalCap: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total cap which controls the number of times an in-app message can be shown to the endpoint.',
          ),
        ),
      ]),
      TreatmentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Treatment id of the campaign.')),
      ]),
    }),
  ),
  v.description('Targeted in-app message campaign.'),
)

export type InAppMessageCampaign = v.InferOutput<typeof InAppMessageCampaignSchema>

export const ListOfInAppMessageCampaignSchema = v.array(InAppMessageCampaignSchema)

export type ListOfInAppMessageCampaign = v.InferOutput<typeof ListOfInAppMessageCampaignSchema>

export const InAppMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      InAppMessageCampaigns: v.intersect([
        ListOfInAppMessageCampaignSchema,
        v.pipe(v.any(), v.description('List of targeted in-app message campaigns.')),
      ]),
    }),
  ),
  v.description('Get in-app messages response object.'),
)

export type InAppMessagesResponse = v.InferOutput<typeof InAppMessagesResponseSchema>

export const GetInAppMessagesResponseSchema = v.object({
  InAppMessagesResponse: InAppMessagesResponseSchema,
})

export type GetInAppMessagesResponse = v.InferOutput<typeof GetInAppMessagesResponseSchema>

export const InAppTemplateResponseSchema = v.pipe(
  v.object({
    Arn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource arn of the template.')),
      ]),
    ),
    Content: v.optional(
      v.intersect([
        ListOfInAppMessageContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
          ),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The creation date of the template.')),
    ]),
    CustomConfig: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('Custom config to be sent to client.')),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The last modified date of the template.')),
    ]),
    Layout: v.optional(
      v.intersect([LayoutSchema, v.pipe(v.any(), v.description('The layout of the message.'))]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the template.')),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the template.')),
    ]),
    TemplateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(v.any(), v.description('The type of the template.')),
    ]),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version id of the template.')),
      ]),
    ),
  }),
  v.description('In-App Template Response.'),
)

export type InAppTemplateResponse = v.InferOutput<typeof InAppTemplateResponseSchema>

export const GetInAppTemplateResponseSchema = v.object({
  InAppTemplateResponse: InAppTemplateResponseSchema,
})

export type GetInAppTemplateResponse = v.InferOutput<typeof GetInAppTemplateResponseSchema>

export const GetJourneyResponseSchema = v.object({ JourneyResponse: JourneyResponseSchema })

export type GetJourneyResponse = v.InferOutput<typeof GetJourneyResponseSchema>

export const JourneyDateRangeKpiResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the metric applies to.'),
      ),
    ]),
    EndTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        ),
      ),
    ]),
    JourneyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the journey that the metric applies to.'),
      ),
    ]),
    KpiName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        ),
      ),
    ]),
    KpiResult: v.intersect([
      BaseKpiResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Journey Engagement Metrics resource because the resource returns all results in a single page.',
          ),
        ),
      ]),
    ),
    StartTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard engagement metric that applies to a journey, and provides information about that query.',
  ),
)

export type JourneyDateRangeKpiResponse = v.InferOutput<typeof JourneyDateRangeKpiResponseSchema>

export const GetJourneyDateRangeKpiResponseSchema = v.object({
  JourneyDateRangeKpiResponse: JourneyDateRangeKpiResponseSchema,
})

export type GetJourneyDateRangeKpiResponse = v.InferOutput<
  typeof GetJourneyDateRangeKpiResponseSchema
>

export const JourneyExecutionActivityMetricsResponseSchema = v.pipe(
  v.object({
    ActivityType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of activity that the metric applies to. Possible values are:</p> <ul><li><p>CONDITIONAL_SPLIT - For a yes/no split activity, which is an activity that sends participants down one of two paths in a journey.</p></li> <li><p>HOLDOUT - For a holdout activity, which is an activity that stops a journey for a specified percentage of participants.</p></li> <li><p>MESSAGE - For an email activity, which is an activity that sends an email message to participants.</p></li> <li><p>MULTI_CONDITIONAL_SPLIT - For a multivariate split activity, which is an activity that sends participants down one of as many as five paths in a journey.</p></li> <li><p>RANDOM_SPLIT - For a random split activity, which is an activity that sends specified percentages of participants down one of as many as five paths in a journey.</p></li> <li><p>WAIT - For a wait activity, which is an activity that waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.</p></li></ul>',
        ),
      ),
    ]),
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the metric applies to.'),
      ),
    ]),
    JourneyActivityId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the activity that the metric applies to.'),
      ),
    ]),
    JourneyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the journey that the metric applies to.'),
      ),
    ]),
    LastEvaluatedTime: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the execution status of the activity and updated the data for the metric.',
        ),
      ),
    ]),
    Metrics: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON object that contains the results of the query. The results vary depending on the type of activity (ActivityType). For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey activity, and provides information about that query.',
  ),
)

export type JourneyExecutionActivityMetricsResponse = v.InferOutput<
  typeof JourneyExecutionActivityMetricsResponseSchema
>

export const GetJourneyExecutionActivityMetricsResponseSchema = v.object({
  JourneyExecutionActivityMetricsResponse: JourneyExecutionActivityMetricsResponseSchema,
})

export type GetJourneyExecutionActivityMetricsResponse = v.InferOutput<
  typeof GetJourneyExecutionActivityMetricsResponseSchema
>

export const JourneyExecutionMetricsResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the application that the metric applies to.'),
      ),
    ]),
    JourneyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the journey that the metric applies to.'),
      ),
    ]),
    LastEvaluatedTime: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the journey and updated the data for the metric.',
        ),
      ),
    ]),
    Metrics: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON object that contains the results of the query. For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com//pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey, and provides information about that query.',
  ),
)

export type JourneyExecutionMetricsResponse = v.InferOutput<
  typeof JourneyExecutionMetricsResponseSchema
>

export const GetJourneyExecutionMetricsResponseSchema = v.object({
  JourneyExecutionMetricsResponse: JourneyExecutionMetricsResponseSchema,
})

export type GetJourneyExecutionMetricsResponse = v.InferOutput<
  typeof GetJourneyExecutionMetricsResponseSchema
>

export const PushNotificationTemplateResponseSchema = v.pipe(
  v.object({
    ADM: v.optional(
      v.intersect([
        AndroidPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message template that's used for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          ),
        ),
      ]),
    ),
    APNS: v.optional(
      v.intersect([
        APNSPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message template that's used for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          ),
        ),
      ]),
    ),
    Arn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the message template.')),
      ]),
    ),
    Baidu: v.optional(
      v.intersect([
        AndroidPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message template that's used for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          ),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was created.'),
      ),
    ]),
    Default: v.optional(
      v.intersect([
        DefaultPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description("The default message template that's used for push notification channels."),
        ),
      ]),
    ),
    DefaultSubstitutions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          ),
        ),
      ]),
    ),
    GCM: v.optional(
      v.intersect([
        AndroidPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message template that's used for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was last modified.'),
      ),
    ]),
    RecommenderId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the recommender model that's used by the message template.",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the message template.')),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the message template.')),
    ]),
    TemplateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of channel that the message template is designed for. For a push notification template, this value is PUSH.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  ),
)

export type PushNotificationTemplateResponse = v.InferOutput<
  typeof PushNotificationTemplateResponseSchema
>

export const GetPushTemplateResponseSchema = v.object({
  PushNotificationTemplateResponse: PushNotificationTemplateResponseSchema,
})

export type GetPushTemplateResponse = v.InferOutput<typeof GetPushTemplateResponseSchema>

export const GetRecommenderConfigurationResponseSchema = v.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type GetRecommenderConfigurationResponse = v.InferOutput<
  typeof GetRecommenderConfigurationResponseSchema
>

export const ListOfRecommenderConfigurationResponseSchema = v.array(
  RecommenderConfigurationResponseSchema,
)

export type ListOfRecommenderConfigurationResponse = v.InferOutput<
  typeof ListOfRecommenderConfigurationResponseSchema
>

export const ListRecommenderConfigurationsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfRecommenderConfigurationResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each recommender model configuration that's associated with your Amazon Pinpoint account.",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
  ),
)

export type ListRecommenderConfigurationsResponse = v.InferOutput<
  typeof ListRecommenderConfigurationsResponseSchema
>

export const GetRecommenderConfigurationsResponseSchema = v.object({
  ListRecommenderConfigurationsResponse: ListRecommenderConfigurationsResponseSchema,
})

export type GetRecommenderConfigurationsResponse = v.InferOutput<
  typeof GetRecommenderConfigurationsResponseSchema
>

export const GetSegmentResponseSchema = v.object({ SegmentResponse: SegmentResponseSchema })

export type GetSegmentResponse = v.InferOutput<typeof GetSegmentResponseSchema>

export const GetSegmentExportJobsResponseSchema = v.object({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export type GetSegmentExportJobsResponse = v.InferOutput<typeof GetSegmentExportJobsResponseSchema>

export const GetSegmentImportJobsResponseSchema = v.object({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export type GetSegmentImportJobsResponse = v.InferOutput<typeof GetSegmentImportJobsResponseSchema>

export const GetSegmentVersionResponseSchema = v.object({ SegmentResponse: SegmentResponseSchema })

export type GetSegmentVersionResponse = v.InferOutput<typeof GetSegmentVersionResponseSchema>

export const ListOfSegmentResponseSchema = v.array(SegmentResponseSchema)

export type ListOfSegmentResponse = v.InferOutput<typeof ListOfSegmentResponseSchema>

export const SegmentsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfSegmentResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each segment that's associated with the application (Segments resource) or each version of a segment that's associated with the application (Segment Versions resource).",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about all the segments that are associated with an application.',
  ),
)

export type SegmentsResponse = v.InferOutput<typeof SegmentsResponseSchema>

export const GetSegmentVersionsResponseSchema = v.object({
  SegmentsResponse: SegmentsResponseSchema,
})

export type GetSegmentVersionsResponse = v.InferOutput<typeof GetSegmentVersionsResponseSchema>

export const GetSegmentsResponseSchema = v.object({ SegmentsResponse: SegmentsResponseSchema })

export type GetSegmentsResponse = v.InferOutput<typeof GetSegmentsResponseSchema>

export const GetSmsChannelResponseSchema = v.object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export type GetSmsChannelResponse = v.InferOutput<typeof GetSmsChannelResponseSchema>

export const SMSTemplateResponseSchema = v.pipe(
  v.object({
    Arn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the message template.')),
      ]),
    ),
    Body: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message body that's used in text messages that are based on the message template.",
          ),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was created.'),
      ),
    ]),
    DefaultSubstitutions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was last modified.'),
      ),
    ]),
    RecommenderId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the recommender model that's used by the message template.",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the message template.')),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the message template.')),
    ]),
    TemplateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of channel that the message template is designed for. For an SMS template, this value is SMS.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  ),
)

export type SMSTemplateResponse = v.InferOutput<typeof SMSTemplateResponseSchema>

export const GetSmsTemplateResponseSchema = v.object({
  SMSTemplateResponse: SMSTemplateResponseSchema,
})

export type GetSmsTemplateResponse = v.InferOutput<typeof GetSmsTemplateResponseSchema>

export const GetUserEndpointsResponseSchema = v.object({
  EndpointsResponse: EndpointsResponseSchema,
})

export type GetUserEndpointsResponse = v.InferOutput<typeof GetUserEndpointsResponseSchema>

export const GetVoiceChannelResponseSchema = v.object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type GetVoiceChannelResponse = v.InferOutput<typeof GetVoiceChannelResponseSchema>

export const VoiceTemplateResponseSchema = v.pipe(
  v.object({
    Arn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the message template.')),
      ]),
    ),
    Body: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The text of the script that's used in messages that are based on the message template, in plain text format.",
          ),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was created.'),
      ),
    ]),
    DefaultSubstitutions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          ),
        ),
      ]),
    ),
    LanguageCode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for the language that\'s used when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was last modified.'),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the message template.')),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the message template.')),
    ]),
    TemplateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of channel that the message template is designed for. For a voice template, this value is VOICE.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          ),
        ),
      ]),
    ),
    VoiceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the voice that\'s used when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  ),
)

export type VoiceTemplateResponse = v.InferOutput<typeof VoiceTemplateResponseSchema>

export const GetVoiceTemplateResponseSchema = v.object({
  VoiceTemplateResponse: VoiceTemplateResponseSchema,
})

export type GetVoiceTemplateResponse = v.InferOutput<typeof GetVoiceTemplateResponseSchema>

export const ListOfJourneyResponseSchema = v.array(JourneyResponseSchema)

export type ListOfJourneyResponse = v.InferOutput<typeof ListOfJourneyResponseSchema>

export const JourneysResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfJourneyResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each journey that's associated with the application.",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the status, configuration, and other settings for all the journeys that are associated with an application.',
  ),
)

export type JourneysResponse = v.InferOutput<typeof JourneysResponseSchema>

export const ListJourneysResponseSchema = v.object({ JourneysResponse: JourneysResponseSchema })

export type ListJourneysResponse = v.InferOutput<typeof ListJourneysResponseSchema>

export const TagsModelSchema = v.pipe(
  v.object({
    tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
  ),
)

export type TagsModel = v.InferOutput<typeof TagsModelSchema>

export const ListTagsForResourceResponseSchema = v.object({ TagsModel: TagsModelSchema })

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TemplateVersionResponseSchema = v.pipe(
  v.object({
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date, in ISO 8601 format, when the version of the message template was created.',
        ),
      ),
    ]),
    DefaultSubstitutions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON object that specifies the default values that are used for message variables in the version of the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date, in ISO 8601 format, when the version of the message template was last modified.',
        ),
      ),
    ]),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The custom description of the version of the message template.'),
        ),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the message template.')),
    ]),
    TemplateType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the version of the message template. This value is an integer that Amazon Pinpoint automatically increments and assigns to each new version of a template.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information about a specific version of a message template.'),
)

export type TemplateVersionResponse = v.InferOutput<typeof TemplateVersionResponseSchema>

export const ListOfTemplateVersionResponseSchema = v.array(TemplateVersionResponseSchema)

export type ListOfTemplateVersionResponse = v.InferOutput<
  typeof ListOfTemplateVersionResponseSchema
>

export const TemplateVersionsResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfTemplateVersionResponseSchema,
      v.pipe(
        v.any(),
        v.description('An array of responses, one for each version of the message template.'),
      ),
    ]),
    Message: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message that's returned from the API for the request to retrieve information about all the versions of the message template.",
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
    RequestID: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the request to retrieve information about all the versions of the message template.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information about all the versions of a specific message template.'),
)

export type TemplateVersionsResponse = v.InferOutput<typeof TemplateVersionsResponseSchema>

export const ListTemplateVersionsResponseSchema = v.object({
  TemplateVersionsResponse: TemplateVersionsResponseSchema,
})

export type ListTemplateVersionsResponse = v.InferOutput<typeof ListTemplateVersionsResponseSchema>

export const TemplateResponseSchema = v.pipe(
  v.object({
    Arn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the message template. This value isn't included in a TemplateResponse object. To retrieve the ARN of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the ARN for.",
          ),
        ),
      ]),
    ),
    CreationDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was created.'),
      ),
    ]),
    DefaultSubstitutions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The JSON object that specifies the default values that are used for message variables in the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date, in ISO 8601 format, when the message template was last modified.'),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A map of key-value pairs that identifies the tags that are associated with the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
          ),
        ),
      ]),
    ),
    TemplateDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The custom description of the message template. This value isn't included in a TemplateResponse object. To retrieve the description of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the description for.",
          ),
        ),
      ]),
    ),
    TemplateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the message template.')),
    ]),
    TemplateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier, as an integer, for the active version of the message template.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Provides information about a message template that's associated with your Amazon Pinpoint account.",
  ),
)

export type TemplateResponse = v.InferOutput<typeof TemplateResponseSchema>

export const ListOfTemplateResponseSchema = v.array(TemplateResponseSchema)

export type ListOfTemplateResponse = v.InferOutput<typeof ListOfTemplateResponseSchema>

export const TemplatesResponseSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfTemplateResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of responses, one for each message template that's associated with your Amazon Pinpoint account and meets any filter criteria that you specified in the request.",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about all the message templates that are associated with your Amazon Pinpoint account.',
  ),
)

export type TemplatesResponse = v.InferOutput<typeof TemplatesResponseSchema>

export const ListTemplatesResponseSchema = v.object({ TemplatesResponse: TemplatesResponseSchema })

export type ListTemplatesResponse = v.InferOutput<typeof ListTemplatesResponseSchema>

export const NumberValidateResponseSchema = v.pipe(
  v.partial(
    v.object({
      Carrier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The carrier or service provider that the phone number is currently registered with. In some countries and regions, this value may be the carrier or service provider that the phone number was originally registered with.',
          ),
        ),
      ]),
      City: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the city where the phone number was originally registered.'),
        ),
      ]),
      CleansedPhoneNumberE164: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cleansed phone number, in E.164 format, for the location where the phone number was originally registered.',
          ),
        ),
      ]),
      CleansedPhoneNumberNational: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cleansed phone number, in the format for the location where the phone number was originally registered.',
          ),
        ),
      ]),
      Country: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the country or region where the phone number was originally registered.',
          ),
        ),
      ]),
      CountryCodeIso2: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
          ),
        ),
      ]),
      CountryCodeNumeric: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The numeric code for the country or region where the phone number was originally registered.',
          ),
        ),
      ]),
      County: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the county where the phone number was originally registered.'),
        ),
      ]),
      OriginalCountryCodeIso2: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The two-character code, in ISO 3166-1 alpha-2 format, that was sent in the request body.',
          ),
        ),
      ]),
      OriginalPhoneNumber: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The phone number that was sent in the request body.')),
      ]),
      PhoneType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the phone type. Valid values are: MOBILE, LANDLINE, VOIP,\n                  INVALID, PREPAID, and OTHER.',
          ),
        ),
      ]),
      PhoneTypeCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone type, represented by an integer. Valid values are: 0 (mobile), 1 (landline), 2 (VoIP), 3 (invalid), 4 (other), and 5 (prepaid).',
          ),
        ),
      ]),
      Timezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone for the location where the phone number was originally registered.',
          ),
        ),
      ]),
      ZipCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The postal or ZIP code for the location where the phone number was originally registered.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a phone number.'),
)

export type NumberValidateResponse = v.InferOutput<typeof NumberValidateResponseSchema>

export const PhoneNumberValidateResponseSchema = v.object({
  NumberValidateResponse: NumberValidateResponseSchema,
})

export type PhoneNumberValidateResponse = v.InferOutput<typeof PhoneNumberValidateResponseSchema>

export const PutEventStreamResponseSchema = v.object({ EventStream: EventStreamSchema })

export type PutEventStreamResponse = v.InferOutput<typeof PutEventStreamResponseSchema>

export const EndpointItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The custom message that's returned in the response as a result of processing the endpoint data.",
          ),
        ),
      ]),
      StatusCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status code that's returned in the response as a result of processing the endpoint data.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides the status code and message that result from processing data for an endpoint.',
  ),
)

export type EndpointItemResponse = v.InferOutput<typeof EndpointItemResponseSchema>

export const EventItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A custom message that's returned in the response as a result of processing the event.",
          ),
        ),
      ]),
      StatusCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status code that's returned in the response as a result of processing the event. Possible values are: 202, for events that were accepted; and, 400, for events that weren't valid.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides the status code and message that result from processing an event.'),
)

export type EventItemResponse = v.InferOutput<typeof EventItemResponseSchema>

export const MapOfEventItemResponseSchema = v.record(v.string(), EventItemResponseSchema)

export type MapOfEventItemResponse = v.InferOutput<typeof MapOfEventItemResponseSchema>

export const ItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointItemResponse: v.intersect([
        EndpointItemResponseSchema,
        v.pipe(
          v.any(),
          v.description('The response that was received after the endpoint data was accepted.'),
        ),
      ]),
      EventsItemResponse: v.intersect([
        MapOfEventItemResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'A multipart response object that contains a key and a value for each event in the request. In each object, the event ID is the key and an EventItemResponse object is the value.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the results of a request to create or update an endpoint that's associated with an event.",
  ),
)

export type ItemResponse = v.InferOutput<typeof ItemResponseSchema>

export const MapOfItemResponseSchema = v.record(v.string(), ItemResponseSchema)

export type MapOfItemResponse = v.InferOutput<typeof MapOfItemResponseSchema>

export const EventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        MapOfItemResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            "A map that contains a multipart response for each endpoint. For each item in this object, the endpoint ID is the key and the item response is the value. If no item response exists, the value can also be one of the following: 202, the request was processed successfully; or 400, the payload wasn't valid or required fields were missing.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about endpoints and the events that they're associated with.",
  ),
)

export type EventsResponse = v.InferOutput<typeof EventsResponseSchema>

export const PutEventsResponseSchema = v.object({ EventsResponse: EventsResponseSchema })

export type PutEventsResponse = v.InferOutput<typeof PutEventsResponseSchema>

export const PublicEndpointSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the recipient, such as a device token, email address, or mobile phone number.',
          ),
        ),
      ]),
      Attributes: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom attributes that describe the endpoint by associating a name with an array of values. You can use these attributes as filter criteria when you create segments.',
          ),
        ),
      ]),
      ChannelType: v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The channel that's used when sending messages or push notifications to the endpoint.",
          ),
        ),
      ]),
      Demographic: v.intersect([
        EndpointDemographicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The demographic information for the endpoint, such as the time zone and platform.',
          ),
        ),
      ]),
      EffectiveDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the endpoint was last updated.',
          ),
        ),
      ]),
      EndpointStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          ),
        ),
      ]),
      Location: v.intersect([
        EndpointLocationSchema,
        v.pipe(v.any(), v.description('The geographic information for the endpoint.')),
      ]),
      Metrics: v.intersect([
        MapOfDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          ),
        ),
      ]),
      OptOut: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          ),
        ),
      ]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("A unique identifier that's generated each time the endpoint is updated."),
        ),
      ]),
      User: v.intersect([
        EndpointUserSchema,
        v.pipe(
          v.any(),
          v.description(
            "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the properties and attributes of an endpoint that's associated with an event.",
  ),
)

export type PublicEndpoint = v.InferOutput<typeof PublicEndpointSchema>

export const SessionSchema = v.pipe(
  v.object({
    Duration: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The duration of the session, in milliseconds.')),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the session.')),
    ]),
    StartTimestamp: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time when the session began.')),
    ]),
    StopTimestamp: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time when the session ended.')),
      ]),
    ),
  }),
  v.description('Provides information about a session.'),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const EventSchema = v.pipe(
  v.object({
    AppPackageName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The package name of the app that's recording the event.")),
      ]),
    ),
    AppTitle: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The title of the app that's recording the event.")),
      ]),
    ),
    AppVersionCode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The version number of the app that's recording the event.")),
      ]),
    ),
    Attributes: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('One or more custom attributes that are associated with the event.'),
        ),
      ]),
    ),
    ClientSdkVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The version of the SDK that's running on the client device."),
        ),
      ]),
    ),
    EventType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the event.')),
    ]),
    Metrics: v.optional(
      v.intersect([
        MapOfDoubleSchema,
        v.pipe(
          v.any(),
          v.description('One or more custom metrics that are associated with the event.'),
        ),
      ]),
    ),
    SdkName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The name of the SDK that's being used to record the event."),
        ),
      ]),
    ),
    Session: v.optional(
      v.intersect([
        SessionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the session in which the event occurred.'),
        ),
      ]),
    ),
    Timestamp: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The date and time, in ISO 8601 format, when the event occurred.'),
      ),
    ]),
  }),
  v.description('Specifies information about an event that reports data to Amazon Pinpoint.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const MapOfEventSchema = v.record(v.string(), EventSchema)

export type MapOfEvent = v.InferOutput<typeof MapOfEventSchema>

export const EventsBatchSchema = v.pipe(
  v.object({
    Endpoint: v.intersect([
      PublicEndpointSchema,
      v.pipe(
        v.any(),
        v.description('A set of properties and attributes that are associated with the endpoint.'),
      ),
    ]),
    Events: v.intersect([
      MapOfEventSchema,
      v.pipe(v.any(), v.description('A set of properties that are associated with the event.')),
    ]),
  }),
  v.description('Specifies a batch of endpoints and events to process.'),
)

export type EventsBatch = v.InferOutput<typeof EventsBatchSchema>

export const MapOfEventsBatchSchema = v.record(v.string(), EventsBatchSchema)

export type MapOfEventsBatch = v.InferOutput<typeof MapOfEventsBatchSchema>

export const AttributesResourceSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the application.')),
    ]),
    AttributeType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of attribute or attributes that were removed from the endpoints. Valid values are:</p> <ul><li><p>endpoint-custom-attributes - Custom attributes that describe endpoints.</p></li> <li><p>endpoint-metric-attributes - Custom metrics that your app reports to Amazon Pinpoint for endpoints.</p></li> <li><p>endpoint-user-attributes - Custom attributes that describe users.</p></li></ul>',
        ),
      ),
    ]),
    Attributes: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that specifies the names of the attributes that were removed from the endpoints.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the type and the names of attributes that were removed from all the endpoints that are associated with an application.',
  ),
)

export type AttributesResource = v.InferOutput<typeof AttributesResourceSchema>

export const RemoveAttributesResponseSchema = v.object({
  AttributesResource: AttributesResourceSchema,
})

export type RemoveAttributesResponse = v.InferOutput<typeof RemoveAttributesResponseSchema>

export const DeliveryStatusSchema = v.picklist([
  'SUCCESSFUL',
  'THROTTLED',
  'TEMPORARY_FAILURE',
  'PERMANENT_FAILURE',
  'UNKNOWN_FAILURE',
  'OPT_OUT',
  'DUPLICATE',
])

export type DeliveryStatus = v.InferOutput<typeof DeliveryStatusSchema>

export const EndpointMessageResultSchema = v.pipe(
  v.object({
    Address: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The endpoint address that the message was delivered to.')),
      ]),
    ),
    DeliveryStatus: v.intersect([
      DeliveryStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>OPT_OUT - The user who's associated with the endpoint has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint. Amazon Pinpoint won't attempt to send the message again.</p></li>    <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
        ),
      ),
    ]),
    MessageId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the message that was sent.')),
      ]),
    ),
    StatusCode: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The downstream service status code for delivering the message.'),
      ),
    ]),
    StatusMessage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for delivering the message.')),
      ]),
    ),
    UpdatedToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the delivery status and results of sending a message directly to an endpoint.',
  ),
)

export type EndpointMessageResult = v.InferOutput<typeof EndpointMessageResultSchema>

export const MapOfEndpointMessageResultSchema = v.record(v.string(), EndpointMessageResultSchema)

export type MapOfEndpointMessageResult = v.InferOutput<typeof MapOfEndpointMessageResultSchema>

export const MessageResultSchema = v.pipe(
  v.object({
    DeliveryStatus: v.intersect([
      DeliveryStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>OPT_OUT - The user who's associated with the endpoint address has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint address.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint address.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
        ),
      ),
    ]),
    MessageId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the message that was sent.')),
      ]),
    ),
    StatusCode: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The downstream service status code for delivering the message.'),
      ),
    ]),
    StatusMessage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for delivering the message.')),
      ]),
    ),
    UpdatedToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the results of sending a message directly to an endpoint address.',
  ),
)

export type MessageResult = v.InferOutput<typeof MessageResultSchema>

export const MapOfMessageResultSchema = v.record(v.string(), MessageResultSchema)

export type MapOfMessageResult = v.InferOutput<typeof MapOfMessageResultSchema>

export const MessageResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the application that was used to send the message.',
        ),
      ),
    ]),
    EndpointResult: v.optional(
      v.intersect([
        MapOfEndpointMessageResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains a multipart response for each address that the message was sent to. In the map, the endpoint ID is the key and the result is the value.',
          ),
        ),
      ]),
    ),
    RequestId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the original request that the message was delivered for.',
          ),
        ),
      ]),
    ),
    Result: v.optional(
      v.intersect([
        MapOfMessageResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains a multipart response for each address (email address, phone number, or push notification token) that the message was sent to. In the map, the address is the key and the result is the value.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the results of a request to send a message to an endpoint address.',
  ),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const SendMessagesResponseSchema = v.object({ MessageResponse: MessageResponseSchema })

export type SendMessagesResponse = v.InferOutput<typeof SendMessagesResponseSchema>

export const AddressConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BodyOverride: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message body to use instead of the default message body. This value overrides the default message body.',
          ),
        ),
      ]),
      ChannelType: v.intersect([
        ChannelTypeSchema,
        v.pipe(v.any(), v.description('The channel to use when sending the message.')),
      ]),
      Context: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that maps custom attributes to attributes for the address and is attached to the message. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of the message variables to merge with the variables specified by properties of the DefaultMessage object. The variables specified in this map take precedence over all other variables.',
          ),
        ),
      ]),
      TitleOverride: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message title to use instead of the default message title. This value overrides the default message title.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies address-based configuration settings for a message that's sent directly to an endpoint.",
  ),
)

export type AddressConfiguration = v.InferOutput<typeof AddressConfigurationSchema>

export const MapOfAddressConfigurationSchema = v.record(v.string(), AddressConfigurationSchema)

export type MapOfAddressConfiguration = v.InferOutput<typeof MapOfAddressConfigurationSchema>

export const EndpointSendConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BodyOverride: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The body of the message. If specified, this value overrides the default message body.',
          ),
        ),
      ]),
      Context: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of custom attributes to attach to the message for the address. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of the message variables to merge with the variables specified for the default message (DefaultMessage.Substitutions). The variables specified in this map take precedence over all other variables.',
          ),
        ),
      ]),
      TitleOverride: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The title or subject line of the message. If specified, this value overrides the default message title or subject line.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the content, including message variables and attributes, to use in a message that's sent directly to an endpoint.",
  ),
)

export type EndpointSendConfiguration = v.InferOutput<typeof EndpointSendConfigurationSchema>

export const MapOfEndpointSendConfigurationSchema = v.record(
  v.string(),
  EndpointSendConfigurationSchema,
)

export type MapOfEndpointSendConfiguration = v.InferOutput<
  typeof MapOfEndpointSendConfigurationSchema
>

export const ADMMessageSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the notification message.')),
      ]),
      ConsolidationKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An arbitrary string that indicates that multiple messages are logically the same and that Amazon Device Messaging (ADM) can drop previously enqueued messages in favor of this message.',
          ),
        ),
      ]),
      Data: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          ),
        ),
      ]),
      ExpiresAfter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The amount of time, in seconds, that ADM should store the message if the recipient's device is offline. Amazon Pinpoint specifies this value in the expiresAfter parameter when it sends the notification message to ADM.",
          ),
        ),
      ]),
      IconReference: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The icon image name of the asset saved in your app.')),
      ]),
      ImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the large icon image to display in the content view of the push notification.',
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of an image to display in the push notification.')),
      ]),
      MD5: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, MD5 checksum of the value specified by the Data property. ADM uses the MD5 value to verify the integrity of the data.',
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          ),
        ),
      ]),
      SilentPush: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
          ),
        ),
      ]),
      SmallImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the small icon image to display in the status bar and the content view of the push notification.',
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to display above the notification message on the recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the settings for a one-time message that's sent directly to an endpoint through the ADM (Amazon Device Messaging) channel.",
  ),
)

export type ADMMessage = v.InferOutput<typeof ADMMessageSchema>

export const APNSMessageSchema = v.pipe(
  v.partial(
    v.object({
      APNSPushType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of push notification to send. Valid values are:</p> <ul><li><p>alert - For a standard notification that's displayed on recipients' devices and prompts a recipient to interact with the notification.</p></li> <li><p>background - For a silent notification that delivers content in the background and isn't displayed on recipients' devices.</p></li> <li><p>complication - For a notification that contains update information for an app’s complication timeline.</p></li> <li><p>fileprovider - For a notification that signals changes to a File Provider extension.</p></li> <li><p>mdm - For a notification that tells managed devices to contact the MDM server.</p></li> <li><p>voip - For a notification that provides information about an incoming VoIP call.</p></li></ul> <p>Amazon Pinpoint specifies this value in the apns-push-type request header when it sends the notification message to APNs. If you don't specify a value for this property, Amazon Pinpoint sets the value to alert or background automatically, based on the value that you specify for the SilentPush or RawContent property of the message.</p> <p>For more information about the apns-push-type request header, see <a href=\"https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/sending_notification_requests_to_apns\">Sending Notification Requests to APNs</a> on the Apple Developer website.</p>",
          ),
        ),
      ]),
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Badge: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key that indicates whether and how to modify the badge of your app's icon when the recipient receives the push notification. If this key isn't included in the dictionary, the badge doesn't change. To remove the badge, set this value to 0.",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the notification message.')),
      ]),
      Category: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key that indicates the notification type for the push notification. This key is a value that's defined by the identifier property of one of your app's registered categories.",
          ),
        ),
      ]),
      CollapseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An arbitrary identifier that, if assigned to multiple messages, APNs uses to coalesce the messages into a single push notification instead of delivering each message individually. This value can't exceed 64 bytes.</p> <p>Amazon Pinpoint specifies this value in the apns-collapse-id request header when it sends the notification message to APNs.</p>",
          ),
        ),
      ]),
      Data: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON payload to use for a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          ),
        ),
      ]),
      MediaUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The URL of an image or video to display in the push notification.'),
        ),
      ]),
      PreferredAuthenticationMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication method that you want Amazon Pinpoint to use when authenticating with APNs, CERTIFICATE or TOKEN.',
          ),
        ),
      ]),
      Priority: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>para>5 - Low priority, the notification might be delayed, delivered as part of a group, or throttled.</p>/listitem> <li><p>10 - High priority, the notification is sent immediately. This is the default value. A high priority notification should trigger an alert, play a sound, or badge your app's icon on the recipient's device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the apns-priority request header when it sends the notification message to APNs.</p> <p>The equivalent values for Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), are normal, for 5, and high, for 10. If you specify an FCM value for this property, Amazon Pinpoint accepts and converts the value to the corresponding APNs value.</p>",
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. The value of the content-available key has to be an integer, and can only be 0 or 1. If you\'re sending a standard notification, set the value of content-available to 0. If you\'re sending a silent (background) notification, set the value of content-available to 1. Additionally, silent notification payloads can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p></note>',
          ),
        ),
      ]),
      SilentPush: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the notification is a silent push notification. A silent (or background) push notification isn\'t displayed on recipients\' devices. You can use silent push notifications to make small updates to your app, or to display messages in an in-app message center.</p> <p>Amazon Pinpoint uses this property to determine the correct value for the apns-push-type request header when it sends the notification message to APNs. If you specify a value of true for this property, Amazon Pinpoint sets the value for the apns-push-type header field to background.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. For silent (background) notifications, set the value of content-available to 1. Additionally, the message payload for a silent notification can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p> <p>Apple has indicated that they will throttle "excessive" background notifications based on current traffic volumes. To prevent your notifications being throttled, Apple recommends that you send no more than 3 silent push notifications to each recipient per hour.</p></note>',
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key for the sound to play when the recipient receives the push notification. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the notification message. You can override these default variables with individual address variables.',
          ),
        ),
      ]),
      ThreadId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key that represents your app-specific identifier for grouping notifications. If you provide a Notification Content app extension, you can use this value to group your notifications together.',
          ),
        ),
      ]),
      TimeToLive: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of time, in seconds, that APNs should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If this value is 0, APNs treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>Amazon Pinpoint specifies this value in the apns-expiration request header when it sends the notification message to APNs.</p>",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to display above the notification message on the recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the settings for a one-time message that's sent directly to an endpoint through the APNs (Apple Push Notification service) channel.",
  ),
)

export type APNSMessage = v.InferOutput<typeof APNSMessageSchema>

export const BaiduMessageSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the notification message.')),
      ]),
      Data: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          ),
        ),
      ]),
      IconReference: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The icon image name of the asset saved in your app.')),
      ]),
      ImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the large icon image to display in the content view of the push notification.',
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of an image to display in the push notification.')),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          ),
        ),
      ]),
      SilentPush: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
          ),
        ),
      ]),
      SmallImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the small icon image to display in the status bar and the content view of the push notification.',
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
      TimeToLive: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The amount of time, in seconds, that the Baidu Cloud Push service should store the message if the recipient's device is offline. The default value and maximum supported time is 604,800 seconds (7 days).",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to display above the notification message on the recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the settings for a one-time message that's sent directly to an endpoint through the Baidu (Baidu Cloud Push) channel.",
  ),
)

export type BaiduMessage = v.InferOutput<typeof BaiduMessageSchema>

export const DefaultMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default body of the message.')),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the message. You can override these default variables with individual address variables.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the default message for all channels.'),
)

export type DefaultMessage = v.InferOutput<typeof DefaultMessageSchema>

export const DefaultPushNotificationMessageSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default body of the notification message.')),
      ]),
      Data: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data payload to use for the default push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          ),
        ),
      ]),
      SilentPush: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the default notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or delivering messages to an in-app notification center.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The default title to display above the notification message on a recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The default URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the default settings and content for a push notification that's sent directly to an endpoint.",
  ),
)

export type DefaultPushNotificationMessage = v.InferOutput<
  typeof DefaultPushNotificationMessageSchema
>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const RawEmailSchema = v.pipe(
  v.partial(
    v.object({
      Data: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email message, represented as a raw MIME message. The entire message must be base64 encoded.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the contents of an email message, represented as a raw MIME message.'),
)

export type RawEmail = v.InferOutput<typeof RawEmailSchema>

export const SimpleEmailPartSchema = v.pipe(
  v.partial(
    v.object({
      Charset: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The applicable character set for the message content.')),
      ]),
      Data: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The textual data of the message content.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the subject or body of an email message, represented as textual email data and the applicable character set.',
  ),
)

export type SimpleEmailPart = v.InferOutput<typeof SimpleEmailPartSchema>

export const SimpleEmailSchema = v.pipe(
  v.partial(
    v.object({
      HtmlPart: v.intersect([
        SimpleEmailPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The body of the email message, in HTML format. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
          ),
        ),
      ]),
      Subject: v.intersect([
        SimpleEmailPartSchema,
        v.pipe(v.any(), v.description('The subject line, or title, of the email.')),
      ]),
      TextPart: v.intersect([
        SimpleEmailPartSchema,
        v.pipe(
          v.any(),
          v.description(
            "The body of the email message, in plain text format. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the contents of an email message, composed of a subject, a text part, and an HTML part.',
  ),
)

export type SimpleEmail = v.InferOutput<typeof SimpleEmailSchema>

export const EmailMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the email message.')),
      ]),
      FeedbackForwardingAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address to forward bounces and complaints to, if feedback forwarding is enabled.',
          ),
        ),
      ]),
      FromAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The verified email address to send the email message from. The default value is the FromAddress specified for the email channel.',
          ),
        ),
      ]),
      RawEmail: v.intersect([
        RawEmailSchema,
        v.pipe(v.any(), v.description('The email message, represented as a raw MIME message.')),
      ]),
      ReplyToAddresses: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reply-to email address(es) for the email message. If a recipient replies to the email, each reply-to address receives the reply.',
          ),
        ),
      ]),
      SimpleEmail: v.intersect([
        SimpleEmailSchema,
        v.pipe(
          v.any(),
          v.description('The email message, composed of a subject, a text part, and an HTML part.'),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the email message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the default settings and content for a one-time email message that's sent directly to an endpoint.",
  ),
)

export type EmailMessage = v.InferOutput<typeof EmailMessageSchema>

export const GCMMessageSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          ),
        ),
      ]),
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the notification message.')),
      ]),
      CollapseKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An arbitrary string that identifies a group of messages that can be collapsed to ensure that only the last message is sent when delivery can resume. This helps avoid sending too many instances of the same messages when the recipient's device comes online again or becomes active.</p> <p>Amazon Pinpoint specifies this value in the Firebase Cloud Messaging (FCM) collapse_key parameter when it sends the notification message to FCM.</p>",
          ),
        ),
      ]),
      Data: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          ),
        ),
      ]),
      IconReference: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The icon image name of the asset saved in your app.')),
      ]),
      ImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the large icon image to display in the content view of the push notification.',
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of an image to display in the push notification.')),
      ]),
      Priority: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>para>normal - The notification might be delayed. Delivery is optimized for battery usage on the recipient's device. Use this value unless immediate delivery is required.</p>/listitem> <li><p>high - The notification is sent immediately and might wake a sleeping device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the FCM priority parameter when it sends the notification message to FCM.</p> <p>The equivalent values for Apple Push Notification service (APNs) are 5, for normal, and 10, for high. If you specify an APNs value for this property, Amazon Pinpoint accepts and converts the value to the corresponding FCM value.</p>",
          ),
        ),
      ]),
      RawContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          ),
        ),
      ]),
      RestrictedPackageName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The package name of the application where registration tokens must match in order for the recipient to receive the message.',
          ),
        ),
      ]),
      SilentPush: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
          ),
        ),
      ]),
      SmallImageIconUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the small icon image to display in the status bar and the content view of the push notification.',
          ),
        ),
      ]),
      Sound: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
      TimeToLive: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of time, in seconds, that FCM should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If you don't specify this value, FCM defaults to the maximum value, which is 2,419,200 seconds (28 days).</p> <p>Amazon Pinpoint specifies this value in the FCM time_to_live parameter when it sends the notification message to FCM.</p>",
          ),
        ),
      ]),
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The title to display above the notification message on the recipient's device.",
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the settings for a one-time message that's sent directly to an endpoint through the GCM channel. The GCM channel enables Amazon Pinpoint to send messages to the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.",
  ),
)

export type GCMMessage = v.InferOutput<typeof GCMMessageSchema>

export const SMSMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the SMS message.')),
      ]),
      Keyword: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SMS program name that you provided to AWS Support when you requested your dedicated number.',
          ),
        ),
      ]),
      MediaUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This field is reserved for future use.')),
      ]),
      MessageType: v.intersect([
        MessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
          ),
        ),
      ]),
      OriginationNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number to send the SMS message from. This value should be one of the dedicated long or short codes that's assigned to your AWS account. If you don't specify a long or short code, Amazon Pinpoint assigns a random long code to the SMS message and sends the message from that code.",
          ),
        ),
      ]),
      SenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sender ID to display as the sender of the message on a recipient's device. Support for sender IDs varies by country or region.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message variables to use in the SMS message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
      EntityId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
          ),
        ),
      ]),
      TemplateId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template ID received from the regulatory body for sending SMS in your country.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the default settings for a one-time SMS message that's sent directly to an endpoint.",
  ),
)

export type SMSMessage = v.InferOutput<typeof SMSMessageSchema>

export const VoiceMessageSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text of the script to use for the voice message.')),
      ]),
      LanguageCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for the language to use when synthesizing the text of the message script. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      ]),
      OriginationNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The long code to send the voice message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code in E.164 format, for example +12065550100, to ensure prompt and accurate delivery of the message.",
          ),
        ),
      ]),
      Substitutions: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message variables to use in the voice message. You can override the default variables with individual address variables.',
          ),
        ),
      ]),
      VoiceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the voice to use when delivering the message. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the settings for a one-time voice message that's sent directly to an endpoint through the voice channel.",
  ),
)

export type VoiceMessage = v.InferOutput<typeof VoiceMessageSchema>

export const DirectMessageConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ADMMessage: v.intersect([
        ADMMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default push notification message for the ADM (Amazon Device Messaging) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          ),
        ),
      ]),
      APNSMessage: v.intersect([
        APNSMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default push notification message for the APNs (Apple Push Notification service) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          ),
        ),
      ]),
      BaiduMessage: v.intersect([
        BaiduMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default push notification message for the Baidu (Baidu Cloud Push) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          ),
        ),
      ]),
      DefaultMessage: v.intersect([
        DefaultMessageSchema,
        v.pipe(v.any(), v.description('The default message for all channels.')),
      ]),
      DefaultPushNotificationMessage: v.intersect([
        DefaultPushNotificationMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default push notification message for all push notification channels.',
          ),
        ),
      ]),
      EmailMessage: v.intersect([
        EmailMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message for the email channel. This message overrides the default message (DefaultMessage).',
          ),
        ),
      ]),
      GCMMessage: v.intersect([
        GCMMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default push notification message for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          ),
        ),
      ]),
      SMSMessage: v.intersect([
        SMSMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message for the SMS channel. This message overrides the default message (DefaultMessage).',
          ),
        ),
      ]),
      VoiceMessage: v.intersect([
        VoiceMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default message for the voice channel. This message overrides the default message (DefaultMessage).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings and content for the default message and any default messages that you tailored for specific channels.',
  ),
)

export type DirectMessageConfiguration = v.InferOutput<typeof DirectMessageConfigurationSchema>

export const SendOTPMessageResponseSchema = v.object({ MessageResponse: MessageResponseSchema })

export type SendOTPMessageResponse = v.InferOutput<typeof SendOTPMessageResponseSchema>

export const MapOfMapOfEndpointMessageResultSchema = v.record(
  v.string(),
  MapOfEndpointMessageResultSchema,
)

export type MapOfMapOfEndpointMessageResult = v.InferOutput<
  typeof MapOfMapOfEndpointMessageResultSchema
>

export const SendUsersMessageResponseSchema = v.pipe(
  v.object({
    ApplicationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the application that was used to send the message.',
        ),
      ),
    ]),
    RequestId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier that was assigned to the message request.'),
        ),
      ]),
    ),
    Result: v.optional(
      v.intersect([
        MapOfMapOfEndpointMessageResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that indicates which endpoints the message was sent to, for each user. The object lists user IDs and, for each user ID, provides the endpoint IDs that the message was sent to. For each endpoint ID, it provides an EndpointMessageResult object.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information about which users and endpoints a message was sent to.'),
)

export type SendUsersMessageResponse = v.InferOutput<typeof SendUsersMessageResponseSchema>

export const SendUsersMessagesResponseSchema = v.object({
  SendUsersMessageResponse: SendUsersMessageResponseSchema,
})

export type SendUsersMessagesResponse = v.InferOutput<typeof SendUsersMessagesResponseSchema>

export const UpdateAdmChannelResponseSchema = v.object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export type UpdateAdmChannelResponse = v.InferOutput<typeof UpdateAdmChannelResponseSchema>

export const UpdateApnsChannelResponseSchema = v.object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type UpdateApnsChannelResponse = v.InferOutput<typeof UpdateApnsChannelResponseSchema>

export const UpdateApnsSandboxChannelResponseSchema = v.object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type UpdateApnsSandboxChannelResponse = v.InferOutput<
  typeof UpdateApnsSandboxChannelResponseSchema
>

export const UpdateApnsVoipChannelResponseSchema = v.object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type UpdateApnsVoipChannelResponse = v.InferOutput<
  typeof UpdateApnsVoipChannelResponseSchema
>

export const UpdateApnsVoipSandboxChannelResponseSchema = v.object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type UpdateApnsVoipSandboxChannelResponse = v.InferOutput<
  typeof UpdateApnsVoipSandboxChannelResponseSchema
>

export const UpdateApplicationSettingsResponseSchema = v.object({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export type UpdateApplicationSettingsResponse = v.InferOutput<
  typeof UpdateApplicationSettingsResponseSchema
>

export const UpdateBaiduChannelResponseSchema = v.object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type UpdateBaiduChannelResponse = v.InferOutput<typeof UpdateBaiduChannelResponseSchema>

export const UpdateCampaignResponseSchema = v.object({ CampaignResponse: CampaignResponseSchema })

export type UpdateCampaignResponse = v.InferOutput<typeof UpdateCampaignResponseSchema>

export const UpdateEmailChannelResponseSchema = v.object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type UpdateEmailChannelResponse = v.InferOutput<typeof UpdateEmailChannelResponseSchema>

export const UpdateEmailTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdateEmailTemplateResponse = v.InferOutput<typeof UpdateEmailTemplateResponseSchema>

export const UpdateEndpointResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdateEndpointResponse = v.InferOutput<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointsBatchResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdateEndpointsBatchResponse = v.InferOutput<typeof UpdateEndpointsBatchResponseSchema>

export const EndpointBatchItemSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
          ),
        ),
      ]),
      Attributes: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          ),
        ),
      ]),
      ChannelType: v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The channel to use when sending messages or push notifications to the endpoint.',
          ),
        ),
      ]),
      Demographic: v.intersect([
        EndpointDemographicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The demographic information for the endpoint, such as the time zone and platform.',
          ),
        ),
      ]),
      EffectiveDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format, when the endpoint was created or updated.',
          ),
        ),
      ]),
      EndpointStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          ),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the endpoint in the context of the batch.'),
        ),
      ]),
      Location: v.intersect([
        EndpointLocationSchema,
        v.pipe(v.any(), v.description('The geographic information for the endpoint.')),
      ]),
      Metrics: v.intersect([
        MapOfDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          ),
        ),
      ]),
      OptOut: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          ),
        ),
      ]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the request to create or update the endpoint.'),
        ),
      ]),
      User: v.intersect([
        EndpointUserSchema,
        v.pipe(
          v.any(),
          v.description(
            "One or more custom attributes that describe the user who's associated with the endpoint.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies an endpoint to create or update and the settings and attributes to set or change for the endpoint.',
  ),
)

export type EndpointBatchItem = v.InferOutput<typeof EndpointBatchItemSchema>

export const ListOfEndpointBatchItemSchema = v.array(EndpointBatchItemSchema)

export type ListOfEndpointBatchItem = v.InferOutput<typeof ListOfEndpointBatchItemSchema>

export const UpdateGcmChannelResponseSchema = v.object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export type UpdateGcmChannelResponse = v.InferOutput<typeof UpdateGcmChannelResponseSchema>

export const UpdateInAppTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdateInAppTemplateResponse = v.InferOutput<typeof UpdateInAppTemplateResponseSchema>

export const UpdateJourneyResponseSchema = v.object({ JourneyResponse: JourneyResponseSchema })

export type UpdateJourneyResponse = v.InferOutput<typeof UpdateJourneyResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const UpdateJourneyStateResponseSchema = v.object({ JourneyResponse: JourneyResponseSchema })

export type UpdateJourneyStateResponse = v.InferOutput<typeof UpdateJourneyStateResponseSchema>

export const UpdatePushTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdatePushTemplateResponse = v.InferOutput<typeof UpdatePushTemplateResponseSchema>

export const UpdateRecommenderConfigurationResponseSchema = v.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type UpdateRecommenderConfigurationResponse = v.InferOutput<
  typeof UpdateRecommenderConfigurationResponseSchema
>

export const UpdateSegmentResponseSchema = v.object({ SegmentResponse: SegmentResponseSchema })

export type UpdateSegmentResponse = v.InferOutput<typeof UpdateSegmentResponseSchema>

export const UpdateSmsChannelResponseSchema = v.object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export type UpdateSmsChannelResponse = v.InferOutput<typeof UpdateSmsChannelResponseSchema>

export const UpdateSmsTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdateSmsTemplateResponse = v.InferOutput<typeof UpdateSmsTemplateResponseSchema>

export const UpdateTemplateActiveVersionResponseSchema = v.object({
  MessageBody: MessageBodySchema,
})

export type UpdateTemplateActiveVersionResponse = v.InferOutput<
  typeof UpdateTemplateActiveVersionResponseSchema
>

export const UpdateVoiceChannelResponseSchema = v.object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type UpdateVoiceChannelResponse = v.InferOutput<typeof UpdateVoiceChannelResponseSchema>

export const UpdateVoiceTemplateResponseSchema = v.object({ MessageBody: MessageBodySchema })

export type UpdateVoiceTemplateResponse = v.InferOutput<typeof UpdateVoiceTemplateResponseSchema>

export const VerificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Valid: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the OTP is valid or not.')),
      ]),
    }),
  ),
  v.description('Verify OTP Message Response.'),
)

export type VerificationResponse = v.InferOutput<typeof VerificationResponseSchema>

export const VerifyOTPMessageResponseSchema = v.object({
  VerificationResponse: VerificationResponseSchema,
})

export type VerifyOTPMessageResponse = v.InferOutput<typeof VerifyOTPMessageResponseSchema>

export const ADMChannelRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Client ID that you received from Amazon to send messages by using ADM.'),
      ),
    ]),
    ClientSecret: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Client Secret that you received from Amazon to send messages by using ADM.',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the ADM channel for the application.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  ),
)

export type ADMChannelRequest = v.InferOutput<typeof ADMChannelRequestSchema>

export const APNSChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      Certificate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
          ),
        ),
      ]),
      DefaultAuthenticationMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the APNs channel for the application.'),
        ),
      ]),
      PrivateKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
          ),
        ),
      ]),
      TeamId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      TokenKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
      ]),
      TokenKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  ),
)

export type APNSChannelRequest = v.InferOutput<typeof APNSChannelRequestSchema>

export const APNSSandboxChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      Certificate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
          ),
        ),
      ]),
      DefaultAuthenticationMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to enable the APNs sandbox channel for the application.',
          ),
        ),
      ]),
      PrivateKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
          ),
        ),
      ]),
      TeamId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      TokenKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
      ]),
      TokenKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  ),
)

export type APNSSandboxChannelRequest = v.InferOutput<typeof APNSSandboxChannelRequestSchema>

export const APNSVoipChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      Certificate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
          ),
        ),
      ]),
      DefaultAuthenticationMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the APNs VoIP channel for the application.'),
        ),
      ]),
      PrivateKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
          ),
        ),
      ]),
      TeamId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      TokenKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
      ]),
      TokenKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  ),
)

export type APNSVoipChannelRequest = v.InferOutput<typeof APNSVoipChannelRequestSchema>

export const APNSVoipSandboxChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      Certificate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
          ),
        ),
      ]),
      DefaultAuthenticationMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
          ),
        ),
      ]),
      PrivateKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
          ),
        ),
      ]),
      TeamId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          ),
        ),
      ]),
      TokenKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
      ]),
      TokenKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  ),
)

export type APNSVoipSandboxChannelRequest = v.InferOutput<
  typeof APNSVoipSandboxChannelRequestSchema
>

export const BaiduChannelRequestSchema = v.pipe(
  v.object({
    ApiKey: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the Baidu channel for the application.'),
        ),
      ]),
    ),
    SecretKey: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  ),
)

export type BaiduChannelRequest = v.InferOutput<typeof BaiduChannelRequestSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the display name of an application and the tags to associate with the application.',
  ),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateAppRequestSchema = v.object({
  CreateApplicationRequest: CreateApplicationRequestSchema,
})

export type CreateAppRequest = v.InferOutput<typeof CreateAppRequestSchema>

export const WriteCampaignRequestSchema = v.pipe(
  v.partial(
    v.object({
      AdditionalTreatments: v.intersect([
        ListOfWriteTreatmentResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
          ),
        ),
      ]),
      CustomDeliveryConfiguration: v.intersect([
        CustomDeliveryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom description of the campaign.')),
      ]),
      HoldoutPercent: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
          ),
        ),
      ]),
      Hook: v.intersect([
        CampaignHookSchema,
        v.pipe(
          v.any(),
          v.description(
            "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
          ),
        ),
      ]),
      IsPaused: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
          ),
        ),
      ]),
      Limits: v.intersect([
        CampaignLimitsSchema,
        v.pipe(v.any(), v.description('The messaging limits for the campaign.')),
      ]),
      MessageConfiguration: v.intersect([
        MessageConfigurationSchema,
        v.pipe(v.any(), v.description('The message configuration settings for the campaign.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom name for the campaign.')),
      ]),
      Schedule: v.intersect([
        ScheduleSchema,
        v.pipe(v.any(), v.description('The schedule settings for the campaign.')),
      ]),
      SegmentId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the segment to associate with the campaign.'),
        ),
      ]),
      SegmentVersion: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The version of the segment to associate with the campaign.'),
        ),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
      TemplateConfiguration: v.intersect([
        TemplateConfigurationSchema,
        v.pipe(v.any(), v.description('The message template to use for the campaign.')),
      ]),
      TreatmentDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A custom description of the default treatment for the campaign.'),
        ),
      ]),
      TreatmentName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
          ),
        ),
      ]),
      Priority: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the configuration and other settings for a campaign.'),
)

export type WriteCampaignRequest = v.InferOutput<typeof WriteCampaignRequestSchema>

export const CreateCampaignRequestSchema = v.object({
  WriteCampaignRequest: WriteCampaignRequestSchema,
})

export type CreateCampaignRequest = v.InferOutput<typeof CreateCampaignRequestSchema>

export const EmailTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      DefaultSubstitutions: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
      ]),
      HtmlPart: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
          ),
        ),
      ]),
      RecommenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
      ]),
      Subject: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject line, or title, to use in email messages that are based on the message template.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
      TemplateDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom description of the message template.')),
      ]),
      TextPart: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
  ),
)

export type EmailTemplateRequest = v.InferOutput<typeof EmailTemplateRequestSchema>

export const CreateEmailTemplateRequestSchema = v.object({
  EmailTemplateRequest: EmailTemplateRequestSchema,
})

export type CreateEmailTemplateRequest = v.InferOutput<typeof CreateEmailTemplateRequestSchema>

export const ExportJobRequestSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
        ),
      ),
    ]),
    S3UrlPrefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
        ),
      ),
    ]),
    SegmentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
          ),
        ),
      ]),
    ),
    SegmentVersion: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the segment to export endpoint definitions from, if specified.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
  ),
)

export type ExportJobRequest = v.InferOutput<typeof ExportJobRequestSchema>

export const CreateExportJobRequestSchema = v.object({ ExportJobRequest: ExportJobRequestSchema })

export type CreateExportJobRequest = v.InferOutput<typeof CreateExportJobRequestSchema>

export const ImportJobRequestSchema = v.pipe(
  v.object({
    DefineSegment: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
          ),
        ),
      ]),
    ),
    ExternalId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          ),
        ),
      ]),
    ),
    Format: v.intersect([
      FormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
        ),
      ),
    ]),
    RegisterEndpoints: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
          ),
        ),
      ]),
    ),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
        ),
      ),
    ]),
    S3Url: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
        ),
      ),
    ]),
    SegmentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
          ),
        ),
      ]),
    ),
    SegmentName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
  ),
)

export type ImportJobRequest = v.InferOutput<typeof ImportJobRequestSchema>

export const CreateImportJobRequestSchema = v.object({ ImportJobRequest: ImportJobRequestSchema })

export type CreateImportJobRequest = v.InferOutput<typeof CreateImportJobRequestSchema>

export const InAppTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        ListOfInAppMessageContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
          ),
        ),
      ]),
      CustomConfig: v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('Custom config to be sent to client.')),
      ]),
      Layout: v.intersect([
        LayoutSchema,
        v.pipe(v.any(), v.description('The layout of the message.')),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
      TemplateDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the template.')),
      ]),
    }),
  ),
  v.description('InApp Template Request.'),
)

export type InAppTemplateRequest = v.InferOutput<typeof InAppTemplateRequestSchema>

export const CreateInAppTemplateRequestSchema = v.object({
  InAppTemplateRequest: InAppTemplateRequestSchema,
})

export type CreateInAppTemplateRequest = v.InferOutput<typeof CreateInAppTemplateRequestSchema>

export const WriteJourneyRequestSchema = v.pipe(
  v.object({
    Activities: v.optional(
      v.intersect([
        MapOfActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
          ),
        ),
      ]),
    ),
    CreationDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the journey was created.'),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date, in ISO 8601 format, when the journey was last modified.'),
        ),
      ]),
    ),
    Limits: v.optional(
      v.intersect([
        JourneyLimitsSchema,
        v.pipe(v.any(), v.description('The messaging and entry limits for the journey.')),
      ]),
    ),
    LocalTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
        ),
      ),
    ]),
    QuietTime: v.optional(
      v.intersect([
        QuietTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
          ),
        ),
      ]),
    ),
    RefreshFrequency: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
          ),
        ),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        JourneyScheduleSchema,
        v.pipe(v.any(), v.description('The schedule settings for the journey.')),
      ]),
    ),
    StartActivity: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
          ),
        ),
      ]),
    ),
    StartCondition: v.optional(
      v.intersect([
        StartConditionSchema,
        v.pipe(
          v.any(),
          v.description('The segment that defines which users are participants in the journey.'),
        ),
      ]),
    ),
    State: v.optional(
      v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
          ),
        ),
      ]),
    ),
    WaitForQuietTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
          ),
        ),
      ]),
    ),
    RefreshOnSegmentUpdate: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether a journey should be refreshed on segment update.'),
        ),
      ]),
    ),
    JourneyChannelSettings: v.optional(
      v.intersect([
        JourneyChannelSettingsSchema,
        v.pipe(v.any(), v.description('The channel-specific configurations for the journey.')),
      ]),
    ),
    SendingSchedule: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
          ),
        ),
      ]),
    ),
    OpenHours: v.optional(
      v.intersect([
        OpenHoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
      ]),
    ),
    ClosedDays: v.optional(
      v.intersect([
        ClosedDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the configuration and other settings for a journey.'),
)

export type WriteJourneyRequest = v.InferOutput<typeof WriteJourneyRequestSchema>

export const CreateJourneyRequestSchema = v.object({
  WriteJourneyRequest: WriteJourneyRequestSchema,
})

export type CreateJourneyRequest = v.InferOutput<typeof CreateJourneyRequestSchema>

export const PushNotificationTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      ADM: v.intersect([
        AndroidPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
      ]),
      APNS: v.intersect([
        APNSPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
      ]),
      Baidu: v.intersect([
        AndroidPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
      ]),
      Default: v.intersect([
        DefaultPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description('The default message template to use for push notification channels.'),
        ),
      ]),
      DefaultSubstitutions: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
      ]),
      GCM: v.intersect([
        AndroidPushNotificationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          ),
        ),
      ]),
      RecommenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
      TemplateDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom description of the message template.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  ),
)

export type PushNotificationTemplateRequest = v.InferOutput<
  typeof PushNotificationTemplateRequestSchema
>

export const CreatePushTemplateRequestSchema = v.object({
  PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema,
})

export type CreatePushTemplateRequest = v.InferOutput<typeof CreatePushTemplateRequestSchema>

export const CreateRecommenderConfigurationSchema = v.pipe(
  v.object({
    Attributes: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
          ),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
          ),
        ),
      ]),
    ),
    RecommendationProviderIdType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          ),
        ),
      ]),
    ),
    RecommendationProviderRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
        ),
      ),
    ]),
    RecommendationProviderUri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
        ),
      ),
    ]),
    RecommendationTransformerUri: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
          ),
        ),
      ]),
    ),
    RecommendationsDisplayName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
          ),
        ),
      ]),
    ),
    RecommendationsPerMessage: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  ),
)

export type CreateRecommenderConfiguration = v.InferOutput<
  typeof CreateRecommenderConfigurationSchema
>

export const CreateRecommenderConfigurationRequestSchema = v.object({
  CreateRecommenderConfiguration: CreateRecommenderConfigurationSchema,
})

export type CreateRecommenderConfigurationRequest = v.InferOutput<
  typeof CreateRecommenderConfigurationRequestSchema
>

export const WriteSegmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      Dimensions: v.intersect([
        SegmentDimensionsSchema,
        v.pipe(v.any(), v.description('The criteria that define the dimensions for the segment.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the segment.'))]),
      SegmentGroups: v.intersect([
        SegmentGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
  ),
)

export type WriteSegmentRequest = v.InferOutput<typeof WriteSegmentRequestSchema>

export const CreateSegmentRequestSchema = v.object({
  WriteSegmentRequest: WriteSegmentRequestSchema,
})

export type CreateSegmentRequest = v.InferOutput<typeof CreateSegmentRequestSchema>

export const SMSTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message body to use in text messages that are based on the message template.',
          ),
        ),
      ]),
      DefaultSubstitutions: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
      ]),
      RecommenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
      TemplateDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom description of the message template.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  ),
)

export type SMSTemplateRequest = v.InferOutput<typeof SMSTemplateRequestSchema>

export const CreateSmsTemplateRequestSchema = v.object({
  SMSTemplateRequest: SMSTemplateRequestSchema,
})

export type CreateSmsTemplateRequest = v.InferOutput<typeof CreateSmsTemplateRequestSchema>

export const VoiceTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The text of the script to use in messages that are based on the message template, in plain text format.',
          ),
        ),
      ]),
      DefaultSubstitutions: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          ),
        ),
      ]),
      TemplateDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A custom description of the message template.')),
      ]),
      VoiceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  ),
)

export type VoiceTemplateRequest = v.InferOutput<typeof VoiceTemplateRequestSchema>

export const CreateVoiceTemplateRequestSchema = v.object({
  VoiceTemplateRequest: VoiceTemplateRequestSchema,
})

export type CreateVoiceTemplateRequest = v.InferOutput<typeof CreateVoiceTemplateRequestSchema>

export const DeleteAdmChannelRequestSchema = v.partial(v.object({}))

export type DeleteAdmChannelRequest = v.InferOutput<typeof DeleteAdmChannelRequestSchema>

export const DeleteApnsChannelRequestSchema = v.partial(v.object({}))

export type DeleteApnsChannelRequest = v.InferOutput<typeof DeleteApnsChannelRequestSchema>

export const DeleteApnsSandboxChannelRequestSchema = v.partial(v.object({}))

export type DeleteApnsSandboxChannelRequest = v.InferOutput<
  typeof DeleteApnsSandboxChannelRequestSchema
>

export const DeleteApnsVoipChannelRequestSchema = v.partial(v.object({}))

export type DeleteApnsVoipChannelRequest = v.InferOutput<typeof DeleteApnsVoipChannelRequestSchema>

export const DeleteApnsVoipSandboxChannelRequestSchema = v.partial(v.object({}))

export type DeleteApnsVoipSandboxChannelRequest = v.InferOutput<
  typeof DeleteApnsVoipSandboxChannelRequestSchema
>

export const DeleteAppRequestSchema = v.partial(v.object({}))

export type DeleteAppRequest = v.InferOutput<typeof DeleteAppRequestSchema>

export const DeleteBaiduChannelRequestSchema = v.partial(v.object({}))

export type DeleteBaiduChannelRequest = v.InferOutput<typeof DeleteBaiduChannelRequestSchema>

export const DeleteCampaignRequestSchema = v.partial(v.object({}))

export type DeleteCampaignRequest = v.InferOutput<typeof DeleteCampaignRequestSchema>

export const DeleteEmailChannelRequestSchema = v.partial(v.object({}))

export type DeleteEmailChannelRequest = v.InferOutput<typeof DeleteEmailChannelRequestSchema>

export const DeleteEmailTemplateRequestSchema = v.partial(v.object({}))

export type DeleteEmailTemplateRequest = v.InferOutput<typeof DeleteEmailTemplateRequestSchema>

export const DeleteEndpointRequestSchema = v.partial(v.object({}))

export type DeleteEndpointRequest = v.InferOutput<typeof DeleteEndpointRequestSchema>

export const DeleteEventStreamRequestSchema = v.partial(v.object({}))

export type DeleteEventStreamRequest = v.InferOutput<typeof DeleteEventStreamRequestSchema>

export const DeleteGcmChannelRequestSchema = v.partial(v.object({}))

export type DeleteGcmChannelRequest = v.InferOutput<typeof DeleteGcmChannelRequestSchema>

export const DeleteInAppTemplateRequestSchema = v.partial(v.object({}))

export type DeleteInAppTemplateRequest = v.InferOutput<typeof DeleteInAppTemplateRequestSchema>

export const DeleteJourneyRequestSchema = v.partial(v.object({}))

export type DeleteJourneyRequest = v.InferOutput<typeof DeleteJourneyRequestSchema>

export const DeletePushTemplateRequestSchema = v.partial(v.object({}))

export type DeletePushTemplateRequest = v.InferOutput<typeof DeletePushTemplateRequestSchema>

export const DeleteRecommenderConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteRecommenderConfigurationRequest = v.InferOutput<
  typeof DeleteRecommenderConfigurationRequestSchema
>

export const DeleteSegmentRequestSchema = v.partial(v.object({}))

export type DeleteSegmentRequest = v.InferOutput<typeof DeleteSegmentRequestSchema>

export const DeleteSmsChannelRequestSchema = v.partial(v.object({}))

export type DeleteSmsChannelRequest = v.InferOutput<typeof DeleteSmsChannelRequestSchema>

export const DeleteSmsTemplateRequestSchema = v.partial(v.object({}))

export type DeleteSmsTemplateRequest = v.InferOutput<typeof DeleteSmsTemplateRequestSchema>

export const DeleteUserEndpointsRequestSchema = v.partial(v.object({}))

export type DeleteUserEndpointsRequest = v.InferOutput<typeof DeleteUserEndpointsRequestSchema>

export const DeleteVoiceChannelRequestSchema = v.partial(v.object({}))

export type DeleteVoiceChannelRequest = v.InferOutput<typeof DeleteVoiceChannelRequestSchema>

export const DeleteVoiceTemplateRequestSchema = v.partial(v.object({}))

export type DeleteVoiceTemplateRequest = v.InferOutput<typeof DeleteVoiceTemplateRequestSchema>

export const EmailChannelRequestSchema = v.pipe(
  v.object({
    ConfigurationSet: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the email channel for the application.'),
        ),
      ]),
    ),
    FromAddress: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
        ),
      ),
    ]),
    Identity: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
        ),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the status and settings of the email channel for an application.'),
)

export type EmailChannelRequest = v.InferOutput<typeof EmailChannelRequestSchema>

export const EndpointBatchRequestSchema = v.pipe(
  v.object({
    Item: v.intersect([
      ListOfEndpointBatchItemSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
  ),
)

export type EndpointBatchRequest = v.InferOutput<typeof EndpointBatchRequestSchema>

export const EndpointRequestSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
          ),
        ),
      ]),
      Attributes: v.intersect([
        MapOfListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          ),
        ),
      ]),
      ChannelType: v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The channel to use when sending messages or push notifications to the endpoint.',
          ),
        ),
      ]),
      Demographic: v.intersect([
        EndpointDemographicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The demographic information for the endpoint, such as the time zone and platform.',
          ),
        ),
      ]),
      EffectiveDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time, in ISO 8601 format, when the endpoint is updated.'),
        ),
      ]),
      EndpointStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          ),
        ),
      ]),
      Location: v.intersect([
        EndpointLocationSchema,
        v.pipe(v.any(), v.description('The geographic information for the endpoint.')),
      ]),
      Metrics: v.intersect([
        MapOfDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          ),
        ),
      ]),
      OptOut: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          ),
        ),
      ]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the most recent request to update the endpoint.',
          ),
        ),
      ]),
      User: v.intersect([
        EndpointUserSchema,
        v.pipe(
          v.any(),
          v.description(
            "One or more custom attributes that describe the user who's associated with the endpoint.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the channel type and other settings for an endpoint.'),
)

export type EndpointRequest = v.InferOutput<typeof EndpointRequestSchema>

export const EventsRequestSchema = v.pipe(
  v.object({
    BatchItem: v.intersect([
      MapOfEventsBatchSchema,
      v.pipe(
        v.any(),
        v.description(
          'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
        ),
      ),
    ]),
  }),
  v.description('Specifies a batch of events to process.'),
)

export type EventsRequest = v.InferOutput<typeof EventsRequestSchema>

export const GCMChannelRequestSchema = v.pipe(
  v.object({
    ApiKey: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the GCM channel for the application.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  ),
)

export type GCMChannelRequest = v.InferOutput<typeof GCMChannelRequestSchema>

export const GetAdmChannelRequestSchema = v.partial(v.object({}))

export type GetAdmChannelRequest = v.InferOutput<typeof GetAdmChannelRequestSchema>

export const GetApnsChannelRequestSchema = v.partial(v.object({}))

export type GetApnsChannelRequest = v.InferOutput<typeof GetApnsChannelRequestSchema>

export const GetApnsSandboxChannelRequestSchema = v.partial(v.object({}))

export type GetApnsSandboxChannelRequest = v.InferOutput<typeof GetApnsSandboxChannelRequestSchema>

export const GetApnsVoipChannelRequestSchema = v.partial(v.object({}))

export type GetApnsVoipChannelRequest = v.InferOutput<typeof GetApnsVoipChannelRequestSchema>

export const GetApnsVoipSandboxChannelRequestSchema = v.partial(v.object({}))

export type GetApnsVoipSandboxChannelRequest = v.InferOutput<
  typeof GetApnsVoipSandboxChannelRequestSchema
>

export const GetAppRequestSchema = v.partial(v.object({}))

export type GetAppRequest = v.InferOutput<typeof GetAppRequestSchema>

export const GetApplicationDateRangeKpiRequestSchema = v.partial(v.object({}))

export type GetApplicationDateRangeKpiRequest = v.InferOutput<
  typeof GetApplicationDateRangeKpiRequestSchema
>

export const GetApplicationSettingsRequestSchema = v.partial(v.object({}))

export type GetApplicationSettingsRequest = v.InferOutput<
  typeof GetApplicationSettingsRequestSchema
>

export const GetAppsRequestSchema = v.partial(v.object({}))

export type GetAppsRequest = v.InferOutput<typeof GetAppsRequestSchema>

export const GetBaiduChannelRequestSchema = v.partial(v.object({}))

export type GetBaiduChannelRequest = v.InferOutput<typeof GetBaiduChannelRequestSchema>

export const GetCampaignActivitiesRequestSchema = v.partial(v.object({}))

export type GetCampaignActivitiesRequest = v.InferOutput<typeof GetCampaignActivitiesRequestSchema>

export const GetCampaignDateRangeKpiRequestSchema = v.partial(v.object({}))

export type GetCampaignDateRangeKpiRequest = v.InferOutput<
  typeof GetCampaignDateRangeKpiRequestSchema
>

export const GetCampaignRequestSchema = v.partial(v.object({}))

export type GetCampaignRequest = v.InferOutput<typeof GetCampaignRequestSchema>

export const GetCampaignVersionRequestSchema = v.partial(v.object({}))

export type GetCampaignVersionRequest = v.InferOutput<typeof GetCampaignVersionRequestSchema>

export const GetCampaignVersionsRequestSchema = v.partial(v.object({}))

export type GetCampaignVersionsRequest = v.InferOutput<typeof GetCampaignVersionsRequestSchema>

export const GetCampaignsRequestSchema = v.partial(v.object({}))

export type GetCampaignsRequest = v.InferOutput<typeof GetCampaignsRequestSchema>

export const GetChannelsRequestSchema = v.partial(v.object({}))

export type GetChannelsRequest = v.InferOutput<typeof GetChannelsRequestSchema>

export const GetEmailChannelRequestSchema = v.partial(v.object({}))

export type GetEmailChannelRequest = v.InferOutput<typeof GetEmailChannelRequestSchema>

export const GetEmailTemplateRequestSchema = v.partial(v.object({}))

export type GetEmailTemplateRequest = v.InferOutput<typeof GetEmailTemplateRequestSchema>

export const GetEndpointRequestSchema = v.partial(v.object({}))

export type GetEndpointRequest = v.InferOutput<typeof GetEndpointRequestSchema>

export const GetEventStreamRequestSchema = v.partial(v.object({}))

export type GetEventStreamRequest = v.InferOutput<typeof GetEventStreamRequestSchema>

export const GetExportJobRequestSchema = v.partial(v.object({}))

export type GetExportJobRequest = v.InferOutput<typeof GetExportJobRequestSchema>

export const GetExportJobsRequestSchema = v.partial(v.object({}))

export type GetExportJobsRequest = v.InferOutput<typeof GetExportJobsRequestSchema>

export const GetGcmChannelRequestSchema = v.partial(v.object({}))

export type GetGcmChannelRequest = v.InferOutput<typeof GetGcmChannelRequestSchema>

export const GetImportJobRequestSchema = v.partial(v.object({}))

export type GetImportJobRequest = v.InferOutput<typeof GetImportJobRequestSchema>

export const GetImportJobsRequestSchema = v.partial(v.object({}))

export type GetImportJobsRequest = v.InferOutput<typeof GetImportJobsRequestSchema>

export const GetInAppMessagesRequestSchema = v.partial(v.object({}))

export type GetInAppMessagesRequest = v.InferOutput<typeof GetInAppMessagesRequestSchema>

export const GetInAppTemplateRequestSchema = v.partial(v.object({}))

export type GetInAppTemplateRequest = v.InferOutput<typeof GetInAppTemplateRequestSchema>

export const GetJourneyDateRangeKpiRequestSchema = v.partial(v.object({}))

export type GetJourneyDateRangeKpiRequest = v.InferOutput<
  typeof GetJourneyDateRangeKpiRequestSchema
>

export const GetJourneyExecutionActivityMetricsRequestSchema = v.partial(v.object({}))

export type GetJourneyExecutionActivityMetricsRequest = v.InferOutput<
  typeof GetJourneyExecutionActivityMetricsRequestSchema
>

export const GetJourneyExecutionMetricsRequestSchema = v.partial(v.object({}))

export type GetJourneyExecutionMetricsRequest = v.InferOutput<
  typeof GetJourneyExecutionMetricsRequestSchema
>

export const GetJourneyRequestSchema = v.partial(v.object({}))

export type GetJourneyRequest = v.InferOutput<typeof GetJourneyRequestSchema>

export const GetPushTemplateRequestSchema = v.partial(v.object({}))

export type GetPushTemplateRequest = v.InferOutput<typeof GetPushTemplateRequestSchema>

export const GetRecommenderConfigurationRequestSchema = v.partial(v.object({}))

export type GetRecommenderConfigurationRequest = v.InferOutput<
  typeof GetRecommenderConfigurationRequestSchema
>

export const GetRecommenderConfigurationsRequestSchema = v.partial(v.object({}))

export type GetRecommenderConfigurationsRequest = v.InferOutput<
  typeof GetRecommenderConfigurationsRequestSchema
>

export const GetSegmentExportJobsRequestSchema = v.partial(v.object({}))

export type GetSegmentExportJobsRequest = v.InferOutput<typeof GetSegmentExportJobsRequestSchema>

export const GetSegmentImportJobsRequestSchema = v.partial(v.object({}))

export type GetSegmentImportJobsRequest = v.InferOutput<typeof GetSegmentImportJobsRequestSchema>

export const GetSegmentRequestSchema = v.partial(v.object({}))

export type GetSegmentRequest = v.InferOutput<typeof GetSegmentRequestSchema>

export const GetSegmentVersionRequestSchema = v.partial(v.object({}))

export type GetSegmentVersionRequest = v.InferOutput<typeof GetSegmentVersionRequestSchema>

export const GetSegmentVersionsRequestSchema = v.partial(v.object({}))

export type GetSegmentVersionsRequest = v.InferOutput<typeof GetSegmentVersionsRequestSchema>

export const GetSegmentsRequestSchema = v.partial(v.object({}))

export type GetSegmentsRequest = v.InferOutput<typeof GetSegmentsRequestSchema>

export const GetSmsChannelRequestSchema = v.partial(v.object({}))

export type GetSmsChannelRequest = v.InferOutput<typeof GetSmsChannelRequestSchema>

export const GetSmsTemplateRequestSchema = v.partial(v.object({}))

export type GetSmsTemplateRequest = v.InferOutput<typeof GetSmsTemplateRequestSchema>

export const GetUserEndpointsRequestSchema = v.partial(v.object({}))

export type GetUserEndpointsRequest = v.InferOutput<typeof GetUserEndpointsRequestSchema>

export const GetVoiceChannelRequestSchema = v.partial(v.object({}))

export type GetVoiceChannelRequest = v.InferOutput<typeof GetVoiceChannelRequestSchema>

export const GetVoiceTemplateRequestSchema = v.partial(v.object({}))

export type GetVoiceTemplateRequest = v.InferOutput<typeof GetVoiceTemplateRequestSchema>

export const JourneyStateRequestSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Changes the status of a journey.'),
)

export type JourneyStateRequest = v.InferOutput<typeof JourneyStateRequestSchema>

export const ListJourneysRequestSchema = v.partial(v.object({}))

export type ListJourneysRequest = v.InferOutput<typeof ListJourneysRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTemplateVersionsRequestSchema = v.partial(v.object({}))

export type ListTemplateVersionsRequest = v.InferOutput<typeof ListTemplateVersionsRequestSchema>

export const ListTemplatesRequestSchema = v.partial(v.object({}))

export type ListTemplatesRequest = v.InferOutput<typeof ListTemplatesRequestSchema>

export const MessageRequestSchema = v.pipe(
  v.object({
    Addresses: v.optional(
      v.intersect([
        MapOfAddressConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
          ),
        ),
      ]),
    ),
    Context: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
          ),
        ),
      ]),
    ),
    Endpoints: v.optional(
      v.intersect([
        MapOfEndpointSendConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
          ),
        ),
      ]),
    ),
    MessageConfiguration: v.intersect([
      DirectMessageConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings and content for the default message and any default messages that you defined for specific channels.',
        ),
      ),
    ]),
    TemplateConfiguration: v.optional(
      v.intersect([
        TemplateConfigurationSchema,
        v.pipe(v.any(), v.description('The message template to use for the message.')),
      ]),
    ),
    TraceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for tracing the message. This identifier is visible to message recipients.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the configuration and other settings for a message.'),
)

export type MessageRequest = v.InferOutput<typeof MessageRequestSchema>

export const NumberValidateRequestSchema = v.pipe(
  v.partial(
    v.object({
      IsoCountryCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
          ),
        ),
      ]),
      PhoneNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a phone number to validate and retrieve information about.'),
)

export type NumberValidateRequest = v.InferOutput<typeof NumberValidateRequestSchema>

export const PhoneNumberValidateRequestSchema = v.object({
  NumberValidateRequest: NumberValidateRequestSchema,
})

export type PhoneNumberValidateRequest = v.InferOutput<typeof PhoneNumberValidateRequestSchema>

export const WriteEventStreamSchema = v.pipe(
  v.object({
    DestinationStreamArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
  ),
)

export type WriteEventStream = v.InferOutput<typeof WriteEventStreamSchema>

export const PutEventStreamRequestSchema = v.object({ WriteEventStream: WriteEventStreamSchema })

export type PutEventStreamRequest = v.InferOutput<typeof PutEventStreamRequestSchema>

export const PutEventsRequestSchema = v.object({ EventsRequest: EventsRequestSchema })

export type PutEventsRequest = v.InferOutput<typeof PutEventsRequestSchema>

export const UpdateAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      Blacklist: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
  ),
)

export type UpdateAttributesRequest = v.InferOutput<typeof UpdateAttributesRequestSchema>

export const RemoveAttributesRequestSchema = v.object({
  UpdateAttributesRequest: UpdateAttributesRequestSchema,
})

export type RemoveAttributesRequest = v.InferOutput<typeof RemoveAttributesRequestSchema>

export const SMSChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the SMS channel for the application.'),
        ),
      ]),
      SenderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
          ),
        ),
      ]),
      ShortCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The registered short code that you want to use when you send messages through the SMS channel.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the status and settings of the SMS channel for an application.'),
)

export type SMSChannelRequest = v.InferOutput<typeof SMSChannelRequestSchema>

export const SendMessagesRequestSchema = v.object({ MessageRequest: MessageRequestSchema })

export type SendMessagesRequest = v.InferOutput<typeof SendMessagesRequestSchema>

export const SendOTPMessageRequestParametersSchema = v.pipe(
  v.object({
    AllowedAttempts: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The attempts allowed to validate an OTP.')),
      ]),
    ),
    BrandName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
        ),
      ),
    ]),
    Channel: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Channel type for the OTP message. Supported values: [SMS].')),
    ]),
    CodeLength: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of characters in the generated OTP.')),
      ]),
    ),
    DestinationIdentity: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The destination identity to send OTP to.')),
    ]),
    EntityId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique Entity ID received from DLT after entity registration is approved.',
          ),
        ),
      ]),
    ),
    Language: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language to be used for the outgoing message body containing the OTP.',
          ),
        ),
      ]),
    ),
    OriginationIdentity: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The origination identity used to send OTP from.')),
    ]),
    ReferenceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Developer-specified reference identifier. Required to match during OTP verification.',
        ),
      ),
    ]),
    TemplateId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique Template ID received from DLT after entity registration is approved.',
          ),
        ),
      ]),
    ),
    ValidityPeriod: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The time in minutes before the OTP is no longer valid.')),
      ]),
    ),
  }),
  v.description('Send OTP message request parameters.'),
)

export type SendOTPMessageRequestParameters = v.InferOutput<
  typeof SendOTPMessageRequestParametersSchema
>

export const SendOTPMessageRequestSchema = v.object({
  SendOTPMessageRequestParameters: SendOTPMessageRequestParametersSchema,
})

export type SendOTPMessageRequest = v.InferOutput<typeof SendOTPMessageRequestSchema>

export const SendUsersMessageRequestSchema = v.pipe(
  v.object({
    Context: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
          ),
        ),
      ]),
    ),
    MessageConfiguration: v.intersect([
      DirectMessageConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings and content for the default message and any default messages that you defined for specific channels.',
        ),
      ),
    ]),
    TemplateConfiguration: v.optional(
      v.intersect([
        TemplateConfigurationSchema,
        v.pipe(v.any(), v.description('The message template to use for the message.')),
      ]),
    ),
    TraceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for tracing the message. This identifier is visible to message recipients.',
          ),
        ),
      ]),
    ),
    Users: v.intersect([
      MapOfEndpointSendConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
  ),
)

export type SendUsersMessageRequest = v.InferOutput<typeof SendUsersMessageRequestSchema>

export const SendUsersMessagesRequestSchema = v.object({
  SendUsersMessageRequest: SendUsersMessageRequestSchema,
})

export type SendUsersMessagesRequest = v.InferOutput<typeof SendUsersMessagesRequestSchema>

export const TagResourceRequestSchema = v.object({ TagsModel: TagsModelSchema })

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TemplateActiveVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies which version of a message template to use as the active version of the template.',
  ),
)

export type TemplateActiveVersionRequest = v.InferOutput<typeof TemplateActiveVersionRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAdmChannelRequestSchema = v.object({
  ADMChannelRequest: ADMChannelRequestSchema,
})

export type UpdateAdmChannelRequest = v.InferOutput<typeof UpdateAdmChannelRequestSchema>

export const UpdateApnsChannelRequestSchema = v.object({
  APNSChannelRequest: APNSChannelRequestSchema,
})

export type UpdateApnsChannelRequest = v.InferOutput<typeof UpdateApnsChannelRequestSchema>

export const UpdateApnsSandboxChannelRequestSchema = v.object({
  APNSSandboxChannelRequest: APNSSandboxChannelRequestSchema,
})

export type UpdateApnsSandboxChannelRequest = v.InferOutput<
  typeof UpdateApnsSandboxChannelRequestSchema
>

export const UpdateApnsVoipChannelRequestSchema = v.object({
  APNSVoipChannelRequest: APNSVoipChannelRequestSchema,
})

export type UpdateApnsVoipChannelRequest = v.InferOutput<typeof UpdateApnsVoipChannelRequestSchema>

export const UpdateApnsVoipSandboxChannelRequestSchema = v.object({
  APNSVoipSandboxChannelRequest: APNSVoipSandboxChannelRequestSchema,
})

export type UpdateApnsVoipSandboxChannelRequest = v.InferOutput<
  typeof UpdateApnsVoipSandboxChannelRequestSchema
>

export const WriteApplicationSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CampaignHook: v.intersect([
        CampaignHookSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
          ),
        ),
      ]),
      CloudWatchMetricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
          ),
        ),
      ]),
      EventTaggingEnabled: BooleanSchema,
      Limits: v.intersect([
        CampaignLimitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
          ),
        ),
      ]),
      QuietTime: v.intersect([
        QuietTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the default settings for an application.'),
)

export type WriteApplicationSettingsRequest = v.InferOutput<
  typeof WriteApplicationSettingsRequestSchema
>

export const UpdateApplicationSettingsRequestSchema = v.object({
  WriteApplicationSettingsRequest: WriteApplicationSettingsRequestSchema,
})

export type UpdateApplicationSettingsRequest = v.InferOutput<
  typeof UpdateApplicationSettingsRequestSchema
>

export const UpdateBaiduChannelRequestSchema = v.object({
  BaiduChannelRequest: BaiduChannelRequestSchema,
})

export type UpdateBaiduChannelRequest = v.InferOutput<typeof UpdateBaiduChannelRequestSchema>

export const UpdateCampaignRequestSchema = v.object({
  WriteCampaignRequest: WriteCampaignRequestSchema,
})

export type UpdateCampaignRequest = v.InferOutput<typeof UpdateCampaignRequestSchema>

export const UpdateEmailChannelRequestSchema = v.object({
  EmailChannelRequest: EmailChannelRequestSchema,
})

export type UpdateEmailChannelRequest = v.InferOutput<typeof UpdateEmailChannelRequestSchema>

export const UpdateEmailTemplateRequestSchema = v.object({
  EmailTemplateRequest: EmailTemplateRequestSchema,
})

export type UpdateEmailTemplateRequest = v.InferOutput<typeof UpdateEmailTemplateRequestSchema>

export const UpdateEndpointRequestSchema = v.object({ EndpointRequest: EndpointRequestSchema })

export type UpdateEndpointRequest = v.InferOutput<typeof UpdateEndpointRequestSchema>

export const UpdateEndpointsBatchRequestSchema = v.object({
  EndpointBatchRequest: EndpointBatchRequestSchema,
})

export type UpdateEndpointsBatchRequest = v.InferOutput<typeof UpdateEndpointsBatchRequestSchema>

export const UpdateGcmChannelRequestSchema = v.object({
  GCMChannelRequest: GCMChannelRequestSchema,
})

export type UpdateGcmChannelRequest = v.InferOutput<typeof UpdateGcmChannelRequestSchema>

export const UpdateInAppTemplateRequestSchema = v.object({
  InAppTemplateRequest: InAppTemplateRequestSchema,
})

export type UpdateInAppTemplateRequest = v.InferOutput<typeof UpdateInAppTemplateRequestSchema>

export const UpdateJourneyRequestSchema = v.object({
  WriteJourneyRequest: WriteJourneyRequestSchema,
})

export type UpdateJourneyRequest = v.InferOutput<typeof UpdateJourneyRequestSchema>

export const UpdateJourneyStateRequestSchema = v.object({
  JourneyStateRequest: JourneyStateRequestSchema,
})

export type UpdateJourneyStateRequest = v.InferOutput<typeof UpdateJourneyStateRequestSchema>

export const UpdatePushTemplateRequestSchema = v.object({
  PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema,
})

export type UpdatePushTemplateRequest = v.InferOutput<typeof UpdatePushTemplateRequestSchema>

export const UpdateRecommenderConfigurationSchema = v.pipe(
  v.object({
    Attributes: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
          ),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
          ),
        ),
      ]),
    ),
    RecommendationProviderIdType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          ),
        ),
      ]),
    ),
    RecommendationProviderRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
        ),
      ),
    ]),
    RecommendationProviderUri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
        ),
      ),
    ]),
    RecommendationTransformerUri: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
          ),
        ),
      ]),
    ),
    RecommendationsDisplayName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
          ),
        ),
      ]),
    ),
    RecommendationsPerMessage: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  ),
)

export type UpdateRecommenderConfiguration = v.InferOutput<
  typeof UpdateRecommenderConfigurationSchema
>

export const UpdateRecommenderConfigurationRequestSchema = v.object({
  UpdateRecommenderConfiguration: UpdateRecommenderConfigurationSchema,
})

export type UpdateRecommenderConfigurationRequest = v.InferOutput<
  typeof UpdateRecommenderConfigurationRequestSchema
>

export const UpdateSegmentRequestSchema = v.object({
  WriteSegmentRequest: WriteSegmentRequestSchema,
})

export type UpdateSegmentRequest = v.InferOutput<typeof UpdateSegmentRequestSchema>

export const UpdateSmsChannelRequestSchema = v.object({
  SMSChannelRequest: SMSChannelRequestSchema,
})

export type UpdateSmsChannelRequest = v.InferOutput<typeof UpdateSmsChannelRequestSchema>

export const UpdateSmsTemplateRequestSchema = v.object({
  SMSTemplateRequest: SMSTemplateRequestSchema,
})

export type UpdateSmsTemplateRequest = v.InferOutput<typeof UpdateSmsTemplateRequestSchema>

export const UpdateTemplateActiveVersionRequestSchema = v.object({
  TemplateActiveVersionRequest: TemplateActiveVersionRequestSchema,
})

export type UpdateTemplateActiveVersionRequest = v.InferOutput<
  typeof UpdateTemplateActiveVersionRequestSchema
>

export const VoiceChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to enable the voice channel for the application.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the status and settings of the voice channel for an application.'),
)

export type VoiceChannelRequest = v.InferOutput<typeof VoiceChannelRequestSchema>

export const UpdateVoiceChannelRequestSchema = v.object({
  VoiceChannelRequest: VoiceChannelRequestSchema,
})

export type UpdateVoiceChannelRequest = v.InferOutput<typeof UpdateVoiceChannelRequestSchema>

export const UpdateVoiceTemplateRequestSchema = v.object({
  VoiceTemplateRequest: VoiceTemplateRequestSchema,
})

export type UpdateVoiceTemplateRequest = v.InferOutput<typeof UpdateVoiceTemplateRequestSchema>

export const VerifyOTPMessageRequestParametersSchema = v.pipe(
  v.object({
    DestinationIdentity: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The destination identity to send OTP to.')),
    ]),
    Otp: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The OTP the end user provided for verification.')),
    ]),
    ReferenceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The reference identifier provided when the OTP was previously sent.'),
      ),
    ]),
  }),
  v.description('Verify OTP message request.'),
)

export type VerifyOTPMessageRequestParameters = v.InferOutput<
  typeof VerifyOTPMessageRequestParametersSchema
>

export const VerifyOTPMessageRequestSchema = v.object({
  VerifyOTPMessageRequestParameters: VerifyOTPMessageRequestParametersSchema,
})

export type VerifyOTPMessageRequest = v.InferOutput<typeof VerifyOTPMessageRequestSchema>

export const DayOfWeekSchema = v.picklist([
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1AppsHandler = defineHandler({
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAppsResponseSchema,
})

export const postV1AppsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    CreateApplicationRequest: v.pipe(
      v.partial(
        v.object({
          Name: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the display name of an application and the tags to associate with the application.',
      ),
    ),
  }),
  response: CreateAppResponseSchema,
})

export const getV1AppsApplicationIdCampaignsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCampaignsResponseSchema,
})

export const postV1AppsApplicationIdCampaignsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteCampaignRequest: v.pipe(
      v.partial(
        v.object({
          AdditionalTreatments: v.intersect([
            ListOfWriteTreatmentResourceSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
              ),
            ),
          ]),
          CustomDeliveryConfiguration: v.intersect([
            CustomDeliveryConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
              ),
            ),
          ]),
          Description: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the campaign.')),
          ]),
          HoldoutPercent: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
              ),
            ),
          ]),
          Hook: v.intersect([
            CampaignHookSchema,
            v.pipe(
              v.any(),
              v.description(
                "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
              ),
            ),
          ]),
          IsPaused: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
              ),
            ),
          ]),
          Limits: v.intersect([
            CampaignLimitsSchema,
            v.pipe(v.any(), v.description('The messaging limits for the campaign.')),
          ]),
          MessageConfiguration: v.intersect([
            MessageConfigurationSchema,
            v.pipe(v.any(), v.description('The message configuration settings for the campaign.')),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom name for the campaign.')),
          ]),
          Schedule: v.intersect([
            ScheduleSchema,
            v.pipe(v.any(), v.description('The schedule settings for the campaign.')),
          ]),
          SegmentId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the segment to associate with the campaign.',
              ),
            ),
          ]),
          SegmentVersion: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description('The version of the segment to associate with the campaign.'),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateConfiguration: v.intersect([
            TemplateConfigurationSchema,
            v.pipe(v.any(), v.description('The message template to use for the campaign.')),
          ]),
          TreatmentDescription: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('A custom description of the default treatment for the campaign.'),
            ),
          ]),
          TreatmentName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
              ),
            ),
          ]),
          Priority: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the configuration and other settings for a campaign.'),
    ),
  }),
  response: CreateCampaignResponseSchema,
})

export const getV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEmailTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(
    v.object({
      'create-new-version': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      version: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EmailTemplateRequest: v.pipe(
      v.partial(
        v.object({
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          HtmlPart: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
              ),
            ),
          ]),
          RecommenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              ),
            ),
          ]),
          Subject: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The subject line, or title, to use in email messages that are based on the message template.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
          TextPart: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
      ),
    ),
  }),
  response: UpdateEmailTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EmailTemplateRequest: v.pipe(
      v.partial(
        v.object({
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          HtmlPart: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
              ),
            ),
          ]),
          RecommenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              ),
            ),
          ]),
          Subject: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The subject line, or title, to use in email messages that are based on the message template.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
          TextPart: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
      ),
    ),
  }),
  response: CreateEmailTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteEmailTemplateResponseSchema,
})

export const getV1AppsApplicationIdJobsExportHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetExportJobsResponseSchema,
})

export const postV1AppsApplicationIdJobsExportHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ExportJobRequest: v.pipe(
      v.partial(
        v.object({
          RoleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
              ),
            ),
          ]),
          S3UrlPrefix: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
              ),
            ),
          ]),
          SegmentId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
              ),
            ),
          ]),
          SegmentVersion: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                'The version of the segment to export endpoint definitions from, if specified.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
      ),
    ),
  }),
  response: CreateExportJobResponseSchema,
})

export const getV1AppsApplicationIdJobsImportHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImportJobsResponseSchema,
})

export const postV1AppsApplicationIdJobsImportHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ImportJobRequest: v.pipe(
      v.partial(
        v.object({
          DefineSegment: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
              ),
            ),
          ]),
          ExternalId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
              ),
            ),
          ]),
          Format: v.intersect([
            FormatSchema,
            v.pipe(
              v.any(),
              v.description(
                'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
              ),
            ),
          ]),
          RegisterEndpoints: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
              ),
            ),
          ]),
          RoleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
              ),
            ),
          ]),
          S3Url: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
              ),
            ),
          ]),
          SegmentId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
              ),
            ),
          ]),
          SegmentName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
      ),
    ),
  }),
  response: CreateImportJobResponseSchema,
})

export const getV1TemplatesTemplateNameInappHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetInAppTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameInappHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(
    v.object({
      'create-new-version': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      version: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    InAppTemplateRequest: v.pipe(
      v.partial(
        v.object({
          Content: v.intersect([
            ListOfInAppMessageContentSchema,
            v.pipe(
              v.any(),
              v.description(
                'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
              ),
            ),
          ]),
          CustomConfig: v.intersect([
            MapOfStringSchema,
            v.pipe(v.any(), v.description('Custom config to be sent to client.')),
          ]),
          Layout: v.intersect([
            LayoutSchema,
            v.pipe(v.any(), v.description('The layout of the message.')),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The description of the template.')),
          ]),
        }),
      ),
      v.description('InApp Template Request.'),
    ),
  }),
  response: UpdateInAppTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameInappHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    InAppTemplateRequest: v.pipe(
      v.partial(
        v.object({
          Content: v.intersect([
            ListOfInAppMessageContentSchema,
            v.pipe(
              v.any(),
              v.description(
                'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
              ),
            ),
          ]),
          CustomConfig: v.intersect([
            MapOfStringSchema,
            v.pipe(v.any(), v.description('Custom config to be sent to client.')),
          ]),
          Layout: v.intersect([
            LayoutSchema,
            v.pipe(v.any(), v.description('The layout of the message.')),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The description of the template.')),
          ]),
        }),
      ),
      v.description('InApp Template Request.'),
    ),
  }),
  response: CreateInAppTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameInappHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteInAppTemplateResponseSchema,
})

export const getV1AppsApplicationIdJourneysHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListJourneysResponseSchema,
})

export const postV1AppsApplicationIdJourneysHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteJourneyRequest: v.pipe(
      v.partial(
        v.object({
          Activities: v.intersect([
            MapOfActivitySchema,
            v.pipe(
              v.any(),
              v.description(
                'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
              ),
            ),
          ]),
          CreationDate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The date, in ISO 8601 format, when the journey was created.'),
            ),
          ]),
          LastModifiedDate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The date, in ISO 8601 format, when the journey was last modified.'),
            ),
          ]),
          Limits: v.intersect([
            JourneyLimitsSchema,
            v.pipe(v.any(), v.description('The messaging and entry limits for the journey.')),
          ]),
          LocalTime: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
              ),
            ),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
              ),
            ),
          ]),
          QuietTime: v.intersect([
            QuietTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
              ),
            ),
          ]),
          RefreshFrequency: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
              ),
            ),
          ]),
          Schedule: v.intersect([
            JourneyScheduleSchema,
            v.pipe(v.any(), v.description('The schedule settings for the journey.')),
          ]),
          StartActivity: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
              ),
            ),
          ]),
          StartCondition: v.intersect([
            StartConditionSchema,
            v.pipe(
              v.any(),
              v.description(
                'The segment that defines which users are participants in the journey.',
              ),
            ),
          ]),
          State: v.intersect([
            StateSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
              ),
            ),
          ]),
          WaitForQuietTime: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
              ),
            ),
          ]),
          RefreshOnSegmentUpdate: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether a journey should be refreshed on segment update.'),
            ),
          ]),
          JourneyChannelSettings: v.intersect([
            JourneyChannelSettingsSchema,
            v.pipe(v.any(), v.description('The channel-specific configurations for the journey.')),
          ]),
          SendingSchedule: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
              ),
            ),
          ]),
          OpenHours: v.intersect([
            OpenHoursSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              ),
            ),
          ]),
          ClosedDays: v.intersect([
            ClosedDaysSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the configuration and other settings for a journey.'),
    ),
  }),
  response: CreateJourneyResponseSchema,
})

export const getV1TemplatesTemplateNamePushHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetPushTemplateResponseSchema,
})

export const putV1TemplatesTemplateNamePushHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(
    v.object({
      'create-new-version': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      version: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    PushNotificationTemplateRequest: v.pipe(
      v.partial(
        v.object({
          ADM: v.intersect([
            AndroidPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          APNS: v.intersect([
            APNSPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          Baidu: v.intersect([
            AndroidPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          Default: v.intersect([
            DefaultPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description('The default message template to use for push notification channels.'),
            ),
          ]),
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          GCM: v.intersect([
            AndroidPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          RecommenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
      ),
    ),
  }),
  response: UpdatePushTemplateResponseSchema,
})

export const postV1TemplatesTemplateNamePushHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    PushNotificationTemplateRequest: v.pipe(
      v.partial(
        v.object({
          ADM: v.intersect([
            AndroidPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          APNS: v.intersect([
            APNSPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          Baidu: v.intersect([
            AndroidPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          Default: v.intersect([
            DefaultPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description('The default message template to use for push notification channels.'),
            ),
          ]),
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          GCM: v.intersect([
            AndroidPushNotificationTemplateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              ),
            ),
          ]),
          RecommenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
      ),
    ),
  }),
  response: CreatePushTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNamePushHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeletePushTemplateResponseSchema,
})

export const getV1RecommendersHandler = defineHandler({
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRecommenderConfigurationsResponseSchema,
})

export const postV1RecommendersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    CreateRecommenderConfiguration: v.pipe(
      v.partial(
        v.object({
          Attributes: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
              ),
            ),
          ]),
          Description: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
              ),
            ),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
              ),
            ),
          ]),
          RecommendationProviderIdType: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
              ),
            ),
          ]),
          RecommendationProviderRoleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
              ),
            ),
          ]),
          RecommendationProviderUri: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
              ),
            ),
          ]),
          RecommendationTransformerUri: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
              ),
            ),
          ]),
          RecommendationsDisplayName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
              ),
            ),
          ]),
          RecommendationsPerMessage: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
      ),
    ),
  }),
  response: CreateRecommenderConfigurationResponseSchema,
})

export const getV1AppsApplicationIdSegmentsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSegmentsResponseSchema,
})

export const postV1AppsApplicationIdSegmentsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteSegmentRequest: v.pipe(
      v.partial(
        v.object({
          Dimensions: v.intersect([
            SegmentDimensionsSchema,
            v.pipe(
              v.any(),
              v.description('The criteria that define the dimensions for the segment.'),
            ),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The name of the segment.')),
          ]),
          SegmentGroups: v.intersect([
            SegmentGroupListSchema,
            v.pipe(
              v.any(),
              v.description(
                "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
      ),
    ),
  }),
  response: CreateSegmentResponseSchema,
})

export const getV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSmsTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(
    v.object({
      'create-new-version': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      version: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SMSTemplateRequest: v.pipe(
      v.partial(
        v.object({
          Body: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message body to use in text messages that are based on the message template.',
              ),
            ),
          ]),
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          RecommenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
      ),
    ),
  }),
  response: UpdateSmsTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SMSTemplateRequest: v.pipe(
      v.partial(
        v.object({
          Body: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The message body to use in text messages that are based on the message template.',
              ),
            ),
          ]),
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          RecommenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
      ),
    ),
  }),
  response: CreateSmsTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteSmsTemplateResponseSchema,
})

export const getV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetVoiceTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(
    v.object({
      'create-new-version': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      version: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    VoiceTemplateRequest: v.pipe(
      v.partial(
        v.object({
          Body: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The text of the script to use in messages that are based on the message template, in plain text format.',
              ),
            ),
          ]),
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          LanguageCode: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
          VoiceId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
      ),
    ),
  }),
  response: UpdateVoiceTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    VoiceTemplateRequest: v.pipe(
      v.partial(
        v.object({
          Body: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The text of the script to use in messages that are based on the message template, in plain text format.',
              ),
            ),
          ]),
          DefaultSubstitutions: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              ),
            ),
          ]),
          LanguageCode: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateDescription: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the message template.')),
          ]),
          VoiceId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
      ),
    ),
  }),
  response: CreateVoiceTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: v.object({ 'template-name': v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteVoiceTemplateResponseSchema,
})

export const getV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAdmChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ADMChannelRequest: v.pipe(
      v.partial(
        v.object({
          ClientId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Client ID that you received from Amazon to send messages by using ADM.',
              ),
            ),
          ]),
          ClientSecret: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Client Secret that you received from Amazon to send messages by using ADM.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the ADM channel for the application.'),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
      ),
    ),
  }),
  response: UpdateAdmChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteAdmChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetApnsChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    APNSChannelRequest: v.pipe(
      v.partial(
        v.object({
          BundleId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          Certificate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
              ),
            ),
          ]),
          DefaultAuthenticationMethod: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the APNs channel for the application.'),
            ),
          ]),
          PrivateKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
              ),
            ),
          ]),
          TeamId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          TokenKey: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
          ]),
          TokenKeyId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
      ),
    ),
  }),
  response: UpdateApnsChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteApnsChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetApnsSandboxChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    APNSSandboxChannelRequest: v.pipe(
      v.partial(
        v.object({
          BundleId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          Certificate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
              ),
            ),
          ]),
          DefaultAuthenticationMethod: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to enable the APNs sandbox channel for the application.',
              ),
            ),
          ]),
          PrivateKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
              ),
            ),
          ]),
          TeamId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          TokenKey: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
          ]),
          TokenKeyId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
      ),
    ),
  }),
  response: UpdateApnsSandboxChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteApnsSandboxChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetApnsVoipChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    APNSVoipChannelRequest: v.pipe(
      v.partial(
        v.object({
          BundleId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          Certificate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
              ),
            ),
          ]),
          DefaultAuthenticationMethod: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to enable the APNs VoIP channel for the application.',
              ),
            ),
          ]),
          PrivateKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
              ),
            ),
          ]),
          TeamId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          TokenKey: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
          ]),
          TokenKeyId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
      ),
    ),
  }),
  response: UpdateApnsVoipChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteApnsVoipChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetApnsVoipSandboxChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    APNSVoipSandboxChannelRequest: v.pipe(
      v.partial(
        v.object({
          BundleId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          Certificate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
              ),
            ),
          ]),
          DefaultAuthenticationMethod: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
              ),
            ),
          ]),
          PrivateKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
              ),
            ),
          ]),
          TeamId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              ),
            ),
          ]),
          TokenKey: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
          ]),
          TokenKeyId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
      ),
    ),
  }),
  response: UpdateApnsVoipSandboxChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteApnsVoipSandboxChannelResponseSchema,
})

export const getV1AppsApplicationIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAppResponseSchema,
})

export const deleteV1AppsApplicationIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteAppResponseSchema,
})

export const getV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetBaiduChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    BaiduChannelRequest: v.pipe(
      v.partial(
        v.object({
          ApiKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the Baidu channel for the application.'),
            ),
          ]),
          SecretKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
      ),
    ),
  }),
  response: UpdateBaiduChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteBaiduChannelResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'campaign-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCampaignResponseSchema,
})

export const putV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'campaign-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteCampaignRequest: v.pipe(
      v.partial(
        v.object({
          AdditionalTreatments: v.intersect([
            ListOfWriteTreatmentResourceSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
              ),
            ),
          ]),
          CustomDeliveryConfiguration: v.intersect([
            CustomDeliveryConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
              ),
            ),
          ]),
          Description: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom description of the campaign.')),
          ]),
          HoldoutPercent: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
              ),
            ),
          ]),
          Hook: v.intersect([
            CampaignHookSchema,
            v.pipe(
              v.any(),
              v.description(
                "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
              ),
            ),
          ]),
          IsPaused: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
              ),
            ),
          ]),
          Limits: v.intersect([
            CampaignLimitsSchema,
            v.pipe(v.any(), v.description('The messaging limits for the campaign.')),
          ]),
          MessageConfiguration: v.intersect([
            MessageConfigurationSchema,
            v.pipe(v.any(), v.description('The message configuration settings for the campaign.')),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('A custom name for the campaign.')),
          ]),
          Schedule: v.intersect([
            ScheduleSchema,
            v.pipe(v.any(), v.description('The schedule settings for the campaign.')),
          ]),
          SegmentId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the segment to associate with the campaign.',
              ),
            ),
          ]),
          SegmentVersion: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description('The version of the segment to associate with the campaign.'),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
          TemplateConfiguration: v.intersect([
            TemplateConfigurationSchema,
            v.pipe(v.any(), v.description('The message template to use for the campaign.')),
          ]),
          TreatmentDescription: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('A custom description of the default treatment for the campaign.'),
            ),
          ]),
          TreatmentName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
              ),
            ),
          ]),
          Priority: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the configuration and other settings for a campaign.'),
    ),
  }),
  response: UpdateCampaignResponseSchema,
})

export const deleteV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'campaign-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteCampaignResponseSchema,
})

export const getV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEmailChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EmailChannelRequest: v.pipe(
      v.partial(
        v.object({
          ConfigurationSet: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the email channel for the application.'),
            ),
          ]),
          FromAddress: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
              ),
            ),
          ]),
          Identity: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
              ),
            ),
          ]),
          RoleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the status and settings of the email channel for an application.'),
    ),
  }),
  response: UpdateEmailChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteEmailChannelResponseSchema,
})

export const getV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEndpointResponseSchema,
})

export const putV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EndpointRequest: v.pipe(
      v.partial(
        v.object({
          Address: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
              ),
            ),
          ]),
          Attributes: v.intersect([
            MapOfListOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
              ),
            ),
          ]),
          ChannelType: v.intersect([
            ChannelTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The channel to use when sending messages or push notifications to the endpoint.',
              ),
            ),
          ]),
          Demographic: v.intersect([
            EndpointDemographicSchema,
            v.pipe(
              v.any(),
              v.description(
                'The demographic information for the endpoint, such as the time zone and platform.',
              ),
            ),
          ]),
          EffectiveDate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The date and time, in ISO 8601 format, when the endpoint is updated.'),
            ),
          ]),
          EndpointStatus: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
              ),
            ),
          ]),
          Location: v.intersect([
            EndpointLocationSchema,
            v.pipe(v.any(), v.description('The geographic information for the endpoint.')),
          ]),
          Metrics: v.intersect([
            MapOfDoubleSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
              ),
            ),
          ]),
          OptOut: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
              ),
            ),
          ]),
          RequestId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the most recent request to update the endpoint.',
              ),
            ),
          ]),
          User: v.intersect([
            EndpointUserSchema,
            v.pipe(
              v.any(),
              v.description(
                "One or more custom attributes that describe the user who's associated with the endpoint.",
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the channel type and other settings for an endpoint.'),
    ),
  }),
  response: UpdateEndpointResponseSchema,
})

export const deleteV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteEndpointResponseSchema,
})

export const getV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEventStreamResponseSchema,
})

export const postV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteEventStream: v.pipe(
      v.partial(
        v.object({
          DestinationStreamArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
              ),
            ),
          ]),
          RoleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
      ),
    ),
  }),
  response: PutEventStreamResponseSchema,
})

export const deleteV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteEventStreamResponseSchema,
})

export const getV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetGcmChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    GCMChannelRequest: v.pipe(
      v.partial(
        v.object({
          ApiKey: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
              ),
            ),
          ]),
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the GCM channel for the application.'),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
      ),
    ),
  }),
  response: UpdateGcmChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteGcmChannelResponseSchema,
})

export const getV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'journey-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetJourneyResponseSchema,
})

export const putV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'journey-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteJourneyRequest: v.pipe(
      v.partial(
        v.object({
          Activities: v.intersect([
            MapOfActivitySchema,
            v.pipe(
              v.any(),
              v.description(
                'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
              ),
            ),
          ]),
          CreationDate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The date, in ISO 8601 format, when the journey was created.'),
            ),
          ]),
          LastModifiedDate: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The date, in ISO 8601 format, when the journey was last modified.'),
            ),
          ]),
          Limits: v.intersect([
            JourneyLimitsSchema,
            v.pipe(v.any(), v.description('The messaging and entry limits for the journey.')),
          ]),
          LocalTime: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
              ),
            ),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
              ),
            ),
          ]),
          QuietTime: v.intersect([
            QuietTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
              ),
            ),
          ]),
          RefreshFrequency: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
              ),
            ),
          ]),
          Schedule: v.intersect([
            JourneyScheduleSchema,
            v.pipe(v.any(), v.description('The schedule settings for the journey.')),
          ]),
          StartActivity: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
              ),
            ),
          ]),
          StartCondition: v.intersect([
            StartConditionSchema,
            v.pipe(
              v.any(),
              v.description(
                'The segment that defines which users are participants in the journey.',
              ),
            ),
          ]),
          State: v.intersect([
            StateSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
              ),
            ),
          ]),
          WaitForQuietTime: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
              ),
            ),
          ]),
          RefreshOnSegmentUpdate: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether a journey should be refreshed on segment update.'),
            ),
          ]),
          JourneyChannelSettings: v.intersect([
            JourneyChannelSettingsSchema,
            v.pipe(v.any(), v.description('The channel-specific configurations for the journey.')),
          ]),
          SendingSchedule: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
              ),
            ),
          ]),
          OpenHours: v.intersect([
            OpenHoursSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              ),
            ),
          ]),
          ClosedDays: v.intersect([
            ClosedDaysSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the configuration and other settings for a journey.'),
    ),
  }),
  response: UpdateJourneyResponseSchema,
})

export const deleteV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'journey-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteJourneyResponseSchema,
})

export const getV1RecommendersRecommenderIdHandler = defineHandler({
  param: v.object({ 'recommender-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRecommenderConfigurationResponseSchema,
})

export const putV1RecommendersRecommenderIdHandler = defineHandler({
  param: v.object({ 'recommender-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    UpdateRecommenderConfiguration: v.pipe(
      v.partial(
        v.object({
          Attributes: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
              ),
            ),
          ]),
          Description: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
              ),
            ),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
              ),
            ),
          ]),
          RecommendationProviderIdType: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
              ),
            ),
          ]),
          RecommendationProviderRoleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
              ),
            ),
          ]),
          RecommendationProviderUri: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
              ),
            ),
          ]),
          RecommendationTransformerUri: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
              ),
            ),
          ]),
          RecommendationsDisplayName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
              ),
            ),
          ]),
          RecommendationsPerMessage: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
      ),
    ),
  }),
  response: UpdateRecommenderConfigurationResponseSchema,
})

export const deleteV1RecommendersRecommenderIdHandler = defineHandler({
  param: v.object({ 'recommender-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteRecommenderConfigurationResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSegmentResponseSchema,
})

export const putV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteSegmentRequest: v.pipe(
      v.partial(
        v.object({
          Dimensions: v.intersect([
            SegmentDimensionsSchema,
            v.pipe(
              v.any(),
              v.description('The criteria that define the dimensions for the segment.'),
            ),
          ]),
          Name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The name of the segment.')),
          ]),
          SegmentGroups: v.intersect([
            SegmentGroupListSchema,
            v.pipe(
              v.any(),
              v.description(
                "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
              ),
            ),
          ]),
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
      ),
    ),
  }),
  response: UpdateSegmentResponseSchema,
})

export const deleteV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteSegmentResponseSchema,
})

export const getV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSmsChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SMSChannelRequest: v.pipe(
      v.partial(
        v.object({
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the SMS channel for the application.'),
            ),
          ]),
          SenderId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
              ),
            ),
          ]),
          ShortCode: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The registered short code that you want to use when you send messages through the SMS channel.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the status and settings of the SMS channel for an application.'),
    ),
  }),
  response: UpdateSmsChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteSmsChannelResponseSchema,
})

export const getV1AppsApplicationIdUsersUserIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'user-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetUserEndpointsResponseSchema,
})

export const deleteV1AppsApplicationIdUsersUserIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'user-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteUserEndpointsResponseSchema,
})

export const getV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetVoiceChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    VoiceChannelRequest: v.pipe(
      v.partial(
        v.object({
          Enabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to enable the voice channel for the application.'),
            ),
          ]),
        }),
      ),
      v.description('Specifies the status and settings of the voice channel for an application.'),
    ),
  }),
  response: UpdateVoiceChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteVoiceChannelResponseSchema,
})

export const getV1AppsApplicationIdKpisDaterangeKpiNameHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'kpi-name': v.string() }),
  query: v.partial(
    v.object({
      'end-time': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'next-token': v.string(),
      'page-size': v.string(),
      'start-time': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetApplicationDateRangeKpiResponseSchema,
})

export const getV1AppsApplicationIdSettingsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetApplicationSettingsResponseSchema,
})

export const putV1AppsApplicationIdSettingsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    WriteApplicationSettingsRequest: v.pipe(
      v.partial(
        v.object({
          CampaignHook: v.intersect([
            CampaignHookSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
              ),
            ),
          ]),
          CloudWatchMetricsEnabled: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
              ),
            ),
          ]),
          EventTaggingEnabled: BooleanSchema,
          Limits: v.intersect([
            CampaignLimitsSchema,
            v.pipe(
              v.any(),
              v.description(
                'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
              ),
            ),
          ]),
          QuietTime: v.intersect([
            QuietTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the default settings for an application.'),
    ),
  }),
  response: UpdateApplicationSettingsResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdActivitiesHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'campaign-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCampaignActivitiesResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameHandler = defineHandler({
  param: v.object({
    'application-id': v.string(),
    'campaign-id': v.string(),
    'kpi-name': v.string(),
  }),
  query: v.partial(
    v.object({
      'end-time': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'next-token': v.string(),
      'page-size': v.string(),
      'start-time': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCampaignDateRangeKpiResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'campaign-id': v.string(), version: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCampaignVersionResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'campaign-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCampaignVersionsResponseSchema,
})

export const getV1AppsApplicationIdChannelsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetChannelsResponseSchema,
})

export const getV1AppsApplicationIdJobsExportJobIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'job-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetExportJobResponseSchema,
})

export const getV1AppsApplicationIdJobsImportJobIdHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'job-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImportJobResponseSchema,
})

export const getV1AppsApplicationIdEndpointsEndpointIdInappmessagesHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetInAppMessagesResponseSchema,
})

export const getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameHandler = defineHandler({
  param: v.object({
    'application-id': v.string(),
    'journey-id': v.string(),
    'kpi-name': v.string(),
  }),
  query: v.partial(
    v.object({
      'end-time': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'next-token': v.string(),
      'page-size': v.string(),
      'start-time': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetJourneyDateRangeKpiResponseSchema,
})

export const getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsHandler =
  defineHandler({
    param: v.object({
      'application-id': v.string(),
      'journey-activity-id': v.string(),
      'journey-id': v.string(),
    }),
    query: v.partial(v.object({ 'next-token': v.string(), 'page-size': v.string() })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetJourneyExecutionActivityMetricsResponseSchema,
  })

export const getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'journey-id': v.string() }),
  query: v.partial(v.object({ 'next-token': v.string(), 'page-size': v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetJourneyExecutionMetricsResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdJobsExportHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSegmentExportJobsResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdJobsImportHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSegmentImportJobsResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string(), version: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSegmentVersionResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'segment-id': v.string() }),
  query: v.partial(v.object({ 'page-size': v.string(), token: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSegmentVersionsResponseSchema,
})

export const getV1TagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postV1TagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TagsModel: v.pipe(
      v.partial(
        v.object({
          tags: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
      ),
    ),
  }),
})

export const getV1TemplatesTemplateNameTemplateTypeVersionsHandler = defineHandler({
  param: v.object({ 'template-name': v.string(), 'template-type': v.string() }),
  query: v.partial(v.object({ 'next-token': v.string(), 'page-size': v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTemplateVersionsResponseSchema,
})

export const getV1TemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      'next-token': v.string(),
      'page-size': v.string(),
      prefix: v.string(),
      'template-type': v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTemplatesResponseSchema,
})

export const postV1PhoneNumberValidateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    NumberValidateRequest: v.pipe(
      v.partial(
        v.object({
          IsoCountryCode: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
              ),
            ),
          ]),
          PhoneNumber: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies a phone number to validate and retrieve information about.'),
    ),
  }),
  response: PhoneNumberValidateResponseSchema,
})

export const postV1AppsApplicationIdEventsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EventsRequest: v.pipe(
      v.partial(
        v.object({
          BatchItem: v.intersect([
            MapOfEventsBatchSchema,
            v.pipe(
              v.any(),
              v.description(
                'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies a batch of events to process.'),
    ),
  }),
  response: PutEventsResponseSchema,
})

export const putV1AppsApplicationIdAttributesAttributeTypeHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'attribute-type': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    UpdateAttributesRequest: v.pipe(
      v.partial(
        v.object({
          Blacklist: v.intersect([
            ListOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
      ),
    ),
  }),
  response: RemoveAttributesResponseSchema,
})

export const postV1AppsApplicationIdMessagesHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    MessageRequest: v.pipe(
      v.partial(
        v.object({
          Addresses: v.intersect([
            MapOfAddressConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
              ),
            ),
          ]),
          Context: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
              ),
            ),
          ]),
          Endpoints: v.intersect([
            MapOfEndpointSendConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
              ),
            ),
          ]),
          MessageConfiguration: v.intersect([
            DirectMessageConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'The settings and content for the default message and any default messages that you defined for specific channels.',
              ),
            ),
          ]),
          TemplateConfiguration: v.intersect([
            TemplateConfigurationSchema,
            v.pipe(v.any(), v.description('The message template to use for the message.')),
          ]),
          TraceId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for tracing the message. This identifier is visible to message recipients.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the configuration and other settings for a message.'),
    ),
  }),
  response: SendMessagesResponseSchema,
})

export const postV1AppsApplicationIdOtpHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SendOTPMessageRequestParameters: v.pipe(
      v.partial(
        v.object({
          AllowedAttempts: v.intersect([
            IntegerSchema,
            v.pipe(v.any(), v.description('The attempts allowed to validate an OTP.')),
          ]),
          BrandName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
              ),
            ),
          ]),
          Channel: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('Channel type for the OTP message. Supported values: [SMS].'),
            ),
          ]),
          CodeLength: v.intersect([
            IntegerSchema,
            v.pipe(v.any(), v.description('The number of characters in the generated OTP.')),
          ]),
          DestinationIdentity: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The destination identity to send OTP to.')),
          ]),
          EntityId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique Entity ID received from DLT after entity registration is approved.',
              ),
            ),
          ]),
          Language: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The language to be used for the outgoing message body containing the OTP.',
              ),
            ),
          ]),
          OriginationIdentity: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The origination identity used to send OTP from.')),
          ]),
          ReferenceId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'Developer-specified reference identifier. Required to match during OTP verification.',
              ),
            ),
          ]),
          TemplateId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique Template ID received from DLT after entity registration is approved.',
              ),
            ),
          ]),
          ValidityPeriod: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description('The time in minutes before the OTP is no longer valid.'),
            ),
          ]),
        }),
      ),
      v.description('Send OTP message request parameters.'),
    ),
  }),
  response: SendOTPMessageResponseSchema,
})

export const postV1AppsApplicationIdUsersMessagesHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SendUsersMessageRequest: v.pipe(
      v.partial(
        v.object({
          Context: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
              ),
            ),
          ]),
          MessageConfiguration: v.intersect([
            DirectMessageConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'The settings and content for the default message and any default messages that you defined for specific channels.',
              ),
            ),
          ]),
          TemplateConfiguration: v.intersect([
            TemplateConfigurationSchema,
            v.pipe(v.any(), v.description('The message template to use for the message.')),
          ]),
          TraceId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier for tracing the message. This identifier is visible to message recipients.',
              ),
            ),
          ]),
          Users: v.intersect([
            MapOfEndpointSendConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
      ),
    ),
  }),
  response: SendUsersMessagesResponseSchema,
})

export const deleteV1TagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const putV1AppsApplicationIdEndpointsHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EndpointBatchRequest: v.pipe(
      v.partial(
        v.object({
          Item: v.intersect([
            ListOfEndpointBatchItemSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
      ),
    ),
  }),
  response: UpdateEndpointsBatchResponseSchema,
})

export const putV1AppsApplicationIdJourneysJourneyIdStateHandler = defineHandler({
  param: v.object({ 'application-id': v.string(), 'journey-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    JourneyStateRequest: v.pipe(
      v.partial(
        v.object({
          State: v.intersect([
            StateSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
              ),
            ),
          ]),
        }),
      ),
      v.description('Changes the status of a journey.'),
    ),
  }),
  response: UpdateJourneyStateResponseSchema,
})

export const putV1TemplatesTemplateNameTemplateTypeActiveVersionHandler = defineHandler({
  param: v.object({ 'template-name': v.string(), 'template-type': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TemplateActiveVersionRequest: v.pipe(
      v.partial(
        v.object({
          Version: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies which version of a message template to use as the active version of the template.',
      ),
    ),
  }),
  response: UpdateTemplateActiveVersionResponseSchema,
})

export const postV1AppsApplicationIdVerifyOtpHandler = defineHandler({
  param: v.object({ 'application-id': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    VerifyOTPMessageRequestParameters: v.pipe(
      v.partial(
        v.object({
          DestinationIdentity: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The destination identity to send OTP to.')),
          ]),
          Otp: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The OTP the end user provided for verification.')),
          ]),
          ReferenceId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The reference identifier provided when the OTP was previously sent.'),
            ),
          ]),
        }),
      ),
      v.description('Verify OTP message request.'),
    ),
  }),
  response: VerifyOTPMessageResponseSchema,
})
