import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ApplicationResponseSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application.' }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
        }),
    ),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the application. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the Application was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an application.' })

export type ApplicationResponse = z.infer<typeof ApplicationResponseSchema>

export const CreateAppResponseSchema = z.object({ ApplicationResponse: ApplicationResponseSchema })

export type CreateAppResponse = z.infer<typeof CreateAppResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const PayloadTooLargeExceptionSchema = z.any()

export type PayloadTooLargeException = z.infer<typeof PayloadTooLargeExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const MethodNotAllowedExceptionSchema = z.any()

export type MethodNotAllowedException = z.infer<typeof MethodNotAllowedExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const EndpointTypesElementSchema = z.enum([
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

export type EndpointTypesElement = z.infer<typeof EndpointTypesElementSchema>

export const ListOfEndpointTypesElementSchema = z.array(EndpointTypesElementSchema)

export type ListOfEndpointTypesElement = z.infer<typeof ListOfEndpointTypesElementSchema>

export const CustomDeliveryConfigurationSchema = z
  .object({
    DeliveryUri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul> ',
        }),
    ),
    EndpointTypes: z
      .intersection(
        ListOfEndpointTypesElementSchema,
        z
          .any()
          .meta({
            description:
              'The types of endpoints to send the campaign or treatment to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the delivery configuration settings for sending a campaign or campaign treatment through a custom channel. This object is required if you use the CampaignCustomMessage object to define the message to send for the campaign or campaign treatment.',
  })

export type CustomDeliveryConfiguration = z.infer<typeof CustomDeliveryConfigurationSchema>

export const ActionSchema = z.enum(['OPEN_APP', 'DEEP_LINK', 'URL'])

export type Action = z.infer<typeof ActionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const MessageSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of iOS and Android.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The body of the notification message. The maximum number of characters is 200.',
          }),
      )
      .exactOptional(),
    ImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the image to display as the push-notification icon, such as the icon for the app.',
          }),
      )
      .exactOptional(),
    ImageSmallIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the image to display as the small, push-notification icon, such as a small version of the icon for the app.',
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of an image to display in the push notification.' }),
      )
      .exactOptional(),
    JsonBody: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The JSON payload to use for a silent push notification.' }),
      )
      .exactOptional(),
    MediaUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The URL of the image or video to display in the push notification.',
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          }),
      )
      .exactOptional(),
    SilentPush: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration, displaying messages in an in-app message center, or supporting phone home functionality.",
          }),
      )
      .exactOptional(),
    TimeToLive: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of seconds that the push-notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to display above the notification message on a recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the content and settings for a push notification that's sent to recipients of a campaign.",
  })

export type Message = z.infer<typeof MessageSchema>

export const CampaignCustomMessageSchema = z
  .object({
    Data: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the message. The maximum size is 5 KB.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the contents of a message that's sent through a custom channel to recipients of a campaign.",
  })

export type CampaignCustomMessage = z.infer<typeof CampaignCustomMessageSchema>

export const CampaignEmailMessageSchema = z
  .object({
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The body of the email for recipients whose email clients don't render HTML content.",
          }),
      )
      .exactOptional(),
    FromAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The verified email address to send the email from. The default address is the FromAddress specified for the email channel for the application.',
          }),
      )
      .exactOptional(),
    HtmlBody: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The body of the email, in HTML format, for recipients whose email clients render HTML content.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The subject line, or title, of the email.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the content and "From" address for an email message that\'s sent to recipients of a campaign.',
  })

export type CampaignEmailMessage = z.infer<typeof CampaignEmailMessageSchema>

export const MessageTypeSchema = z.enum(['TRANSACTIONAL', 'PROMOTIONAL'])

export type MessageType = z.infer<typeof MessageTypeSchema>

export const CampaignSmsMessageSchema = z
  .object({
    Body: z
      .intersection(StringSchema, z.any().meta({ description: 'The body of the SMS message.' }))
      .exactOptional(),
    MessageType: z
      .intersection(
        MessageTypeSchema,
        z
          .any()
          .meta({
            description:
              "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
          }),
      )
      .exactOptional(),
    OriginationNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
          }),
      )
      .exactOptional(),
    SenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The sender ID to display on recipients' devices when they receive the SMS message.",
          }),
      )
      .exactOptional(),
    EntityId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
          }),
      )
      .exactOptional(),
    TemplateId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The template ID received from the regulatory body for sending SMS in your country.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the content and settings for an SMS message that's sent to recipients of a campaign.",
  })

export type CampaignSmsMessage = z.infer<typeof CampaignSmsMessageSchema>

export const AlignmentSchema = z.enum(['LEFT', 'CENTER', 'RIGHT'])

export type Alignment = z.infer<typeof AlignmentSchema>

export const InAppMessageBodyConfigSchema = z
  .object({
    Alignment: z.intersection(
      AlignmentSchema,
      z
        .any()
        .meta({ description: 'The alignment of the text. Valid values: LEFT, CENTER, RIGHT.' }),
    ),
    Body: z.intersection(StringSchema, z.any().meta({ description: 'Message Body.' })),
    TextColor: z.intersection(StringSchema, z.any().meta({ description: 'The text color.' })),
  })
  .meta({ description: 'Text config for Message Body.' })

export type InAppMessageBodyConfig = z.infer<typeof InAppMessageBodyConfigSchema>

export const InAppMessageHeaderConfigSchema = z
  .object({
    Alignment: z.intersection(
      AlignmentSchema,
      z
        .any()
        .meta({ description: 'The alignment of the text. Valid values: LEFT, CENTER, RIGHT.' }),
    ),
    Header: z.intersection(StringSchema, z.any().meta({ description: 'Message Header.' })),
    TextColor: z.intersection(StringSchema, z.any().meta({ description: 'The text color.' })),
  })
  .meta({ description: 'Text config for Message Header.' })

export type InAppMessageHeaderConfig = z.infer<typeof InAppMessageHeaderConfigSchema>

export const ButtonActionSchema = z.enum(['LINK', 'DEEP_LINK', 'CLOSE'])

export type ButtonAction = z.infer<typeof ButtonActionSchema>

export const OverrideButtonConfigurationSchema = z
  .object({
    ButtonAction: z.intersection(
      ButtonActionSchema,
      z.any().meta({ description: 'Action triggered by the button.' }),
    ),
    Link: z
      .intersection(StringSchema, z.any().meta({ description: 'Button destination.' }))
      .exactOptional(),
  })
  .meta({ description: 'Override button configuration.' })

export type OverrideButtonConfiguration = z.infer<typeof OverrideButtonConfigurationSchema>

export const DefaultButtonConfigurationSchema = z
  .object({
    BackgroundColor: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The background color of the button.' }),
      )
      .exactOptional(),
    BorderRadius: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The border radius of the button.' }),
      )
      .exactOptional(),
    ButtonAction: z.intersection(
      ButtonActionSchema,
      z.any().meta({ description: 'Action triggered by the button.' }),
    ),
    Link: z
      .intersection(StringSchema, z.any().meta({ description: 'Button destination.' }))
      .exactOptional(),
    Text: z.intersection(StringSchema, z.any().meta({ description: 'Button text.' })),
    TextColor: z
      .intersection(StringSchema, z.any().meta({ description: 'The text color of the button.' }))
      .exactOptional(),
  })
  .meta({ description: 'Default button configuration.' })

export type DefaultButtonConfiguration = z.infer<typeof DefaultButtonConfigurationSchema>

export const InAppMessageButtonSchema = z
  .object({
    Android: z
      .intersection(
        OverrideButtonConfigurationSchema,
        z.any().meta({ description: 'Default button content.' }),
      )
      .exactOptional(),
    DefaultConfig: z
      .intersection(
        DefaultButtonConfigurationSchema,
        z.any().meta({ description: 'Default button content.' }),
      )
      .exactOptional(),
    IOS: z
      .intersection(
        OverrideButtonConfigurationSchema,
        z.any().meta({ description: 'Default button content.' }),
      )
      .exactOptional(),
    Web: z
      .intersection(
        OverrideButtonConfigurationSchema,
        z.any().meta({ description: 'Default button content.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Button Config for an in-app message.' })

export type InAppMessageButton = z.infer<typeof InAppMessageButtonSchema>

export const InAppMessageContentSchema = z
  .object({
    BackgroundColor: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The background color for the message.' }),
      )
      .exactOptional(),
    BodyConfig: z
      .intersection(
        InAppMessageBodyConfigSchema,
        z.any().meta({ description: 'The configuration for the message body.' }),
      )
      .exactOptional(),
    HeaderConfig: z
      .intersection(
        InAppMessageHeaderConfigSchema,
        z.any().meta({ description: 'The configuration for the message header.' }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The image url for the background of message.' }),
      )
      .exactOptional(),
    PrimaryBtn: z
      .intersection(
        InAppMessageButtonSchema,
        z.any().meta({ description: 'The first button inside the message.' }),
      )
      .exactOptional(),
    SecondaryBtn: z
      .intersection(
        InAppMessageButtonSchema,
        z.any().meta({ description: 'The second button inside message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for the message content.' })

export type InAppMessageContent = z.infer<typeof InAppMessageContentSchema>

export const ListOfInAppMessageContentSchema = z.array(InAppMessageContentSchema)

export type ListOfInAppMessageContent = z.infer<typeof ListOfInAppMessageContentSchema>

export const LayoutSchema = z.enum([
  'BOTTOM_BANNER',
  'TOP_BANNER',
  'OVERLAYS',
  'MOBILE_FEED',
  'MIDDLE_BANNER',
  'CAROUSEL',
])

export type Layout = z.infer<typeof LayoutSchema>

export const CampaignInAppMessageSchema = z
  .object({
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message body of the notification, the email body or the text message.',
          }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        ListOfInAppMessageContentSchema,
        z.any().meta({ description: 'In-app message content.' }),
      )
      .exactOptional(),
    CustomConfig: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'Custom config to be sent to client.' }),
      )
      .exactOptional(),
    Layout: z
      .intersection(LayoutSchema, z.any().meta({ description: 'In-app message layout.' }))
      .exactOptional(),
  })
  .meta({ description: 'In-app message configuration.' })

export type CampaignInAppMessage = z.infer<typeof CampaignInAppMessageSchema>

export const MessageConfigurationSchema = z
  .object({
    ADMMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that the campaign sends through the ADM (Amazon Device Messaging) channel. If specified, this message overrides the default message.',
          }),
      )
      .exactOptional(),
    APNSMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that the campaign sends through the APNs (Apple Push Notification service) channel. If specified, this message overrides the default message.',
          }),
      )
      .exactOptional(),
    BaiduMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that the campaign sends through the Baidu (Baidu Cloud Push) channel. If specified, this message overrides the default message.',
          }),
      )
      .exactOptional(),
    CustomMessage: z
      .intersection(
        CampaignCustomMessageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The message that the campaign sends through a custom channel, as specified by the delivery configuration (CustomDeliveryConfiguration) settings for the campaign. If specified, this message overrides the default message.</p> ',
          }),
      )
      .exactOptional(),
    DefaultMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The default message that the campaign sends through all the channels that are configured for the campaign.',
          }),
      )
      .exactOptional(),
    EmailMessage: z
      .intersection(
        CampaignEmailMessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that the campaign sends through the email channel. If specified, this message overrides the default message.',
          }),
      )
      .exactOptional(),
    GCMMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that the campaign sends through the GCM channel, which enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. If specified, this message overrides the default message.',
          }),
      )
      .exactOptional(),
    SMSMessage: z
      .intersection(
        CampaignSmsMessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that the campaign sends through the SMS channel. If specified, this message overrides the default message.',
          }),
      )
      .exactOptional(),
    InAppMessage: z
      .intersection(
        CampaignInAppMessageSchema,
        z.any().meta({ description: 'The in-app message configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the message configuration settings for a campaign.' })

export type MessageConfiguration = z.infer<typeof MessageConfigurationSchema>

export const AttributeTypeSchema = z.enum([
  'INCLUSIVE',
  'EXCLUSIVE',
  'CONTAINS',
  'BEFORE',
  'AFTER',
  'ON',
  'BETWEEN',
])

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const AttributeDimensionSchema = z
  .object({
    AttributeType: z
      .intersection(
        AttributeTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of segment dimension to use. Valid values are: <ul><li>INCLUSIVE - endpoints that have attributes matching the values are included in the segment.</li><li>EXCLUSIVE - endpoints that have attributes matching the values are excluded in the segment.</li><li>CONTAINS - endpoints that have attributes' substrings match the values are included in the segment.</li><li>BEFORE - endpoints with attributes read as ISO_INSTANT datetimes before the value are included in the segment.</li><li>AFTER - endpoints with attributes read as ISO_INSTANT datetimes after the value are included in the segment.</li><li>ON - endpoints with attributes read as ISO_INSTANT dates on the value are included in the segment. Time is ignored in this comparison.</li><li>BETWEEN - endpoints with attributes read as ISO_INSTANT datetimes between the values are included in the segment.</li>",
          }),
      )
      .exactOptional(),
    Values: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The criteria values to use for the segment dimension. Depending on the value of the AttributeType property, endpoints are included or excluded from the segment if their attribute values match the criteria values.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies attribute-based criteria for including or excluding endpoints from a segment.',
  })

export type AttributeDimension = z.infer<typeof AttributeDimensionSchema>

export const MapOfAttributeDimensionSchema = z.record(z.string(), AttributeDimensionSchema)

export type MapOfAttributeDimension = z.infer<typeof MapOfAttributeDimensionSchema>

export const DimensionTypeSchema = z.enum(['INCLUSIVE', 'EXCLUSIVE'])

export type DimensionType = z.infer<typeof DimensionTypeSchema>

export const SetDimensionSchema = z
  .object({
    DimensionType: z
      .intersection(
        DimensionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of segment dimension to use. Valid values are: INCLUSIVE, endpoints that match the criteria are included in the segment; and, EXCLUSIVE, endpoints that match the criteria are excluded from the segment.',
          }),
      )
      .exactOptional(),
    Values: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The criteria values to use for the segment dimension. Depending on the value of the DimensionType property, endpoints are included or excluded from the segment if their values match the criteria values.',
        }),
    ),
  })
  .meta({ description: 'Specifies the dimension type and values for a segment dimension.' })

export type SetDimension = z.infer<typeof SetDimensionSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const MetricDimensionSchema = z
  .object({
    ComparisonOperator: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use when comparing metric values. Valid values are: GREATER_THAN, LESS_THAN, GREATER_THAN_OR_EQUAL, LESS_THAN_OR_EQUAL, and EQUAL.',
        }),
    ),
    Value: z.intersection(DoubleSchema, z.any().meta({ description: 'The value to compare.' })),
  })
  .meta({
    description:
      'Specifies metric-based criteria for including or excluding endpoints from a segment. These criteria derive from custom metrics that you define for endpoints.',
  })

export type MetricDimension = z.infer<typeof MetricDimensionSchema>

export const MapOfMetricDimensionSchema = z.record(z.string(), MetricDimensionSchema)

export type MapOfMetricDimension = z.infer<typeof MapOfMetricDimensionSchema>

export const EventDimensionsSchema = z
  .object({
    Attributes: z
      .intersection(
        MapOfAttributeDimensionSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom attributes that your application reports to Amazon Pinpoint. You can use these attributes as selection criteria when you create an event filter.',
          }),
      )
      .exactOptional(),
    EventType: z
      .intersection(
        SetDimensionSchema,
        z
          .any()
          .meta({
            description:
              'The name of the event that causes the campaign to be sent or the journey activity to be performed. This can be a standard event that Amazon Pinpoint generates, such as _email.delivered. For campaigns, this can also be a custom event that\'s specific to your application. For information about standard events, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/event-streams.html">Streaming Amazon Pinpoint Events</a> in the <i>Amazon Pinpoint Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MapOfMetricDimensionSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom metrics that your application reports to Amazon Pinpoint. You can use these metrics as selection criteria when you create an event filter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the dimensions for an event filter that determines when a campaign is sent or a journey activity is performed.',
  })

export type EventDimensions = z.infer<typeof EventDimensionsSchema>

export const FilterTypeSchema = z.enum(['SYSTEM', 'ENDPOINT'])

export type FilterType = z.infer<typeof FilterTypeSchema>

export const CampaignEventFilterSchema = z
  .object({
    Dimensions: z.intersection(
      EventDimensionsSchema,
      z.any().meta({ description: 'The dimension settings of the event filter for the campaign.' }),
    ),
    FilterType: z.intersection(
      FilterTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of event that causes the campaign to be sent. Valid values are: SYSTEM, sends the campaign when a system event occurs; and, ENDPOINT, sends the campaign when an endpoint event (<link  linkend="apps-application-id-events">Events</link> resource) occurs.',
        }),
    ),
  })
  .meta({ description: 'Specifies the settings for events that cause a campaign to be sent.' })

export type CampaignEventFilter = z.infer<typeof CampaignEventFilterSchema>

export const FrequencySchema = z.enum([
  'ONCE',
  'HOURLY',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
  'EVENT',
  'IN_APP_EVENT',
])

export type Frequency = z.infer<typeof FrequencySchema>

export const QuietTimeSchema = z
  .object({
    End: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The specific time when quiet time ends. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
          }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The specific time when quiet time begins. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the start and end times that define a time range when messages aren't sent to endpoints.",
  })

export type QuietTime = z.infer<typeof QuietTimeSchema>

export const ScheduleSchema = z
  .object({
    EndTime: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The scheduled time, in ISO 8601 format, when the campaign ended or will end.',
          }),
      )
      .exactOptional(),
    EventFilter: z
      .intersection(
        CampaignEventFilterSchema,
        z
          .any()
          .meta({
            description:
              'The type of event that causes the campaign to be sent, if the value of the Frequency property is EVENT.',
          }),
      )
      .exactOptional(),
    Frequency: z
      .intersection(
        FrequencySchema,
        z
          .any()
          .meta({
            description:
              'Specifies how often the campaign is sent or whether the campaign is sent in response to a specific event.',
          }),
      )
      .exactOptional(),
    IsLocalTime: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the start and end times for the campaign schedule use each recipient's local time. To base the schedule on each recipient's local time, set this value to true.",
          }),
      )
      .exactOptional(),
    QuietTime: z
      .intersection(
        QuietTimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default quiet time for the campaign. Quiet time is a specific time range when a campaign doesn't send messages to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the campaign.</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the campaign.</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from the campaign, even if quiet time is enabled.</p>",
          }),
      )
      .exactOptional(),
    StartTime: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The scheduled time when the campaign began or will begin. Valid values are: IMMEDIATE, to start the campaign immediately; or, a specific time in ISO 8601 format.',
        }),
    ),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting UTC offset for the campaign schedule, if the value of the IsLocalTime property is true. Valid values are: UTC, UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05,\n                  UTC+05:30, UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+13, UTC-02, UTC-03, UTC-04, UTC-05, UTC-06,\n                  UTC-07, UTC-08, UTC-09, UTC-10, and UTC-11.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the schedule settings for a campaign.' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const CampaignStatusSchema = z.enum([
  'SCHEDULED',
  'EXECUTING',
  'PENDING_NEXT_RUN',
  'COMPLETED',
  'PAUSED',
  'DELETED',
  'INVALID',
])

export type CampaignStatus = z.infer<typeof CampaignStatusSchema>

export const CampaignStateSchema = z
  .object({
    CampaignStatus: z
      .intersection(
        CampaignStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the campaign, or the current status of a treatment that belongs to an A/B test campaign.</p> <p>If a campaign uses A/B testing, the campaign has a status of COMPLETED only if all campaign treatments have a status of COMPLETED. If you delete the segment that's associated with a campaign, the campaign fails and has a status of DELETED.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the status of a campaign.' })

export type CampaignState = z.infer<typeof CampaignStateSchema>

export const TemplateSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the message template to use for the message. If specified, this value must match the name of an existing message template.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the name and version of the message template to use for the message.',
  })

export type Template = z.infer<typeof TemplateSchema>

export const TemplateConfigurationSchema = z
  .object({
    EmailTemplate: z
      .intersection(
        TemplateSchema,
        z.any().meta({ description: 'The email template to use for the message.' }),
      )
      .exactOptional(),
    PushTemplate: z
      .intersection(
        TemplateSchema,
        z.any().meta({ description: 'The push notification template to use for the message.' }),
      )
      .exactOptional(),
    SMSTemplate: z
      .intersection(
        TemplateSchema,
        z.any().meta({ description: 'The SMS template to use for the message.' }),
      )
      .exactOptional(),
    VoiceTemplate: z
      .intersection(
        TemplateSchema,
        z
          .any()
          .meta({
            description:
              "The voice template to use for the message. This object isn't supported for campaigns.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the message template to use for the message, for each type of channel.',
  })

export type TemplateConfiguration = z.infer<typeof TemplateConfigurationSchema>

export const TreatmentResourceSchema = z
  .object({
    CustomDeliveryConfiguration: z
      .intersection(
        CustomDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the treatment.' }),
    ),
    MessageConfiguration: z
      .intersection(
        MessageConfigurationSchema,
        z.any().meta({ description: 'The message configuration settings for the treatment.' }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        ScheduleSchema,
        z.any().meta({ description: 'The schedule settings for the treatment.' }),
      )
      .exactOptional(),
    SizePercent: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The allocated percentage of users (segment members) that the treatment is sent to.',
        }),
    ),
    State: z
      .intersection(
        CampaignStateSchema,
        z.any().meta({ description: 'The current status of the treatment.' }),
      )
      .exactOptional(),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z.any().meta({ description: 'The message template to use for the treatment.' }),
      )
      .exactOptional(),
    TreatmentDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the treatment.' }),
      )
      .exactOptional(),
    TreatmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom name of the treatment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  })

export type TreatmentResource = z.infer<typeof TreatmentResourceSchema>

export const ListOfTreatmentResourceSchema = z.array(TreatmentResourceSchema)

export type ListOfTreatmentResource = z.infer<typeof ListOfTreatmentResourceSchema>

export const ModeSchema = z.enum(['DELIVERY', 'FILTER'])

export type Mode = z.infer<typeof ModeSchema>

export const CampaignHookSchema = z
  .object({
    LambdaFunctionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to customize a segment for a campaign.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        ModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The mode that Amazon Pinpoint uses to invoke the AWS Lambda function. Possible values are:</p> <ul><li><p>FILTER - Invoke the function to customize the segment that's used by a campaign.</p></li> <li><p>DELIVERY - (Deprecated) Previously, invoked the function to send a campaign through a custom channel. This functionality is not supported anymore. To send a campaign through a custom channel, use the CustomDeliveryConfiguration and CampaignCustomMessage objects of the campaign.</p></li></ul>",
          }),
      )
      .exactOptional(),
    WebUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' <p>The web URL that Amazon Pinpoint calls to invoke the AWS Lambda function over HTTPS.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies settings for invoking an AWS Lambda function that customizes a segment for a campaign.',
  })

export type CampaignHook = z.infer<typeof CampaignHookSchema>

export const CampaignLimitsSchema = z
  .object({
    Daily: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of messages that a campaign can send to a single endpoint during a 24-hour period. For an application, this value specifies the default limit for the number of messages that campaigns and journeys can send to a single endpoint during a 24-hour period. The maximum value is 100.',
          }),
      )
      .exactOptional(),
    MaximumDuration: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time, in seconds, that a campaign can attempt to deliver a message after the scheduled start time for the campaign. The minimum value is 60 seconds.',
          }),
      )
      .exactOptional(),
    MessagesPerSecond: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of messages that a campaign can send each second. For an application, this value specifies the default limit for the number of messages that campaigns can send each second. The minimum value is 50. The maximum value is 20,000.',
          }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of messages that a campaign can send to a single endpoint during the course of the campaign. If a campaign recurs, this setting applies to all runs of the campaign. The maximum value is 100.',
          }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum total number of messages that the campaign can send per user session.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a campaign, specifies limits on the messages that the campaign can send. For an application, specifies the default limits for messages that campaigns in the application can send.',
  })

export type CampaignLimits = z.infer<typeof CampaignLimitsSchema>

export const CampaignResponseSchema = z
  .object({
    AdditionalTreatments: z
      .intersection(
        ListOfTreatmentResourceSchema,
        z
          .any()
          .meta({
            description:
              'An array of responses, one for each treatment that you defined for the campaign, in addition to the default treatment.',
          }),
      )
      .exactOptional(),
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the campaign applies to.',
        }),
    ),
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
    ),
    CreationDate: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The date, in ISO 8601 format, when the campaign was created.' }),
    ),
    CustomDeliveryConfiguration: z
      .intersection(
        CustomDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The delivery configuration settings for sending the campaign through a custom channel.',
          }),
      )
      .exactOptional(),
    DefaultState: z
      .intersection(
        CampaignStateSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the campaign's default treatment. This value exists only for campaigns that have more than one treatment.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the campaign.' }),
      )
      .exactOptional(),
    HoldoutPercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
          }),
      )
      .exactOptional(),
    Hook: z
      .intersection(
        CampaignHookSchema,
        z
          .any()
          .meta({
            description:
              "The settings for the AWS Lambda function to use as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the campaign.' }),
    ),
    IsPaused: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the campaign is paused. A paused campaign doesn't run unless you resume it by changing this value to false.",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the campaign was last modified.',
        }),
    ),
    Limits: z
      .intersection(
        CampaignLimitsSchema,
        z.any().meta({ description: 'The messaging limits for the campaign.' }),
      )
      .exactOptional(),
    MessageConfiguration: z
      .intersection(
        MessageConfigurationSchema,
        z.any().meta({ description: 'The message configuration settings for the campaign.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the campaign.' }))
      .exactOptional(),
    Schedule: z
      .intersection(
        ScheduleSchema,
        z.any().meta({ description: 'The schedule settings for the campaign.' }),
      )
      .exactOptional(),
    SegmentId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The unique identifier for the segment that's associated with the campaign.",
        }),
    ),
    SegmentVersion: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: "The version number of the segment that's associated with the campaign.",
        }),
    ),
    State: z
      .intersection(
        CampaignStateSchema,
        z.any().meta({ description: 'The current status of the campaign.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the campaign. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z.any().meta({ description: 'The message template that’s used for the campaign.' }),
      )
      .exactOptional(),
    TreatmentDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The custom description of the default treatment for the campaign.',
          }),
      )
      .exactOptional(),
    TreatmentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The version number of the campaign.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status, configuration, and other settings for a campaign.',
  })

export type CampaignResponse = z.infer<typeof CampaignResponseSchema>

export const CreateCampaignResponseSchema = z.object({ CampaignResponse: CampaignResponseSchema })

export type CreateCampaignResponse = z.infer<typeof CreateCampaignResponseSchema>

export const WriteTreatmentResourceSchema = z
  .object({
    CustomDeliveryConfiguration: z
      .intersection(
        CustomDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
          }),
      )
      .exactOptional(),
    MessageConfiguration: z
      .intersection(
        MessageConfigurationSchema,
        z.any().meta({ description: 'The message configuration settings for the treatment.' }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        ScheduleSchema,
        z.any().meta({ description: 'The schedule settings for the treatment.' }),
      )
      .exactOptional(),
    SizePercent: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The allocated percentage of users (segment members) to send the treatment to.',
        }),
    ),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z.any().meta({ description: 'The message template to use for the treatment.' }),
      )
      .exactOptional(),
    TreatmentDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A custom description of the treatment.' }),
      )
      .exactOptional(),
    TreatmentName: z
      .intersection(StringSchema, z.any().meta({ description: 'A custom name for the treatment.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  })

export type WriteTreatmentResource = z.infer<typeof WriteTreatmentResourceSchema>

export const ListOfWriteTreatmentResourceSchema = z.array(WriteTreatmentResourceSchema)

export type ListOfWriteTreatmentResource = z.infer<typeof ListOfWriteTreatmentResourceSchema>

export const CreateTemplateMessageBodySchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the message template that was created.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message that's returned from the API for the request to create the message template.",
          }),
      )
      .exactOptional(),
    RequestID: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the request to create the message template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a request to create a message template.' })

export type CreateTemplateMessageBody = z.infer<typeof CreateTemplateMessageBodySchema>

export const CreateEmailTemplateResponseSchema = z.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateEmailTemplateResponse = z.infer<typeof CreateEmailTemplateResponseSchema>

export const ExportJobResourceSchema = z
  .object({
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location where the endpoint definitions were exported to.',
        }),
    ),
    S3UrlPrefix: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where the endpoint definitions were exported to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
        }),
    ),
    SegmentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier for the segment that the endpoint definitions were exported from. If this value isn't present, Amazon Pinpoint exported definitions for all the endpoints that are associated with the application.",
          }),
      )
      .exactOptional(),
    SegmentVersion: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The version of the segment that the endpoint definitions were exported from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the resource settings for a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  })

export type ExportJobResource = z.infer<typeof ExportJobResourceSchema>

export const JobStatusSchema = z.enum([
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

export type JobStatus = z.infer<typeof JobStatusSchema>

export const ExportJobResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The unique identifier for the application that's associated with the export job.",
        }),
    ),
    CompletedPieces: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of pieces that were processed successfully (completed) by the export job, as of the time of the request.',
          }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date, in ISO 8601 format, when the export job was completed.',
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The date, in ISO 8601 format, when the export job was created.' }),
    ),
    Definition: z.intersection(
      ExportJobResourceSchema,
      z.any().meta({ description: 'The resource settings that apply to the export job.' }),
    ),
    FailedPieces: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The number of pieces that weren't processed successfully (failed) by the export job, as of the time of the request.",
          }),
      )
      .exactOptional(),
    Failures: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the export job, if any.",
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the export job.' }),
    ),
    JobStatus: z.intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the export job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
        }),
    ),
    TotalFailures: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The total number of endpoint definitions that weren't processed successfully (failed) by the export job, typically because an error, such as a syntax error, occurred.",
          }),
      )
      .exactOptional(),
    TotalPieces: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of pieces that must be processed to complete the export job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the export job.',
          }),
      )
      .exactOptional(),
    TotalProcessed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of endpoint definitions that were processed by the export job.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The job type. This value is EXPORT for export jobs.' }),
    ),
  })
  .meta({
    description:
      'Provides information about the status and settings of a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  })

export type ExportJobResponse = z.infer<typeof ExportJobResponseSchema>

export const CreateExportJobResponseSchema = z.object({
  ExportJobResponse: ExportJobResponseSchema,
})

export type CreateExportJobResponse = z.infer<typeof CreateExportJobResponseSchema>

export const FormatSchema = z.enum(['CSV', 'JSON'])

export type Format = z.infer<typeof FormatSchema>

export const ImportJobResourceSchema = z
  .object({
    DefineSegment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the import job creates a segment that contains the endpoints, when the endpoint definitions are imported.',
          }),
      )
      .exactOptional(),
    ExternalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          }),
      )
      .exactOptional(),
    Format: z.intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.</p> <p>If the files are stored in an Amazon S3 location and that location contains multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.</p>',
        }),
    ),
    RegisterEndpoints: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the import job registers the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
        }),
    ),
    S3Url: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
        }),
    ),
    SegmentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the segment that the import job updates or adds endpoint definitions to, if the import job updates an existing segment.',
          }),
      )
      .exactOptional(),
    SegmentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the resource settings for a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  })

export type ImportJobResource = z.infer<typeof ImportJobResourceSchema>

export const ImportJobResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The unique identifier for the application that's associated with the import job.",
        }),
    ),
    CompletedPieces: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of pieces that were processed successfully (completed) by the import job, as of the time of the request.',
          }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date, in ISO 8601 format, when the import job was completed.',
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The date, in ISO 8601 format, when the import job was created.' }),
    ),
    Definition: z.intersection(
      ImportJobResourceSchema,
      z.any().meta({ description: 'The resource settings that apply to the import job.' }),
    ),
    FailedPieces: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The number of pieces that weren't processed successfully (failed) by the import job, as of the time of the request.",
          }),
      )
      .exactOptional(),
    Failures: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the import job, if any.",
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the import job.' }),
    ),
    JobStatus: z.intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the import job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
        }),
    ),
    TotalFailures: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The total number of endpoint definitions that weren't processed successfully (failed) by the import job, typically because an error, such as a syntax error, occurred.",
          }),
      )
      .exactOptional(),
    TotalPieces: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of pieces that must be processed to complete the import job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the import job.',
          }),
      )
      .exactOptional(),
    TotalProcessed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of endpoint definitions that were processed by the import job.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The job type. This value is IMPORT for import jobs.' }),
    ),
  })
  .meta({
    description:
      'Provides information about the status and settings of a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  })

export type ImportJobResponse = z.infer<typeof ImportJobResponseSchema>

export const CreateImportJobResponseSchema = z.object({
  ImportJobResponse: ImportJobResponseSchema,
})

export type CreateImportJobResponse = z.infer<typeof CreateImportJobResponseSchema>

export const TemplateCreateMessageBodySchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the message template that was created.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message that's returned from the API for the request to create the message template.",
          }),
      )
      .exactOptional(),
    RequestID: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the request to create the message template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a request to create a message template.' })

export type TemplateCreateMessageBody = z.infer<typeof TemplateCreateMessageBodySchema>

export const CreateInAppTemplateResponseSchema = z.object({
  TemplateCreateMessageBody: TemplateCreateMessageBodySchema,
})

export type CreateInAppTemplateResponse = z.infer<typeof CreateInAppTemplateResponseSchema>

export const JourneyCustomMessageSchema = z
  .object({
    Data: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message content that's passed to an AWS Lambda function or to a web hook.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the message content for a custom channel message that's sent to participants in a journey.",
  })

export type JourneyCustomMessage = z.infer<typeof JourneyCustomMessageSchema>

export const CustomMessageActivitySchema = z
  .object({
    DeliveryUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul>',
          }),
      )
      .exactOptional(),
    EndpointTypes: z
      .intersection(
        ListOfEndpointTypesElementSchema,
        z
          .any()
          .meta({
            description:
              'The types of endpoints to send the custom message to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
          }),
      )
      .exactOptional(),
    MessageConfig: z
      .intersection(
        JourneyCustomMessageSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the message data included in a custom channel message that's sent to participants in a journey.",
          }),
      )
      .exactOptional(),
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after Amazon Pinpoint calls the AWS Lambda function or web hook.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the custom message template to use for the message. If specified, this value must match the name of an existing message template.',
          }),
      )
      .exactOptional(),
    TemplateVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
  })

export type CustomMessageActivity = z.infer<typeof CustomMessageActivitySchema>

export const EventConditionSchema = z
  .object({
    Dimensions: z
      .intersection(
        EventDimensionsSchema,
        z
          .any()
          .meta({ description: 'The dimensions for the event filter to use for the activity.' }),
      )
      .exactOptional(),
    MessageActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message identifier (message_id) for the message to use when determining whether message events meet the condition.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the conditions to evaluate for an event that applies to an activity in a journey.',
  })

export type EventCondition = z.infer<typeof EventConditionSchema>

export const SegmentConditionSchema = z
  .object({
    SegmentId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the segment to associate with the activity.',
        }),
    ),
  })
  .meta({ description: 'Specifies a segment to associate with an activity in a journey.' })

export type SegmentCondition = z.infer<typeof SegmentConditionSchema>

export const DurationSchema = z.enum(['HR_24', 'DAY_7', 'DAY_14', 'DAY_30'])

export type Duration = z.infer<typeof DurationSchema>

export const RecencyTypeSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type RecencyType = z.infer<typeof RecencyTypeSchema>

export const RecencyDimensionSchema = z
  .object({
    Duration: z.intersection(
      DurationSchema,
      z
        .any()
        .meta({
          description:
            'The duration to use when determining whether an endpoint is active or inactive.',
        }),
    ),
    RecencyType: z.intersection(
      RecencyTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of recency dimension to use for the segment. Valid values are: ACTIVE, endpoints that were active within the specified duration are included in the segment; and, INACTIVE, endpoints that weren't active within the specified duration are included in the segment.",
        }),
    ),
  })
  .meta({
    description:
      'Specifies criteria for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  })

export type RecencyDimension = z.infer<typeof RecencyDimensionSchema>

export const SegmentBehaviorsSchema = z
  .object({
    Recency: z
      .intersection(
        RecencyDimensionSchema,
        z
          .any()
          .meta({
            description:
              'The dimension settings that are based on how recently an endpoint was active.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies dimension settings for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  })

export type SegmentBehaviors = z.infer<typeof SegmentBehaviorsSchema>

export const SegmentDemographicsSchema = z
  .object({
    AppVersion: z
      .intersection(
        SetDimensionSchema,
        z.any().meta({ description: 'The app version criteria for the segment.' }),
      )
      .exactOptional(),
    Channel: z
      .intersection(
        SetDimensionSchema,
        z.any().meta({ description: 'The channel criteria for the segment.' }),
      )
      .exactOptional(),
    DeviceType: z
      .intersection(
        SetDimensionSchema,
        z.any().meta({ description: 'The device type criteria for the segment.' }),
      )
      .exactOptional(),
    Make: z
      .intersection(
        SetDimensionSchema,
        z.any().meta({ description: 'The device make criteria for the segment.' }),
      )
      .exactOptional(),
    Model: z
      .intersection(
        SetDimensionSchema,
        z.any().meta({ description: 'The device model criteria for the segment.' }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        SetDimensionSchema,
        z.any().meta({ description: 'The device platform criteria for the segment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies demographic-based dimension settings for including or excluding endpoints from a segment. These settings derive from characteristics of endpoint devices, such as platform, make, and model.',
  })

export type SegmentDemographics = z.infer<typeof SegmentDemographicsSchema>

export const GPSCoordinatesSchema = z
  .object({
    Latitude: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The latitude coordinate of the location.' }),
    ),
    Longitude: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The longitude coordinate of the location.' }),
    ),
  })
  .meta({ description: 'Specifies the GPS coordinates of a location.' })

export type GPSCoordinates = z.infer<typeof GPSCoordinatesSchema>

export const GPSPointDimensionSchema = z
  .object({
    Coordinates: z.intersection(
      GPSCoordinatesSchema,
      z.any().meta({ description: 'The GPS coordinates to measure distance from.' }),
    ),
    RangeInKilometers: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The range, in kilometers, from the GPS coordinates.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies GPS-based criteria for including or excluding endpoints from a segment.',
  })

export type GPSPointDimension = z.infer<typeof GPSPointDimensionSchema>

export const SegmentLocationSchema = z
  .object({
    Country: z
      .intersection(
        SetDimensionSchema,
        z
          .any()
          .meta({
            description:
              'The country or region code, in ISO 3166-1 alpha-2 format, for the segment.',
          }),
      )
      .exactOptional(),
    GPSPoint: z
      .intersection(
        GPSPointDimensionSchema,
        z.any().meta({ description: 'The GPS location and range for the segment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies geographical dimension settings for a segment.' })

export type SegmentLocation = z.infer<typeof SegmentLocationSchema>

export const SegmentDimensionsSchema = z
  .object({
    Attributes: z
      .intersection(
        MapOfAttributeDimensionSchema,
        z
          .any()
          .meta({
            description: 'One or more custom attributes to use as criteria for the segment.',
          }),
      )
      .exactOptional(),
    Behavior: z
      .intersection(
        SegmentBehaviorsSchema,
        z
          .any()
          .meta({
            description:
              'The behavior-based criteria, such as how recently users have used your app, for the segment.',
          }),
      )
      .exactOptional(),
    Demographic: z
      .intersection(
        SegmentDemographicsSchema,
        z
          .any()
          .meta({
            description:
              'The demographic-based criteria, such as device platform, for the segment.',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        SegmentLocationSchema,
        z
          .any()
          .meta({
            description:
              'The location-based criteria, such as region or GPS coordinates, for the segment.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MapOfMetricDimensionSchema,
        z
          .any()
          .meta({ description: 'One or more custom metrics to use as criteria for the segment.' }),
      )
      .exactOptional(),
    UserAttributes: z
      .intersection(
        MapOfAttributeDimensionSchema,
        z
          .any()
          .meta({
            description: 'One or more custom user attributes to use as criteria for the segment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the dimension settings for a segment.' })

export type SegmentDimensions = z.infer<typeof SegmentDimensionsSchema>

export const SimpleConditionSchema = z
  .object({
    EventCondition: z
      .intersection(
        EventConditionSchema,
        z
          .any()
          .meta({
            description:
              "The dimension settings for the event that's associated with the activity.",
          }),
      )
      .exactOptional(),
    SegmentCondition: z
      .intersection(
        SegmentConditionSchema,
        z.any().meta({ description: "The segment that's associated with the activity." }),
      )
      .exactOptional(),
    SegmentDimensions: z
      .intersection(
        SegmentDimensionsSchema,
        z
          .any()
          .meta({
            description:
              "The dimension settings for the segment that's associated with the activity.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a condition to evaluate for an activity in a journey.' })

export type SimpleCondition = z.infer<typeof SimpleConditionSchema>

export const ListOfSimpleConditionSchema = z.array(SimpleConditionSchema)

export type ListOfSimpleCondition = z.infer<typeof ListOfSimpleConditionSchema>

export const OperatorSchema = z.enum(['ALL', 'ANY'])

export type Operator = z.infer<typeof OperatorSchema>

export const ConditionSchema = z
  .object({
    Conditions: z
      .intersection(
        ListOfSimpleConditionSchema,
        z.any().meta({ description: 'The conditions to evaluate for the activity.' }),
      )
      .exactOptional(),
    Operator: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to handle multiple conditions for the activity. For example, if you specify two conditions for an activity, whether both or only one of the conditions must be met for the activity to be performed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the conditions to evaluate for an activity in a journey, and how to evaluate those conditions.',
  })

export type Condition = z.infer<typeof ConditionSchema>

export const WaitTimeSchema = z
  .object({
    WaitFor: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The amount of time to wait, as a duration in ISO 8601 format, before determining whether the activity's conditions have been met or moving participants to the next activity in the journey.",
          }),
      )
      .exactOptional(),
    WaitUntil: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The date and time, in ISO 8601 format, when Amazon Pinpoint determines whether the activity's conditions have been met or the activity moves participants to the next activity in the journey.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies a duration or a date and time that indicates when Amazon Pinpoint determines whether an activity's conditions have been met or an activity moves participants to the next activity in a journey.",
  })

export type WaitTime = z.infer<typeof WaitTimeSchema>

export const ConditionalSplitActivitySchema = z
  .object({
    Condition: z
      .intersection(
        ConditionSchema,
        z
          .any()
          .meta({
            description:
              'The conditions that define the paths for the activity, and the relationship between the conditions.',
          }),
      )
      .exactOptional(),
    EvaluationWaitTime: z
      .intersection(
        WaitTimeSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to wait before determining whether the conditions are met, or the date and time when Amazon Pinpoint determines whether the conditions are met.',
          }),
      )
      .exactOptional(),
    FalseActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the activity to perform if the conditions aren't met.",
          }),
      )
      .exactOptional(),
    TrueActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the activity to perform if the conditions are met.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies the settings for a yes/no split activity in a journey. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.</p> <note><p>To create yes/no split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  })

export type ConditionalSplitActivity = z.infer<typeof ConditionalSplitActivitySchema>

export const JourneyEmailMessageSchema = z
  .object({
    FromAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The verified email address to send the email message from. The default address is the FromAddress specified for the email channel for the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the "From" address for an email message that\'s sent to participants in a journey.',
  })

export type JourneyEmailMessage = z.infer<typeof JourneyEmailMessageSchema>

export const EmailMessageActivitySchema = z
  .object({
    MessageConfig: z
      .intersection(
        JourneyEmailMessageSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the sender address for an email message that's sent to participants in the journey.",
          }),
      )
      .exactOptional(),
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after the message is sent.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the email message template to use for the message. If specified, this value must match the name of an existing message template.',
          }),
      )
      .exactOptional(),
    TemplateVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique identifier for the version of the email template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for an email activity in a journey. This type of activity sends an email message to participants.',
  })

export type EmailMessageActivity = z.infer<typeof EmailMessageActivitySchema>

export const HoldoutActivitySchema = z
  .object({
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after performing the holdout activity.',
          }),
      )
      .exactOptional(),
    Percentage: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "<p>The percentage of participants who shouldn't continue the journey.</p> <p>To determine which participants are held out, Amazon Pinpoint applies a probability-based algorithm to the percentage that you specify. Therefore, the actual percentage of participants who are held out may not be equal to the percentage that you specify.</p>",
        }),
    ),
  })
  .meta({
    description:
      'Specifies the settings for a holdout activity in a journey. This type of activity stops a journey for a specified percentage of participants.',
  })

export type HoldoutActivity = z.infer<typeof HoldoutActivitySchema>

export const MultiConditionalBranchSchema = z
  .object({
    Condition: z
      .intersection(
        SimpleConditionSchema,
        z.any().meta({ description: 'The condition to evaluate for the activity path.' }),
      )
      .exactOptional(),
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after completing the activity for the path.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a condition to evaluate for an activity path in a journey.' })

export type MultiConditionalBranch = z.infer<typeof MultiConditionalBranchSchema>

export const ListOfMultiConditionalBranchSchema = z.array(MultiConditionalBranchSchema)

export type ListOfMultiConditionalBranch = z.infer<typeof ListOfMultiConditionalBranchSchema>

export const MultiConditionalSplitActivitySchema = z
  .object({
    Branches: z
      .intersection(
        ListOfMultiConditionalBranchSchema,
        z
          .any()
          .meta({
            description:
              'The paths for the activity, including the conditions for entering each path and the activity to perform for each path.',
          }),
      )
      .exactOptional(),
    DefaultActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the activity to perform for participants who don't meet any of the conditions specified for other paths in the activity.",
          }),
      )
      .exactOptional(),
    EvaluationWaitTime: z
      .intersection(
        WaitTimeSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to wait or the date and time when Amazon Pinpoint determines whether the conditions are met.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies the settings for a multivariate split activity in a journey. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.</p> <note><p>To create multivariate split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  })

export type MultiConditionalSplitActivity = z.infer<typeof MultiConditionalSplitActivitySchema>

export const JourneyPushMessageSchema = z
  .object({
    TimeToLive: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of seconds that the push notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the message configuration for a push notification that's sent to participants in a journey.",
  })

export type JourneyPushMessage = z.infer<typeof JourneyPushMessageSchema>

export const PushMessageActivitySchema = z
  .object({
    MessageConfig: z
      .intersection(
        JourneyPushMessageSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time to live (TTL) value for push notifications that are sent to participants in a journey.',
          }),
      )
      .exactOptional(),
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after the message is sent.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the push notification template to use for the message. If specified, this value must match the name of an existing message template.',
          }),
      )
      .exactOptional(),
    TemplateVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique identifier for the version of the push notification template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for a push notification activity in a journey. This type of activity sends a push notification to participants.',
  })

export type PushMessageActivity = z.infer<typeof PushMessageActivitySchema>

export const RandomSplitEntrySchema = z
  .object({
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after completing the activity for the path.',
          }),
      )
      .exactOptional(),
    Percentage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The percentage of participants to send down the activity path.</p> <p>To determine which participants are sent down each path, Amazon Pinpoint applies a probability-based algorithm to the percentages that you specify for the paths. Therefore, the actual percentage of participants who are sent down a path may not be equal to the percentage that you specify.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the settings for a path in a random split activity in a journey.',
  })

export type RandomSplitEntry = z.infer<typeof RandomSplitEntrySchema>

export const ListOfRandomSplitEntrySchema = z.array(RandomSplitEntrySchema)

export type ListOfRandomSplitEntry = z.infer<typeof ListOfRandomSplitEntrySchema>

export const RandomSplitActivitySchema = z
  .object({
    Branches: z
      .intersection(
        ListOfRandomSplitEntrySchema,
        z
          .any()
          .meta({
            description:
              'The paths for the activity, including the percentage of participants to enter each path and the activity to perform for each path.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for a random split activity in a journey. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
  })

export type RandomSplitActivity = z.infer<typeof RandomSplitActivitySchema>

export const JourneySMSMessageSchema = z
  .object({
    MessageType: z
      .intersection(
        MessageTypeSchema,
        z
          .any()
          .meta({
            description:
              "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
          }),
      )
      .exactOptional(),
    OriginationNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
          }),
      )
      .exactOptional(),
    SenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The sender ID to display as the sender of the message on a recipient\'s device. Support for sender IDs varies by country or region. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-sms-countries.html">Supported Countries and Regions</a> in the Amazon Pinpoint User Guide.',
          }),
      )
      .exactOptional(),
    EntityId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
          }),
      )
      .exactOptional(),
    TemplateId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The template ID received from the regulatory body for sending SMS in your country.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
  })

export type JourneySMSMessage = z.infer<typeof JourneySMSMessageSchema>

export const SMSMessageActivitySchema = z
  .object({
    MessageConfig: z
      .intersection(
        JourneySMSMessageSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
          }),
      )
      .exactOptional(),
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after the message is sent.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the SMS message template to use for the message. If specified, this value must match the name of an existing message template.',
          }),
      )
      .exactOptional(),
    TemplateVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique identifier for the version of the SMS template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for an SMS activity in a journey. This type of activity sends a text message to participants.',
  })

export type SMSMessageActivity = z.infer<typeof SMSMessageActivitySchema>

export const WaitActivitySchema = z
  .object({
    NextActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the next activity to perform, after performing the wait activity.',
          }),
      )
      .exactOptional(),
    WaitTime: z
      .intersection(
        WaitTimeSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to wait or the date and time when the activity moves participants to the next activity in the journey.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for a wait activity in a journey. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
  })

export type WaitActivity = z.infer<typeof WaitActivitySchema>

export const ContactCenterActivitySchema = z.object({
  NextActivity: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the next activity to perform after the this activity.',
        }),
    )
    .exactOptional(),
})

export type ContactCenterActivity = z.infer<typeof ContactCenterActivitySchema>

export const ActivitySchema = z
  .object({
    CUSTOM: z
      .intersection(
        CustomMessageActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
          }),
      )
      .exactOptional(),
    ConditionalSplit: z
      .intersection(
        ConditionalSplitActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a yes/no split activity. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the activity.' }),
      )
      .exactOptional(),
    EMAIL: z
      .intersection(
        EmailMessageActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for an email activity. This type of activity sends an email message to participants.',
          }),
      )
      .exactOptional(),
    Holdout: z
      .intersection(
        HoldoutActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a holdout activity. This type of activity stops a journey for a specified percentage of participants.',
          }),
      )
      .exactOptional(),
    MultiCondition: z
      .intersection(
        MultiConditionalSplitActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a multivariate split activity. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.',
          }),
      )
      .exactOptional(),
    PUSH: z
      .intersection(
        PushMessageActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a push notification activity. This type of activity sends a push notification to participants.',
          }),
      )
      .exactOptional(),
    RandomSplit: z
      .intersection(
        RandomSplitActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a random split activity. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
          }),
      )
      .exactOptional(),
    SMS: z
      .intersection(
        SMSMessageActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for an SMS activity. This type of activity sends a text message to participants.',
          }),
      )
      .exactOptional(),
    Wait: z
      .intersection(
        WaitActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a wait activity. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
          }),
      )
      .exactOptional(),
    ContactCenter: z
      .intersection(
        ContactCenterActivitySchema,
        z
          .any()
          .meta({
            description:
              'The settings for a connect activity. This type of activity initiates a contact center call to participants.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the configuration and other settings for an activity in a journey.',
  })

export type Activity = z.infer<typeof ActivitySchema>

export const MapOfActivitySchema = z.record(z.string(), ActivitySchema)

export type MapOfActivity = z.infer<typeof MapOfActivitySchema>

export const JourneyLimitsSchema = z
  .object({
    DailyCap: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of messages that the journey can send to a single participant during a 24-hour period. The maximum value is 100.',
          }),
      )
      .exactOptional(),
    EndpointReentryCap: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of times that a participant can enter the journey. The maximum value is 100. To allow participants to enter the journey an unlimited number of times, set this value to 0.',
          }),
      )
      .exactOptional(),
    MessagesPerSecond: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of messages that the journey can send each second.',
          }),
      )
      .exactOptional(),
    EndpointReentryInterval: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Minimum time that must pass before an endpoint can re-enter a given journey. The duration should use an ISO 8601 format, such as PT1H. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies limits on the messages that a journey can send and the number of times participants can enter a journey.',
  })

export type JourneyLimits = z.infer<typeof JourneyLimitsSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const JourneyScheduleSchema = z
  .object({
    EndTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The scheduled time, in ISO 8601 format, when the journey ended or will end.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The scheduled time, in ISO 8601 format, when the journey began or will begin.',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The starting UTC offset for the journey schedule, if the value of the journey's LocalTime property is true. Valid values are: UTC,\n                  UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05, UTC+05:30,\n                  UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+08:45, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+12:45, UTC+13, UTC+13:45, UTC-02,\n                  UTC-02:30, UTC-03, UTC-03:30, UTC-04, UTC-05, UTC-06, UTC-07, UTC-08, UTC-09,\n                  UTC-09:30, UTC-10, and UTC-11.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the schedule settings for a journey.' })

export type JourneySchedule = z.infer<typeof JourneyScheduleSchema>

export const EventFilterSchema = z
  .object({
    Dimensions: z.intersection(
      EventDimensionsSchema,
      z
        .any()
        .meta({
          description:
            'The dimensions for the event filter to use for the campaign or the journey activity.',
        }),
    ),
    FilterType: z.intersection(
      FilterTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of event that causes the campaign to be sent or the journey activity to be performed. Valid values are: SYSTEM, sends the campaign or performs the activity when a system event occurs; and, ENDPOINT, sends the campaign or performs the activity when an endpoint event (<link  linkend="apps-application-id-events">Events resource</link>) occurs.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the settings for an event that causes a campaign to be sent or a journey activity to be performed.',
  })

export type EventFilter = z.infer<typeof EventFilterSchema>

export const EventStartConditionSchema = z
  .object({
    EventFilter: EventFilterSchema.exactOptional(),
    SegmentId: StringSchema.exactOptional(),
  })
  .meta({
    description: 'Specifies the settings for an event that causes a journey activity to start.',
  })

export type EventStartCondition = z.infer<typeof EventStartConditionSchema>

export const StartConditionSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the condition.' }),
      )
      .exactOptional(),
    EventStartCondition: EventStartConditionSchema.exactOptional(),
    SegmentStartCondition: z
      .intersection(
        SegmentConditionSchema,
        z
          .any()
          .meta({
            description:
              "The segment that's associated with the first activity in the journey. This segment determines which users are participants in the journey.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the conditions for the first activity in a journey. This activity and its conditions determine which users are participants in a journey.',
  })

export type StartCondition = z.infer<typeof StartConditionSchema>

export const StateSchema = z.enum(['DRAFT', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'CLOSED', 'PAUSED'])

export type State = z.infer<typeof StateSchema>

export const JourneyChannelSettingsSchema = z
  .object({
    ConnectCampaignArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the Connect Campaign.' }),
      )
      .exactOptional(),
    ConnectCampaignExecutionRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'IAM role ARN to be assumed when invoking Connect campaign execution APIs for dialing.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The channel-specific configurations for the journey.' })

export type JourneyChannelSettings = z.infer<typeof JourneyChannelSettingsSchema>

export const OpenHoursRuleSchema = z
  .object({
    StartTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Local start time in ISO 8601 format.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Local start time in ISO 8601 format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of OpenHours Rules.' })

export type OpenHoursRule = z.infer<typeof OpenHoursRuleSchema>

export const ListOfOpenHoursRulesSchema = z.array(
  z.intersection(OpenHoursRuleSchema, z.any().meta({ description: 'Open Hour Rule Details.' })),
)

export type ListOfOpenHoursRules = z.infer<typeof ListOfOpenHoursRulesSchema>

export const MapOfListOfOpenHoursRulesSchema = z.record(z.string(), ListOfOpenHoursRulesSchema)

export type MapOfListOfOpenHoursRules = z.infer<typeof MapOfListOfOpenHoursRulesSchema>

export const OpenHoursSchema = z
  .object({
    EMAIL: z
      .intersection(
        MapOfListOfOpenHoursRulesSchema,
        z.any().meta({ description: 'Rules for Email Channel.' }),
      )
      .exactOptional(),
    SMS: z
      .intersection(
        MapOfListOfOpenHoursRulesSchema,
        z.any().meta({ description: 'Rules for SMS Channel.' }),
      )
      .exactOptional(),
    PUSH: z
      .intersection(
        MapOfListOfOpenHoursRulesSchema,
        z.any().meta({ description: 'Rules for Push Channel.' }),
      )
      .exactOptional(),
    VOICE: z
      .intersection(
        MapOfListOfOpenHoursRulesSchema,
        z.any().meta({ description: 'Rules for Voice Channel.' }),
      )
      .exactOptional(),
    CUSTOM: z
      .intersection(
        MapOfListOfOpenHoursRulesSchema,
        z.any().meta({ description: 'Rules for Custom Channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
  })

export type OpenHours = z.infer<typeof OpenHoursSchema>

export const ClosedDaysRuleSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the rule.' }))
      .exactOptional(),
    StartDateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Start Datetime in ISO 8601 format.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(StringSchema, z.any().meta({ description: 'End Datetime in ISO 8601 format.' }))
      .exactOptional(),
  })
  .meta({ description: 'Closed Days Rule. Part of Journey sending schedule.' })

export type ClosedDaysRule = z.infer<typeof ClosedDaysRuleSchema>

export const ListOfClosedDaysRulesSchema = z.array(
  z.intersection(ClosedDaysRuleSchema, z.any().meta({ description: 'ClosedDays rule details.' })),
)

export type ListOfClosedDaysRules = z.infer<typeof ListOfClosedDaysRulesSchema>

export const ClosedDaysSchema = z
  .object({
    EMAIL: z
      .intersection(
        ListOfClosedDaysRulesSchema,
        z.any().meta({ description: 'Rules for Email Channel.' }),
      )
      .exactOptional(),
    SMS: z
      .intersection(
        ListOfClosedDaysRulesSchema,
        z.any().meta({ description: 'Rules for SMS Channel.' }),
      )
      .exactOptional(),
    PUSH: z
      .intersection(
        ListOfClosedDaysRulesSchema,
        z.any().meta({ description: 'Rules for Push Channel.' }),
      )
      .exactOptional(),
    VOICE: z
      .intersection(
        ListOfClosedDaysRulesSchema,
        z.any().meta({ description: 'Rules for Voice Channel.' }),
      )
      .exactOptional(),
    CUSTOM: z
      .intersection(
        ListOfClosedDaysRulesSchema,
        z.any().meta({ description: 'Rules for Custom Channel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The time when journey will stop sending messages.' })

export type ClosedDays = z.infer<typeof ClosedDaysSchema>

export const JourneyResponseSchema = z
  .object({
    Activities: z
      .intersection(
        MapOfActivitySchema,
        z
          .any()
          .meta({
            description:
              'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity.',
          }),
      )
      .exactOptional(),
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the journey applies to.',
        }),
    ),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The date, in ISO 8601 format, when the journey was created.' }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the journey.' }),
    ),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date, in ISO 8601 format, when the journey was last modified.',
          }),
      )
      .exactOptional(),
    Limits: z
      .intersection(
        JourneyLimitsSchema,
        z.any().meta({ description: 'The messaging and entry limits for the journey.' }),
      )
      .exactOptional(),
    LocalTime: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the journey's scheduled start and end times use each participant's local time. If this value is true, the schedule uses each participant's local time.",
          }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the journey.' })),
    QuietTime: z
      .intersection(
        QuietTimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
          }),
      )
      .exactOptional(),
    RefreshFrequency: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        JourneyScheduleSchema,
        z.any().meta({ description: 'The schedule settings for the journey.' }),
      )
      .exactOptional(),
    StartActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the first activity in the journey.' }),
      )
      .exactOptional(),
    StartCondition: z
      .intersection(
        StartConditionSchema,
        z
          .any()
          .meta({
            description: 'The segment that defines which users are participants in the journey.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the journey. Possible values are:</p> <ul><li><p>DRAFT - The journey is being developed and hasn't been published yet.</p></li> <li><p>ACTIVE - The journey has been developed and published. Depending on the journey's schedule, the journey may currently be running or scheduled to start running at a later time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li> <li><p>COMPLETED - The journey has been published and has finished running. All participants have entered the journey and no participants are waiting to complete the journey or any activities in the journey.</p></li> <li><p>CANCELLED - The journey has been stopped. If a journey's status is CANCELLED, you can't add, change, or remove activities or segment settings from the journey.</p></li> <li><p>CLOSED - The journey has been published and has started running. It may have also passed its scheduled end time, or passed its scheduled start time and a refresh frequency hasn't been specified for it. If a journey's status is CLOSED, you can't add participants to it, and no existing participants can enter the journey for the first time. However, any existing participants who are currently waiting to start an activity may continue the journey.</p></li></ul>",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'This object is not used or supported.' }),
      )
      .exactOptional(),
    WaitForQuietTime: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
          }),
      )
      .exactOptional(),
    RefreshOnSegmentUpdate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether a journey should be refreshed on segment update.',
          }),
      )
      .exactOptional(),
    JourneyChannelSettings: z
      .intersection(
        JourneyChannelSettingsSchema,
        z.any().meta({ description: 'The channel-specific configurations for the journey.' }),
      )
      .exactOptional(),
    SendingSchedule: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
          }),
      )
      .exactOptional(),
    OpenHours: z
      .intersection(
        OpenHoursSchema,
        z
          .any()
          .meta({
            description:
              'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          }),
      )
      .exactOptional(),
    ClosedDays: z
      .intersection(
        ClosedDaysSchema,
        z
          .any()
          .meta({
            description:
              'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status, configuration, and other settings for a journey.',
  })

export type JourneyResponse = z.infer<typeof JourneyResponseSchema>

export const CreateJourneyResponseSchema = z.object({ JourneyResponse: JourneyResponseSchema })

export type CreateJourneyResponse = z.infer<typeof CreateJourneyResponseSchema>

export const CreatePushTemplateResponseSchema = z.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreatePushTemplateResponse = z.infer<typeof CreatePushTemplateResponseSchema>

export const AndroidPushNotificationTemplateSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message body to use in a push notification that's based on the message template.",
          }),
      )
      .exactOptional(),
    ImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL of the large icon image to display in the content view of a push notification that's based on the message template.",
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL of an image to display in a push notification that's based on the message template.",
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The raw, JSON-formatted string to use as the payload for a push notification that's based on the message template. If specified, this value overrides all other content for the message template.",
          }),
      )
      .exactOptional(),
    SmallImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL of the small icon image to display in the status bar and the content view of a push notification that's based on the message template.",
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to use in a push notification that's based on the message template. This title appears above the notification message on a recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the ADM (Amazon Device Messaging), Baidu (Baidu Cloud Push), or GCM (Firebase Cloud Messaging, formerly Google Cloud Messaging) channel.',
  })

export type AndroidPushNotificationTemplate = z.infer<typeof AndroidPushNotificationTemplateSchema>

export const APNSPushNotificationTemplateSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message body to use in push notifications that are based on the message template.',
          }),
      )
      .exactOptional(),
    MediaUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of an image or video to display in push notifications that are based on the message template.',
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for push notifications that are based on the message template. If specified, this value overrides all other content for the message template.',
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key for the sound to play when the recipient receives a push notification that's based on the message template. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in the recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the APNs (Apple Push Notification service) channel.',
  })

export type APNSPushNotificationTemplate = z.infer<typeof APNSPushNotificationTemplateSchema>

export const DefaultPushNotificationTemplateSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message body to use in push notifications that are based on the message template.',
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.</p> <p>For an iOS platform, this value is the key for the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.</p>",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the default settings and content for a message template that can be used in messages that are sent through a push notification channel.',
  })

export type DefaultPushNotificationTemplate = z.infer<typeof DefaultPushNotificationTemplateSchema>

export const RecommenderConfigurationResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date, in extended ISO 8601 format, when the configuration was created for the recommender model.',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The custom description of the configuration for the recommender model.',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the recommender model configuration.' }),
    ),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date, in extended ISO 8601 format, when the configuration for the recommender model was last modified.',
        }),
    ),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The custom name of the configuration for the recommender model.' }),
      )
      .exactOptional(),
    RecommendationProviderIdType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of Amazon Pinpoint ID that's associated with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Possible values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Each user in the model is associated with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Each user in the model is associated with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If this value is specified, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          }),
      )
      .exactOptional(),
    RecommendationProviderRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
        }),
    ),
    RecommendationProviderUri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the recommender model that Amazon Pinpoint retrieves the recommendation data from. This value is the ARN of an Amazon Personalize campaign.',
        }),
    ),
    RecommendationTransformerUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to perform additional processing of recommendation data that it retrieves from the recommender model.',
          }),
      )
      .exactOptional(),
    RecommendationsDisplayName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
          }),
      )
      .exactOptional(),
    RecommendationsPerMessage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of recommended items that are retrieved from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about Amazon Pinpoint configuration settings for retrieving and processing data from a recommender model.',
  })

export type RecommenderConfigurationResponse = z.infer<
  typeof RecommenderConfigurationResponseSchema
>

export const CreateRecommenderConfigurationResponseSchema = z.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type CreateRecommenderConfigurationResponse = z.infer<
  typeof CreateRecommenderConfigurationResponseSchema
>

export const MapOfIntegerSchema = z.record(z.string(), IntegerSchema)

export type MapOfInteger = z.infer<typeof MapOfIntegerSchema>

export const SegmentImportResourceSchema = z
  .object({
    ChannelCounts: z
      .intersection(
        MapOfIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of channel types in the endpoint definitions that were imported to create the segment.',
          }),
      )
      .exactOptional(),
    ExternalId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
        }),
    ),
    Format: z.intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description:
            'The format of the files that were imported to create the segment. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.',
        }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
        }),
    ),
    S3Url: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the Amazon Simple Storage Service (Amazon S3) bucket that the endpoint definitions were imported from to create the segment.',
        }),
    ),
    Size: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of endpoint definitions that were imported successfully to create the segment.',
        }),
    ),
  })
  .meta({
    description:
      'Provides information about the import job that created a segment. An import job is a job that creates a user segment by importing endpoint definitions.',
  })

export type SegmentImportResource = z.infer<typeof SegmentImportResourceSchema>

export const ListOfSegmentDimensionsSchema = z.array(SegmentDimensionsSchema)

export type ListOfSegmentDimensions = z.infer<typeof ListOfSegmentDimensionsSchema>

export const SegmentReferenceSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the segment.' }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The version number of the segment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the segment identifier and version of a segment.' })

export type SegmentReference = z.infer<typeof SegmentReferenceSchema>

export const ListOfSegmentReferenceSchema = z.array(SegmentReferenceSchema)

export type ListOfSegmentReference = z.infer<typeof ListOfSegmentReferenceSchema>

export const SourceTypeSchema = z.enum(['ALL', 'ANY', 'NONE'])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const TypeSchema = z.enum(['ALL', 'ANY', 'NONE'])

export type Type = z.infer<typeof TypeSchema>

export const SegmentGroupSchema = z
  .object({
    Dimensions: z
      .intersection(
        ListOfSegmentDimensionsSchema,
        z.any().meta({ description: 'An array that defines the dimensions for the segment.' }),
      )
      .exactOptional(),
    SourceSegments: z
      .intersection(
        ListOfSegmentReferenceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The base segment to build the segment on. A base segment, also referred to as a <i>source segment</i>, defines the initial population of endpoints for a segment. When you add dimensions to a segment, Amazon Pinpoint filters the base segment by using the dimensions that you specify.</p> <p>You can specify more than one dimensional segment or only one imported segment. If you specify an imported segment, the Amazon Pinpoint console displays a segment size estimate that indicates the size of the imported segment without any filters applied to it.</p>',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to handle multiple base segments for the segment. For example, if you specify three base segments for the segment, whether the resulting segment is based on all, any, or none of the base segments.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to handle multiple dimensions for the segment. For example, if you specify three dimensions for the segment, whether the resulting segment includes endpoints that match all, any, or none of the dimensions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the base segments and dimensions for a segment, and the relationships between these base segments and dimensions.',
  })

export type SegmentGroup = z.infer<typeof SegmentGroupSchema>

export const ListOfSegmentGroupSchema = z.array(SegmentGroupSchema)

export type ListOfSegmentGroup = z.infer<typeof ListOfSegmentGroupSchema>

export const IncludeSchema = z.enum(['ALL', 'ANY', 'NONE'])

export type Include = z.infer<typeof IncludeSchema>

export const SegmentGroupListSchema = z
  .object({
    Groups: z
      .intersection(
        ListOfSegmentGroupSchema,
        z
          .any()
          .meta({
            description:
              'An array that defines the set of segment criteria to evaluate when handling segment groups for the segment.',
          }),
      )
      .exactOptional(),
    Include: z
      .intersection(
        IncludeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to handle multiple segment groups for the segment. For example, if the segment includes three segment groups, whether the resulting segment includes endpoints that match all, any, or none of the segment groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings that define the relationships between segment groups for a segment.',
  })

export type SegmentGroupList = z.infer<typeof SegmentGroupListSchema>

export const SegmentTypeSchema = z.enum(['DIMENSIONAL', 'IMPORT'])

export type SegmentType = z.infer<typeof SegmentTypeSchema>

export const SegmentResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the application that the segment is associated with.',
        }),
    ),
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the segment.' }),
    ),
    CreationDate: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time when the segment was created.' }),
    ),
    Dimensions: z
      .intersection(
        SegmentDimensionsSchema,
        z.any().meta({ description: 'The dimension settings for the segment.' }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the segment.' }),
    ),
    ImportDefinition: z
      .intersection(
        SegmentImportResourceSchema,
        z
          .any()
          .meta({
            description: "The settings for the import job that's associated with the segment.",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the segment was last modified.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the segment.' }))
      .exactOptional(),
    SegmentGroups: z
      .intersection(
        SegmentGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of one or more segment groups that apply to the segment. Each segment group consists of zero or more base segments and the dimensions that are applied to those base segments.',
          }),
      )
      .exactOptional(),
    SegmentType: z.intersection(
      SegmentTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The segment type. Valid values are:</p> <ul><li><p>DIMENSIONAL - A dynamic segment, which is a segment that uses selection criteria that you specify and is based on endpoint data that's reported by your app. Dynamic segments can change over time.</p></li> <li><p>IMPORT - A static segment, which is a segment that uses selection criteria that you specify and is based on endpoint definitions that you import from a file. Imported segments are static; they don't change over time.</p></li></ul>",
        }),
    ),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the segment. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The version number of the segment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the configuration, dimension, and other settings for a segment.',
  })

export type SegmentResponse = z.infer<typeof SegmentResponseSchema>

export const CreateSegmentResponseSchema = z.object({ SegmentResponse: SegmentResponseSchema })

export type CreateSegmentResponse = z.infer<typeof CreateSegmentResponseSchema>

export const CreateSmsTemplateResponseSchema = z.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateSmsTemplateResponse = z.infer<typeof CreateSmsTemplateResponseSchema>

export const CreateVoiceTemplateResponseSchema = z.object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export type CreateVoiceTemplateResponse = z.infer<typeof CreateVoiceTemplateResponseSchema>

export const ADMChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the ADM channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the ADM channel was enabled.' }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the ADM channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the ADM channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the ADM channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the ADM channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the ADM channel was last modified.' }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the ADM channel, this value is ADM.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the ADM channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  })

export type ADMChannelResponse = z.infer<typeof ADMChannelResponseSchema>

export const DeleteAdmChannelResponseSchema = z.object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export type DeleteAdmChannelResponse = z.infer<typeof DeleteAdmChannelResponseSchema>

export const APNSChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the APNs channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the APNs channel was enabled.' }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the APNs channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    HasTokenKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the APNs channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the APNs channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the APNs channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the APNs channel was last modified.' }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' <p>The type of messaging or notification platform for the channel. For the APNs channel, this value is APNS.</p>',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the APNs channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  })

export type APNSChannelResponse = z.infer<typeof APNSChannelResponseSchema>

export const DeleteApnsChannelResponseSchema = z.object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type DeleteApnsChannelResponse = z.infer<typeof DeleteApnsChannelResponseSchema>

export const APNSSandboxChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the APNs sandbox channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The date and time when the APNs sandbox channel was enabled.' }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs sandbox channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    HasTokenKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the APNs sandbox channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the APNs sandbox channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the APNs sandbox channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the APNs sandbox channel was last modified.',
          }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the APNs sandbox channel, this value is APNS_SANDBOX.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the APNs sandbox channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  })

export type APNSSandboxChannelResponse = z.infer<typeof APNSSandboxChannelResponseSchema>

export const DeleteApnsSandboxChannelResponseSchema = z.object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type DeleteApnsSandboxChannelResponse = z.infer<
  typeof DeleteApnsSandboxChannelResponseSchema
>

export const APNSVoipChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the APNs VoIP channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the APNs VoIP channel was enabled.' }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the APNs VoIP channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    HasTokenKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs VoIP channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the APNs VoIP channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the APNs VoIP channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the APNs VoIP channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The date and time when the APNs VoIP channel was last modified.' }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the APNs VoIP channel, this value is APNS_VOIP.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the APNs VoIP channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  })

export type APNSVoipChannelResponse = z.infer<typeof APNSVoipChannelResponseSchema>

export const DeleteApnsVoipChannelResponseSchema = z.object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type DeleteApnsVoipChannelResponse = z.infer<typeof DeleteApnsVoipChannelResponseSchema>

export const APNSVoipSandboxChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the APNs VoIP sandbox channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the APNs VoIP sandbox channel was enabled.',
          }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    HasTokenKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs VoIP sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the APNs VoIP sandbox channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies whether the APNs VoIP sandbox channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the APNs VoIP sandbox channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the APNs VoIP sandbox channel was last modified.',
          }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the APNs VoIP sandbox channel, this value is APNS_VOIP_SANDBOX.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the APNs VoIP sandbox channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  })

export type APNSVoipSandboxChannelResponse = z.infer<typeof APNSVoipSandboxChannelResponseSchema>

export const DeleteApnsVoipSandboxChannelResponseSchema = z.object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type DeleteApnsVoipSandboxChannelResponse = z.infer<
  typeof DeleteApnsVoipSandboxChannelResponseSchema
>

export const DeleteAppResponseSchema = z.object({ ApplicationResponse: ApplicationResponseSchema })

export type DeleteAppResponse = z.infer<typeof DeleteAppResponseSchema>

export const BaiduChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the Baidu channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the Baidu channel was enabled.' }),
      )
      .exactOptional(),
    Credential: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
        }),
    ),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the Baidu channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the Baidu channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the Baidu channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the Baidu channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The date and time when the Baidu channel was last modified.' }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the Baidu channel, this value is BAIDU.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the Baidu channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  })

export type BaiduChannelResponse = z.infer<typeof BaiduChannelResponseSchema>

export const DeleteBaiduChannelResponseSchema = z.object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type DeleteBaiduChannelResponse = z.infer<typeof DeleteBaiduChannelResponseSchema>

export const DeleteCampaignResponseSchema = z.object({ CampaignResponse: CampaignResponseSchema })

export type DeleteCampaignResponse = z.infer<typeof DeleteCampaignResponseSchema>

export const EmailChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the email channel applies to.',
          }),
      )
      .exactOptional(),
    ConfigurationSet: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that\'s applied to messages that are sent through the channel.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the email channel was enabled.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the email channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    FromAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The verified email address that email is sent from when you send email through the channel.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the email channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Identity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that's used when you send email through the channel.</p>",
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the email channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the email channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the email channel was last modified.',
          }),
      )
      .exactOptional(),
    MessagesPerSecond: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of emails that can be sent through the channel each second.',
          }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the email channel, this value is EMAIL.',
        }),
    ),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' <p>The ARN of the AWS Identity and Access Management (IAM) role that Amazon Pinpoint uses to submit email-related event data for the channel.</p>',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the email channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the email channel for an application.',
  })

export type EmailChannelResponse = z.infer<typeof EmailChannelResponseSchema>

export const DeleteEmailChannelResponseSchema = z.object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type DeleteEmailChannelResponse = z.infer<typeof DeleteEmailChannelResponseSchema>

export const MessageBodySchema = z
  .object({
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The message that's returned from the API." }),
      )
      .exactOptional(),
    RequestID: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the request or response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an API request or response.' })

export type MessageBody = z.infer<typeof MessageBodySchema>

export const DeleteEmailTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type DeleteEmailTemplateResponse = z.infer<typeof DeleteEmailTemplateResponseSchema>

export const MapOfListOfStringSchema = z.record(z.string(), ListOfStringSchema)

export type MapOfListOfString = z.infer<typeof MapOfListOfStringSchema>

export const ChannelTypeSchema = z.enum([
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

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const EndpointDemographicSchema = z
  .object({
    AppVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: "The version of the app that's associated with the endpoint." }),
      )
      .exactOptional(),
    Locale: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The locale of the endpoint, in the following format: the ISO 639-1 alpha-2 code, followed by an underscore (_), followed by an ISO 3166-1 alpha-2 value.',
          }),
      )
      .exactOptional(),
    Make: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The manufacturer of the endpoint device, such as apple or samsung.',
          }),
      )
      .exactOptional(),
    Model: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The model name or number of the endpoint device, such as iPhone or SM-G900F.',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The model version of the endpoint device.' }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The platform of the endpoint device, such as ios.' }),
      )
      .exactOptional(),
    PlatformVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The platform version of the endpoint device.' }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone of the endpoint, specified as a tz database name value, such as America/Los_Angeles.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies demographic information about an endpoint, such as the applicable time zone and platform.',
  })

export type EndpointDemographic = z.infer<typeof EndpointDemographicSchema>

export const EndpointLocationSchema = z
  .object({
    City: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the city where the endpoint is located.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the endpoint is located. For example, US for the United States.',
          }),
      )
      .exactOptional(),
    Latitude: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The latitude coordinate of the endpoint location, rounded to one decimal place.',
          }),
      )
      .exactOptional(),
    Longitude: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The longitude coordinate of the endpoint location, rounded to one decimal place.',
          }),
      )
      .exactOptional(),
    PostalCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The postal or ZIP code for the area where the endpoint is located.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the region where the endpoint is located. For locations in the United States, this value is the name of a state.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies geographic information about an endpoint.' })

export type EndpointLocation = z.infer<typeof EndpointLocationSchema>

export const MapOfDoubleSchema = z.record(z.string(), DoubleSchema)

export type MapOfDouble = z.infer<typeof MapOfDoubleSchema>

export const EndpointUserSchema = z
  .object({
    UserAttributes: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more custom attributes that describe the user by associating a name with an array of values. For example, the value of an attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the user.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies data for one or more attributes that describe the user who's associated with an endpoint.",
  })

export type EndpointUser = z.infer<typeof EndpointUserSchema>

export const EndpointResponseSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For example, the address for a push-notification channel is typically the token provided by a push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. The address for the SMS channel is a phone number in E.164 format, such as +12065550100. The address for the email channel is an email address.',
          }),
      )
      .exactOptional(),
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the application that's associated with the endpoint.",
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments.',
          }),
      )
      .exactOptional(),
    ChannelType: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              "The channel that's used when sending messages or push notifications to the endpoint.",
          }),
      )
      .exactOptional(),
    CohortId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A number from 0-99 that represents the cohort that the endpoint is assigned to. Endpoints are grouped into cohorts randomly, and each cohort contains approximately 1 percent of the endpoints for an application. Amazon Pinpoint assigns cohorts to the holdout or treatment allocations for campaigns.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time, in ISO 8601 format, when the endpoint was created.',
          }),
      )
      .exactOptional(),
    Demographic: z
      .intersection(
        EndpointDemographicSchema,
        z
          .any()
          .meta({
            description:
              'The demographic information for the endpoint, such as the time zone and platform.',
          }),
      )
      .exactOptional(),
    EffectiveDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the endpoint was last updated.',
          }),
      )
      .exactOptional(),
    EndpointStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether messages or push notifications are sent to the endpoint. Possible values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier that you assigned to the endpoint. The identifier should be a globally unique identifier (GUID) to ensure that it doesn't conflict with other endpoint identifiers that are associated with the application.",
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        EndpointLocationSchema,
        z.any().meta({ description: 'The geographic information for the endpoint.' }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MapOfDoubleSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          }),
      )
      .exactOptional(),
    OptOut: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the most recent request to update the endpoint.',
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        EndpointUserSchema,
        z
          .any()
          .meta({
            description:
              "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the channel type and other settings for an endpoint.',
  })

export type EndpointResponse = z.infer<typeof EndpointResponseSchema>

export const DeleteEndpointResponseSchema = z.object({ EndpointResponse: EndpointResponseSchema })

export type DeleteEndpointResponse = z.infer<typeof DeleteEndpointResponseSchema>

export const EventStreamSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application to publish event data for.',
        }),
    ),
    DestinationStreamArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
        }),
    ),
    ExternalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when publishing event data, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date, in ISO 8601 format, when the event stream was last modified.',
          }),
      )
      .exactOptional(),
    LastUpdatedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IAM user who last modified the event stream.' }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies settings for publishing event data to an Amazon Kinesis data stream or an Amazon Kinesis Data Firehose delivery stream.',
  })

export type EventStream = z.infer<typeof EventStreamSchema>

export const DeleteEventStreamResponseSchema = z.object({ EventStream: EventStreamSchema })

export type DeleteEventStreamResponse = z.infer<typeof DeleteEventStreamResponseSchema>

export const GCMChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the GCM channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the GCM channel was enabled.' }),
      )
      .exactOptional(),
    Credential: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
        }),
    ),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the GCM channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the GCM channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the GCM channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the GCM channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the GCM channel was last modified.' }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the GCM channel, this value is GCM.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the GCM channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the GCM channel for an application. The GCM channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  })

export type GCMChannelResponse = z.infer<typeof GCMChannelResponseSchema>

export const DeleteGcmChannelResponseSchema = z.object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export type DeleteGcmChannelResponse = z.infer<typeof DeleteGcmChannelResponseSchema>

export const DeleteInAppTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type DeleteInAppTemplateResponse = z.infer<typeof DeleteInAppTemplateResponseSchema>

export const DeleteJourneyResponseSchema = z.object({ JourneyResponse: JourneyResponseSchema })

export type DeleteJourneyResponse = z.infer<typeof DeleteJourneyResponseSchema>

export const DeletePushTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type DeletePushTemplateResponse = z.infer<typeof DeletePushTemplateResponseSchema>

export const DeleteRecommenderConfigurationResponseSchema = z.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type DeleteRecommenderConfigurationResponse = z.infer<
  typeof DeleteRecommenderConfigurationResponseSchema
>

export const DeleteSegmentResponseSchema = z.object({ SegmentResponse: SegmentResponseSchema })

export type DeleteSegmentResponse = z.infer<typeof DeleteSegmentResponseSchema>

export const SMSChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the SMS channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time, in ISO 8601 format, when the SMS channel was enabled.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the SMS channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the SMS channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the SMS channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the SMS channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the SMS channel was last modified.',
          }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the SMS channel, this value is SMS.',
        }),
    ),
    PromotionalMessagesPerSecond: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of promotional messages that you can send through the SMS channel each second.',
          }),
      )
      .exactOptional(),
    SenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identity that displays on recipients' devices when they receive messages from the SMS channel.",
          }),
      )
      .exactOptional(),
    ShortCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The registered short code to use when you send messages through the SMS channel.',
          }),
      )
      .exactOptional(),
    TransactionalMessagesPerSecond: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of transactional messages that you can send through the SMS channel each second.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the SMS channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the SMS channel for an application.',
  })

export type SMSChannelResponse = z.infer<typeof SMSChannelResponseSchema>

export const DeleteSmsChannelResponseSchema = z.object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export type DeleteSmsChannelResponse = z.infer<typeof DeleteSmsChannelResponseSchema>

export const DeleteSmsTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type DeleteSmsTemplateResponse = z.infer<typeof DeleteSmsTemplateResponseSchema>

export const ListOfEndpointResponseSchema = z.array(EndpointResponseSchema)

export type ListOfEndpointResponse = z.infer<typeof ListOfEndpointResponseSchema>

export const EndpointsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfEndpointResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each endpoint that's associated with the user ID.",
        }),
    ),
  })
  .meta({
    description: 'Provides information about all the endpoints that are associated with a user ID.',
  })

export type EndpointsResponse = z.infer<typeof EndpointsResponseSchema>

export const DeleteUserEndpointsResponseSchema = z.object({
  EndpointsResponse: EndpointsResponseSchema,
})

export type DeleteUserEndpointsResponse = z.infer<typeof DeleteUserEndpointsResponseSchema>

export const VoiceChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the application that the voice channel applies to.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the voice channel was enabled.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the voice channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the voice channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the voice channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the voice channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the voice channel was last modified.',
          }),
      )
      .exactOptional(),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of messaging or notification platform for the channel. For the voice channel, this value is VOICE.',
        }),
    ),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the voice channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of the voice channel for an application.',
  })

export type VoiceChannelResponse = z.infer<typeof VoiceChannelResponseSchema>

export const DeleteVoiceChannelResponseSchema = z.object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type DeleteVoiceChannelResponse = z.infer<typeof DeleteVoiceChannelResponseSchema>

export const DeleteVoiceTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type DeleteVoiceTemplateResponse = z.infer<typeof DeleteVoiceTemplateResponseSchema>

export const GetAdmChannelResponseSchema = z.object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export type GetAdmChannelResponse = z.infer<typeof GetAdmChannelResponseSchema>

export const GetApnsChannelResponseSchema = z.object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type GetApnsChannelResponse = z.infer<typeof GetApnsChannelResponseSchema>

export const GetApnsSandboxChannelResponseSchema = z.object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type GetApnsSandboxChannelResponse = z.infer<typeof GetApnsSandboxChannelResponseSchema>

export const GetApnsVoipChannelResponseSchema = z.object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type GetApnsVoipChannelResponse = z.infer<typeof GetApnsVoipChannelResponseSchema>

export const GetApnsVoipSandboxChannelResponseSchema = z.object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type GetApnsVoipSandboxChannelResponse = z.infer<
  typeof GetApnsVoipSandboxChannelResponseSchema
>

export const GetAppResponseSchema = z.object({ ApplicationResponse: ApplicationResponseSchema })

export type GetAppResponse = z.infer<typeof GetAppResponseSchema>

export const ResultRowValueSchema = z
  .object({
    Key: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The friendly name of the metric whose value is specified by the Value property.',
        }),
    ),
    Type: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The data type of the value specified by the Value property.' }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'In a Values object, the value for the metric that the query retrieved data for. In a GroupedBys object, the value for the field that was used to group data in a result set that contains multiple results (Values objects).',
        }),
    ),
  })
  .meta({
    description:
      'Provides a single value and metadata about that value as part of an array of query results for a standard metric that applies to an application, campaign, or journey.',
  })

export type ResultRowValue = z.infer<typeof ResultRowValueSchema>

export const ListOfResultRowValueSchema = z.array(ResultRowValueSchema)

export type ListOfResultRowValue = z.infer<typeof ListOfResultRowValueSchema>

export const ResultRowSchema = z
  .object({
    GroupedBys: z.intersection(
      ListOfResultRowValueSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that defines the field and field values that were used to group data in a result set that contains multiple results. This value is null if the data in a result set isn’t grouped.',
        }),
    ),
    Values: z.intersection(
      ListOfResultRowValueSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that provides pre-aggregated values for a standard metric that applies to an application, campaign, or journey.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  })

export type ResultRow = z.infer<typeof ResultRowSchema>

export const ListOfResultRowSchema = z.array(ResultRowSchema)

export type ListOfResultRow = z.infer<typeof ListOfResultRowSchema>

export const BaseKpiResultSchema = z
  .object({
    Rows: z.intersection(
      ListOfResultRowSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  })

export type BaseKpiResult = z.infer<typeof BaseKpiResultSchema>

export const ApplicationDateRangeKpiResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the metric applies to.',
        }),
    ),
    EndTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        }),
    ),
    KpiName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        }),
    ),
    KpiResult: z.intersection(
      BaseKpiResultSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Application Metrics resource because the resource returns all results in a single page.',
          }),
      )
      .exactOptional(),
    StartTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, and provides information about that query.',
  })

export type ApplicationDateRangeKpiResponse = z.infer<typeof ApplicationDateRangeKpiResponseSchema>

export const GetApplicationDateRangeKpiResponseSchema = z.object({
  ApplicationDateRangeKpiResponse: ApplicationDateRangeKpiResponseSchema,
})

export type GetApplicationDateRangeKpiResponse = z.infer<
  typeof GetApplicationDateRangeKpiResponseSchema
>

export const ApplicationSettingsResourceSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
        }),
    ),
    CampaignHook: z
      .intersection(
        CampaignHookSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The date and time, in ISO 8601 format, when the application's settings were last modified.",
          }),
      )
      .exactOptional(),
    Limits: z
      .intersection(
        CampaignLimitsSchema,
        z
          .any()
          .meta({ description: 'The default sending limits for campaigns in the application.' }),
      )
      .exactOptional(),
    QuietTime: z
      .intersection(
        QuietTimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren't sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an application, including the default settings for an application.',
  })

export type ApplicationSettingsResource = z.infer<typeof ApplicationSettingsResourceSchema>

export const GetApplicationSettingsResponseSchema = z.object({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export type GetApplicationSettingsResponse = z.infer<typeof GetApplicationSettingsResponseSchema>

export const ListOfApplicationResponseSchema = z.array(ApplicationResponseSchema)

export type ListOfApplicationResponse = z.infer<typeof ListOfApplicationResponseSchema>

export const ApplicationsResponseSchema = z
  .object({
    Item: z
      .intersection(
        ListOfApplicationResponseSchema,
        z
          .any()
          .meta({
            description: 'An array of responses, one for each application that was returned.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about all of your applications.' })

export type ApplicationsResponse = z.infer<typeof ApplicationsResponseSchema>

export const GetAppsResponseSchema = z.object({ ApplicationsResponse: ApplicationsResponseSchema })

export type GetAppsResponse = z.infer<typeof GetAppsResponseSchema>

export const GetBaiduChannelResponseSchema = z.object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type GetBaiduChannelResponse = z.infer<typeof GetBaiduChannelResponseSchema>

export const GetCampaignResponseSchema = z.object({ CampaignResponse: CampaignResponseSchema })

export type GetCampaignResponse = z.infer<typeof GetCampaignResponseSchema>

export const ActivityResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the campaign applies to.',
        }),
    ),
    CampaignId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the campaign that the activity applies to.',
        }),
    ),
    End: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The actual time, in ISO 8601 format, when the activity was marked CANCELLED or COMPLETED.',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the activity.' }),
    ),
    Result: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the activity succeeded. Possible values are SUCCESS and FAIL.',
          }),
      )
      .exactOptional(),
    ScheduledStart: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The scheduled start time, in ISO 8601 format, for the activity.' }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The actual start time, in ISO 8601 format, of the activity.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the activity. Possible values are: PENDING, INITIALIZING, RUNNING, PAUSED, CANCELLED, and COMPLETED.',
          }),
      )
      .exactOptional(),
    SuccessfulEndpointCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of endpoints that the campaign successfully delivered messages to.',
          }),
      )
      .exactOptional(),
    TimezonesCompletedCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of time zones that were completed.' }),
      )
      .exactOptional(),
    TimezonesTotalCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of unique time zones that are in the segment for the campaign.',
          }),
      )
      .exactOptional(),
    TotalEndpointCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of endpoints that the campaign attempted to deliver messages to.',
          }),
      )
      .exactOptional(),
    TreatmentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the campaign treatment that the activity applies to. A treatment is a variation of a campaign that's used for A/B testing of a campaign.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an activity that was performed by a campaign.' })

export type ActivityResponse = z.infer<typeof ActivityResponseSchema>

export const ListOfActivityResponseSchema = z.array(ActivityResponseSchema)

export type ListOfActivityResponse = z.infer<typeof ListOfActivityResponseSchema>

export const ActivitiesResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfActivityResponseSchema,
      z
        .any()
        .meta({
          description:
            'An array of responses, one for each activity that was performed by the campaign.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the activities that were performed by a campaign.',
  })

export type ActivitiesResponse = z.infer<typeof ActivitiesResponseSchema>

export const GetCampaignActivitiesResponseSchema = z.object({
  ActivitiesResponse: ActivitiesResponseSchema,
})

export type GetCampaignActivitiesResponse = z.infer<typeof GetCampaignActivitiesResponseSchema>

export const CampaignDateRangeKpiResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the metric applies to.',
        }),
    ),
    CampaignId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the campaign that the metric applies to.',
        }),
    ),
    EndTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        }),
    ),
    KpiName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        }),
    ),
    KpiResult: z.intersection(
      BaseKpiResultSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Campaign Metrics resource because the resource returns all results in a single page.',
          }),
      )
      .exactOptional(),
    StartTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to a campaign, and provides information about that query.',
  })

export type CampaignDateRangeKpiResponse = z.infer<typeof CampaignDateRangeKpiResponseSchema>

export const GetCampaignDateRangeKpiResponseSchema = z.object({
  CampaignDateRangeKpiResponse: CampaignDateRangeKpiResponseSchema,
})

export type GetCampaignDateRangeKpiResponse = z.infer<typeof GetCampaignDateRangeKpiResponseSchema>

export const GetCampaignVersionResponseSchema = z.object({
  CampaignResponse: CampaignResponseSchema,
})

export type GetCampaignVersionResponse = z.infer<typeof GetCampaignVersionResponseSchema>

export const ListOfCampaignResponseSchema = z.array(CampaignResponseSchema)

export type ListOfCampaignResponse = z.infer<typeof ListOfCampaignResponseSchema>

export const CampaignsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfCampaignResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each campaign that's associated with the application.",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the configuration and other settings for all the campaigns that are associated with an application.',
  })

export type CampaignsResponse = z.infer<typeof CampaignsResponseSchema>

export const GetCampaignVersionsResponseSchema = z.object({
  CampaignsResponse: CampaignsResponseSchema,
})

export type GetCampaignVersionsResponse = z.infer<typeof GetCampaignVersionsResponseSchema>

export const GetCampaignsResponseSchema = z.object({ CampaignsResponse: CampaignsResponseSchema })

export type GetCampaignsResponse = z.infer<typeof GetCampaignsResponseSchema>

export const ChannelResponseSchema = z
  .object({
    ApplicationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the application.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time, in ISO 8601 format, when the channel was enabled.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies whether the channel is enabled for the application.' }),
      )
      .exactOptional(),
    HasCredential: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: '(Not used) This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) An identifier for the channel. This property is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    IsArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the channel is archived.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user who last modified the channel.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the channel was last modified.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The current version of the channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the general settings and status of a channel for an application.',
  })

export type ChannelResponse = z.infer<typeof ChannelResponseSchema>

export const MapOfChannelResponseSchema = z.record(z.string(), ChannelResponseSchema)

export type MapOfChannelResponse = z.infer<typeof MapOfChannelResponseSchema>

export const ChannelsResponseSchema = z
  .object({
    Channels: z.intersection(
      MapOfChannelResponseSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains a multipart response for each channel. For each item in this object, the ChannelType is the key and the Channel is the value.',
        }),
    ),
  })
  .meta({
    description:
      "Provides information about the general settings and status of all channels for an application, including channels that aren't enabled for the application.",
  })

export type ChannelsResponse = z.infer<typeof ChannelsResponseSchema>

export const GetChannelsResponseSchema = z.object({ ChannelsResponse: ChannelsResponseSchema })

export type GetChannelsResponse = z.infer<typeof GetChannelsResponseSchema>

export const GetEmailChannelResponseSchema = z.object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type GetEmailChannelResponse = z.infer<typeof GetEmailChannelResponseSchema>

export const TemplateTypeSchema = z.enum(['EMAIL', 'SMS', 'VOICE', 'PUSH', 'INAPP'])

export type TemplateType = z.infer<typeof TemplateTypeSchema>

export const EmailTemplateResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was created.',
        }),
    ),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          }),
      )
      .exactOptional(),
    HtmlPart: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message body, in HTML format, that's used in email messages that are based on the message template.",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was last modified.',
        }),
    ),
    RecommenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the recommender model that's used by the message template.",
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The subject line, or title, that's used in email messages that are based on the message template.",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the message template.' }),
      )
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the message template.' }),
    ),
    TemplateType: z.intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of channel that the message template is designed for. For an email template, this value is EMAIL.',
        }),
    ),
    TextPart: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message body, in plain text format, that's used in email messages that are based on the message template.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through the email channel.',
  })

export type EmailTemplateResponse = z.infer<typeof EmailTemplateResponseSchema>

export const GetEmailTemplateResponseSchema = z.object({
  EmailTemplateResponse: EmailTemplateResponseSchema,
})

export type GetEmailTemplateResponse = z.infer<typeof GetEmailTemplateResponseSchema>

export const GetEndpointResponseSchema = z.object({ EndpointResponse: EndpointResponseSchema })

export type GetEndpointResponse = z.infer<typeof GetEndpointResponseSchema>

export const GetEventStreamResponseSchema = z.object({ EventStream: EventStreamSchema })

export type GetEventStreamResponse = z.infer<typeof GetEventStreamResponseSchema>

export const GetExportJobResponseSchema = z.object({ ExportJobResponse: ExportJobResponseSchema })

export type GetExportJobResponse = z.infer<typeof GetExportJobResponseSchema>

export const ListOfExportJobResponseSchema = z.array(ExportJobResponseSchema)

export type ListOfExportJobResponse = z.infer<typeof ListOfExportJobResponseSchema>

export const ExportJobsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfExportJobResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each export job that's associated with the application (Export Jobs resource) or segment (Segment Export Jobs resource).",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about all the export jobs that are associated with an application or segment. An export job is a job that exports endpoint definitions to a file.',
  })

export type ExportJobsResponse = z.infer<typeof ExportJobsResponseSchema>

export const GetExportJobsResponseSchema = z.object({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export type GetExportJobsResponse = z.infer<typeof GetExportJobsResponseSchema>

export const GetGcmChannelResponseSchema = z.object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export type GetGcmChannelResponse = z.infer<typeof GetGcmChannelResponseSchema>

export const GetImportJobResponseSchema = z.object({ ImportJobResponse: ImportJobResponseSchema })

export type GetImportJobResponse = z.infer<typeof GetImportJobResponseSchema>

export const ListOfImportJobResponseSchema = z.array(ImportJobResponseSchema)

export type ListOfImportJobResponse = z.infer<typeof ListOfImportJobResponseSchema>

export const ImportJobsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfImportJobResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each import job that's associated with the application (Import Jobs resource) or segment (Segment Import Jobs resource).",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status and settings of all the import jobs that are associated with an application or segment. An import job is a job that imports endpoint definitions from one or more files.',
  })

export type ImportJobsResponse = z.infer<typeof ImportJobsResponseSchema>

export const GetImportJobsResponseSchema = z.object({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export type GetImportJobsResponse = z.infer<typeof GetImportJobsResponseSchema>

export const InAppMessageSchema = z
  .object({
    Content: z
      .intersection(
        ListOfInAppMessageContentSchema,
        z.any().meta({ description: 'In-app message content.' }),
      )
      .exactOptional(),
    CustomConfig: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'Custom config to be sent to SDK.' }),
      )
      .exactOptional(),
    Layout: z
      .intersection(LayoutSchema, z.any().meta({ description: 'The layout of the message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides all fields required for building an in-app message.' })

export type InAppMessage = z.infer<typeof InAppMessageSchema>

export const InAppCampaignScheduleSchema = z
  .object({
    EndDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The scheduled time after which the in-app message should not be shown. Timestamp is in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    EventFilter: z
      .intersection(
        CampaignEventFilterSchema,
        z
          .any()
          .meta({
            description:
              'The event filter the SDK has to use to show the in-app message in the application.',
          }),
      )
      .exactOptional(),
    QuietTime: z
      .intersection(
        QuietTimeSchema,
        z
          .any()
          .meta({
            description: 'Time during which the in-app message should not be shown to the user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Schedule of the campaign.' })

export type InAppCampaignSchedule = z.infer<typeof InAppCampaignScheduleSchema>

export const InAppMessageCampaignSchema = z
  .object({
    CampaignId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Campaign id of the corresponding campaign.' }),
      )
      .exactOptional(),
    DailyCap: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Daily cap which controls the number of times any in-app messages can be shown to the endpoint during a day.',
          }),
      )
      .exactOptional(),
    InAppMessage: z
      .intersection(
        InAppMessageSchema,
        z
          .any()
          .meta({
            description:
              'In-app message content with all fields required for rendering an in-app message.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Priority of the in-app message.' }))
      .exactOptional(),
    Schedule: z
      .intersection(
        InAppCampaignScheduleSchema,
        z.any().meta({ description: 'Schedule of the campaign.' }),
      )
      .exactOptional(),
    SessionCap: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Session cap which controls the number of times an in-app message can be shown to the endpoint during an application session.',
          }),
      )
      .exactOptional(),
    TotalCap: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Total cap which controls the number of times an in-app message can be shown to the endpoint.',
          }),
      )
      .exactOptional(),
    TreatmentId: z
      .intersection(StringSchema, z.any().meta({ description: 'Treatment id of the campaign.' }))
      .exactOptional(),
  })
  .meta({ description: 'Targeted in-app message campaign.' })

export type InAppMessageCampaign = z.infer<typeof InAppMessageCampaignSchema>

export const ListOfInAppMessageCampaignSchema = z.array(InAppMessageCampaignSchema)

export type ListOfInAppMessageCampaign = z.infer<typeof ListOfInAppMessageCampaignSchema>

export const InAppMessagesResponseSchema = z
  .object({
    InAppMessageCampaigns: z
      .intersection(
        ListOfInAppMessageCampaignSchema,
        z.any().meta({ description: 'List of targeted in-app message campaigns.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Get in-app messages response object.' })

export type InAppMessagesResponse = z.infer<typeof InAppMessagesResponseSchema>

export const GetInAppMessagesResponseSchema = z.object({
  InAppMessagesResponse: InAppMessagesResponseSchema,
})

export type GetInAppMessagesResponse = z.infer<typeof GetInAppMessagesResponseSchema>

export const InAppTemplateResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource arn of the template.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        ListOfInAppMessageContentSchema,
        z
          .any()
          .meta({
            description:
              'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The creation date of the template.' }),
    ),
    CustomConfig: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'Custom config to be sent to client.' }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The last modified date of the template.' }),
    ),
    Layout: z
      .intersection(LayoutSchema, z.any().meta({ description: 'The layout of the message.' }))
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the template.' }))
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the template.' }),
    ),
    TemplateType: z.intersection(
      TemplateTypeSchema,
      z.any().meta({ description: 'The type of the template.' }),
    ),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The version id of the template.' }))
      .exactOptional(),
  })
  .meta({ description: 'In-App Template Response.' })

export type InAppTemplateResponse = z.infer<typeof InAppTemplateResponseSchema>

export const GetInAppTemplateResponseSchema = z.object({
  InAppTemplateResponse: InAppTemplateResponseSchema,
})

export type GetInAppTemplateResponse = z.infer<typeof GetInAppTemplateResponseSchema>

export const GetJourneyResponseSchema = z.object({ JourneyResponse: JourneyResponseSchema })

export type GetJourneyResponse = z.infer<typeof GetJourneyResponseSchema>

export const JourneyDateRangeKpiResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the metric applies to.',
        }),
    ),
    EndTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        }),
    ),
    JourneyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the journey that the metric applies to.' }),
    ),
    KpiName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        }),
    ),
    KpiResult: z.intersection(
      BaseKpiResultSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Journey Engagement Metrics resource because the resource returns all results in a single page.',
          }),
      )
      .exactOptional(),
    StartTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard engagement metric that applies to a journey, and provides information about that query.',
  })

export type JourneyDateRangeKpiResponse = z.infer<typeof JourneyDateRangeKpiResponseSchema>

export const GetJourneyDateRangeKpiResponseSchema = z.object({
  JourneyDateRangeKpiResponse: JourneyDateRangeKpiResponseSchema,
})

export type GetJourneyDateRangeKpiResponse = z.infer<typeof GetJourneyDateRangeKpiResponseSchema>

export const JourneyExecutionActivityMetricsResponseSchema = z
  .object({
    ActivityType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of activity that the metric applies to. Possible values are:</p> <ul><li><p>CONDITIONAL_SPLIT - For a yes/no split activity, which is an activity that sends participants down one of two paths in a journey.</p></li> <li><p>HOLDOUT - For a holdout activity, which is an activity that stops a journey for a specified percentage of participants.</p></li> <li><p>MESSAGE - For an email activity, which is an activity that sends an email message to participants.</p></li> <li><p>MULTI_CONDITIONAL_SPLIT - For a multivariate split activity, which is an activity that sends participants down one of as many as five paths in a journey.</p></li> <li><p>RANDOM_SPLIT - For a random split activity, which is an activity that sends specified percentages of participants down one of as many as five paths in a journey.</p></li> <li><p>WAIT - For a wait activity, which is an activity that waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.</p></li></ul>',
        }),
    ),
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the metric applies to.',
        }),
    ),
    JourneyActivityId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the activity that the metric applies to.',
        }),
    ),
    JourneyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the journey that the metric applies to.' }),
    ),
    LastEvaluatedTime: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the execution status of the activity and updated the data for the metric.',
        }),
    ),
    Metrics: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A JSON object that contains the results of the query. The results vary depending on the type of activity (ActivityType). For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey activity, and provides information about that query.',
  })

export type JourneyExecutionActivityMetricsResponse = z.infer<
  typeof JourneyExecutionActivityMetricsResponseSchema
>

export const GetJourneyExecutionActivityMetricsResponseSchema = z.object({
  JourneyExecutionActivityMetricsResponse: JourneyExecutionActivityMetricsResponseSchema,
})

export type GetJourneyExecutionActivityMetricsResponse = z.infer<
  typeof GetJourneyExecutionActivityMetricsResponseSchema
>

export const JourneyExecutionMetricsResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the application that the metric applies to.',
        }),
    ),
    JourneyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the journey that the metric applies to.' }),
    ),
    LastEvaluatedTime: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the journey and updated the data for the metric.',
        }),
    ),
    Metrics: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A JSON object that contains the results of the query. For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com//pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey, and provides information about that query.',
  })

export type JourneyExecutionMetricsResponse = z.infer<typeof JourneyExecutionMetricsResponseSchema>

export const GetJourneyExecutionMetricsResponseSchema = z.object({
  JourneyExecutionMetricsResponse: JourneyExecutionMetricsResponseSchema,
})

export type GetJourneyExecutionMetricsResponse = z.infer<
  typeof GetJourneyExecutionMetricsResponseSchema
>

export const PushNotificationTemplateResponseSchema = z
  .object({
    ADM: z
      .intersection(
        AndroidPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              "The message template that's used for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          }),
      )
      .exactOptional(),
    APNS: z
      .intersection(
        APNSPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              "The message template that's used for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      )
      .exactOptional(),
    Baidu: z
      .intersection(
        AndroidPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              "The message template that's used for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was created.',
        }),
    ),
    Default: z
      .intersection(
        DefaultPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description: "The default message template that's used for push notification channels.",
          }),
      )
      .exactOptional(),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          }),
      )
      .exactOptional(),
    GCM: z
      .intersection(
        AndroidPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              "The message template that's used for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was last modified.',
        }),
    ),
    RecommenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the recommender model that's used by the message template.",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the message template.' }),
      )
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the message template.' }),
    ),
    TemplateType: z.intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of channel that the message template is designed for. For a push notification template, this value is PUSH.',
        }),
    ),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  })

export type PushNotificationTemplateResponse = z.infer<
  typeof PushNotificationTemplateResponseSchema
>

export const GetPushTemplateResponseSchema = z.object({
  PushNotificationTemplateResponse: PushNotificationTemplateResponseSchema,
})

export type GetPushTemplateResponse = z.infer<typeof GetPushTemplateResponseSchema>

export const GetRecommenderConfigurationResponseSchema = z.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type GetRecommenderConfigurationResponse = z.infer<
  typeof GetRecommenderConfigurationResponseSchema
>

export const ListOfRecommenderConfigurationResponseSchema = z.array(
  RecommenderConfigurationResponseSchema,
)

export type ListOfRecommenderConfigurationResponse = z.infer<
  typeof ListOfRecommenderConfigurationResponseSchema
>

export const ListRecommenderConfigurationsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfRecommenderConfigurationResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each recommender model configuration that's associated with your Amazon Pinpoint account.",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
  })

export type ListRecommenderConfigurationsResponse = z.infer<
  typeof ListRecommenderConfigurationsResponseSchema
>

export const GetRecommenderConfigurationsResponseSchema = z.object({
  ListRecommenderConfigurationsResponse: ListRecommenderConfigurationsResponseSchema,
})

export type GetRecommenderConfigurationsResponse = z.infer<
  typeof GetRecommenderConfigurationsResponseSchema
>

export const GetSegmentResponseSchema = z.object({ SegmentResponse: SegmentResponseSchema })

export type GetSegmentResponse = z.infer<typeof GetSegmentResponseSchema>

export const GetSegmentExportJobsResponseSchema = z.object({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export type GetSegmentExportJobsResponse = z.infer<typeof GetSegmentExportJobsResponseSchema>

export const GetSegmentImportJobsResponseSchema = z.object({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export type GetSegmentImportJobsResponse = z.infer<typeof GetSegmentImportJobsResponseSchema>

export const GetSegmentVersionResponseSchema = z.object({ SegmentResponse: SegmentResponseSchema })

export type GetSegmentVersionResponse = z.infer<typeof GetSegmentVersionResponseSchema>

export const ListOfSegmentResponseSchema = z.array(SegmentResponseSchema)

export type ListOfSegmentResponse = z.infer<typeof ListOfSegmentResponseSchema>

export const SegmentsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfSegmentResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each segment that's associated with the application (Segments resource) or each version of a segment that's associated with the application (Segment Versions resource).",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about all the segments that are associated with an application.',
  })

export type SegmentsResponse = z.infer<typeof SegmentsResponseSchema>

export const GetSegmentVersionsResponseSchema = z.object({
  SegmentsResponse: SegmentsResponseSchema,
})

export type GetSegmentVersionsResponse = z.infer<typeof GetSegmentVersionsResponseSchema>

export const GetSegmentsResponseSchema = z.object({ SegmentsResponse: SegmentsResponseSchema })

export type GetSegmentsResponse = z.infer<typeof GetSegmentsResponseSchema>

export const GetSmsChannelResponseSchema = z.object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export type GetSmsChannelResponse = z.infer<typeof GetSmsChannelResponseSchema>

export const SMSTemplateResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message body that's used in text messages that are based on the message template.",
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was created.',
        }),
    ),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was last modified.',
        }),
    ),
    RecommenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the recommender model that's used by the message template.",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the message template.' }),
      )
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the message template.' }),
    ),
    TemplateType: z.intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of channel that the message template is designed for. For an SMS template, this value is SMS.',
        }),
    ),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  })

export type SMSTemplateResponse = z.infer<typeof SMSTemplateResponseSchema>

export const GetSmsTemplateResponseSchema = z.object({
  SMSTemplateResponse: SMSTemplateResponseSchema,
})

export type GetSmsTemplateResponse = z.infer<typeof GetSmsTemplateResponseSchema>

export const GetUserEndpointsResponseSchema = z.object({
  EndpointsResponse: EndpointsResponseSchema,
})

export type GetUserEndpointsResponse = z.infer<typeof GetUserEndpointsResponseSchema>

export const GetVoiceChannelResponseSchema = z.object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type GetVoiceChannelResponse = z.infer<typeof GetVoiceChannelResponseSchema>

export const VoiceTemplateResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The text of the script that's used in messages that are based on the message template, in plain text format.",
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was created.',
        }),
    ),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The code for the language that\'s used when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was last modified.',
        }),
    ),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the message template.' }),
      )
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the message template.' }),
    ),
    TemplateType: z.intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of channel that the message template is designed for. For a voice template, this value is VOICE.',
        }),
    ),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
          }),
      )
      .exactOptional(),
    VoiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the voice that\'s used when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  })

export type VoiceTemplateResponse = z.infer<typeof VoiceTemplateResponseSchema>

export const GetVoiceTemplateResponseSchema = z.object({
  VoiceTemplateResponse: VoiceTemplateResponseSchema,
})

export type GetVoiceTemplateResponse = z.infer<typeof GetVoiceTemplateResponseSchema>

export const ListOfJourneyResponseSchema = z.array(JourneyResponseSchema)

export type ListOfJourneyResponse = z.infer<typeof ListOfJourneyResponseSchema>

export const JourneysResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfJourneyResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each journey that's associated with the application.",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status, configuration, and other settings for all the journeys that are associated with an application.',
  })

export type JourneysResponse = z.infer<typeof JourneysResponseSchema>

export const ListJourneysResponseSchema = z.object({ JourneysResponse: JourneysResponseSchema })

export type ListJourneysResponse = z.infer<typeof ListJourneysResponseSchema>

export const TagsModelSchema = z
  .object({
    tags: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
  })

export type TagsModel = z.infer<typeof TagsModelSchema>

export const ListTagsForResourceResponseSchema = z.object({ TagsModel: TagsModelSchema })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TemplateVersionResponseSchema = z
  .object({
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date, in ISO 8601 format, when the version of the message template was created.',
        }),
    ),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A JSON object that specifies the default values that are used for message variables in the version of the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date, in ISO 8601 format, when the version of the message template was last modified.',
        }),
    ),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The custom description of the version of the message template.' }),
      )
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the message template.' }),
    ),
    TemplateType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
        }),
    ),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the version of the message template. This value is an integer that Amazon Pinpoint automatically increments and assigns to each new version of a template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a specific version of a message template.' })

export type TemplateVersionResponse = z.infer<typeof TemplateVersionResponseSchema>

export const ListOfTemplateVersionResponseSchema = z.array(TemplateVersionResponseSchema)

export type ListOfTemplateVersionResponse = z.infer<typeof ListOfTemplateVersionResponseSchema>

export const TemplateVersionsResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfTemplateVersionResponseSchema,
      z
        .any()
        .meta({
          description: 'An array of responses, one for each version of the message template.',
        }),
    ),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message that's returned from the API for the request to retrieve information about all the versions of the message template.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
    RequestID: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the request to retrieve information about all the versions of the message template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about all the versions of a specific message template.',
  })

export type TemplateVersionsResponse = z.infer<typeof TemplateVersionsResponseSchema>

export const ListTemplateVersionsResponseSchema = z.object({
  TemplateVersionsResponse: TemplateVersionsResponseSchema,
})

export type ListTemplateVersionsResponse = z.infer<typeof ListTemplateVersionsResponseSchema>

export const TemplateResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the message template. This value isn't included in a TemplateResponse object. To retrieve the ARN of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the ARN for.",
          }),
      )
      .exactOptional(),
    CreationDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was created.',
        }),
    ),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The JSON object that specifies the default values that are used for message variables in the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The date, in ISO 8601 format, when the message template was last modified.',
        }),
    ),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              "A map of key-value pairs that identifies the tags that are associated with the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The custom description of the message template. This value isn't included in a TemplateResponse object. To retrieve the description of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the description for.",
          }),
      )
      .exactOptional(),
    TemplateName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the message template.' }),
    ),
    TemplateType: z.intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
        }),
    ),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier, as an integer, for the active version of the message template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about a message template that's associated with your Amazon Pinpoint account.",
  })

export type TemplateResponse = z.infer<typeof TemplateResponseSchema>

export const ListOfTemplateResponseSchema = z.array(TemplateResponseSchema)

export type ListOfTemplateResponse = z.infer<typeof ListOfTemplateResponseSchema>

export const TemplatesResponseSchema = z
  .object({
    Item: z.intersection(
      ListOfTemplateResponseSchema,
      z
        .any()
        .meta({
          description:
            "An array of responses, one for each message template that's associated with your Amazon Pinpoint account and meets any filter criteria that you specified in the request.",
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about all the message templates that are associated with your Amazon Pinpoint account.',
  })

export type TemplatesResponse = z.infer<typeof TemplatesResponseSchema>

export const ListTemplatesResponseSchema = z.object({ TemplatesResponse: TemplatesResponseSchema })

export type ListTemplatesResponse = z.infer<typeof ListTemplatesResponseSchema>

export const NumberValidateResponseSchema = z
  .object({
    Carrier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The carrier or service provider that the phone number is currently registered with. In some countries and regions, this value may be the carrier or service provider that the phone number was originally registered with.',
          }),
      )
      .exactOptional(),
    City: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the city where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    CleansedPhoneNumberE164: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cleansed phone number, in E.164 format, for the location where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    CleansedPhoneNumberNational: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cleansed phone number, in the format for the location where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the country or region where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    CountryCodeIso2: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    CountryCodeNumeric: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The numeric code for the country or region where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    County: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the county where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    OriginalCountryCodeIso2: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The two-character code, in ISO 3166-1 alpha-2 format, that was sent in the request body.',
          }),
      )
      .exactOptional(),
    OriginalPhoneNumber: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The phone number that was sent in the request body.' }),
      )
      .exactOptional(),
    PhoneType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the phone type. Valid values are: MOBILE, LANDLINE, VOIP,\n                  INVALID, PREPAID, and OTHER.',
          }),
      )
      .exactOptional(),
    PhoneTypeCode: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The phone type, represented by an integer. Valid values are: 0 (mobile), 1 (landline), 2 (VoIP), 3 (invalid), 4 (other), and 5 (prepaid).',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone for the location where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    ZipCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The postal or ZIP code for the location where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a phone number.' })

export type NumberValidateResponse = z.infer<typeof NumberValidateResponseSchema>

export const PhoneNumberValidateResponseSchema = z.object({
  NumberValidateResponse: NumberValidateResponseSchema,
})

export type PhoneNumberValidateResponse = z.infer<typeof PhoneNumberValidateResponseSchema>

export const PutEventStreamResponseSchema = z.object({ EventStream: EventStreamSchema })

export type PutEventStreamResponse = z.infer<typeof PutEventStreamResponseSchema>

export const EndpointItemResponseSchema = z
  .object({
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The custom message that's returned in the response as a result of processing the endpoint data.",
          }),
      )
      .exactOptional(),
    StatusCode: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The status code that's returned in the response as a result of processing the endpoint data.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the status code and message that result from processing data for an endpoint.',
  })

export type EndpointItemResponse = z.infer<typeof EndpointItemResponseSchema>

export const EventItemResponseSchema = z
  .object({
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A custom message that's returned in the response as a result of processing the event.",
          }),
      )
      .exactOptional(),
    StatusCode: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The status code that's returned in the response as a result of processing the event. Possible values are: 202, for events that were accepted; and, 400, for events that weren't valid.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the status code and message that result from processing an event.',
  })

export type EventItemResponse = z.infer<typeof EventItemResponseSchema>

export const MapOfEventItemResponseSchema = z.record(z.string(), EventItemResponseSchema)

export type MapOfEventItemResponse = z.infer<typeof MapOfEventItemResponseSchema>

export const ItemResponseSchema = z
  .object({
    EndpointItemResponse: z
      .intersection(
        EndpointItemResponseSchema,
        z
          .any()
          .meta({
            description: 'The response that was received after the endpoint data was accepted.',
          }),
      )
      .exactOptional(),
    EventsItemResponse: z
      .intersection(
        MapOfEventItemResponseSchema,
        z
          .any()
          .meta({
            description:
              'A multipart response object that contains a key and a value for each event in the request. In each object, the event ID is the key and an EventItemResponse object is the value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the results of a request to create or update an endpoint that's associated with an event.",
  })

export type ItemResponse = z.infer<typeof ItemResponseSchema>

export const MapOfItemResponseSchema = z.record(z.string(), ItemResponseSchema)

export type MapOfItemResponse = z.infer<typeof MapOfItemResponseSchema>

export const EventsResponseSchema = z
  .object({
    Results: z
      .intersection(
        MapOfItemResponseSchema,
        z
          .any()
          .meta({
            description:
              "A map that contains a multipart response for each endpoint. For each item in this object, the endpoint ID is the key and the item response is the value. If no item response exists, the value can also be one of the following: 202, the request was processed successfully; or 400, the payload wasn't valid or required fields were missing.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about endpoints and the events that they're associated with.",
  })

export type EventsResponse = z.infer<typeof EventsResponseSchema>

export const PutEventsResponseSchema = z.object({ EventsResponse: EventsResponseSchema })

export type PutEventsResponse = z.infer<typeof PutEventsResponseSchema>

export const PublicEndpointSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the recipient, such as a device token, email address, or mobile phone number.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom attributes that describe the endpoint by associating a name with an array of values. You can use these attributes as filter criteria when you create segments.',
          }),
      )
      .exactOptional(),
    ChannelType: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              "The channel that's used when sending messages or push notifications to the endpoint.",
          }),
      )
      .exactOptional(),
    Demographic: z
      .intersection(
        EndpointDemographicSchema,
        z
          .any()
          .meta({
            description:
              'The demographic information for the endpoint, such as the time zone and platform.',
          }),
      )
      .exactOptional(),
    EffectiveDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the endpoint was last updated.',
          }),
      )
      .exactOptional(),
    EndpointStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        EndpointLocationSchema,
        z.any().meta({ description: 'The geographic information for the endpoint.' }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MapOfDoubleSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          }),
      )
      .exactOptional(),
    OptOut: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: "A unique identifier that's generated each time the endpoint is updated.",
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        EndpointUserSchema,
        z
          .any()
          .meta({
            description:
              "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the properties and attributes of an endpoint that's associated with an event.",
  })

export type PublicEndpoint = z.infer<typeof PublicEndpointSchema>

export const SessionSchema = z
  .object({
    Duration: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration of the session, in milliseconds.' }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the session.' }),
    ),
    StartTimestamp: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time when the session began.' }),
    ),
    StopTimestamp: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time when the session ended.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a session.' })

export type Session = z.infer<typeof SessionSchema>

export const EventSchema = z
  .object({
    AppPackageName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The package name of the app that's recording the event." }),
      )
      .exactOptional(),
    AppTitle: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The title of the app that's recording the event." }),
      )
      .exactOptional(),
    AppVersionCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The version number of the app that's recording the event." }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description: 'One or more custom attributes that are associated with the event.',
          }),
      )
      .exactOptional(),
    ClientSdkVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: "The version of the SDK that's running on the client device." }),
      )
      .exactOptional(),
    EventType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the event.' }),
    ),
    Metrics: z
      .intersection(
        MapOfDoubleSchema,
        z
          .any()
          .meta({ description: 'One or more custom metrics that are associated with the event.' }),
      )
      .exactOptional(),
    SdkName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name of the SDK that's being used to record the event." }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        SessionSchema,
        z.any().meta({ description: 'Information about the session in which the event occurred.' }),
      )
      .exactOptional(),
    Timestamp: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The date and time, in ISO 8601 format, when the event occurred.' }),
    ),
  })
  .meta({
    description: 'Specifies information about an event that reports data to Amazon Pinpoint.',
  })

export type Event = z.infer<typeof EventSchema>

export const MapOfEventSchema = z.record(z.string(), EventSchema)

export type MapOfEvent = z.infer<typeof MapOfEventSchema>

export const EventsBatchSchema = z
  .object({
    Endpoint: z.intersection(
      PublicEndpointSchema,
      z
        .any()
        .meta({
          description: 'A set of properties and attributes that are associated with the endpoint.',
        }),
    ),
    Events: z.intersection(
      MapOfEventSchema,
      z.any().meta({ description: 'A set of properties that are associated with the event.' }),
    ),
  })
  .meta({ description: 'Specifies a batch of endpoints and events to process.' })

export type EventsBatch = z.infer<typeof EventsBatchSchema>

export const MapOfEventsBatchSchema = z.record(z.string(), EventsBatchSchema)

export type MapOfEventsBatch = z.infer<typeof MapOfEventsBatchSchema>

export const AttributesResourceSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the application.' }),
    ),
    AttributeType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of attribute or attributes that were removed from the endpoints. Valid values are:</p> <ul><li><p>endpoint-custom-attributes - Custom attributes that describe endpoints.</p></li> <li><p>endpoint-metric-attributes - Custom metrics that your app reports to Amazon Pinpoint for endpoints.</p></li> <li><p>endpoint-user-attributes - Custom attributes that describe users.</p></li></ul>',
        }),
    ),
    Attributes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'An array that specifies the names of the attributes that were removed from the endpoints.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the type and the names of attributes that were removed from all the endpoints that are associated with an application.',
  })

export type AttributesResource = z.infer<typeof AttributesResourceSchema>

export const RemoveAttributesResponseSchema = z.object({
  AttributesResource: AttributesResourceSchema,
})

export type RemoveAttributesResponse = z.infer<typeof RemoveAttributesResponseSchema>

export const DeliveryStatusSchema = z.enum([
  'SUCCESSFUL',
  'THROTTLED',
  'TEMPORARY_FAILURE',
  'PERMANENT_FAILURE',
  'UNKNOWN_FAILURE',
  'OPT_OUT',
  'DUPLICATE',
])

export type DeliveryStatus = z.infer<typeof DeliveryStatusSchema>

export const EndpointMessageResultSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The endpoint address that the message was delivered to.' }),
      )
      .exactOptional(),
    DeliveryStatus: z.intersection(
      DeliveryStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>OPT_OUT - The user who's associated with the endpoint has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint. Amazon Pinpoint won't attempt to send the message again.</p></li>    <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
        }),
    ),
    MessageId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the message that was sent.' }),
      )
      .exactOptional(),
    StatusCode: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The downstream service status code for delivering the message.' }),
    ),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for delivering the message.' }),
      )
      .exactOptional(),
    UpdatedToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the delivery status and results of sending a message directly to an endpoint.',
  })

export type EndpointMessageResult = z.infer<typeof EndpointMessageResultSchema>

export const MapOfEndpointMessageResultSchema = z.record(z.string(), EndpointMessageResultSchema)

export type MapOfEndpointMessageResult = z.infer<typeof MapOfEndpointMessageResultSchema>

export const MessageResultSchema = z
  .object({
    DeliveryStatus: z.intersection(
      DeliveryStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>OPT_OUT - The user who's associated with the endpoint address has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint address.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint address.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
        }),
    ),
    MessageId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the message that was sent.' }),
      )
      .exactOptional(),
    StatusCode: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The downstream service status code for delivering the message.' }),
    ),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for delivering the message.' }),
      )
      .exactOptional(),
    UpdatedToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the results of sending a message directly to an endpoint address.',
  })

export type MessageResult = z.infer<typeof MessageResultSchema>

export const MapOfMessageResultSchema = z.record(z.string(), MessageResultSchema)

export type MapOfMessageResult = z.infer<typeof MapOfMessageResultSchema>

export const MessageResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the application that was used to send the message.',
        }),
    ),
    EndpointResult: z
      .intersection(
        MapOfEndpointMessageResultSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains a multipart response for each address that the message was sent to. In the map, the endpoint ID is the key and the result is the value.',
          }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the original request that the message was delivered for.',
          }),
      )
      .exactOptional(),
    Result: z
      .intersection(
        MapOfMessageResultSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains a multipart response for each address (email address, phone number, or push notification token) that the message was sent to. In the map, the address is the key and the result is the value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the results of a request to send a message to an endpoint address.',
  })

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const SendMessagesResponseSchema = z.object({ MessageResponse: MessageResponseSchema })

export type SendMessagesResponse = z.infer<typeof SendMessagesResponseSchema>

export const AddressConfigurationSchema = z
  .object({
    BodyOverride: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message body to use instead of the default message body. This value overrides the default message body.',
          }),
      )
      .exactOptional(),
    ChannelType: z
      .intersection(
        ChannelTypeSchema,
        z.any().meta({ description: 'The channel to use when sending the message.' }),
      )
      .exactOptional(),
    Context: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that maps custom attributes to attributes for the address and is attached to the message. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A map of the message variables to merge with the variables specified by properties of the DefaultMessage object. The variables specified in this map take precedence over all other variables.',
          }),
      )
      .exactOptional(),
    TitleOverride: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message title to use instead of the default message title. This value overrides the default message title.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies address-based configuration settings for a message that's sent directly to an endpoint.",
  })

export type AddressConfiguration = z.infer<typeof AddressConfigurationSchema>

export const MapOfAddressConfigurationSchema = z.record(z.string(), AddressConfigurationSchema)

export type MapOfAddressConfiguration = z.infer<typeof MapOfAddressConfigurationSchema>

export const EndpointSendConfigurationSchema = z
  .object({
    BodyOverride: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The body of the message. If specified, this value overrides the default message body.',
          }),
      )
      .exactOptional(),
    Context: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of custom attributes to attach to the message for the address. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A map of the message variables to merge with the variables specified for the default message (DefaultMessage.Substitutions). The variables specified in this map take precedence over all other variables.',
          }),
      )
      .exactOptional(),
    TitleOverride: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The title or subject line of the message. If specified, this value overrides the default message title or subject line.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the content, including message variables and attributes, to use in a message that's sent directly to an endpoint.",
  })

export type EndpointSendConfiguration = z.infer<typeof EndpointSendConfigurationSchema>

export const MapOfEndpointSendConfigurationSchema = z.record(
  z.string(),
  EndpointSendConfigurationSchema,
)

export type MapOfEndpointSendConfiguration = z.infer<typeof MapOfEndpointSendConfigurationSchema>

export const ADMMessageSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The body of the notification message.' }),
      )
      .exactOptional(),
    ConsolidationKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An arbitrary string that indicates that multiple messages are logically the same and that Amazon Device Messaging (ADM) can drop previously enqueued messages in favor of this message.',
          }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          }),
      )
      .exactOptional(),
    ExpiresAfter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The amount of time, in seconds, that ADM should store the message if the recipient's device is offline. Amazon Pinpoint specifies this value in the expiresAfter parameter when it sends the notification message to ADM.",
          }),
      )
      .exactOptional(),
    IconReference: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The icon image name of the asset saved in your app.' }),
      )
      .exactOptional(),
    ImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the large icon image to display in the content view of the push notification.',
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of an image to display in the push notification.' }),
      )
      .exactOptional(),
    MD5: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, MD5 checksum of the value specified by the Data property. ADM uses the MD5 value to verify the integrity of the data.',
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          }),
      )
      .exactOptional(),
    SilentPush: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
          }),
      )
      .exactOptional(),
    SmallImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the small icon image to display in the status bar and the content view of the push notification.',
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to display above the notification message on the recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the ADM (Amazon Device Messaging) channel.",
  })

export type ADMMessage = z.infer<typeof ADMMessageSchema>

export const APNSMessageSchema = z
  .object({
    APNSPushType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of push notification to send. Valid values are:</p> <ul><li><p>alert - For a standard notification that's displayed on recipients' devices and prompts a recipient to interact with the notification.</p></li> <li><p>background - For a silent notification that delivers content in the background and isn't displayed on recipients' devices.</p></li> <li><p>complication - For a notification that contains update information for an app’s complication timeline.</p></li> <li><p>fileprovider - For a notification that signals changes to a File Provider extension.</p></li> <li><p>mdm - For a notification that tells managed devices to contact the MDM server.</p></li> <li><p>voip - For a notification that provides information about an incoming VoIP call.</p></li></ul> <p>Amazon Pinpoint specifies this value in the apns-push-type request header when it sends the notification message to APNs. If you don't specify a value for this property, Amazon Pinpoint sets the value to alert or background automatically, based on the value that you specify for the SilentPush or RawContent property of the message.</p> <p>For more information about the apns-push-type request header, see <a href=\"https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/sending_notification_requests_to_apns\">Sending Notification Requests to APNs</a> on the Apple Developer website.</p>",
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Badge: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The key that indicates whether and how to modify the badge of your app's icon when the recipient receives the push notification. If this key isn't included in the dictionary, the badge doesn't change. To remove the badge, set this value to 0.",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The body of the notification message.' }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key that indicates the notification type for the push notification. This key is a value that's defined by the identifier property of one of your app's registered categories.",
          }),
      )
      .exactOptional(),
    CollapseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An arbitrary identifier that, if assigned to multiple messages, APNs uses to coalesce the messages into a single push notification instead of delivering each message individually. This value can't exceed 64 bytes.</p> <p>Amazon Pinpoint specifies this value in the apns-collapse-id request header when it sends the notification message to APNs.</p>",
          }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON payload to use for a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          }),
      )
      .exactOptional(),
    MediaUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The URL of an image or video to display in the push notification.',
          }),
      )
      .exactOptional(),
    PreferredAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The authentication method that you want Amazon Pinpoint to use when authenticating with APNs, CERTIFICATE or TOKEN.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>para>5 - Low priority, the notification might be delayed, delivered as part of a group, or throttled.</p>/listitem> <li><p>10 - High priority, the notification is sent immediately. This is the default value. A high priority notification should trigger an alert, play a sound, or badge your app's icon on the recipient's device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the apns-priority request header when it sends the notification message to APNs.</p> <p>The equivalent values for Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), are normal, for 5, and high, for 10. If you specify an FCM value for this property, Amazon Pinpoint accepts and converts the value to the corresponding APNs value.</p>",
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. The value of the content-available key has to be an integer, and can only be 0 or 1. If you\'re sending a standard notification, set the value of content-available to 0. If you\'re sending a silent (background) notification, set the value of content-available to 1. Additionally, silent notification payloads can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p></note>',
          }),
      )
      .exactOptional(),
    SilentPush: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the notification is a silent push notification. A silent (or background) push notification isn\'t displayed on recipients\' devices. You can use silent push notifications to make small updates to your app, or to display messages in an in-app message center.</p> <p>Amazon Pinpoint uses this property to determine the correct value for the apns-push-type request header when it sends the notification message to APNs. If you specify a value of true for this property, Amazon Pinpoint sets the value for the apns-push-type header field to background.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. For silent (background) notifications, set the value of content-available to 1. Additionally, the message payload for a silent notification can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p> <p>Apple has indicated that they will throttle "excessive" background notifications based on current traffic volumes. To prevent your notifications being throttled, Apple recommends that you send no more than 3 silent push notifications to each recipient per hour.</p></note>',
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key for the sound to play when the recipient receives the push notification. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the notification message. You can override these default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    ThreadId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The key that represents your app-specific identifier for grouping notifications. If you provide a Notification Content app extension, you can use this value to group your notifications together.',
          }),
      )
      .exactOptional(),
    TimeToLive: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time, in seconds, that APNs should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If this value is 0, APNs treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>Amazon Pinpoint specifies this value in the apns-expiration request header when it sends the notification message to APNs.</p>",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to display above the notification message on the recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the APNs (Apple Push Notification service) channel.",
  })

export type APNSMessage = z.infer<typeof APNSMessageSchema>

export const BaiduMessageSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The body of the notification message.' }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          }),
      )
      .exactOptional(),
    IconReference: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The icon image name of the asset saved in your app.' }),
      )
      .exactOptional(),
    ImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the large icon image to display in the content view of the push notification.',
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of an image to display in the push notification.' }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          }),
      )
      .exactOptional(),
    SilentPush: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
          }),
      )
      .exactOptional(),
    SmallImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the small icon image to display in the status bar and the content view of the push notification.',
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    TimeToLive: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The amount of time, in seconds, that the Baidu Cloud Push service should store the message if the recipient's device is offline. The default value and maximum supported time is 604,800 seconds (7 days).",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to display above the notification message on the recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the Baidu (Baidu Cloud Push) channel.",
  })

export type BaiduMessage = z.infer<typeof BaiduMessageSchema>

export const DefaultMessageSchema = z
  .object({
    Body: z
      .intersection(StringSchema, z.any().meta({ description: 'The default body of the message.' }))
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the message. You can override these default variables with individual address variables.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the default message for all channels.' })

export type DefaultMessage = z.infer<typeof DefaultMessageSchema>

export const DefaultPushNotificationMessageSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default body of the notification message.' }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data payload to use for the default push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          }),
      )
      .exactOptional(),
    SilentPush: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the default notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or delivering messages to an in-app notification center.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The default title to display above the notification message on a recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The default URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the default settings and content for a push notification that's sent directly to an endpoint.",
  })

export type DefaultPushNotificationMessage = z.infer<typeof DefaultPushNotificationMessageSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const RawEmailSchema = z
  .object({
    Data: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              'The email message, represented as a raw MIME message. The entire message must be base64 encoded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the contents of an email message, represented as a raw MIME message.',
  })

export type RawEmail = z.infer<typeof RawEmailSchema>

export const SimpleEmailPartSchema = z
  .object({
    Charset: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The applicable character set for the message content.' }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The textual data of the message content.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the subject or body of an email message, represented as textual email data and the applicable character set.',
  })

export type SimpleEmailPart = z.infer<typeof SimpleEmailPartSchema>

export const SimpleEmailSchema = z
  .object({
    HtmlPart: z
      .intersection(
        SimpleEmailPartSchema,
        z
          .any()
          .meta({
            description:
              'The body of the email message, in HTML format. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        SimpleEmailPartSchema,
        z.any().meta({ description: 'The subject line, or title, of the email.' }),
      )
      .exactOptional(),
    TextPart: z
      .intersection(
        SimpleEmailPartSchema,
        z
          .any()
          .meta({
            description:
              "The body of the email message, in plain text format. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the contents of an email message, composed of a subject, a text part, and an HTML part.',
  })

export type SimpleEmail = z.infer<typeof SimpleEmailSchema>

export const EmailMessageSchema = z
  .object({
    Body: z
      .intersection(StringSchema, z.any().meta({ description: 'The body of the email message.' }))
      .exactOptional(),
    FeedbackForwardingAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The email address to forward bounces and complaints to, if feedback forwarding is enabled.',
          }),
      )
      .exactOptional(),
    FromAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The verified email address to send the email message from. The default value is the FromAddress specified for the email channel.',
          }),
      )
      .exactOptional(),
    RawEmail: z
      .intersection(
        RawEmailSchema,
        z.any().meta({ description: 'The email message, represented as a raw MIME message.' }),
      )
      .exactOptional(),
    ReplyToAddresses: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The reply-to email address(es) for the email message. If a recipient replies to the email, each reply-to address receives the reply.',
          }),
      )
      .exactOptional(),
    SimpleEmail: z
      .intersection(
        SimpleEmailSchema,
        z
          .any()
          .meta({
            description: 'The email message, composed of a subject, a text part, and an HTML part.',
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the email message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the default settings and content for a one-time email message that's sent directly to an endpoint.",
  })

export type EmailMessage = z.infer<typeof EmailMessageSchema>

export const GCMMessageSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The body of the notification message.' }),
      )
      .exactOptional(),
    CollapseKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An arbitrary string that identifies a group of messages that can be collapsed to ensure that only the last message is sent when delivery can resume. This helps avoid sending too many instances of the same messages when the recipient's device comes online again or becomes active.</p> <p>Amazon Pinpoint specifies this value in the Firebase Cloud Messaging (FCM) collapse_key parameter when it sends the notification message to FCM.</p>",
          }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
          }),
      )
      .exactOptional(),
    IconReference: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The icon image name of the asset saved in your app.' }),
      )
      .exactOptional(),
    ImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the large icon image to display in the content view of the push notification.',
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of an image to display in the push notification.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>para>normal - The notification might be delayed. Delivery is optimized for battery usage on the recipient's device. Use this value unless immediate delivery is required.</p>/listitem> <li><p>high - The notification is sent immediately and might wake a sleeping device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the FCM priority parameter when it sends the notification message to FCM.</p> <p>The equivalent values for Apple Push Notification service (APNs) are 5, for normal, and 10, for high. If you specify an APNs value for this property, Amazon Pinpoint accepts and converts the value to the corresponding FCM value.</p>",
          }),
      )
      .exactOptional(),
    RawContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
          }),
      )
      .exactOptional(),
    RestrictedPackageName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The package name of the application where registration tokens must match in order for the recipient to receive the message.',
          }),
      )
      .exactOptional(),
    SilentPush: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
          }),
      )
      .exactOptional(),
    SmallImageIconUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the small icon image to display in the status bar and the content view of the push notification.',
          }),
      )
      .exactOptional(),
    Sound: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    TimeToLive: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time, in seconds, that FCM should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If you don't specify this value, FCM defaults to the maximum value, which is 2,419,200 seconds (28 days).</p> <p>Amazon Pinpoint specifies this value in the FCM time_to_live parameter when it sends the notification message to FCM.</p>",
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The title to display above the notification message on the recipient's device.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the GCM channel. The GCM channel enables Amazon Pinpoint to send messages to the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.",
  })

export type GCMMessage = z.infer<typeof GCMMessageSchema>

export const SMSMessageSchema = z
  .object({
    Body: z
      .intersection(StringSchema, z.any().meta({ description: 'The body of the SMS message.' }))
      .exactOptional(),
    Keyword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The SMS program name that you provided to AWS Support when you requested your dedicated number.',
          }),
      )
      .exactOptional(),
    MediaUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This field is reserved for future use.' }),
      )
      .exactOptional(),
    MessageType: z
      .intersection(
        MessageTypeSchema,
        z
          .any()
          .meta({
            description:
              "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
          }),
      )
      .exactOptional(),
    OriginationNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The number to send the SMS message from. This value should be one of the dedicated long or short codes that's assigned to your AWS account. If you don't specify a long or short code, Amazon Pinpoint assigns a random long code to the SMS message and sends the message from that code.",
          }),
      )
      .exactOptional(),
    SenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The sender ID to display as the sender of the message on a recipient's device. Support for sender IDs varies by country or region.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The message variables to use in the SMS message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    EntityId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
          }),
      )
      .exactOptional(),
    TemplateId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The template ID received from the regulatory body for sending SMS in your country.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the default settings for a one-time SMS message that's sent directly to an endpoint.",
  })

export type SMSMessage = z.infer<typeof SMSMessageSchema>

export const VoiceMessageSchema = z
  .object({
    Body: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The text of the script to use for the voice message.' }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The code for the language to use when synthesizing the text of the message script. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    OriginationNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The long code to send the voice message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code in E.164 format, for example +12065550100, to ensure prompt and accurate delivery of the message.",
          }),
      )
      .exactOptional(),
    Substitutions: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The default message variables to use in the voice message. You can override the default variables with individual address variables.',
          }),
      )
      .exactOptional(),
    VoiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the voice to use when delivering the message. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the settings for a one-time voice message that's sent directly to an endpoint through the voice channel.",
  })

export type VoiceMessage = z.infer<typeof VoiceMessageSchema>

export const DirectMessageConfigurationSchema = z
  .object({
    ADMMessage: z
      .intersection(
        ADMMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default push notification message for the ADM (Amazon Device Messaging) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          }),
      )
      .exactOptional(),
    APNSMessage: z
      .intersection(
        APNSMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default push notification message for the APNs (Apple Push Notification service) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          }),
      )
      .exactOptional(),
    BaiduMessage: z
      .intersection(
        BaiduMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default push notification message for the Baidu (Baidu Cloud Push) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          }),
      )
      .exactOptional(),
    DefaultMessage: z
      .intersection(
        DefaultMessageSchema,
        z.any().meta({ description: 'The default message for all channels.' }),
      )
      .exactOptional(),
    DefaultPushNotificationMessage: z
      .intersection(
        DefaultPushNotificationMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default push notification message for all push notification channels.',
          }),
      )
      .exactOptional(),
    EmailMessage: z
      .intersection(
        EmailMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default message for the email channel. This message overrides the default message (DefaultMessage).',
          }),
      )
      .exactOptional(),
    GCMMessage: z
      .intersection(
        GCMMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default push notification message for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message overrides the default push notification message (DefaultPushNotificationMessage).',
          }),
      )
      .exactOptional(),
    SMSMessage: z
      .intersection(
        SMSMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default message for the SMS channel. This message overrides the default message (DefaultMessage).',
          }),
      )
      .exactOptional(),
    VoiceMessage: z
      .intersection(
        VoiceMessageSchema,
        z
          .any()
          .meta({
            description:
              'The default message for the voice channel. This message overrides the default message (DefaultMessage).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings and content for the default message and any default messages that you tailored for specific channels.',
  })

export type DirectMessageConfiguration = z.infer<typeof DirectMessageConfigurationSchema>

export const SendOTPMessageResponseSchema = z.object({ MessageResponse: MessageResponseSchema })

export type SendOTPMessageResponse = z.infer<typeof SendOTPMessageResponseSchema>

export const MapOfMapOfEndpointMessageResultSchema = z.record(
  z.string(),
  MapOfEndpointMessageResultSchema,
)

export type MapOfMapOfEndpointMessageResult = z.infer<typeof MapOfMapOfEndpointMessageResultSchema>

export const SendUsersMessageResponseSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the application that was used to send the message.',
        }),
    ),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier that was assigned to the message request.' }),
      )
      .exactOptional(),
    Result: z
      .intersection(
        MapOfMapOfEndpointMessageResultSchema,
        z
          .any()
          .meta({
            description:
              'An object that indicates which endpoints the message was sent to, for each user. The object lists user IDs and, for each user ID, provides the endpoint IDs that the message was sent to. For each endpoint ID, it provides an EndpointMessageResult object.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about which users and endpoints a message was sent to.',
  })

export type SendUsersMessageResponse = z.infer<typeof SendUsersMessageResponseSchema>

export const SendUsersMessagesResponseSchema = z.object({
  SendUsersMessageResponse: SendUsersMessageResponseSchema,
})

export type SendUsersMessagesResponse = z.infer<typeof SendUsersMessagesResponseSchema>

export const UpdateAdmChannelResponseSchema = z.object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export type UpdateAdmChannelResponse = z.infer<typeof UpdateAdmChannelResponseSchema>

export const UpdateApnsChannelResponseSchema = z.object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export type UpdateApnsChannelResponse = z.infer<typeof UpdateApnsChannelResponseSchema>

export const UpdateApnsSandboxChannelResponseSchema = z.object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export type UpdateApnsSandboxChannelResponse = z.infer<
  typeof UpdateApnsSandboxChannelResponseSchema
>

export const UpdateApnsVoipChannelResponseSchema = z.object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export type UpdateApnsVoipChannelResponse = z.infer<typeof UpdateApnsVoipChannelResponseSchema>

export const UpdateApnsVoipSandboxChannelResponseSchema = z.object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export type UpdateApnsVoipSandboxChannelResponse = z.infer<
  typeof UpdateApnsVoipSandboxChannelResponseSchema
>

export const UpdateApplicationSettingsResponseSchema = z.object({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export type UpdateApplicationSettingsResponse = z.infer<
  typeof UpdateApplicationSettingsResponseSchema
>

export const UpdateBaiduChannelResponseSchema = z.object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export type UpdateBaiduChannelResponse = z.infer<typeof UpdateBaiduChannelResponseSchema>

export const UpdateCampaignResponseSchema = z.object({ CampaignResponse: CampaignResponseSchema })

export type UpdateCampaignResponse = z.infer<typeof UpdateCampaignResponseSchema>

export const UpdateEmailChannelResponseSchema = z.object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export type UpdateEmailChannelResponse = z.infer<typeof UpdateEmailChannelResponseSchema>

export const UpdateEmailTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdateEmailTemplateResponse = z.infer<typeof UpdateEmailTemplateResponseSchema>

export const UpdateEndpointResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdateEndpointResponse = z.infer<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointsBatchResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdateEndpointsBatchResponse = z.infer<typeof UpdateEndpointsBatchResponseSchema>

export const EndpointBatchItemSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          }),
      )
      .exactOptional(),
    ChannelType: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              'The channel to use when sending messages or push notifications to the endpoint.',
          }),
      )
      .exactOptional(),
    Demographic: z
      .intersection(
        EndpointDemographicSchema,
        z
          .any()
          .meta({
            description:
              'The demographic information for the endpoint, such as the time zone and platform.',
          }),
      )
      .exactOptional(),
    EffectiveDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO 8601 format, when the endpoint was created or updated.',
          }),
      )
      .exactOptional(),
    EndpointStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the endpoint in the context of the batch.',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        EndpointLocationSchema,
        z.any().meta({ description: 'The geographic information for the endpoint.' }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MapOfDoubleSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          }),
      )
      .exactOptional(),
    OptOut: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the request to create or update the endpoint.',
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        EndpointUserSchema,
        z
          .any()
          .meta({
            description:
              "One or more custom attributes that describe the user who's associated with the endpoint.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies an endpoint to create or update and the settings and attributes to set or change for the endpoint.',
  })

export type EndpointBatchItem = z.infer<typeof EndpointBatchItemSchema>

export const ListOfEndpointBatchItemSchema = z.array(EndpointBatchItemSchema)

export type ListOfEndpointBatchItem = z.infer<typeof ListOfEndpointBatchItemSchema>

export const UpdateGcmChannelResponseSchema = z.object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export type UpdateGcmChannelResponse = z.infer<typeof UpdateGcmChannelResponseSchema>

export const UpdateInAppTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdateInAppTemplateResponse = z.infer<typeof UpdateInAppTemplateResponseSchema>

export const UpdateJourneyResponseSchema = z.object({ JourneyResponse: JourneyResponseSchema })

export type UpdateJourneyResponse = z.infer<typeof UpdateJourneyResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const UpdateJourneyStateResponseSchema = z.object({ JourneyResponse: JourneyResponseSchema })

export type UpdateJourneyStateResponse = z.infer<typeof UpdateJourneyStateResponseSchema>

export const UpdatePushTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdatePushTemplateResponse = z.infer<typeof UpdatePushTemplateResponseSchema>

export const UpdateRecommenderConfigurationResponseSchema = z.object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export type UpdateRecommenderConfigurationResponse = z.infer<
  typeof UpdateRecommenderConfigurationResponseSchema
>

export const UpdateSegmentResponseSchema = z.object({ SegmentResponse: SegmentResponseSchema })

export type UpdateSegmentResponse = z.infer<typeof UpdateSegmentResponseSchema>

export const UpdateSmsChannelResponseSchema = z.object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export type UpdateSmsChannelResponse = z.infer<typeof UpdateSmsChannelResponseSchema>

export const UpdateSmsTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdateSmsTemplateResponse = z.infer<typeof UpdateSmsTemplateResponseSchema>

export const UpdateTemplateActiveVersionResponseSchema = z.object({
  MessageBody: MessageBodySchema,
})

export type UpdateTemplateActiveVersionResponse = z.infer<
  typeof UpdateTemplateActiveVersionResponseSchema
>

export const UpdateVoiceChannelResponseSchema = z.object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export type UpdateVoiceChannelResponse = z.infer<typeof UpdateVoiceChannelResponseSchema>

export const UpdateVoiceTemplateResponseSchema = z.object({ MessageBody: MessageBodySchema })

export type UpdateVoiceTemplateResponse = z.infer<typeof UpdateVoiceTemplateResponseSchema>

export const VerificationResponseSchema = z
  .object({
    Valid: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the OTP is valid or not.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Verify OTP Message Response.' })

export type VerificationResponse = z.infer<typeof VerificationResponseSchema>

export const VerifyOTPMessageResponseSchema = z.object({
  VerificationResponse: VerificationResponseSchema,
})

export type VerifyOTPMessageResponse = z.infer<typeof VerifyOTPMessageResponseSchema>

export const ADMChannelRequestSchema = z
  .object({
    ClientId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Client ID that you received from Amazon to send messages by using ADM.',
        }),
    ),
    ClientSecret: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Client Secret that you received from Amazon to send messages by using ADM.',
        }),
    ),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the ADM channel for the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  })

export type ADMChannelRequest = z.infer<typeof ADMChannelRequestSchema>

export const APNSChannelRequestSchema = z
  .object({
    BundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    Certificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
          }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the APNs channel for the application.',
          }),
      )
      .exactOptional(),
    PrivateKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
          }),
      )
      .exactOptional(),
    TeamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    TokenKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
      )
      .exactOptional(),
    TokenKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  })

export type APNSChannelRequest = z.infer<typeof APNSChannelRequestSchema>

export const APNSSandboxChannelRequestSchema = z
  .object({
    BundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    Certificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
          }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to enable the APNs sandbox channel for the application.',
          }),
      )
      .exactOptional(),
    PrivateKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
          }),
      )
      .exactOptional(),
    TeamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    TokenKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
      )
      .exactOptional(),
    TokenKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  })

export type APNSSandboxChannelRequest = z.infer<typeof APNSSandboxChannelRequestSchema>

export const APNSVoipChannelRequestSchema = z
  .object({
    BundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    Certificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
          }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the APNs VoIP channel for the application.',
          }),
      )
      .exactOptional(),
    PrivateKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
          }),
      )
      .exactOptional(),
    TeamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    TokenKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
      )
      .exactOptional(),
    TokenKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  })

export type APNSVoipChannelRequest = z.infer<typeof APNSVoipChannelRequestSchema>

export const APNSVoipSandboxChannelRequestSchema = z
  .object({
    BundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    Certificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
          }),
      )
      .exactOptional(),
    DefaultAuthenticationMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
          }),
      )
      .exactOptional(),
    PrivateKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
          }),
      )
      .exactOptional(),
    TeamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
          }),
      )
      .exactOptional(),
    TokenKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
      )
      .exactOptional(),
    TokenKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  })

export type APNSVoipSandboxChannelRequest = z.infer<typeof APNSVoipSandboxChannelRequestSchema>

export const BaiduChannelRequestSchema = z
  .object({
    ApiKey: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
        }),
    ),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the Baidu channel for the application.',
          }),
      )
      .exactOptional(),
    SecretKey: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  })

export type BaiduChannelRequest = z.infer<typeof BaiduChannelRequestSchema>

export const CreateApplicationRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
        }),
    ),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the display name of an application and the tags to associate with the application.',
  })

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const CreateAppRequestSchema = z.object({
  CreateApplicationRequest: CreateApplicationRequestSchema,
})

export type CreateAppRequest = z.infer<typeof CreateAppRequestSchema>

export const WriteCampaignRequestSchema = z
  .object({
    AdditionalTreatments: z
      .intersection(
        ListOfWriteTreatmentResourceSchema,
        z
          .any()
          .meta({
            description:
              'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
          }),
      )
      .exactOptional(),
    CustomDeliveryConfiguration: z
      .intersection(
        CustomDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A custom description of the campaign.' }),
      )
      .exactOptional(),
    HoldoutPercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
          }),
      )
      .exactOptional(),
    Hook: z
      .intersection(
        CampaignHookSchema,
        z
          .any()
          .meta({
            description:
              "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
          }),
      )
      .exactOptional(),
    IsPaused: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
          }),
      )
      .exactOptional(),
    Limits: z
      .intersection(
        CampaignLimitsSchema,
        z.any().meta({ description: 'The messaging limits for the campaign.' }),
      )
      .exactOptional(),
    MessageConfiguration: z
      .intersection(
        MessageConfigurationSchema,
        z.any().meta({ description: 'The message configuration settings for the campaign.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'A custom name for the campaign.' }))
      .exactOptional(),
    Schedule: z
      .intersection(
        ScheduleSchema,
        z.any().meta({ description: 'The schedule settings for the campaign.' }),
      )
      .exactOptional(),
    SegmentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the segment to associate with the campaign.',
          }),
      )
      .exactOptional(),
    SegmentVersion: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The version of the segment to associate with the campaign.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z.any().meta({ description: 'The message template to use for the campaign.' }),
      )
      .exactOptional(),
    TreatmentDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A custom description of the default treatment for the campaign.' }),
      )
      .exactOptional(),
    TreatmentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration and other settings for a campaign.' })

export type WriteCampaignRequest = z.infer<typeof WriteCampaignRequestSchema>

export const CreateCampaignRequestSchema = z.object({
  WriteCampaignRequest: WriteCampaignRequestSchema,
})

export type CreateCampaignRequest = z.infer<typeof CreateCampaignRequestSchema>

export const EmailTemplateRequestSchema = z
  .object({
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          }),
      )
      .exactOptional(),
    HtmlPart: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
          }),
      )
      .exactOptional(),
    RecommenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The subject line, or title, to use in email messages that are based on the message template.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A custom description of the message template.' }),
      )
      .exactOptional(),
    TextPart: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
  })

export type EmailTemplateRequest = z.infer<typeof EmailTemplateRequestSchema>

export const CreateEmailTemplateRequestSchema = z.object({
  EmailTemplateRequest: EmailTemplateRequestSchema,
})

export type CreateEmailTemplateRequest = z.infer<typeof CreateEmailTemplateRequestSchema>

export const ExportJobRequestSchema = z
  .object({
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
        }),
    ),
    S3UrlPrefix: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
        }),
    ),
    SegmentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
          }),
      )
      .exactOptional(),
    SegmentVersion: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The version of the segment to export endpoint definitions from, if specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
  })

export type ExportJobRequest = z.infer<typeof ExportJobRequestSchema>

export const CreateExportJobRequestSchema = z.object({ ExportJobRequest: ExportJobRequestSchema })

export type CreateExportJobRequest = z.infer<typeof CreateExportJobRequestSchema>

export const ImportJobRequestSchema = z
  .object({
    DefineSegment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
          }),
      )
      .exactOptional(),
    ExternalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
          }),
      )
      .exactOptional(),
    Format: z.intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description:
            'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
        }),
    ),
    RegisterEndpoints: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
        }),
    ),
    S3Url: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
        }),
    ),
    SegmentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
          }),
      )
      .exactOptional(),
    SegmentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
  })

export type ImportJobRequest = z.infer<typeof ImportJobRequestSchema>

export const CreateImportJobRequestSchema = z.object({ ImportJobRequest: ImportJobRequestSchema })

export type CreateImportJobRequest = z.infer<typeof CreateImportJobRequestSchema>

export const InAppTemplateRequestSchema = z
  .object({
    Content: z
      .intersection(
        ListOfInAppMessageContentSchema,
        z
          .any()
          .meta({
            description:
              'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
          }),
      )
      .exactOptional(),
    CustomConfig: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'Custom config to be sent to client.' }),
      )
      .exactOptional(),
    Layout: z
      .intersection(LayoutSchema, z.any().meta({ description: 'The layout of the message.' }))
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the template.' }))
      .exactOptional(),
  })
  .meta({ description: 'InApp Template Request.' })

export type InAppTemplateRequest = z.infer<typeof InAppTemplateRequestSchema>

export const CreateInAppTemplateRequestSchema = z.object({
  InAppTemplateRequest: InAppTemplateRequestSchema,
})

export type CreateInAppTemplateRequest = z.infer<typeof CreateInAppTemplateRequestSchema>

export const WriteJourneyRequestSchema = z
  .object({
    Activities: z
      .intersection(
        MapOfActivitySchema,
        z
          .any()
          .meta({
            description:
              'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The date, in ISO 8601 format, when the journey was created.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date, in ISO 8601 format, when the journey was last modified.',
          }),
      )
      .exactOptional(),
    Limits: z
      .intersection(
        JourneyLimitsSchema,
        z.any().meta({ description: 'The messaging and entry limits for the journey.' }),
      )
      .exactOptional(),
    LocalTime: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
        }),
    ),
    QuietTime: z
      .intersection(
        QuietTimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
          }),
      )
      .exactOptional(),
    RefreshFrequency: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        JourneyScheduleSchema,
        z.any().meta({ description: 'The schedule settings for the journey.' }),
      )
      .exactOptional(),
    StartActivity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
          }),
      )
      .exactOptional(),
    StartCondition: z
      .intersection(
        StartConditionSchema,
        z
          .any()
          .meta({
            description: 'The segment that defines which users are participants in the journey.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
          }),
      )
      .exactOptional(),
    WaitForQuietTime: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
          }),
      )
      .exactOptional(),
    RefreshOnSegmentUpdate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether a journey should be refreshed on segment update.',
          }),
      )
      .exactOptional(),
    JourneyChannelSettings: z
      .intersection(
        JourneyChannelSettingsSchema,
        z.any().meta({ description: 'The channel-specific configurations for the journey.' }),
      )
      .exactOptional(),
    SendingSchedule: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
          }),
      )
      .exactOptional(),
    OpenHours: z
      .intersection(
        OpenHoursSchema,
        z
          .any()
          .meta({
            description:
              'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          }),
      )
      .exactOptional(),
    ClosedDays: z
      .intersection(
        ClosedDaysSchema,
        z
          .any()
          .meta({
            description:
              'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration and other settings for a journey.' })

export type WriteJourneyRequest = z.infer<typeof WriteJourneyRequestSchema>

export const CreateJourneyRequestSchema = z.object({
  WriteJourneyRequest: WriteJourneyRequestSchema,
})

export type CreateJourneyRequest = z.infer<typeof CreateJourneyRequestSchema>

export const PushNotificationTemplateRequestSchema = z
  .object({
    ADM: z
      .intersection(
        AndroidPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          }),
      )
      .exactOptional(),
    APNS: z
      .intersection(
        APNSPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          }),
      )
      .exactOptional(),
    Baidu: z
      .intersection(
        AndroidPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          }),
      )
      .exactOptional(),
    Default: z
      .intersection(
        DefaultPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description: 'The default message template to use for push notification channels.',
          }),
      )
      .exactOptional(),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          }),
      )
      .exactOptional(),
    GCM: z
      .intersection(
        AndroidPushNotificationTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
          }),
      )
      .exactOptional(),
    RecommenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A custom description of the message template.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  })

export type PushNotificationTemplateRequest = z.infer<typeof PushNotificationTemplateRequestSchema>

export const CreatePushTemplateRequestSchema = z.object({
  PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema,
})

export type CreatePushTemplateRequest = z.infer<typeof CreatePushTemplateRequestSchema>

export const CreateRecommenderConfigurationSchema = z
  .object({
    Attributes: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
          }),
      )
      .exactOptional(),
    RecommendationProviderIdType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          }),
      )
      .exactOptional(),
    RecommendationProviderRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
        }),
    ),
    RecommendationProviderUri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
        }),
    ),
    RecommendationTransformerUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
          }),
      )
      .exactOptional(),
    RecommendationsDisplayName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
          }),
      )
      .exactOptional(),
    RecommendationsPerMessage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  })

export type CreateRecommenderConfiguration = z.infer<typeof CreateRecommenderConfigurationSchema>

export const CreateRecommenderConfigurationRequestSchema = z.object({
  CreateRecommenderConfiguration: CreateRecommenderConfigurationSchema,
})

export type CreateRecommenderConfigurationRequest = z.infer<
  typeof CreateRecommenderConfigurationRequestSchema
>

export const WriteSegmentRequestSchema = z
  .object({
    Dimensions: z
      .intersection(
        SegmentDimensionsSchema,
        z.any().meta({ description: 'The criteria that define the dimensions for the segment.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the segment.' }))
      .exactOptional(),
    SegmentGroups: z
      .intersection(
        SegmentGroupListSchema,
        z
          .any()
          .meta({
            description:
              "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
  })

export type WriteSegmentRequest = z.infer<typeof WriteSegmentRequestSchema>

export const CreateSegmentRequestSchema = z.object({
  WriteSegmentRequest: WriteSegmentRequestSchema,
})

export type CreateSegmentRequest = z.infer<typeof CreateSegmentRequestSchema>

export const SMSTemplateRequestSchema = z
  .object({
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message body to use in text messages that are based on the message template.',
          }),
      )
      .exactOptional(),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          }),
      )
      .exactOptional(),
    RecommenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A custom description of the message template.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  })

export type SMSTemplateRequest = z.infer<typeof SMSTemplateRequestSchema>

export const CreateSmsTemplateRequestSchema = z.object({
  SMSTemplateRequest: SMSTemplateRequestSchema,
})

export type CreateSmsTemplateRequest = z.infer<typeof CreateSmsTemplateRequestSchema>

export const VoiceTemplateRequestSchema = z
  .object({
    Body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The text of the script to use in messages that are based on the message template, in plain text format.',
          }),
      )
      .exactOptional(),
    DefaultSubstitutions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
          }),
      )
      .exactOptional(),
    TemplateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A custom description of the message template.' }),
      )
      .exactOptional(),
    VoiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  })

export type VoiceTemplateRequest = z.infer<typeof VoiceTemplateRequestSchema>

export const CreateVoiceTemplateRequestSchema = z.object({
  VoiceTemplateRequest: VoiceTemplateRequestSchema,
})

export type CreateVoiceTemplateRequest = z.infer<typeof CreateVoiceTemplateRequestSchema>

export const DeleteAdmChannelRequestSchema = z.object({})

export type DeleteAdmChannelRequest = z.infer<typeof DeleteAdmChannelRequestSchema>

export const DeleteApnsChannelRequestSchema = z.object({})

export type DeleteApnsChannelRequest = z.infer<typeof DeleteApnsChannelRequestSchema>

export const DeleteApnsSandboxChannelRequestSchema = z.object({})

export type DeleteApnsSandboxChannelRequest = z.infer<typeof DeleteApnsSandboxChannelRequestSchema>

export const DeleteApnsVoipChannelRequestSchema = z.object({})

export type DeleteApnsVoipChannelRequest = z.infer<typeof DeleteApnsVoipChannelRequestSchema>

export const DeleteApnsVoipSandboxChannelRequestSchema = z.object({})

export type DeleteApnsVoipSandboxChannelRequest = z.infer<
  typeof DeleteApnsVoipSandboxChannelRequestSchema
>

export const DeleteAppRequestSchema = z.object({})

export type DeleteAppRequest = z.infer<typeof DeleteAppRequestSchema>

export const DeleteBaiduChannelRequestSchema = z.object({})

export type DeleteBaiduChannelRequest = z.infer<typeof DeleteBaiduChannelRequestSchema>

export const DeleteCampaignRequestSchema = z.object({})

export type DeleteCampaignRequest = z.infer<typeof DeleteCampaignRequestSchema>

export const DeleteEmailChannelRequestSchema = z.object({})

export type DeleteEmailChannelRequest = z.infer<typeof DeleteEmailChannelRequestSchema>

export const DeleteEmailTemplateRequestSchema = z.object({})

export type DeleteEmailTemplateRequest = z.infer<typeof DeleteEmailTemplateRequestSchema>

export const DeleteEndpointRequestSchema = z.object({})

export type DeleteEndpointRequest = z.infer<typeof DeleteEndpointRequestSchema>

export const DeleteEventStreamRequestSchema = z.object({})

export type DeleteEventStreamRequest = z.infer<typeof DeleteEventStreamRequestSchema>

export const DeleteGcmChannelRequestSchema = z.object({})

export type DeleteGcmChannelRequest = z.infer<typeof DeleteGcmChannelRequestSchema>

export const DeleteInAppTemplateRequestSchema = z.object({})

export type DeleteInAppTemplateRequest = z.infer<typeof DeleteInAppTemplateRequestSchema>

export const DeleteJourneyRequestSchema = z.object({})

export type DeleteJourneyRequest = z.infer<typeof DeleteJourneyRequestSchema>

export const DeletePushTemplateRequestSchema = z.object({})

export type DeletePushTemplateRequest = z.infer<typeof DeletePushTemplateRequestSchema>

export const DeleteRecommenderConfigurationRequestSchema = z.object({})

export type DeleteRecommenderConfigurationRequest = z.infer<
  typeof DeleteRecommenderConfigurationRequestSchema
>

export const DeleteSegmentRequestSchema = z.object({})

export type DeleteSegmentRequest = z.infer<typeof DeleteSegmentRequestSchema>

export const DeleteSmsChannelRequestSchema = z.object({})

export type DeleteSmsChannelRequest = z.infer<typeof DeleteSmsChannelRequestSchema>

export const DeleteSmsTemplateRequestSchema = z.object({})

export type DeleteSmsTemplateRequest = z.infer<typeof DeleteSmsTemplateRequestSchema>

export const DeleteUserEndpointsRequestSchema = z.object({})

export type DeleteUserEndpointsRequest = z.infer<typeof DeleteUserEndpointsRequestSchema>

export const DeleteVoiceChannelRequestSchema = z.object({})

export type DeleteVoiceChannelRequest = z.infer<typeof DeleteVoiceChannelRequestSchema>

export const DeleteVoiceTemplateRequestSchema = z.object({})

export type DeleteVoiceTemplateRequest = z.infer<typeof DeleteVoiceTemplateRequestSchema>

export const EmailChannelRequestSchema = z
  .object({
    ConfigurationSet: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the email channel for the application.',
          }),
      )
      .exactOptional(),
    FromAddress: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
        }),
    ),
    Identity: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
        }),
    ),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the status and settings of the email channel for an application.',
  })

export type EmailChannelRequest = z.infer<typeof EmailChannelRequestSchema>

export const EndpointBatchRequestSchema = z
  .object({
    Item: z.intersection(
      ListOfEndpointBatchItemSchema,
      z
        .any()
        .meta({
          description:
            'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
  })

export type EndpointBatchRequest = z.infer<typeof EndpointBatchRequestSchema>

export const EndpointRequestSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapOfListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
          }),
      )
      .exactOptional(),
    ChannelType: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              'The channel to use when sending messages or push notifications to the endpoint.',
          }),
      )
      .exactOptional(),
    Demographic: z
      .intersection(
        EndpointDemographicSchema,
        z
          .any()
          .meta({
            description:
              'The demographic information for the endpoint, such as the time zone and platform.',
          }),
      )
      .exactOptional(),
    EffectiveDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date and time, in ISO 8601 format, when the endpoint is updated.',
          }),
      )
      .exactOptional(),
    EndpointStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        EndpointLocationSchema,
        z.any().meta({ description: 'The geographic information for the endpoint.' }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MapOfDoubleSchema,
        z
          .any()
          .meta({
            description:
              'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
          }),
      )
      .exactOptional(),
    OptOut: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
          }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the most recent request to update the endpoint.',
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        EndpointUserSchema,
        z
          .any()
          .meta({
            description:
              "One or more custom attributes that describe the user who's associated with the endpoint.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the channel type and other settings for an endpoint.' })

export type EndpointRequest = z.infer<typeof EndpointRequestSchema>

export const EventsRequestSchema = z
  .object({
    BatchItem: z.intersection(
      MapOfEventsBatchSchema,
      z
        .any()
        .meta({
          description:
            'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
        }),
    ),
  })
  .meta({ description: 'Specifies a batch of events to process.' })

export type EventsRequest = z.infer<typeof EventsRequestSchema>

export const GCMChannelRequestSchema = z
  .object({
    ApiKey: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
        }),
    ),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the GCM channel for the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  })

export type GCMChannelRequest = z.infer<typeof GCMChannelRequestSchema>

export const GetAdmChannelRequestSchema = z.object({})

export type GetAdmChannelRequest = z.infer<typeof GetAdmChannelRequestSchema>

export const GetApnsChannelRequestSchema = z.object({})

export type GetApnsChannelRequest = z.infer<typeof GetApnsChannelRequestSchema>

export const GetApnsSandboxChannelRequestSchema = z.object({})

export type GetApnsSandboxChannelRequest = z.infer<typeof GetApnsSandboxChannelRequestSchema>

export const GetApnsVoipChannelRequestSchema = z.object({})

export type GetApnsVoipChannelRequest = z.infer<typeof GetApnsVoipChannelRequestSchema>

export const GetApnsVoipSandboxChannelRequestSchema = z.object({})

export type GetApnsVoipSandboxChannelRequest = z.infer<
  typeof GetApnsVoipSandboxChannelRequestSchema
>

export const GetAppRequestSchema = z.object({})

export type GetAppRequest = z.infer<typeof GetAppRequestSchema>

export const GetApplicationDateRangeKpiRequestSchema = z.object({})

export type GetApplicationDateRangeKpiRequest = z.infer<
  typeof GetApplicationDateRangeKpiRequestSchema
>

export const GetApplicationSettingsRequestSchema = z.object({})

export type GetApplicationSettingsRequest = z.infer<typeof GetApplicationSettingsRequestSchema>

export const GetAppsRequestSchema = z.object({})

export type GetAppsRequest = z.infer<typeof GetAppsRequestSchema>

export const GetBaiduChannelRequestSchema = z.object({})

export type GetBaiduChannelRequest = z.infer<typeof GetBaiduChannelRequestSchema>

export const GetCampaignActivitiesRequestSchema = z.object({})

export type GetCampaignActivitiesRequest = z.infer<typeof GetCampaignActivitiesRequestSchema>

export const GetCampaignDateRangeKpiRequestSchema = z.object({})

export type GetCampaignDateRangeKpiRequest = z.infer<typeof GetCampaignDateRangeKpiRequestSchema>

export const GetCampaignRequestSchema = z.object({})

export type GetCampaignRequest = z.infer<typeof GetCampaignRequestSchema>

export const GetCampaignVersionRequestSchema = z.object({})

export type GetCampaignVersionRequest = z.infer<typeof GetCampaignVersionRequestSchema>

export const GetCampaignVersionsRequestSchema = z.object({})

export type GetCampaignVersionsRequest = z.infer<typeof GetCampaignVersionsRequestSchema>

export const GetCampaignsRequestSchema = z.object({})

export type GetCampaignsRequest = z.infer<typeof GetCampaignsRequestSchema>

export const GetChannelsRequestSchema = z.object({})

export type GetChannelsRequest = z.infer<typeof GetChannelsRequestSchema>

export const GetEmailChannelRequestSchema = z.object({})

export type GetEmailChannelRequest = z.infer<typeof GetEmailChannelRequestSchema>

export const GetEmailTemplateRequestSchema = z.object({})

export type GetEmailTemplateRequest = z.infer<typeof GetEmailTemplateRequestSchema>

export const GetEndpointRequestSchema = z.object({})

export type GetEndpointRequest = z.infer<typeof GetEndpointRequestSchema>

export const GetEventStreamRequestSchema = z.object({})

export type GetEventStreamRequest = z.infer<typeof GetEventStreamRequestSchema>

export const GetExportJobRequestSchema = z.object({})

export type GetExportJobRequest = z.infer<typeof GetExportJobRequestSchema>

export const GetExportJobsRequestSchema = z.object({})

export type GetExportJobsRequest = z.infer<typeof GetExportJobsRequestSchema>

export const GetGcmChannelRequestSchema = z.object({})

export type GetGcmChannelRequest = z.infer<typeof GetGcmChannelRequestSchema>

export const GetImportJobRequestSchema = z.object({})

export type GetImportJobRequest = z.infer<typeof GetImportJobRequestSchema>

export const GetImportJobsRequestSchema = z.object({})

export type GetImportJobsRequest = z.infer<typeof GetImportJobsRequestSchema>

export const GetInAppMessagesRequestSchema = z.object({})

export type GetInAppMessagesRequest = z.infer<typeof GetInAppMessagesRequestSchema>

export const GetInAppTemplateRequestSchema = z.object({})

export type GetInAppTemplateRequest = z.infer<typeof GetInAppTemplateRequestSchema>

export const GetJourneyDateRangeKpiRequestSchema = z.object({})

export type GetJourneyDateRangeKpiRequest = z.infer<typeof GetJourneyDateRangeKpiRequestSchema>

export const GetJourneyExecutionActivityMetricsRequestSchema = z.object({})

export type GetJourneyExecutionActivityMetricsRequest = z.infer<
  typeof GetJourneyExecutionActivityMetricsRequestSchema
>

export const GetJourneyExecutionMetricsRequestSchema = z.object({})

export type GetJourneyExecutionMetricsRequest = z.infer<
  typeof GetJourneyExecutionMetricsRequestSchema
>

export const GetJourneyRequestSchema = z.object({})

export type GetJourneyRequest = z.infer<typeof GetJourneyRequestSchema>

export const GetPushTemplateRequestSchema = z.object({})

export type GetPushTemplateRequest = z.infer<typeof GetPushTemplateRequestSchema>

export const GetRecommenderConfigurationRequestSchema = z.object({})

export type GetRecommenderConfigurationRequest = z.infer<
  typeof GetRecommenderConfigurationRequestSchema
>

export const GetRecommenderConfigurationsRequestSchema = z.object({})

export type GetRecommenderConfigurationsRequest = z.infer<
  typeof GetRecommenderConfigurationsRequestSchema
>

export const GetSegmentExportJobsRequestSchema = z.object({})

export type GetSegmentExportJobsRequest = z.infer<typeof GetSegmentExportJobsRequestSchema>

export const GetSegmentImportJobsRequestSchema = z.object({})

export type GetSegmentImportJobsRequest = z.infer<typeof GetSegmentImportJobsRequestSchema>

export const GetSegmentRequestSchema = z.object({})

export type GetSegmentRequest = z.infer<typeof GetSegmentRequestSchema>

export const GetSegmentVersionRequestSchema = z.object({})

export type GetSegmentVersionRequest = z.infer<typeof GetSegmentVersionRequestSchema>

export const GetSegmentVersionsRequestSchema = z.object({})

export type GetSegmentVersionsRequest = z.infer<typeof GetSegmentVersionsRequestSchema>

export const GetSegmentsRequestSchema = z.object({})

export type GetSegmentsRequest = z.infer<typeof GetSegmentsRequestSchema>

export const GetSmsChannelRequestSchema = z.object({})

export type GetSmsChannelRequest = z.infer<typeof GetSmsChannelRequestSchema>

export const GetSmsTemplateRequestSchema = z.object({})

export type GetSmsTemplateRequest = z.infer<typeof GetSmsTemplateRequestSchema>

export const GetUserEndpointsRequestSchema = z.object({})

export type GetUserEndpointsRequest = z.infer<typeof GetUserEndpointsRequestSchema>

export const GetVoiceChannelRequestSchema = z.object({})

export type GetVoiceChannelRequest = z.infer<typeof GetVoiceChannelRequestSchema>

export const GetVoiceTemplateRequestSchema = z.object({})

export type GetVoiceTemplateRequest = z.infer<typeof GetVoiceTemplateRequestSchema>

export const JourneyStateRequestSchema = z
  .object({
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Changes the status of a journey.' })

export type JourneyStateRequest = z.infer<typeof JourneyStateRequestSchema>

export const ListJourneysRequestSchema = z.object({})

export type ListJourneysRequest = z.infer<typeof ListJourneysRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTemplateVersionsRequestSchema = z.object({})

export type ListTemplateVersionsRequest = z.infer<typeof ListTemplateVersionsRequestSchema>

export const ListTemplatesRequestSchema = z.object({})

export type ListTemplatesRequest = z.infer<typeof ListTemplatesRequestSchema>

export const MessageRequestSchema = z
  .object({
    Addresses: z
      .intersection(
        MapOfAddressConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
          }),
      )
      .exactOptional(),
    Context: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
          }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        MapOfEndpointSendConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
          }),
      )
      .exactOptional(),
    MessageConfiguration: z.intersection(
      DirectMessageConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The settings and content for the default message and any default messages that you defined for specific channels.',
        }),
    ),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z.any().meta({ description: 'The message template to use for the message.' }),
      )
      .exactOptional(),
    TraceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for tracing the message. This identifier is visible to message recipients.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration and other settings for a message.' })

export type MessageRequest = z.infer<typeof MessageRequestSchema>

export const NumberValidateRequestSchema = z
  .object({
    IsoCountryCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
          }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a phone number to validate and retrieve information about.' })

export type NumberValidateRequest = z.infer<typeof NumberValidateRequestSchema>

export const PhoneNumberValidateRequestSchema = z.object({
  NumberValidateRequest: NumberValidateRequestSchema,
})

export type PhoneNumberValidateRequest = z.infer<typeof PhoneNumberValidateRequestSchema>

export const WriteEventStreamSchema = z
  .object({
    DestinationStreamArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
        }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
  })

export type WriteEventStream = z.infer<typeof WriteEventStreamSchema>

export const PutEventStreamRequestSchema = z.object({ WriteEventStream: WriteEventStreamSchema })

export type PutEventStreamRequest = z.infer<typeof PutEventStreamRequestSchema>

export const PutEventsRequestSchema = z.object({ EventsRequest: EventsRequestSchema })

export type PutEventsRequest = z.infer<typeof PutEventsRequestSchema>

export const UpdateAttributesRequestSchema = z
  .object({
    Blacklist: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
  })

export type UpdateAttributesRequest = z.infer<typeof UpdateAttributesRequestSchema>

export const RemoveAttributesRequestSchema = z.object({
  UpdateAttributesRequest: UpdateAttributesRequestSchema,
})

export type RemoveAttributesRequest = z.infer<typeof RemoveAttributesRequestSchema>

export const SMSChannelRequestSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the SMS channel for the application.',
          }),
      )
      .exactOptional(),
    SenderId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
          }),
      )
      .exactOptional(),
    ShortCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The registered short code that you want to use when you send messages through the SMS channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the status and settings of the SMS channel for an application.' })

export type SMSChannelRequest = z.infer<typeof SMSChannelRequestSchema>

export const SendMessagesRequestSchema = z.object({ MessageRequest: MessageRequestSchema })

export type SendMessagesRequest = z.infer<typeof SendMessagesRequestSchema>

export const SendOTPMessageRequestParametersSchema = z
  .object({
    AllowedAttempts: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The attempts allowed to validate an OTP.' }),
      )
      .exactOptional(),
    BrandName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
        }),
    ),
    Channel: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Channel type for the OTP message. Supported values: [SMS].' }),
    ),
    CodeLength: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of characters in the generated OTP.' }),
      )
      .exactOptional(),
    DestinationIdentity: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The destination identity to send OTP to.' }),
    ),
    EntityId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique Entity ID received from DLT after entity registration is approved.',
          }),
      )
      .exactOptional(),
    Language: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The language to be used for the outgoing message body containing the OTP.',
          }),
      )
      .exactOptional(),
    OriginationIdentity: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The origination identity used to send OTP from.' }),
    ),
    ReferenceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Developer-specified reference identifier. Required to match during OTP verification.',
        }),
    ),
    TemplateId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique Template ID received from DLT after entity registration is approved.',
          }),
      )
      .exactOptional(),
    ValidityPeriod: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The time in minutes before the OTP is no longer valid.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Send OTP message request parameters.' })

export type SendOTPMessageRequestParameters = z.infer<typeof SendOTPMessageRequestParametersSchema>

export const SendOTPMessageRequestSchema = z.object({
  SendOTPMessageRequestParameters: SendOTPMessageRequestParametersSchema,
})

export type SendOTPMessageRequest = z.infer<typeof SendOTPMessageRequestSchema>

export const SendUsersMessageRequestSchema = z
  .object({
    Context: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
          }),
      )
      .exactOptional(),
    MessageConfiguration: z.intersection(
      DirectMessageConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The settings and content for the default message and any default messages that you defined for specific channels.',
        }),
    ),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z.any().meta({ description: 'The message template to use for the message.' }),
      )
      .exactOptional(),
    TraceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for tracing the message. This identifier is visible to message recipients.',
          }),
      )
      .exactOptional(),
    Users: z.intersection(
      MapOfEndpointSendConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
  })

export type SendUsersMessageRequest = z.infer<typeof SendUsersMessageRequestSchema>

export const SendUsersMessagesRequestSchema = z.object({
  SendUsersMessageRequest: SendUsersMessageRequestSchema,
})

export type SendUsersMessagesRequest = z.infer<typeof SendUsersMessagesRequestSchema>

export const TagResourceRequestSchema = z.object({ TagsModel: TagsModelSchema })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TemplateActiveVersionRequestSchema = z
  .object({
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies which version of a message template to use as the active version of the template.',
  })

export type TemplateActiveVersionRequest = z.infer<typeof TemplateActiveVersionRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAdmChannelRequestSchema = z.object({
  ADMChannelRequest: ADMChannelRequestSchema,
})

export type UpdateAdmChannelRequest = z.infer<typeof UpdateAdmChannelRequestSchema>

export const UpdateApnsChannelRequestSchema = z.object({
  APNSChannelRequest: APNSChannelRequestSchema,
})

export type UpdateApnsChannelRequest = z.infer<typeof UpdateApnsChannelRequestSchema>

export const UpdateApnsSandboxChannelRequestSchema = z.object({
  APNSSandboxChannelRequest: APNSSandboxChannelRequestSchema,
})

export type UpdateApnsSandboxChannelRequest = z.infer<typeof UpdateApnsSandboxChannelRequestSchema>

export const UpdateApnsVoipChannelRequestSchema = z.object({
  APNSVoipChannelRequest: APNSVoipChannelRequestSchema,
})

export type UpdateApnsVoipChannelRequest = z.infer<typeof UpdateApnsVoipChannelRequestSchema>

export const UpdateApnsVoipSandboxChannelRequestSchema = z.object({
  APNSVoipSandboxChannelRequest: APNSVoipSandboxChannelRequestSchema,
})

export type UpdateApnsVoipSandboxChannelRequest = z.infer<
  typeof UpdateApnsVoipSandboxChannelRequestSchema
>

export const WriteApplicationSettingsRequestSchema = z
  .object({
    CampaignHook: z
      .intersection(
        CampaignHookSchema,
        z
          .any()
          .meta({
            description:
              '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
          }),
      )
      .exactOptional(),
    CloudWatchMetricsEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
          }),
      )
      .exactOptional(),
    EventTaggingEnabled: BooleanSchema.exactOptional(),
    Limits: z
      .intersection(
        CampaignLimitsSchema,
        z
          .any()
          .meta({
            description:
              'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
          }),
      )
      .exactOptional(),
    QuietTime: z
      .intersection(
        QuietTimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the default settings for an application.' })

export type WriteApplicationSettingsRequest = z.infer<typeof WriteApplicationSettingsRequestSchema>

export const UpdateApplicationSettingsRequestSchema = z.object({
  WriteApplicationSettingsRequest: WriteApplicationSettingsRequestSchema,
})

export type UpdateApplicationSettingsRequest = z.infer<
  typeof UpdateApplicationSettingsRequestSchema
>

export const UpdateBaiduChannelRequestSchema = z.object({
  BaiduChannelRequest: BaiduChannelRequestSchema,
})

export type UpdateBaiduChannelRequest = z.infer<typeof UpdateBaiduChannelRequestSchema>

export const UpdateCampaignRequestSchema = z.object({
  WriteCampaignRequest: WriteCampaignRequestSchema,
})

export type UpdateCampaignRequest = z.infer<typeof UpdateCampaignRequestSchema>

export const UpdateEmailChannelRequestSchema = z.object({
  EmailChannelRequest: EmailChannelRequestSchema,
})

export type UpdateEmailChannelRequest = z.infer<typeof UpdateEmailChannelRequestSchema>

export const UpdateEmailTemplateRequestSchema = z.object({
  EmailTemplateRequest: EmailTemplateRequestSchema,
})

export type UpdateEmailTemplateRequest = z.infer<typeof UpdateEmailTemplateRequestSchema>

export const UpdateEndpointRequestSchema = z.object({ EndpointRequest: EndpointRequestSchema })

export type UpdateEndpointRequest = z.infer<typeof UpdateEndpointRequestSchema>

export const UpdateEndpointsBatchRequestSchema = z.object({
  EndpointBatchRequest: EndpointBatchRequestSchema,
})

export type UpdateEndpointsBatchRequest = z.infer<typeof UpdateEndpointsBatchRequestSchema>

export const UpdateGcmChannelRequestSchema = z.object({
  GCMChannelRequest: GCMChannelRequestSchema,
})

export type UpdateGcmChannelRequest = z.infer<typeof UpdateGcmChannelRequestSchema>

export const UpdateInAppTemplateRequestSchema = z.object({
  InAppTemplateRequest: InAppTemplateRequestSchema,
})

export type UpdateInAppTemplateRequest = z.infer<typeof UpdateInAppTemplateRequestSchema>

export const UpdateJourneyRequestSchema = z.object({
  WriteJourneyRequest: WriteJourneyRequestSchema,
})

export type UpdateJourneyRequest = z.infer<typeof UpdateJourneyRequestSchema>

export const UpdateJourneyStateRequestSchema = z.object({
  JourneyStateRequest: JourneyStateRequestSchema,
})

export type UpdateJourneyStateRequest = z.infer<typeof UpdateJourneyStateRequestSchema>

export const UpdatePushTemplateRequestSchema = z.object({
  PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema,
})

export type UpdatePushTemplateRequest = z.infer<typeof UpdatePushTemplateRequestSchema>

export const UpdateRecommenderConfigurationSchema = z
  .object({
    Attributes: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
          }),
      )
      .exactOptional(),
    RecommendationProviderIdType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
          }),
      )
      .exactOptional(),
    RecommendationProviderRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
        }),
    ),
    RecommendationProviderUri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
        }),
    ),
    RecommendationTransformerUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
          }),
      )
      .exactOptional(),
    RecommendationsDisplayName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
          }),
      )
      .exactOptional(),
    RecommendationsPerMessage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  })

export type UpdateRecommenderConfiguration = z.infer<typeof UpdateRecommenderConfigurationSchema>

export const UpdateRecommenderConfigurationRequestSchema = z.object({
  UpdateRecommenderConfiguration: UpdateRecommenderConfigurationSchema,
})

export type UpdateRecommenderConfigurationRequest = z.infer<
  typeof UpdateRecommenderConfigurationRequestSchema
>

export const UpdateSegmentRequestSchema = z.object({
  WriteSegmentRequest: WriteSegmentRequestSchema,
})

export type UpdateSegmentRequest = z.infer<typeof UpdateSegmentRequestSchema>

export const UpdateSmsChannelRequestSchema = z.object({
  SMSChannelRequest: SMSChannelRequestSchema,
})

export type UpdateSmsChannelRequest = z.infer<typeof UpdateSmsChannelRequestSchema>

export const UpdateSmsTemplateRequestSchema = z.object({
  SMSTemplateRequest: SMSTemplateRequestSchema,
})

export type UpdateSmsTemplateRequest = z.infer<typeof UpdateSmsTemplateRequestSchema>

export const UpdateTemplateActiveVersionRequestSchema = z.object({
  TemplateActiveVersionRequest: TemplateActiveVersionRequestSchema,
})

export type UpdateTemplateActiveVersionRequest = z.infer<
  typeof UpdateTemplateActiveVersionRequestSchema
>

export const VoiceChannelRequestSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to enable the voice channel for the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the status and settings of the voice channel for an application.',
  })

export type VoiceChannelRequest = z.infer<typeof VoiceChannelRequestSchema>

export const UpdateVoiceChannelRequestSchema = z.object({
  VoiceChannelRequest: VoiceChannelRequestSchema,
})

export type UpdateVoiceChannelRequest = z.infer<typeof UpdateVoiceChannelRequestSchema>

export const UpdateVoiceTemplateRequestSchema = z.object({
  VoiceTemplateRequest: VoiceTemplateRequestSchema,
})

export type UpdateVoiceTemplateRequest = z.infer<typeof UpdateVoiceTemplateRequestSchema>

export const VerifyOTPMessageRequestParametersSchema = z
  .object({
    DestinationIdentity: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The destination identity to send OTP to.' }),
    ),
    Otp: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The OTP the end user provided for verification.' }),
    ),
    ReferenceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The reference identifier provided when the OTP was previously sent.',
        }),
    ),
  })
  .meta({ description: 'Verify OTP message request.' })

export type VerifyOTPMessageRequestParameters = z.infer<
  typeof VerifyOTPMessageRequestParametersSchema
>

export const VerifyOTPMessageRequestSchema = z.object({
  VerifyOTPMessageRequestParameters: VerifyOTPMessageRequestParametersSchema,
})

export type VerifyOTPMessageRequest = z.infer<typeof VerifyOTPMessageRequestSchema>

export const DayOfWeekSchema = z.enum([
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1AppsHandler = defineHandler({
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAppsResponseSchema,
})

export const postV1AppsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CreateApplicationRequest: z
      .object({
        Name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the display name of an application and the tags to associate with the application.',
      }),
  }),
  response: CreateAppResponseSchema,
})

export const getV1AppsApplicationIdCampaignsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCampaignsResponseSchema,
})

export const postV1AppsApplicationIdCampaignsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteCampaignRequest: z
      .object({
        AdditionalTreatments: z
          .intersection(
            ListOfWriteTreatmentResourceSchema,
            z
              .any()
              .meta({
                description:
                  'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
              }),
          )
          .exactOptional(),
        CustomDeliveryConfiguration: z
          .intersection(
            CustomDeliveryConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
              }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the campaign.' }),
          )
          .exactOptional(),
        HoldoutPercent: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
              }),
          )
          .exactOptional(),
        Hook: z
          .intersection(
            CampaignHookSchema,
            z
              .any()
              .meta({
                description:
                  "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
              }),
          )
          .exactOptional(),
        IsPaused: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
              }),
          )
          .exactOptional(),
        Limits: z
          .intersection(
            CampaignLimitsSchema,
            z.any().meta({ description: 'The messaging limits for the campaign.' }),
          )
          .exactOptional(),
        MessageConfiguration: z
          .intersection(
            MessageConfigurationSchema,
            z.any().meta({ description: 'The message configuration settings for the campaign.' }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom name for the campaign.' }),
          )
          .exactOptional(),
        Schedule: z
          .intersection(
            ScheduleSchema,
            z.any().meta({ description: 'The schedule settings for the campaign.' }),
          )
          .exactOptional(),
        SegmentId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the segment to associate with the campaign.',
              }),
          )
          .exactOptional(),
        SegmentVersion: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({ description: 'The version of the segment to associate with the campaign.' }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateConfiguration: z
          .intersection(
            TemplateConfigurationSchema,
            z.any().meta({ description: 'The message template to use for the campaign.' }),
          )
          .exactOptional(),
        TreatmentDescription: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'A custom description of the default treatment for the campaign.',
              }),
          )
          .exactOptional(),
        TreatmentName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
              }),
          )
          .exactOptional(),
        Priority: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the configuration and other settings for a campaign.' }),
  }),
  response: CreateCampaignResponseSchema,
})

export const getV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEmailTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({
    'create-new-version': z.stringbool().exactOptional(),
    version: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailTemplateRequest: z
      .object({
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        HtmlPart: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
              }),
          )
          .exactOptional(),
        RecommenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              }),
          )
          .exactOptional(),
        Subject: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The subject line, or title, to use in email messages that are based on the message template.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
        TextPart: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
      }),
  }),
  response: UpdateEmailTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailTemplateRequest: z
      .object({
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        HtmlPart: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
              }),
          )
          .exactOptional(),
        RecommenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              }),
          )
          .exactOptional(),
        Subject: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The subject line, or title, to use in email messages that are based on the message template.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
        TextPart: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
      }),
  }),
  response: CreateEmailTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameEmailHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteEmailTemplateResponseSchema,
})

export const getV1AppsApplicationIdJobsExportHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetExportJobsResponseSchema,
})

export const postV1AppsApplicationIdJobsExportHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ExportJobRequest: z
      .object({
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
              }),
          )
          .exactOptional(),
        S3UrlPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
              }),
          )
          .exactOptional(),
        SegmentId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
              }),
          )
          .exactOptional(),
        SegmentVersion: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The version of the segment to export endpoint definitions from, if specified.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
      }),
  }),
  response: CreateExportJobResponseSchema,
})

export const getV1AppsApplicationIdJobsImportHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImportJobsResponseSchema,
})

export const postV1AppsApplicationIdJobsImportHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ImportJobRequest: z
      .object({
        DefineSegment: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
              }),
          )
          .exactOptional(),
        ExternalId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
              }),
          )
          .exactOptional(),
        Format: z
          .intersection(
            FormatSchema,
            z
              .any()
              .meta({
                description:
                  'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
              }),
          )
          .exactOptional(),
        RegisterEndpoints: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
              }),
          )
          .exactOptional(),
        S3Url: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
              }),
          )
          .exactOptional(),
        SegmentId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
              }),
          )
          .exactOptional(),
        SegmentName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
      }),
  }),
  response: CreateImportJobResponseSchema,
})

export const getV1TemplatesTemplateNameInappHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetInAppTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameInappHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({
    'create-new-version': z.stringbool().exactOptional(),
    version: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    InAppTemplateRequest: z
      .object({
        Content: z
          .intersection(
            ListOfInAppMessageContentSchema,
            z
              .any()
              .meta({
                description:
                  'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
              }),
          )
          .exactOptional(),
        CustomConfig: z
          .intersection(
            MapOfStringSchema,
            z.any().meta({ description: 'Custom config to be sent to client.' }),
          )
          .exactOptional(),
        Layout: z
          .intersection(LayoutSchema, z.any().meta({ description: 'The layout of the message.' }))
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The description of the template.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'InApp Template Request.' }),
  }),
  response: UpdateInAppTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameInappHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    InAppTemplateRequest: z
      .object({
        Content: z
          .intersection(
            ListOfInAppMessageContentSchema,
            z
              .any()
              .meta({
                description:
                  'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
              }),
          )
          .exactOptional(),
        CustomConfig: z
          .intersection(
            MapOfStringSchema,
            z.any().meta({ description: 'Custom config to be sent to client.' }),
          )
          .exactOptional(),
        Layout: z
          .intersection(LayoutSchema, z.any().meta({ description: 'The layout of the message.' }))
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The description of the template.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'InApp Template Request.' }),
  }),
  response: CreateInAppTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameInappHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteInAppTemplateResponseSchema,
})

export const getV1AppsApplicationIdJourneysHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListJourneysResponseSchema,
})

export const postV1AppsApplicationIdJourneysHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteJourneyRequest: z
      .object({
        Activities: z
          .intersection(
            MapOfActivitySchema,
            z
              .any()
              .meta({
                description:
                  'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
              }),
          )
          .exactOptional(),
        CreationDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The date, in ISO 8601 format, when the journey was created.' }),
          )
          .exactOptional(),
        LastModifiedDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The date, in ISO 8601 format, when the journey was last modified.',
              }),
          )
          .exactOptional(),
        Limits: z
          .intersection(
            JourneyLimitsSchema,
            z.any().meta({ description: 'The messaging and entry limits for the journey.' }),
          )
          .exactOptional(),
        LocalTime: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
              }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
              }),
          )
          .exactOptional(),
        QuietTime: z
          .intersection(
            QuietTimeSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
              }),
          )
          .exactOptional(),
        RefreshFrequency: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
              }),
          )
          .exactOptional(),
        Schedule: z
          .intersection(
            JourneyScheduleSchema,
            z.any().meta({ description: 'The schedule settings for the journey.' }),
          )
          .exactOptional(),
        StartActivity: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
              }),
          )
          .exactOptional(),
        StartCondition: z
          .intersection(
            StartConditionSchema,
            z
              .any()
              .meta({
                description:
                  'The segment that defines which users are participants in the journey.',
              }),
          )
          .exactOptional(),
        State: z
          .intersection(
            StateSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
              }),
          )
          .exactOptional(),
        WaitForQuietTime: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
              }),
          )
          .exactOptional(),
        RefreshOnSegmentUpdate: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether a journey should be refreshed on segment update.',
              }),
          )
          .exactOptional(),
        JourneyChannelSettings: z
          .intersection(
            JourneyChannelSettingsSchema,
            z.any().meta({ description: 'The channel-specific configurations for the journey.' }),
          )
          .exactOptional(),
        SendingSchedule: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
              }),
          )
          .exactOptional(),
        OpenHours: z
          .intersection(
            OpenHoursSchema,
            z
              .any()
              .meta({
                description:
                  'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              }),
          )
          .exactOptional(),
        ClosedDays: z
          .intersection(
            ClosedDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the configuration and other settings for a journey.' }),
  }),
  response: CreateJourneyResponseSchema,
})

export const getV1TemplatesTemplateNamePushHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPushTemplateResponseSchema,
})

export const putV1TemplatesTemplateNamePushHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({
    'create-new-version': z.stringbool().exactOptional(),
    version: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PushNotificationTemplateRequest: z
      .object({
        ADM: z
          .intersection(
            AndroidPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        APNS: z
          .intersection(
            APNSPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        Baidu: z
          .intersection(
            AndroidPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        Default: z
          .intersection(
            DefaultPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description: 'The default message template to use for push notification channels.',
              }),
          )
          .exactOptional(),
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        GCM: z
          .intersection(
            AndroidPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        RecommenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
      }),
  }),
  response: UpdatePushTemplateResponseSchema,
})

export const postV1TemplatesTemplateNamePushHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PushNotificationTemplateRequest: z
      .object({
        ADM: z
          .intersection(
            AndroidPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        APNS: z
          .intersection(
            APNSPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        Baidu: z
          .intersection(
            AndroidPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        Default: z
          .intersection(
            DefaultPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description: 'The default message template to use for push notification channels.',
              }),
          )
          .exactOptional(),
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        GCM: z
          .intersection(
            AndroidPushNotificationTemplateSchema,
            z
              .any()
              .meta({
                description:
                  'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
              }),
          )
          .exactOptional(),
        RecommenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
      }),
  }),
  response: CreatePushTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNamePushHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePushTemplateResponseSchema,
})

export const getV1RecommendersHandler = defineHandler({
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRecommenderConfigurationsResponseSchema,
})

export const postV1RecommendersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CreateRecommenderConfiguration: z
      .object({
        Attributes: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
              }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
              }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
              }),
          )
          .exactOptional(),
        RecommendationProviderIdType: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
              }),
          )
          .exactOptional(),
        RecommendationProviderRoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
              }),
          )
          .exactOptional(),
        RecommendationProviderUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
              }),
          )
          .exactOptional(),
        RecommendationTransformerUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
              }),
          )
          .exactOptional(),
        RecommendationsDisplayName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
              }),
          )
          .exactOptional(),
        RecommendationsPerMessage: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
      }),
  }),
  response: CreateRecommenderConfigurationResponseSchema,
})

export const getV1AppsApplicationIdSegmentsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSegmentsResponseSchema,
})

export const postV1AppsApplicationIdSegmentsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteSegmentRequest: z
      .object({
        Dimensions: z
          .intersection(
            SegmentDimensionsSchema,
            z
              .any()
              .meta({ description: 'The criteria that define the dimensions for the segment.' }),
          )
          .exactOptional(),
        Name: z
          .intersection(StringSchema, z.any().meta({ description: 'The name of the segment.' }))
          .exactOptional(),
        SegmentGroups: z
          .intersection(
            SegmentGroupListSchema,
            z
              .any()
              .meta({
                description:
                  "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
      }),
  }),
  response: CreateSegmentResponseSchema,
})

export const getV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSmsTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({
    'create-new-version': z.stringbool().exactOptional(),
    version: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SMSTemplateRequest: z
      .object({
        Body: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The message body to use in text messages that are based on the message template.',
              }),
          )
          .exactOptional(),
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        RecommenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
      }),
  }),
  response: UpdateSmsTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SMSTemplateRequest: z
      .object({
        Body: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The message body to use in text messages that are based on the message template.',
              }),
          )
          .exactOptional(),
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        RecommenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
      }),
  }),
  response: CreateSmsTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameSmsHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSmsTemplateResponseSchema,
})

export const getV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceTemplateResponseSchema,
})

export const putV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({
    'create-new-version': z.stringbool().exactOptional(),
    version: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VoiceTemplateRequest: z
      .object({
        Body: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The text of the script to use in messages that are based on the message template, in plain text format.',
              }),
          )
          .exactOptional(),
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        LanguageCode: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
        VoiceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
      }),
  }),
  response: UpdateVoiceTemplateResponseSchema,
})

export const postV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VoiceTemplateRequest: z
      .object({
        Body: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The text of the script to use in messages that are based on the message template, in plain text format.',
              }),
          )
          .exactOptional(),
        DefaultSubstitutions: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
              }),
          )
          .exactOptional(),
        LanguageCode: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateDescription: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the message template.' }),
          )
          .exactOptional(),
        VoiceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
      }),
  }),
  response: CreateVoiceTemplateResponseSchema,
})

export const deleteV1TemplatesTemplateNameVoiceHandler = defineHandler({
  param: z.object({ 'template-name': z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVoiceTemplateResponseSchema,
})

export const getV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAdmChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ADMChannelRequest: z
      .object({
        ClientId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Client ID that you received from Amazon to send messages by using ADM.',
              }),
          )
          .exactOptional(),
        ClientSecret: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Client Secret that you received from Amazon to send messages by using ADM.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the ADM channel for the application.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
      }),
  }),
  response: UpdateAdmChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsAdmHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAdmChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApnsChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    APNSChannelRequest: z
      .object({
        BundleId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        Certificate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
              }),
          )
          .exactOptional(),
        DefaultAuthenticationMethod: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the APNs channel for the application.',
              }),
          )
          .exactOptional(),
        PrivateKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
              }),
          )
          .exactOptional(),
        TeamId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        TokenKey: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
          )
          .exactOptional(),
        TokenKeyId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
      }),
  }),
  response: UpdateApnsChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteApnsChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApnsSandboxChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    APNSSandboxChannelRequest: z
      .object({
        BundleId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        Certificate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
              }),
          )
          .exactOptional(),
        DefaultAuthenticationMethod: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to enable the APNs sandbox channel for the application.',
              }),
          )
          .exactOptional(),
        PrivateKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
              }),
          )
          .exactOptional(),
        TeamId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        TokenKey: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
          )
          .exactOptional(),
        TokenKeyId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
      }),
  }),
  response: UpdateApnsSandboxChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsSandboxHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteApnsSandboxChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApnsVoipChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    APNSVoipChannelRequest: z
      .object({
        BundleId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        Certificate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
              }),
          )
          .exactOptional(),
        DefaultAuthenticationMethod: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to enable the APNs VoIP channel for the application.',
              }),
          )
          .exactOptional(),
        PrivateKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
              }),
          )
          .exactOptional(),
        TeamId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        TokenKey: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
          )
          .exactOptional(),
        TokenKeyId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
      }),
  }),
  response: UpdateApnsVoipChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsVoipHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteApnsVoipChannelResponseSchema,
})

export const getV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApnsVoipSandboxChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    APNSVoipSandboxChannelRequest: z
      .object({
        BundleId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        Certificate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
              }),
          )
          .exactOptional(),
        DefaultAuthenticationMethod: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
              }),
          )
          .exactOptional(),
        PrivateKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
              }),
          )
          .exactOptional(),
        TeamId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
              }),
          )
          .exactOptional(),
        TokenKey: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
          )
          .exactOptional(),
        TokenKeyId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
      }),
  }),
  response: UpdateApnsVoipSandboxChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsApnsVoipSandboxHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteApnsVoipSandboxChannelResponseSchema,
})

export const getV1AppsApplicationIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAppResponseSchema,
})

export const deleteV1AppsApplicationIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAppResponseSchema,
})

export const getV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBaiduChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    BaiduChannelRequest: z
      .object({
        ApiKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the Baidu channel for the application.',
              }),
          )
          .exactOptional(),
        SecretKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
      }),
  }),
  response: UpdateBaiduChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsBaiduHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBaiduChannelResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'campaign-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCampaignResponseSchema,
})

export const putV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'campaign-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteCampaignRequest: z
      .object({
        AdditionalTreatments: z
          .intersection(
            ListOfWriteTreatmentResourceSchema,
            z
              .any()
              .meta({
                description:
                  'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
              }),
          )
          .exactOptional(),
        CustomDeliveryConfiguration: z
          .intersection(
            CustomDeliveryConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
              }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom description of the campaign.' }),
          )
          .exactOptional(),
        HoldoutPercent: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
              }),
          )
          .exactOptional(),
        Hook: z
          .intersection(
            CampaignHookSchema,
            z
              .any()
              .meta({
                description:
                  "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
              }),
          )
          .exactOptional(),
        IsPaused: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
              }),
          )
          .exactOptional(),
        Limits: z
          .intersection(
            CampaignLimitsSchema,
            z.any().meta({ description: 'The messaging limits for the campaign.' }),
          )
          .exactOptional(),
        MessageConfiguration: z
          .intersection(
            MessageConfigurationSchema,
            z.any().meta({ description: 'The message configuration settings for the campaign.' }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'A custom name for the campaign.' }),
          )
          .exactOptional(),
        Schedule: z
          .intersection(
            ScheduleSchema,
            z.any().meta({ description: 'The schedule settings for the campaign.' }),
          )
          .exactOptional(),
        SegmentId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the segment to associate with the campaign.',
              }),
          )
          .exactOptional(),
        SegmentVersion: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({ description: 'The version of the segment to associate with the campaign.' }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
        TemplateConfiguration: z
          .intersection(
            TemplateConfigurationSchema,
            z.any().meta({ description: 'The message template to use for the campaign.' }),
          )
          .exactOptional(),
        TreatmentDescription: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'A custom description of the default treatment for the campaign.',
              }),
          )
          .exactOptional(),
        TreatmentName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
              }),
          )
          .exactOptional(),
        Priority: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the configuration and other settings for a campaign.' }),
  }),
  response: UpdateCampaignResponseSchema,
})

export const deleteV1AppsApplicationIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'campaign-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteCampaignResponseSchema,
})

export const getV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEmailChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailChannelRequest: z
      .object({
        ConfigurationSet: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the email channel for the application.',
              }),
          )
          .exactOptional(),
        FromAddress: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
              }),
          )
          .exactOptional(),
        Identity: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Specifies the status and settings of the email channel for an application.',
      }),
  }),
  response: UpdateEmailChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsEmailHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteEmailChannelResponseSchema,
})

export const getV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'endpoint-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEndpointResponseSchema,
})

export const putV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'endpoint-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EndpointRequest: z
      .object({
        Address: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
              }),
          )
          .exactOptional(),
        Attributes: z
          .intersection(
            MapOfListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
              }),
          )
          .exactOptional(),
        ChannelType: z
          .intersection(
            ChannelTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The channel to use when sending messages or push notifications to the endpoint.',
              }),
          )
          .exactOptional(),
        Demographic: z
          .intersection(
            EndpointDemographicSchema,
            z
              .any()
              .meta({
                description:
                  'The demographic information for the endpoint, such as the time zone and platform.',
              }),
          )
          .exactOptional(),
        EffectiveDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The date and time, in ISO 8601 format, when the endpoint is updated.',
              }),
          )
          .exactOptional(),
        EndpointStatus: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
              }),
          )
          .exactOptional(),
        Location: z
          .intersection(
            EndpointLocationSchema,
            z.any().meta({ description: 'The geographic information for the endpoint.' }),
          )
          .exactOptional(),
        Metrics: z
          .intersection(
            MapOfDoubleSchema,
            z
              .any()
              .meta({
                description:
                  'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
              }),
          )
          .exactOptional(),
        OptOut: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
              }),
          )
          .exactOptional(),
        RequestId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the most recent request to update the endpoint.',
              }),
          )
          .exactOptional(),
        User: z
          .intersection(
            EndpointUserSchema,
            z
              .any()
              .meta({
                description:
                  "One or more custom attributes that describe the user who's associated with the endpoint.",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the channel type and other settings for an endpoint.' }),
  }),
  response: UpdateEndpointResponseSchema,
})

export const deleteV1AppsApplicationIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'endpoint-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteEndpointResponseSchema,
})

export const getV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEventStreamResponseSchema,
})

export const postV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteEventStream: z
      .object({
        DestinationStreamArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
      }),
  }),
  response: PutEventStreamResponseSchema,
})

export const deleteV1AppsApplicationIdEventstreamHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteEventStreamResponseSchema,
})

export const getV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetGcmChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    GCMChannelRequest: z
      .object({
        ApiKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
              }),
          )
          .exactOptional(),
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the GCM channel for the application.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
      }),
  }),
  response: UpdateGcmChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsGcmHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteGcmChannelResponseSchema,
})

export const getV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'journey-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetJourneyResponseSchema,
})

export const putV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'journey-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteJourneyRequest: z
      .object({
        Activities: z
          .intersection(
            MapOfActivitySchema,
            z
              .any()
              .meta({
                description:
                  'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
              }),
          )
          .exactOptional(),
        CreationDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The date, in ISO 8601 format, when the journey was created.' }),
          )
          .exactOptional(),
        LastModifiedDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The date, in ISO 8601 format, when the journey was last modified.',
              }),
          )
          .exactOptional(),
        Limits: z
          .intersection(
            JourneyLimitsSchema,
            z.any().meta({ description: 'The messaging and entry limits for the journey.' }),
          )
          .exactOptional(),
        LocalTime: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
              }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
              }),
          )
          .exactOptional(),
        QuietTime: z
          .intersection(
            QuietTimeSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
              }),
          )
          .exactOptional(),
        RefreshFrequency: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
              }),
          )
          .exactOptional(),
        Schedule: z
          .intersection(
            JourneyScheduleSchema,
            z.any().meta({ description: 'The schedule settings for the journey.' }),
          )
          .exactOptional(),
        StartActivity: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
              }),
          )
          .exactOptional(),
        StartCondition: z
          .intersection(
            StartConditionSchema,
            z
              .any()
              .meta({
                description:
                  'The segment that defines which users are participants in the journey.',
              }),
          )
          .exactOptional(),
        State: z
          .intersection(
            StateSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
              }),
          )
          .exactOptional(),
        WaitForQuietTime: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
              }),
          )
          .exactOptional(),
        RefreshOnSegmentUpdate: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether a journey should be refreshed on segment update.',
              }),
          )
          .exactOptional(),
        JourneyChannelSettings: z
          .intersection(
            JourneyChannelSettingsSchema,
            z.any().meta({ description: 'The channel-specific configurations for the journey.' }),
          )
          .exactOptional(),
        SendingSchedule: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
              }),
          )
          .exactOptional(),
        OpenHours: z
          .intersection(
            OpenHoursSchema,
            z
              .any()
              .meta({
                description:
                  'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              }),
          )
          .exactOptional(),
        ClosedDays: z
          .intersection(
            ClosedDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the configuration and other settings for a journey.' }),
  }),
  response: UpdateJourneyResponseSchema,
})

export const deleteV1AppsApplicationIdJourneysJourneyIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'journey-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteJourneyResponseSchema,
})

export const getV1RecommendersRecommenderIdHandler = defineHandler({
  param: z.object({ 'recommender-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRecommenderConfigurationResponseSchema,
})

export const putV1RecommendersRecommenderIdHandler = defineHandler({
  param: z.object({ 'recommender-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UpdateRecommenderConfiguration: z
      .object({
        Attributes: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
              }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
              }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
              }),
          )
          .exactOptional(),
        RecommendationProviderIdType: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
              }),
          )
          .exactOptional(),
        RecommendationProviderRoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
              }),
          )
          .exactOptional(),
        RecommendationProviderUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
              }),
          )
          .exactOptional(),
        RecommendationTransformerUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
              }),
          )
          .exactOptional(),
        RecommendationsDisplayName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
              }),
          )
          .exactOptional(),
        RecommendationsPerMessage: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
      }),
  }),
  response: UpdateRecommenderConfigurationResponseSchema,
})

export const deleteV1RecommendersRecommenderIdHandler = defineHandler({
  param: z.object({ 'recommender-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteRecommenderConfigurationResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSegmentResponseSchema,
})

export const putV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteSegmentRequest: z
      .object({
        Dimensions: z
          .intersection(
            SegmentDimensionsSchema,
            z
              .any()
              .meta({ description: 'The criteria that define the dimensions for the segment.' }),
          )
          .exactOptional(),
        Name: z
          .intersection(StringSchema, z.any().meta({ description: 'The name of the segment.' }))
          .exactOptional(),
        SegmentGroups: z
          .intersection(
            SegmentGroupListSchema,
            z
              .any()
              .meta({
                description:
                  "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
              }),
          )
          .exactOptional(),
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
      }),
  }),
  response: UpdateSegmentResponseSchema,
})

export const deleteV1AppsApplicationIdSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSegmentResponseSchema,
})

export const getV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSmsChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SMSChannelRequest: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the SMS channel for the application.',
              }),
          )
          .exactOptional(),
        SenderId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
              }),
          )
          .exactOptional(),
        ShortCode: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The registered short code that you want to use when you send messages through the SMS channel.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Specifies the status and settings of the SMS channel for an application.',
      }),
  }),
  response: UpdateSmsChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsSmsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSmsChannelResponseSchema,
})

export const getV1AppsApplicationIdUsersUserIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'user-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetUserEndpointsResponseSchema,
})

export const deleteV1AppsApplicationIdUsersUserIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'user-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteUserEndpointsResponseSchema,
})

export const getV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceChannelResponseSchema,
})

export const putV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VoiceChannelRequest: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to enable the voice channel for the application.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Specifies the status and settings of the voice channel for an application.',
      }),
  }),
  response: UpdateVoiceChannelResponseSchema,
})

export const deleteV1AppsApplicationIdChannelsVoiceHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVoiceChannelResponseSchema,
})

export const getV1AppsApplicationIdKpisDaterangeKpiNameHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'kpi-name': z.string() }),
  query: z.object({
    'end-time': z.iso.datetime({ offset: true }).exactOptional(),
    'next-token': z.string().exactOptional(),
    'page-size': z.string().exactOptional(),
    'start-time': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApplicationDateRangeKpiResponseSchema,
})

export const getV1AppsApplicationIdSettingsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApplicationSettingsResponseSchema,
})

export const putV1AppsApplicationIdSettingsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WriteApplicationSettingsRequest: z
      .object({
        CampaignHook: z
          .intersection(
            CampaignHookSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
              }),
          )
          .exactOptional(),
        CloudWatchMetricsEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
              }),
          )
          .exactOptional(),
        EventTaggingEnabled: BooleanSchema.exactOptional(),
        Limits: z
          .intersection(
            CampaignLimitsSchema,
            z
              .any()
              .meta({
                description:
                  'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
              }),
          )
          .exactOptional(),
        QuietTime: z
          .intersection(
            QuietTimeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the default settings for an application.' }),
  }),
  response: UpdateApplicationSettingsResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdActivitiesHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'campaign-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCampaignActivitiesResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameHandler = defineHandler({
  param: z.object({
    'application-id': z.string(),
    'campaign-id': z.string(),
    'kpi-name': z.string(),
  }),
  query: z.object({
    'end-time': z.iso.datetime({ offset: true }).exactOptional(),
    'next-token': z.string().exactOptional(),
    'page-size': z.string().exactOptional(),
    'start-time': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCampaignDateRangeKpiResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'campaign-id': z.string(), version: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCampaignVersionResponseSchema,
})

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'campaign-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCampaignVersionsResponseSchema,
})

export const getV1AppsApplicationIdChannelsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetChannelsResponseSchema,
})

export const getV1AppsApplicationIdJobsExportJobIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'job-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetExportJobResponseSchema,
})

export const getV1AppsApplicationIdJobsImportJobIdHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'job-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImportJobResponseSchema,
})

export const getV1AppsApplicationIdEndpointsEndpointIdInappmessagesHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'endpoint-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetInAppMessagesResponseSchema,
})

export const getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameHandler = defineHandler({
  param: z.object({
    'application-id': z.string(),
    'journey-id': z.string(),
    'kpi-name': z.string(),
  }),
  query: z.object({
    'end-time': z.iso.datetime({ offset: true }).exactOptional(),
    'next-token': z.string().exactOptional(),
    'page-size': z.string().exactOptional(),
    'start-time': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetJourneyDateRangeKpiResponseSchema,
})

export const getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsHandler =
  defineHandler({
    param: z.object({
      'application-id': z.string(),
      'journey-activity-id': z.string(),
      'journey-id': z.string(),
    }),
    query: z.object({
      'next-token': z.string().exactOptional(),
      'page-size': z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetJourneyExecutionActivityMetricsResponseSchema,
  })

export const getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'journey-id': z.string() }),
  query: z.object({
    'next-token': z.string().exactOptional(),
    'page-size': z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetJourneyExecutionMetricsResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdJobsExportHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSegmentExportJobsResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdJobsImportHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSegmentImportJobsResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string(), version: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSegmentVersionResponseSchema,
})

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'segment-id': z.string() }),
  query: z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSegmentVersionsResponseSchema,
})

export const getV1TagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postV1TagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TagsModel: z
      .object({
        tags: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
      }),
  }),
})

export const getV1TemplatesTemplateNameTemplateTypeVersionsHandler = defineHandler({
  param: z.object({ 'template-name': z.string(), 'template-type': z.string() }),
  query: z.object({
    'next-token': z.string().exactOptional(),
    'page-size': z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTemplateVersionsResponseSchema,
})

export const getV1TemplatesHandler = defineHandler({
  query: z.object({
    'next-token': z.string().exactOptional(),
    'page-size': z.string().exactOptional(),
    prefix: z.string().exactOptional(),
    'template-type': z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTemplatesResponseSchema,
})

export const postV1PhoneNumberValidateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NumberValidateRequest: z
      .object({
        IsoCountryCode: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
              }),
          )
          .exactOptional(),
        PhoneNumber: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Specifies a phone number to validate and retrieve information about.',
      }),
  }),
  response: PhoneNumberValidateResponseSchema,
})

export const postV1AppsApplicationIdEventsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EventsRequest: z
      .object({
        BatchItem: z
          .intersection(
            MapOfEventsBatchSchema,
            z
              .any()
              .meta({
                description:
                  'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies a batch of events to process.' }),
  }),
  response: PutEventsResponseSchema,
})

export const putV1AppsApplicationIdAttributesAttributeTypeHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'attribute-type': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UpdateAttributesRequest: z
      .object({
        Blacklist: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
      }),
  }),
  response: RemoveAttributesResponseSchema,
})

export const postV1AppsApplicationIdMessagesHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MessageRequest: z
      .object({
        Addresses: z
          .intersection(
            MapOfAddressConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
              }),
          )
          .exactOptional(),
        Context: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
              }),
          )
          .exactOptional(),
        Endpoints: z
          .intersection(
            MapOfEndpointSendConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
              }),
          )
          .exactOptional(),
        MessageConfiguration: z
          .intersection(
            DirectMessageConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'The settings and content for the default message and any default messages that you defined for specific channels.',
              }),
          )
          .exactOptional(),
        TemplateConfiguration: z
          .intersection(
            TemplateConfigurationSchema,
            z.any().meta({ description: 'The message template to use for the message.' }),
          )
          .exactOptional(),
        TraceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for tracing the message. This identifier is visible to message recipients.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the configuration and other settings for a message.' }),
  }),
  response: SendMessagesResponseSchema,
})

export const postV1AppsApplicationIdOtpHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SendOTPMessageRequestParameters: z
      .object({
        AllowedAttempts: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The attempts allowed to validate an OTP.' }),
          )
          .exactOptional(),
        BrandName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
              }),
          )
          .exactOptional(),
        Channel: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'Channel type for the OTP message. Supported values: [SMS].' }),
          )
          .exactOptional(),
        CodeLength: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The number of characters in the generated OTP.' }),
          )
          .exactOptional(),
        DestinationIdentity: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The destination identity to send OTP to.' }),
          )
          .exactOptional(),
        EntityId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A unique Entity ID received from DLT after entity registration is approved.',
              }),
          )
          .exactOptional(),
        Language: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The language to be used for the outgoing message body containing the OTP.',
              }),
          )
          .exactOptional(),
        OriginationIdentity: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The origination identity used to send OTP from.' }),
          )
          .exactOptional(),
        ReferenceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Developer-specified reference identifier. Required to match during OTP verification.',
              }),
          )
          .exactOptional(),
        TemplateId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A unique Template ID received from DLT after entity registration is approved.',
              }),
          )
          .exactOptional(),
        ValidityPeriod: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The time in minutes before the OTP is no longer valid.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Send OTP message request parameters.' }),
  }),
  response: SendOTPMessageResponseSchema,
})

export const postV1AppsApplicationIdUsersMessagesHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SendUsersMessageRequest: z
      .object({
        Context: z
          .intersection(
            MapOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
              }),
          )
          .exactOptional(),
        MessageConfiguration: z
          .intersection(
            DirectMessageConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'The settings and content for the default message and any default messages that you defined for specific channels.',
              }),
          )
          .exactOptional(),
        TemplateConfiguration: z
          .intersection(
            TemplateConfigurationSchema,
            z.any().meta({ description: 'The message template to use for the message.' }),
          )
          .exactOptional(),
        TraceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier for tracing the message. This identifier is visible to message recipients.',
              }),
          )
          .exactOptional(),
        Users: z
          .intersection(
            MapOfEndpointSendConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
      }),
  }),
  response: SendUsersMessagesResponseSchema,
})

export const deleteV1TagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const putV1AppsApplicationIdEndpointsHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EndpointBatchRequest: z
      .object({
        Item: z
          .intersection(
            ListOfEndpointBatchItemSchema,
            z
              .any()
              .meta({
                description:
                  'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
      }),
  }),
  response: UpdateEndpointsBatchResponseSchema,
})

export const putV1AppsApplicationIdJourneysJourneyIdStateHandler = defineHandler({
  param: z.object({ 'application-id': z.string(), 'journey-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    JourneyStateRequest: z
      .object({
        State: z
          .intersection(
            StateSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Changes the status of a journey.' }),
  }),
  response: UpdateJourneyStateResponseSchema,
})

export const putV1TemplatesTemplateNameTemplateTypeActiveVersionHandler = defineHandler({
  param: z.object({ 'template-name': z.string(), 'template-type': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TemplateActiveVersionRequest: z
      .object({
        Version: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies which version of a message template to use as the active version of the template.',
      }),
  }),
  response: UpdateTemplateActiveVersionResponseSchema,
})

export const postV1AppsApplicationIdVerifyOtpHandler = defineHandler({
  param: z.object({ 'application-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VerifyOTPMessageRequestParameters: z
      .object({
        DestinationIdentity: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The destination identity to send OTP to.' }),
          )
          .exactOptional(),
        Otp: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The OTP the end user provided for verification.' }),
          )
          .exactOptional(),
        ReferenceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The reference identifier provided when the OTP was previously sent.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Verify OTP message request.' }),
  }),
  response: VerifyOTPMessageResponseSchema,
})
