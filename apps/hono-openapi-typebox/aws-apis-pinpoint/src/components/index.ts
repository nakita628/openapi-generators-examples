import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, { ref: 'MapOf__string' })

export type MapOfString = Static<typeof MapOfStringSchema>

export const ApplicationResponseSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the application.' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the application. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the Application was created.' }),
      ]),
    ),
  },
  { ref: 'ApplicationResponse', description: 'Provides information about an application.' },
)

export type ApplicationResponse = Static<typeof ApplicationResponseSchema>

export const CreateAppResponseSchema = Type.Object(
  { ApplicationResponse: ApplicationResponseSchema },
  { ref: 'CreateAppResponse' },
)

export type CreateAppResponse = Static<typeof CreateAppResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const PayloadTooLargeExceptionSchema = Type.Any({ ref: 'PayloadTooLargeException' })

export type PayloadTooLargeException = Static<typeof PayloadTooLargeExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const MethodNotAllowedExceptionSchema = Type.Any({ ref: 'MethodNotAllowedException' })

export type MethodNotAllowedException = Static<typeof MethodNotAllowedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const EndpointTypesElementSchema = Type.Union(
  [
    Type.Literal('PUSH'),
    Type.Literal('GCM'),
    Type.Literal('APNS'),
    Type.Literal('APNS_SANDBOX'),
    Type.Literal('APNS_VOIP'),
    Type.Literal('APNS_VOIP_SANDBOX'),
    Type.Literal('ADM'),
    Type.Literal('SMS'),
    Type.Literal('VOICE'),
    Type.Literal('EMAIL'),
    Type.Literal('BAIDU'),
    Type.Literal('CUSTOM'),
    Type.Literal('IN_APP'),
  ],
  { ref: '__EndpointTypesElement' },
)

export type EndpointTypesElement = Static<typeof EndpointTypesElementSchema>

export const ListOfEndpointTypesElementSchema = Type.Array(EndpointTypesElementSchema, {
  ref: 'ListOf__EndpointTypesElement',
})

export type ListOfEndpointTypesElement = Static<typeof ListOfEndpointTypesElementSchema>

export const CustomDeliveryConfigurationSchema = Type.Object(
  {
    DeliveryUri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul> ',
      }),
    ]),
    EndpointTypes: Type.Optional(
      Type.Intersect([
        ListOfEndpointTypesElementSchema,
        Type.Any({
          description:
            'The types of endpoints to send the campaign or treatment to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomDeliveryConfiguration',
    description:
      'Specifies the delivery configuration settings for sending a campaign or campaign treatment through a custom channel. This object is required if you use the CampaignCustomMessage object to define the message to send for the campaign or campaign treatment.',
  },
)

export type CustomDeliveryConfiguration = Static<typeof CustomDeliveryConfigurationSchema>

export const ActionSchema = Type.Union(
  [Type.Literal('OPEN_APP'), Type.Literal('DEEP_LINK'), Type.Literal('URL')],
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const MessageSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of iOS and Android.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The body of the notification message. The maximum number of characters is 200.',
        }),
      ]),
    ),
    ImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the image to display as the push-notification icon, such as the icon for the app.',
        }),
      ]),
    ),
    ImageSmallIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the image to display as the small, push-notification icon, such as a small version of the icon for the app.',
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of an image to display in the push notification.' }),
      ]),
    ),
    JsonBody: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The JSON payload to use for a silent push notification.' }),
      ]),
    ),
    MediaUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The URL of the image or video to display in the push notification.',
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
        }),
      ]),
    ),
    SilentPush: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration, displaying messages in an in-app message center, or supporting phone home functionality.",
        }),
      ]),
    ),
    TimeToLive: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The number of seconds that the push-notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to display above the notification message on a recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'Message',
    description:
      "Specifies the content and settings for a push notification that's sent to recipients of a campaign.",
  },
)

export type Message = Static<typeof MessageSchema>

export const CampaignCustomMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the message. The maximum size is 5 KB.',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignCustomMessage',
    description:
      "Specifies the contents of a message that's sent through a custom channel to recipients of a campaign.",
  },
)

export type CampaignCustomMessage = Static<typeof CampaignCustomMessageSchema>

export const CampaignEmailMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The body of the email for recipients whose email clients don't render HTML content.",
        }),
      ]),
    ),
    FromAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The verified email address to send the email from. The default address is the FromAddress specified for the email channel for the application.',
        }),
      ]),
    ),
    HtmlBody: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The body of the email, in HTML format, for recipients whose email clients render HTML content.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The subject line, or title, of the email.' }),
      ]),
    ),
  },
  {
    ref: 'CampaignEmailMessage',
    description:
      'Specifies the content and "From" address for an email message that\'s sent to recipients of a campaign.',
  },
)

export type CampaignEmailMessage = Static<typeof CampaignEmailMessageSchema>

export const MessageTypeSchema = Type.Union(
  [Type.Literal('TRANSACTIONAL'), Type.Literal('PROMOTIONAL')],
  { ref: 'MessageType' },
)

export type MessageType = Static<typeof MessageTypeSchema>

export const CampaignSmsMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The body of the SMS message.' })]),
    ),
    MessageType: Type.Optional(
      Type.Intersect([
        MessageTypeSchema,
        Type.Any({
          description:
            "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
        }),
      ]),
    ),
    OriginationNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
        }),
      ]),
    ),
    SenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The sender ID to display on recipients' devices when they receive the SMS message.",
        }),
      ]),
    ),
    EntityId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
        }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The template ID received from the regulatory body for sending SMS in your country.',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignSmsMessage',
    description:
      "Specifies the content and settings for an SMS message that's sent to recipients of a campaign.",
  },
)

export type CampaignSmsMessage = Static<typeof CampaignSmsMessageSchema>

export const AlignmentSchema = Type.Union(
  [Type.Literal('LEFT'), Type.Literal('CENTER'), Type.Literal('RIGHT')],
  { ref: 'Alignment' },
)

export type Alignment = Static<typeof AlignmentSchema>

export const InAppMessageBodyConfigSchema = Type.Object(
  {
    Alignment: Type.Intersect([
      AlignmentSchema,
      Type.Any({ description: 'The alignment of the text. Valid values: LEFT, CENTER, RIGHT.' }),
    ]),
    Body: Type.Intersect([StringSchema, Type.Any({ description: 'Message Body.' })]),
    TextColor: Type.Intersect([StringSchema, Type.Any({ description: 'The text color.' })]),
  },
  { ref: 'InAppMessageBodyConfig', description: 'Text config for Message Body.' },
)

export type InAppMessageBodyConfig = Static<typeof InAppMessageBodyConfigSchema>

export const InAppMessageHeaderConfigSchema = Type.Object(
  {
    Alignment: Type.Intersect([
      AlignmentSchema,
      Type.Any({ description: 'The alignment of the text. Valid values: LEFT, CENTER, RIGHT.' }),
    ]),
    Header: Type.Intersect([StringSchema, Type.Any({ description: 'Message Header.' })]),
    TextColor: Type.Intersect([StringSchema, Type.Any({ description: 'The text color.' })]),
  },
  { ref: 'InAppMessageHeaderConfig', description: 'Text config for Message Header.' },
)

export type InAppMessageHeaderConfig = Static<typeof InAppMessageHeaderConfigSchema>

export const ButtonActionSchema = Type.Union(
  [Type.Literal('LINK'), Type.Literal('DEEP_LINK'), Type.Literal('CLOSE')],
  { ref: 'ButtonAction' },
)

export type ButtonAction = Static<typeof ButtonActionSchema>

export const OverrideButtonConfigurationSchema = Type.Object(
  {
    ButtonAction: Type.Intersect([
      ButtonActionSchema,
      Type.Any({ description: 'Action triggered by the button.' }),
    ]),
    Link: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Button destination.' })]),
    ),
  },
  { ref: 'OverrideButtonConfiguration', description: 'Override button configuration.' },
)

export type OverrideButtonConfiguration = Static<typeof OverrideButtonConfigurationSchema>

export const DefaultButtonConfigurationSchema = Type.Object(
  {
    BackgroundColor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The background color of the button.' }),
      ]),
    ),
    BorderRadius: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The border radius of the button.' }),
      ]),
    ),
    ButtonAction: Type.Intersect([
      ButtonActionSchema,
      Type.Any({ description: 'Action triggered by the button.' }),
    ]),
    Link: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Button destination.' })]),
    ),
    Text: Type.Intersect([StringSchema, Type.Any({ description: 'Button text.' })]),
    TextColor: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text color of the button.' })]),
    ),
  },
  { ref: 'DefaultButtonConfiguration', description: 'Default button configuration.' },
)

export type DefaultButtonConfiguration = Static<typeof DefaultButtonConfigurationSchema>

export const InAppMessageButtonSchema = Type.Object(
  {
    Android: Type.Optional(
      Type.Intersect([
        OverrideButtonConfigurationSchema,
        Type.Any({ description: 'Default button content.' }),
      ]),
    ),
    DefaultConfig: Type.Optional(
      Type.Intersect([
        DefaultButtonConfigurationSchema,
        Type.Any({ description: 'Default button content.' }),
      ]),
    ),
    IOS: Type.Optional(
      Type.Intersect([
        OverrideButtonConfigurationSchema,
        Type.Any({ description: 'Default button content.' }),
      ]),
    ),
    Web: Type.Optional(
      Type.Intersect([
        OverrideButtonConfigurationSchema,
        Type.Any({ description: 'Default button content.' }),
      ]),
    ),
  },
  { ref: 'InAppMessageButton', description: 'Button Config for an in-app message.' },
)

export type InAppMessageButton = Static<typeof InAppMessageButtonSchema>

export const InAppMessageContentSchema = Type.Object(
  {
    BackgroundColor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The background color for the message.' }),
      ]),
    ),
    BodyConfig: Type.Optional(
      Type.Intersect([
        InAppMessageBodyConfigSchema,
        Type.Any({ description: 'The configuration for the message body.' }),
      ]),
    ),
    HeaderConfig: Type.Optional(
      Type.Intersect([
        InAppMessageHeaderConfigSchema,
        Type.Any({ description: 'The configuration for the message header.' }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The image url for the background of message.' }),
      ]),
    ),
    PrimaryBtn: Type.Optional(
      Type.Intersect([
        InAppMessageButtonSchema,
        Type.Any({ description: 'The first button inside the message.' }),
      ]),
    ),
    SecondaryBtn: Type.Optional(
      Type.Intersect([
        InAppMessageButtonSchema,
        Type.Any({ description: 'The second button inside message.' }),
      ]),
    ),
  },
  { ref: 'InAppMessageContent', description: 'The configuration for the message content.' },
)

export type InAppMessageContent = Static<typeof InAppMessageContentSchema>

export const ListOfInAppMessageContentSchema = Type.Array(InAppMessageContentSchema, {
  ref: 'ListOfInAppMessageContent',
})

export type ListOfInAppMessageContent = Static<typeof ListOfInAppMessageContentSchema>

export const LayoutSchema = Type.Union(
  [
    Type.Literal('BOTTOM_BANNER'),
    Type.Literal('TOP_BANNER'),
    Type.Literal('OVERLAYS'),
    Type.Literal('MOBILE_FEED'),
    Type.Literal('MIDDLE_BANNER'),
    Type.Literal('CAROUSEL'),
  ],
  { ref: 'Layout' },
)

export type Layout = Static<typeof LayoutSchema>

export const CampaignInAppMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The message body of the notification, the email body or the text message.',
        }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        ListOfInAppMessageContentSchema,
        Type.Any({ description: 'In-app message content.' }),
      ]),
    ),
    CustomConfig: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'Custom config to be sent to client.' }),
      ]),
    ),
    Layout: Type.Optional(
      Type.Intersect([LayoutSchema, Type.Any({ description: 'In-app message layout.' })]),
    ),
  },
  { ref: 'CampaignInAppMessage', description: 'In-app message configuration.' },
)

export type CampaignInAppMessage = Static<typeof CampaignInAppMessageSchema>

export const MessageConfigurationSchema = Type.Object(
  {
    ADMMessage: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The message that the campaign sends through the ADM (Amazon Device Messaging) channel. If specified, this message overrides the default message.',
        }),
      ]),
    ),
    APNSMessage: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The message that the campaign sends through the APNs (Apple Push Notification service) channel. If specified, this message overrides the default message.',
        }),
      ]),
    ),
    BaiduMessage: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The message that the campaign sends through the Baidu (Baidu Cloud Push) channel. If specified, this message overrides the default message.',
        }),
      ]),
    ),
    CustomMessage: Type.Optional(
      Type.Intersect([
        CampaignCustomMessageSchema,
        Type.Any({
          description:
            '<p>The message that the campaign sends through a custom channel, as specified by the delivery configuration (CustomDeliveryConfiguration) settings for the campaign. If specified, this message overrides the default message.</p> ',
        }),
      ]),
    ),
    DefaultMessage: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The default message that the campaign sends through all the channels that are configured for the campaign.',
        }),
      ]),
    ),
    EmailMessage: Type.Optional(
      Type.Intersect([
        CampaignEmailMessageSchema,
        Type.Any({
          description:
            'The message that the campaign sends through the email channel. If specified, this message overrides the default message.',
        }),
      ]),
    ),
    GCMMessage: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The message that the campaign sends through the GCM channel, which enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. If specified, this message overrides the default message.',
        }),
      ]),
    ),
    SMSMessage: Type.Optional(
      Type.Intersect([
        CampaignSmsMessageSchema,
        Type.Any({
          description:
            'The message that the campaign sends through the SMS channel. If specified, this message overrides the default message.',
        }),
      ]),
    ),
    InAppMessage: Type.Optional(
      Type.Intersect([
        CampaignInAppMessageSchema,
        Type.Any({ description: 'The in-app message configuration.' }),
      ]),
    ),
  },
  {
    ref: 'MessageConfiguration',
    description: 'Specifies the message configuration settings for a campaign.',
  },
)

export type MessageConfiguration = Static<typeof MessageConfigurationSchema>

export const AttributeTypeSchema = Type.Union(
  [
    Type.Literal('INCLUSIVE'),
    Type.Literal('EXCLUSIVE'),
    Type.Literal('CONTAINS'),
    Type.Literal('BEFORE'),
    Type.Literal('AFTER'),
    Type.Literal('ON'),
    Type.Literal('BETWEEN'),
  ],
  { ref: 'AttributeType' },
)

export type AttributeType = Static<typeof AttributeTypeSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: 'ListOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const AttributeDimensionSchema = Type.Object(
  {
    AttributeType: Type.Optional(
      Type.Intersect([
        AttributeTypeSchema,
        Type.Any({
          description:
            "The type of segment dimension to use. Valid values are: <ul><li>INCLUSIVE - endpoints that have attributes matching the values are included in the segment.</li><li>EXCLUSIVE - endpoints that have attributes matching the values are excluded in the segment.</li><li>CONTAINS - endpoints that have attributes' substrings match the values are included in the segment.</li><li>BEFORE - endpoints with attributes read as ISO_INSTANT datetimes before the value are included in the segment.</li><li>AFTER - endpoints with attributes read as ISO_INSTANT datetimes after the value are included in the segment.</li><li>ON - endpoints with attributes read as ISO_INSTANT dates on the value are included in the segment. Time is ignored in this comparison.</li><li>BETWEEN - endpoints with attributes read as ISO_INSTANT datetimes between the values are included in the segment.</li>",
        }),
      ]),
    ),
    Values: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The criteria values to use for the segment dimension. Depending on the value of the AttributeType property, endpoints are included or excluded from the segment if their attribute values match the criteria values.',
      }),
    ]),
  },
  {
    ref: 'AttributeDimension',
    description:
      'Specifies attribute-based criteria for including or excluding endpoints from a segment.',
  },
)

export type AttributeDimension = Static<typeof AttributeDimensionSchema>

export const MapOfAttributeDimensionSchema = Type.Record(Type.String(), AttributeDimensionSchema, {
  ref: 'MapOfAttributeDimension',
})

export type MapOfAttributeDimension = Static<typeof MapOfAttributeDimensionSchema>

export const DimensionTypeSchema = Type.Union(
  [Type.Literal('INCLUSIVE'), Type.Literal('EXCLUSIVE')],
  { ref: 'DimensionType' },
)

export type DimensionType = Static<typeof DimensionTypeSchema>

export const SetDimensionSchema = Type.Object(
  {
    DimensionType: Type.Optional(
      Type.Intersect([
        DimensionTypeSchema,
        Type.Any({
          description:
            'The type of segment dimension to use. Valid values are: INCLUSIVE, endpoints that match the criteria are included in the segment; and, EXCLUSIVE, endpoints that match the criteria are excluded from the segment.',
        }),
      ]),
    ),
    Values: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The criteria values to use for the segment dimension. Depending on the value of the DimensionType property, endpoints are included or excluded from the segment if their values match the criteria values.',
      }),
    ]),
  },
  {
    ref: 'SetDimension',
    description: 'Specifies the dimension type and values for a segment dimension.',
  },
)

export type SetDimension = Static<typeof SetDimensionSchema>

export const DoubleSchema = Type.Number({ ref: '__double' })

export type Double = Static<typeof DoubleSchema>

export const MetricDimensionSchema = Type.Object(
  {
    ComparisonOperator: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The operator to use when comparing metric values. Valid values are: GREATER_THAN, LESS_THAN, GREATER_THAN_OR_EQUAL, LESS_THAN_OR_EQUAL, and EQUAL.',
      }),
    ]),
    Value: Type.Intersect([DoubleSchema, Type.Any({ description: 'The value to compare.' })]),
  },
  {
    ref: 'MetricDimension',
    description:
      'Specifies metric-based criteria for including or excluding endpoints from a segment. These criteria derive from custom metrics that you define for endpoints.',
  },
)

export type MetricDimension = Static<typeof MetricDimensionSchema>

export const MapOfMetricDimensionSchema = Type.Record(Type.String(), MetricDimensionSchema, {
  ref: 'MapOfMetricDimension',
})

export type MapOfMetricDimension = Static<typeof MapOfMetricDimensionSchema>

export const EventDimensionsSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfAttributeDimensionSchema,
        Type.Any({
          description:
            'One or more custom attributes that your application reports to Amazon Pinpoint. You can use these attributes as selection criteria when you create an event filter.',
        }),
      ]),
    ),
    EventType: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({
          description:
            'The name of the event that causes the campaign to be sent or the journey activity to be performed. This can be a standard event that Amazon Pinpoint generates, such as _email.delivered. For campaigns, this can also be a custom event that\'s specific to your application. For information about standard events, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/event-streams.html">Streaming Amazon Pinpoint Events</a> in the <i>Amazon Pinpoint Developer Guide</i>.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfMetricDimensionSchema,
        Type.Any({
          description:
            'One or more custom metrics that your application reports to Amazon Pinpoint. You can use these metrics as selection criteria when you create an event filter.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDimensions',
    description:
      'Specifies the dimensions for an event filter that determines when a campaign is sent or a journey activity is performed.',
  },
)

export type EventDimensions = Static<typeof EventDimensionsSchema>

export const FilterTypeSchema = Type.Union([Type.Literal('SYSTEM'), Type.Literal('ENDPOINT')], {
  ref: 'FilterType',
})

export type FilterType = Static<typeof FilterTypeSchema>

export const CampaignEventFilterSchema = Type.Object(
  {
    Dimensions: Type.Intersect([
      EventDimensionsSchema,
      Type.Any({ description: 'The dimension settings of the event filter for the campaign.' }),
    ]),
    FilterType: Type.Intersect([
      FilterTypeSchema,
      Type.Any({
        description:
          'The type of event that causes the campaign to be sent. Valid values are: SYSTEM, sends the campaign when a system event occurs; and, ENDPOINT, sends the campaign when an endpoint event (<link  linkend="apps-application-id-events">Events</link> resource) occurs.',
      }),
    ]),
  },
  {
    ref: 'CampaignEventFilter',
    description: 'Specifies the settings for events that cause a campaign to be sent.',
  },
)

export type CampaignEventFilter = Static<typeof CampaignEventFilterSchema>

export const FrequencySchema = Type.Union(
  [
    Type.Literal('ONCE'),
    Type.Literal('HOURLY'),
    Type.Literal('DAILY'),
    Type.Literal('WEEKLY'),
    Type.Literal('MONTHLY'),
    Type.Literal('EVENT'),
    Type.Literal('IN_APP_EVENT'),
  ],
  { ref: 'Frequency' },
)

export type Frequency = Static<typeof FrequencySchema>

export const QuietTimeSchema = Type.Object(
  {
    End: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The specific time when quiet time ends. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
        }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The specific time when quiet time begins. This value has to use 24-hour notation and be in HH:MM format, where HH is the hour (with a leading zero, if applicable) and MM is the minutes. For example, use 02:30 to represent 2:30 AM, or 14:30 to represent 2:30 PM.',
        }),
      ]),
    ),
  },
  {
    ref: 'QuietTime',
    description:
      "Specifies the start and end times that define a time range when messages aren't sent to endpoints.",
  },
)

export type QuietTime = Static<typeof QuietTimeSchema>

export const ScheduleSchema = Type.Object(
  {
    EndTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The scheduled time, in ISO 8601 format, when the campaign ended or will end.',
        }),
      ]),
    ),
    EventFilter: Type.Optional(
      Type.Intersect([
        CampaignEventFilterSchema,
        Type.Any({
          description:
            'The type of event that causes the campaign to be sent, if the value of the Frequency property is EVENT.',
        }),
      ]),
    ),
    Frequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({
          description:
            'Specifies how often the campaign is sent or whether the campaign is sent in response to a specific event.',
        }),
      ]),
    ),
    IsLocalTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the start and end times for the campaign schedule use each recipient's local time. To base the schedule on each recipient's local time, set this value to true.",
        }),
      ]),
    ),
    QuietTime: Type.Optional(
      Type.Intersect([
        QuietTimeSchema,
        Type.Any({
          description:
            "<p>The default quiet time for the campaign. Quiet time is a specific time range when a campaign doesn't send messages to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the campaign.</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the campaign.</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from the campaign, even if quiet time is enabled.</p>",
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The scheduled time when the campaign began or will begin. Valid values are: IMMEDIATE, to start the campaign immediately; or, a specific time in ISO 8601 format.',
      }),
    ]),
    Timezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting UTC offset for the campaign schedule, if the value of the IsLocalTime property is true. Valid values are: UTC, UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05,\n                  UTC+05:30, UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+13, UTC-02, UTC-03, UTC-04, UTC-05, UTC-06,\n                  UTC-07, UTC-08, UTC-09, UTC-10, and UTC-11.',
        }),
      ]),
    ),
  },
  { ref: 'Schedule', description: 'Specifies the schedule settings for a campaign.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const CampaignStatusSchema = Type.Union(
  [
    Type.Literal('SCHEDULED'),
    Type.Literal('EXECUTING'),
    Type.Literal('PENDING_NEXT_RUN'),
    Type.Literal('COMPLETED'),
    Type.Literal('PAUSED'),
    Type.Literal('DELETED'),
    Type.Literal('INVALID'),
  ],
  { ref: 'CampaignStatus' },
)

export type CampaignStatus = Static<typeof CampaignStatusSchema>

export const CampaignStateSchema = Type.Object(
  {
    CampaignStatus: Type.Optional(
      Type.Intersect([
        CampaignStatusSchema,
        Type.Any({
          description:
            "<p>The current status of the campaign, or the current status of a treatment that belongs to an A/B test campaign.</p> <p>If a campaign uses A/B testing, the campaign has a status of COMPLETED only if all campaign treatments have a status of COMPLETED. If you delete the segment that's associated with a campaign, the campaign fails and has a status of DELETED.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CampaignState', description: 'Provides information about the status of a campaign.' },
)

export type CampaignState = Static<typeof CampaignStateSchema>

export const TemplateSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the message template to use for the message. If specified, this value must match the name of an existing message template.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'Template',
    description: 'Specifies the name and version of the message template to use for the message.',
  },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateConfigurationSchema = Type.Object(
  {
    EmailTemplate: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The email template to use for the message.' }),
      ]),
    ),
    PushTemplate: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The push notification template to use for the message.' }),
      ]),
    ),
    SMSTemplate: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The SMS template to use for the message.' }),
      ]),
    ),
    VoiceTemplate: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({
          description:
            "The voice template to use for the message. This object isn't supported for campaigns.",
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateConfiguration',
    description: 'Specifies the message template to use for the message, for each type of channel.',
  },
)

export type TemplateConfiguration = Static<typeof TemplateConfigurationSchema>

export const TreatmentResourceSchema = Type.Object(
  {
    CustomDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        CustomDeliveryConfigurationSchema,
        Type.Any({
          description:
            'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the treatment.' }),
    ]),
    MessageConfiguration: Type.Optional(
      Type.Intersect([
        MessageConfigurationSchema,
        Type.Any({ description: 'The message configuration settings for the treatment.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule settings for the treatment.' }),
      ]),
    ),
    SizePercent: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The allocated percentage of users (segment members) that the treatment is sent to.',
      }),
    ]),
    State: Type.Optional(
      Type.Intersect([
        CampaignStateSchema,
        Type.Any({ description: 'The current status of the treatment.' }),
      ]),
    ),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({ description: 'The message template to use for the treatment.' }),
      ]),
    ),
    TreatmentDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the treatment.' }),
      ]),
    ),
    TreatmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom name of the treatment.' }),
      ]),
    ),
  },
  {
    ref: 'TreatmentResource',
    description:
      "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  },
)

export type TreatmentResource = Static<typeof TreatmentResourceSchema>

export const ListOfTreatmentResourceSchema = Type.Array(TreatmentResourceSchema, {
  ref: 'ListOfTreatmentResource',
})

export type ListOfTreatmentResource = Static<typeof ListOfTreatmentResourceSchema>

export const ModeSchema = Type.Union([Type.Literal('DELIVERY'), Type.Literal('FILTER')], {
  ref: 'Mode',
})

export type Mode = Static<typeof ModeSchema>

export const CampaignHookSchema = Type.Object(
  {
    LambdaFunctionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to customize a segment for a campaign.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        ModeSchema,
        Type.Any({
          description:
            "<p>The mode that Amazon Pinpoint uses to invoke the AWS Lambda function. Possible values are:</p> <ul><li><p>FILTER - Invoke the function to customize the segment that's used by a campaign.</p></li> <li><p>DELIVERY - (Deprecated) Previously, invoked the function to send a campaign through a custom channel. This functionality is not supported anymore. To send a campaign through a custom channel, use the CustomDeliveryConfiguration and CampaignCustomMessage objects of the campaign.</p></li></ul>",
        }),
      ]),
    ),
    WebUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' <p>The web URL that Amazon Pinpoint calls to invoke the AWS Lambda function over HTTPS.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignHook',
    description:
      'Specifies settings for invoking an AWS Lambda function that customizes a segment for a campaign.',
  },
)

export type CampaignHook = Static<typeof CampaignHookSchema>

export const CampaignLimitsSchema = Type.Object(
  {
    Daily: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of messages that a campaign can send to a single endpoint during a 24-hour period. For an application, this value specifies the default limit for the number of messages that campaigns and journeys can send to a single endpoint during a 24-hour period. The maximum value is 100.',
        }),
      ]),
    ),
    MaximumDuration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum amount of time, in seconds, that a campaign can attempt to deliver a message after the scheduled start time for the campaign. The minimum value is 60 seconds.',
        }),
      ]),
    ),
    MessagesPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of messages that a campaign can send each second. For an application, this value specifies the default limit for the number of messages that campaigns can send each second. The minimum value is 50. The maximum value is 20,000.',
        }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of messages that a campaign can send to a single endpoint during the course of the campaign. If a campaign recurs, this setting applies to all runs of the campaign. The maximum value is 100.',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum total number of messages that the campaign can send per user session.',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignLimits',
    description:
      'For a campaign, specifies limits on the messages that the campaign can send. For an application, specifies the default limits for messages that campaigns in the application can send.',
  },
)

export type CampaignLimits = Static<typeof CampaignLimitsSchema>

export const CampaignResponseSchema = Type.Object(
  {
    AdditionalTreatments: Type.Optional(
      Type.Intersect([
        ListOfTreatmentResourceSchema,
        Type.Any({
          description:
            'An array of responses, one for each treatment that you defined for the campaign, in addition to the default treatment.',
        }),
      ]),
    ),
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the campaign applies to.',
      }),
    ]),
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
    ]),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date, in ISO 8601 format, when the campaign was created.' }),
    ]),
    CustomDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        CustomDeliveryConfigurationSchema,
        Type.Any({
          description:
            'The delivery configuration settings for sending the campaign through a custom channel.',
        }),
      ]),
    ),
    DefaultState: Type.Optional(
      Type.Intersect([
        CampaignStateSchema,
        Type.Any({
          description:
            "The current status of the campaign's default treatment. This value exists only for campaigns that have more than one treatment.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the campaign.' }),
      ]),
    ),
    HoldoutPercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
        }),
      ]),
    ),
    Hook: Type.Optional(
      Type.Intersect([
        CampaignHookSchema,
        Type.Any({
          description:
            "The settings for the AWS Lambda function to use as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the campaign.' }),
    ]),
    IsPaused: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the campaign is paused. A paused campaign doesn't run unless you resume it by changing this value to false.",
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the campaign was last modified.',
      }),
    ]),
    Limits: Type.Optional(
      Type.Intersect([
        CampaignLimitsSchema,
        Type.Any({ description: 'The messaging limits for the campaign.' }),
      ]),
    ),
    MessageConfiguration: Type.Optional(
      Type.Intersect([
        MessageConfigurationSchema,
        Type.Any({ description: 'The message configuration settings for the campaign.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the campaign.' })]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule settings for the campaign.' }),
      ]),
    ),
    SegmentId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "The unique identifier for the segment that's associated with the campaign.",
      }),
    ]),
    SegmentVersion: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: "The version number of the segment that's associated with the campaign.",
      }),
    ]),
    State: Type.Optional(
      Type.Intersect([
        CampaignStateSchema,
        Type.Any({ description: 'The current status of the campaign.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the campaign. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({ description: 'The message template that’s used for the campaign.' }),
      ]),
    ),
    TreatmentDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The custom description of the default treatment for the campaign.',
        }),
      ]),
    ),
    TreatmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The version number of the campaign.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignResponse',
    description:
      'Provides information about the status, configuration, and other settings for a campaign.',
  },
)

export type CampaignResponse = Static<typeof CampaignResponseSchema>

export const CreateCampaignResponseSchema = Type.Object(
  { CampaignResponse: CampaignResponseSchema },
  { ref: 'CreateCampaignResponse' },
)

export type CreateCampaignResponse = Static<typeof CreateCampaignResponseSchema>

export const WriteTreatmentResourceSchema = Type.Object(
  {
    CustomDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        CustomDeliveryConfigurationSchema,
        Type.Any({
          description:
            'The delivery configuration settings for sending the treatment through a custom channel. This object is required if the MessageConfiguration object for the treatment specifies a CustomMessage object.',
        }),
      ]),
    ),
    MessageConfiguration: Type.Optional(
      Type.Intersect([
        MessageConfigurationSchema,
        Type.Any({ description: 'The message configuration settings for the treatment.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule settings for the treatment.' }),
      ]),
    ),
    SizePercent: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The allocated percentage of users (segment members) to send the treatment to.',
      }),
    ]),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({ description: 'The message template to use for the treatment.' }),
      ]),
    ),
    TreatmentDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A custom description of the treatment.' }),
      ]),
    ),
    TreatmentName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A custom name for the treatment.' })]),
    ),
  },
  {
    ref: 'WriteTreatmentResource',
    description:
      "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  },
)

export type WriteTreatmentResource = Static<typeof WriteTreatmentResourceSchema>

export const ListOfWriteTreatmentResourceSchema = Type.Array(WriteTreatmentResourceSchema, {
  ref: 'ListOfWriteTreatmentResource',
})

export type ListOfWriteTreatmentResource = Static<typeof ListOfWriteTreatmentResourceSchema>

export const CreateTemplateMessageBodySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the message template that was created.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message that's returned from the API for the request to create the message template.",
        }),
      ]),
    ),
    RequestID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the request to create the message template.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTemplateMessageBody',
    description: 'Provides information about a request to create a message template.',
  },
)

export type CreateTemplateMessageBody = Static<typeof CreateTemplateMessageBodySchema>

export const CreateEmailTemplateResponseSchema = Type.Object(
  { CreateTemplateMessageBody: CreateTemplateMessageBodySchema },
  { ref: 'CreateEmailTemplateResponse' },
)

export type CreateEmailTemplateResponse = Static<typeof CreateEmailTemplateResponseSchema>

export const ExportJobResourceSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location where the endpoint definitions were exported to.',
      }),
    ]),
    S3UrlPrefix: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where the endpoint definitions were exported to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
      }),
    ]),
    SegmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier for the segment that the endpoint definitions were exported from. If this value isn't present, Amazon Pinpoint exported definitions for all the endpoints that are associated with the application.",
        }),
      ]),
    ),
    SegmentVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The version of the segment that the endpoint definitions were exported from.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportJobResource',
    description:
      'Provides information about the resource settings for a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  },
)

export type ExportJobResource = Static<typeof ExportJobResourceSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('PREPARING_FOR_INITIALIZATION'),
    Type.Literal('INITIALIZING'),
    Type.Literal('PROCESSING'),
    Type.Literal('PENDING_JOB'),
    Type.Literal('COMPLETING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const ExportJobResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The unique identifier for the application that's associated with the export job.",
      }),
    ]),
    CompletedPieces: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of pieces that were processed successfully (completed) by the export job, as of the time of the request.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date, in ISO 8601 format, when the export job was completed.',
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date, in ISO 8601 format, when the export job was created.' }),
    ]),
    Definition: Type.Intersect([
      ExportJobResourceSchema,
      Type.Any({ description: 'The resource settings that apply to the export job.' }),
    ]),
    FailedPieces: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The number of pieces that weren't processed successfully (failed) by the export job, as of the time of the request.",
        }),
      ]),
    ),
    Failures: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the export job, if any.",
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the export job.' }),
    ]),
    JobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          "The status of the export job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
      }),
    ]),
    TotalFailures: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The total number of endpoint definitions that weren't processed successfully (failed) by the export job, typically because an error, such as a syntax error, occurred.",
        }),
      ]),
    ),
    TotalPieces: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of pieces that must be processed to complete the export job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the export job.',
        }),
      ]),
    ),
    TotalProcessed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of endpoint definitions that were processed by the export job.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The job type. This value is EXPORT for export jobs.' }),
    ]),
  },
  {
    ref: 'ExportJobResponse',
    description:
      'Provides information about the status and settings of a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  },
)

export type ExportJobResponse = Static<typeof ExportJobResponseSchema>

export const CreateExportJobResponseSchema = Type.Object(
  { ExportJobResponse: ExportJobResponseSchema },
  { ref: 'CreateExportJobResponse' },
)

export type CreateExportJobResponse = Static<typeof CreateExportJobResponseSchema>

export const FormatSchema = Type.Union([Type.Literal('CSV'), Type.Literal('JSON')], {
  ref: 'Format',
})

export type Format = Static<typeof FormatSchema>

export const ImportJobResourceSchema = Type.Object(
  {
    DefineSegment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the import job creates a segment that contains the endpoints, when the endpoint definitions are imported.',
        }),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
        }),
      ]),
    ),
    Format: Type.Intersect([
      FormatSchema,
      Type.Any({
        description:
          '<p>The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.</p> <p>If the files are stored in an Amazon S3 location and that location contains multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.</p>',
      }),
    ]),
    RegisterEndpoints: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the import job registers the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
      }),
    ]),
    S3Url: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
      }),
    ]),
    SegmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the segment that the import job updates or adds endpoint definitions to, if the import job updates an existing segment.',
        }),
      ]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
        }),
      ]),
    ),
  },
  {
    ref: 'ImportJobResource',
    description:
      'Provides information about the resource settings for a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  },
)

export type ImportJobResource = Static<typeof ImportJobResourceSchema>

export const ImportJobResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The unique identifier for the application that's associated with the import job.",
      }),
    ]),
    CompletedPieces: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of pieces that were processed successfully (completed) by the import job, as of the time of the request.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date, in ISO 8601 format, when the import job was completed.',
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date, in ISO 8601 format, when the import job was created.' }),
    ]),
    Definition: Type.Intersect([
      ImportJobResourceSchema,
      Type.Any({ description: 'The resource settings that apply to the import job.' }),
    ]),
    FailedPieces: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The number of pieces that weren't processed successfully (failed) by the import job, as of the time of the request.",
        }),
      ]),
    ),
    Failures: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array of entries, one for each of the first 100 entries that weren't processed successfully (failed) by the import job, if any.",
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the import job.' }),
    ]),
    JobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          "The status of the import job. The job status is FAILED if Amazon Pinpoint wasn't able to process one or more pieces in the job.",
      }),
    ]),
    TotalFailures: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The total number of endpoint definitions that weren't processed successfully (failed) by the import job, typically because an error, such as a syntax error, occurred.",
        }),
      ]),
    ),
    TotalPieces: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of pieces that must be processed to complete the import job. Each piece consists of an approximately equal portion of the endpoint definitions that are part of the import job.',
        }),
      ]),
    ),
    TotalProcessed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of endpoint definitions that were processed by the import job.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The job type. This value is IMPORT for import jobs.' }),
    ]),
  },
  {
    ref: 'ImportJobResponse',
    description:
      'Provides information about the status and settings of a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  },
)

export type ImportJobResponse = Static<typeof ImportJobResponseSchema>

export const CreateImportJobResponseSchema = Type.Object(
  { ImportJobResponse: ImportJobResponseSchema },
  { ref: 'CreateImportJobResponse' },
)

export type CreateImportJobResponse = Static<typeof CreateImportJobResponseSchema>

export const TemplateCreateMessageBodySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the message template that was created.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message that's returned from the API for the request to create the message template.",
        }),
      ]),
    ),
    RequestID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the request to create the message template.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateCreateMessageBody',
    description: 'Provides information about a request to create a message template.',
  },
)

export type TemplateCreateMessageBody = Static<typeof TemplateCreateMessageBodySchema>

export const CreateInAppTemplateResponseSchema = Type.Object(
  { TemplateCreateMessageBody: TemplateCreateMessageBodySchema },
  { ref: 'CreateInAppTemplateResponse' },
)

export type CreateInAppTemplateResponse = Static<typeof CreateInAppTemplateResponseSchema>

export const JourneyCustomMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message content that's passed to an AWS Lambda function or to a web hook.",
        }),
      ]),
    ),
  },
  {
    ref: 'JourneyCustomMessage',
    description:
      "Specifies the message content for a custom channel message that's sent to participants in a journey.",
  },
)

export type JourneyCustomMessage = Static<typeof JourneyCustomMessageSchema>

export const CustomMessageActivitySchema = Type.Object(
  {
    DeliveryUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The destination to send the campaign or treatment to. This value can be one of the following:</p> <ul><li><p>The name or Amazon Resource Name (ARN) of an AWS Lambda function to invoke to handle delivery of the campaign or treatment.</p></li> <li><p>The URL for a web application or service that supports HTTPS and can receive the message. The URL has to be a full URL, including the HTTPS protocol.</p></li></ul>',
        }),
      ]),
    ),
    EndpointTypes: Type.Optional(
      Type.Intersect([
        ListOfEndpointTypesElementSchema,
        Type.Any({
          description:
            'The types of endpoints to send the custom message to. Each valid value maps to a type of channel that you can associate with an endpoint by using the ChannelType property of an endpoint.',
        }),
      ]),
    ),
    MessageConfig: Type.Optional(
      Type.Intersect([
        JourneyCustomMessageSchema,
        Type.Any({
          description:
            "Specifies the message data included in a custom channel message that's sent to participants in a journey.",
        }),
      ]),
    ),
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after Amazon Pinpoint calls the AWS Lambda function or web hook.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the custom message template to use for the message. If specified, this value must match the name of an existing message template.',
        }),
      ]),
    ),
    TemplateVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The unique identifier for the version of the message template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'CustomMessageActivity',
    description:
      'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
  },
)

export type CustomMessageActivity = Static<typeof CustomMessageActivitySchema>

export const EventConditionSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        EventDimensionsSchema,
        Type.Any({ description: 'The dimensions for the event filter to use for the activity.' }),
      ]),
    ),
    MessageActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message identifier (message_id) for the message to use when determining whether message events meet the condition.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventCondition',
    description:
      'Specifies the conditions to evaluate for an event that applies to an activity in a journey.',
  },
)

export type EventCondition = Static<typeof EventConditionSchema>

export const SegmentConditionSchema = Type.Object(
  {
    SegmentId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the segment to associate with the activity.',
      }),
    ]),
  },
  {
    ref: 'SegmentCondition',
    description: 'Specifies a segment to associate with an activity in a journey.',
  },
)

export type SegmentCondition = Static<typeof SegmentConditionSchema>

export const DurationSchema = Type.Union(
  [Type.Literal('HR_24'), Type.Literal('DAY_7'), Type.Literal('DAY_14'), Type.Literal('DAY_30')],
  { ref: 'Duration' },
)

export type Duration = Static<typeof DurationSchema>

export const RecencyTypeSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
  ref: 'RecencyType',
})

export type RecencyType = Static<typeof RecencyTypeSchema>

export const RecencyDimensionSchema = Type.Object(
  {
    Duration: Type.Intersect([
      DurationSchema,
      Type.Any({
        description:
          'The duration to use when determining whether an endpoint is active or inactive.',
      }),
    ]),
    RecencyType: Type.Intersect([
      RecencyTypeSchema,
      Type.Any({
        description:
          "The type of recency dimension to use for the segment. Valid values are: ACTIVE, endpoints that were active within the specified duration are included in the segment; and, INACTIVE, endpoints that weren't active within the specified duration are included in the segment.",
      }),
    ]),
  },
  {
    ref: 'RecencyDimension',
    description:
      'Specifies criteria for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  },
)

export type RecencyDimension = Static<typeof RecencyDimensionSchema>

export const SegmentBehaviorsSchema = Type.Object(
  {
    Recency: Type.Optional(
      Type.Intersect([
        RecencyDimensionSchema,
        Type.Any({
          description:
            'The dimension settings that are based on how recently an endpoint was active.',
        }),
      ]),
    ),
  },
  {
    ref: 'SegmentBehaviors',
    description:
      'Specifies dimension settings for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  },
)

export type SegmentBehaviors = Static<typeof SegmentBehaviorsSchema>

export const SegmentDemographicsSchema = Type.Object(
  {
    AppVersion: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({ description: 'The app version criteria for the segment.' }),
      ]),
    ),
    Channel: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({ description: 'The channel criteria for the segment.' }),
      ]),
    ),
    DeviceType: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({ description: 'The device type criteria for the segment.' }),
      ]),
    ),
    Make: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({ description: 'The device make criteria for the segment.' }),
      ]),
    ),
    Model: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({ description: 'The device model criteria for the segment.' }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({ description: 'The device platform criteria for the segment.' }),
      ]),
    ),
  },
  {
    ref: 'SegmentDemographics',
    description:
      'Specifies demographic-based dimension settings for including or excluding endpoints from a segment. These settings derive from characteristics of endpoint devices, such as platform, make, and model.',
  },
)

export type SegmentDemographics = Static<typeof SegmentDemographicsSchema>

export const GPSCoordinatesSchema = Type.Object(
  {
    Latitude: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The latitude coordinate of the location.' }),
    ]),
    Longitude: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The longitude coordinate of the location.' }),
    ]),
  },
  { ref: 'GPSCoordinates', description: 'Specifies the GPS coordinates of a location.' },
)

export type GPSCoordinates = Static<typeof GPSCoordinatesSchema>

export const GPSPointDimensionSchema = Type.Object(
  {
    Coordinates: Type.Intersect([
      GPSCoordinatesSchema,
      Type.Any({ description: 'The GPS coordinates to measure distance from.' }),
    ]),
    RangeInKilometers: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The range, in kilometers, from the GPS coordinates.' }),
      ]),
    ),
  },
  {
    ref: 'GPSPointDimension',
    description:
      'Specifies GPS-based criteria for including or excluding endpoints from a segment.',
  },
)

export type GPSPointDimension = Static<typeof GPSPointDimensionSchema>

export const SegmentLocationSchema = Type.Object(
  {
    Country: Type.Optional(
      Type.Intersect([
        SetDimensionSchema,
        Type.Any({
          description: 'The country or region code, in ISO 3166-1 alpha-2 format, for the segment.',
        }),
      ]),
    ),
    GPSPoint: Type.Optional(
      Type.Intersect([
        GPSPointDimensionSchema,
        Type.Any({ description: 'The GPS location and range for the segment.' }),
      ]),
    ),
  },
  {
    ref: 'SegmentLocation',
    description: 'Specifies geographical dimension settings for a segment.',
  },
)

export type SegmentLocation = Static<typeof SegmentLocationSchema>

export const SegmentDimensionsSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfAttributeDimensionSchema,
        Type.Any({
          description: 'One or more custom attributes to use as criteria for the segment.',
        }),
      ]),
    ),
    Behavior: Type.Optional(
      Type.Intersect([
        SegmentBehaviorsSchema,
        Type.Any({
          description:
            'The behavior-based criteria, such as how recently users have used your app, for the segment.',
        }),
      ]),
    ),
    Demographic: Type.Optional(
      Type.Intersect([
        SegmentDemographicsSchema,
        Type.Any({
          description: 'The demographic-based criteria, such as device platform, for the segment.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        SegmentLocationSchema,
        Type.Any({
          description:
            'The location-based criteria, such as region or GPS coordinates, for the segment.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfMetricDimensionSchema,
        Type.Any({ description: 'One or more custom metrics to use as criteria for the segment.' }),
      ]),
    ),
    UserAttributes: Type.Optional(
      Type.Intersect([
        MapOfAttributeDimensionSchema,
        Type.Any({
          description: 'One or more custom user attributes to use as criteria for the segment.',
        }),
      ]),
    ),
  },
  { ref: 'SegmentDimensions', description: 'Specifies the dimension settings for a segment.' },
)

export type SegmentDimensions = Static<typeof SegmentDimensionsSchema>

export const SimpleConditionSchema = Type.Object(
  {
    EventCondition: Type.Optional(
      Type.Intersect([
        EventConditionSchema,
        Type.Any({
          description: "The dimension settings for the event that's associated with the activity.",
        }),
      ]),
    ),
    SegmentCondition: Type.Optional(
      Type.Intersect([
        SegmentConditionSchema,
        Type.Any({ description: "The segment that's associated with the activity." }),
      ]),
    ),
    SegmentDimensions: Type.Optional(
      Type.Intersect([
        SegmentDimensionsSchema,
        Type.Any({
          description:
            "The dimension settings for the segment that's associated with the activity.",
        }),
      ]),
    ),
  },
  {
    ref: 'SimpleCondition',
    description: 'Specifies a condition to evaluate for an activity in a journey.',
  },
)

export type SimpleCondition = Static<typeof SimpleConditionSchema>

export const ListOfSimpleConditionSchema = Type.Array(SimpleConditionSchema, {
  ref: 'ListOfSimpleCondition',
})

export type ListOfSimpleCondition = Static<typeof ListOfSimpleConditionSchema>

export const OperatorSchema = Type.Union([Type.Literal('ALL'), Type.Literal('ANY')], {
  ref: 'Operator',
})

export type Operator = Static<typeof OperatorSchema>

export const ConditionSchema = Type.Object(
  {
    Conditions: Type.Optional(
      Type.Intersect([
        ListOfSimpleConditionSchema,
        Type.Any({ description: 'The conditions to evaluate for the activity.' }),
      ]),
    ),
    Operator: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            'Specifies how to handle multiple conditions for the activity. For example, if you specify two conditions for an activity, whether both or only one of the conditions must be met for the activity to be performed.',
        }),
      ]),
    ),
  },
  {
    ref: 'Condition',
    description:
      'Specifies the conditions to evaluate for an activity in a journey, and how to evaluate those conditions.',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const WaitTimeSchema = Type.Object(
  {
    WaitFor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The amount of time to wait, as a duration in ISO 8601 format, before determining whether the activity's conditions have been met or moving participants to the next activity in the journey.",
        }),
      ]),
    ),
    WaitUntil: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The date and time, in ISO 8601 format, when Amazon Pinpoint determines whether the activity's conditions have been met or the activity moves participants to the next activity in the journey.",
        }),
      ]),
    ),
  },
  {
    ref: 'WaitTime',
    description:
      "Specifies a duration or a date and time that indicates when Amazon Pinpoint determines whether an activity's conditions have been met or an activity moves participants to the next activity in a journey.",
  },
)

export type WaitTime = Static<typeof WaitTimeSchema>

export const ConditionalSplitActivitySchema = Type.Object(
  {
    Condition: Type.Optional(
      Type.Intersect([
        ConditionSchema,
        Type.Any({
          description:
            'The conditions that define the paths for the activity, and the relationship between the conditions.',
        }),
      ]),
    ),
    EvaluationWaitTime: Type.Optional(
      Type.Intersect([
        WaitTimeSchema,
        Type.Any({
          description:
            'The amount of time to wait before determining whether the conditions are met, or the date and time when Amazon Pinpoint determines whether the conditions are met.',
        }),
      ]),
    ),
    FalseActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the activity to perform if the conditions aren't met.",
        }),
      ]),
    ),
    TrueActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the activity to perform if the conditions are met.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConditionalSplitActivity',
    description:
      '<p>Specifies the settings for a yes/no split activity in a journey. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.</p> <note><p>To create yes/no split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  },
)

export type ConditionalSplitActivity = Static<typeof ConditionalSplitActivitySchema>

export const JourneyEmailMessageSchema = Type.Object(
  {
    FromAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The verified email address to send the email message from. The default address is the FromAddress specified for the email channel for the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'JourneyEmailMessage',
    description:
      'Specifies the "From" address for an email message that\'s sent to participants in a journey.',
  },
)

export type JourneyEmailMessage = Static<typeof JourneyEmailMessageSchema>

export const EmailMessageActivitySchema = Type.Object(
  {
    MessageConfig: Type.Optional(
      Type.Intersect([
        JourneyEmailMessageSchema,
        Type.Any({
          description:
            "Specifies the sender address for an email message that's sent to participants in the journey.",
        }),
      ]),
    ),
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after the message is sent.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the email message template to use for the message. If specified, this value must match the name of an existing message template.',
        }),
      ]),
    ),
    TemplateVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The unique identifier for the version of the email template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'EmailMessageActivity',
    description:
      'Specifies the settings for an email activity in a journey. This type of activity sends an email message to participants.',
  },
)

export type EmailMessageActivity = Static<typeof EmailMessageActivitySchema>

export const HoldoutActivitySchema = Type.Object(
  {
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after performing the holdout activity.',
        }),
      ]),
    ),
    Percentage: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "<p>The percentage of participants who shouldn't continue the journey.</p> <p>To determine which participants are held out, Amazon Pinpoint applies a probability-based algorithm to the percentage that you specify. Therefore, the actual percentage of participants who are held out may not be equal to the percentage that you specify.</p>",
      }),
    ]),
  },
  {
    ref: 'HoldoutActivity',
    description:
      'Specifies the settings for a holdout activity in a journey. This type of activity stops a journey for a specified percentage of participants.',
  },
)

export type HoldoutActivity = Static<typeof HoldoutActivitySchema>

export const MultiConditionalBranchSchema = Type.Object(
  {
    Condition: Type.Optional(
      Type.Intersect([
        SimpleConditionSchema,
        Type.Any({ description: 'The condition to evaluate for the activity path.' }),
      ]),
    ),
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after completing the activity for the path.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiConditionalBranch',
    description: 'Specifies a condition to evaluate for an activity path in a journey.',
  },
)

export type MultiConditionalBranch = Static<typeof MultiConditionalBranchSchema>

export const ListOfMultiConditionalBranchSchema = Type.Array(MultiConditionalBranchSchema, {
  ref: 'ListOfMultiConditionalBranch',
})

export type ListOfMultiConditionalBranch = Static<typeof ListOfMultiConditionalBranchSchema>

export const MultiConditionalSplitActivitySchema = Type.Object(
  {
    Branches: Type.Optional(
      Type.Intersect([
        ListOfMultiConditionalBranchSchema,
        Type.Any({
          description:
            'The paths for the activity, including the conditions for entering each path and the activity to perform for each path.',
        }),
      ]),
    ),
    DefaultActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the activity to perform for participants who don't meet any of the conditions specified for other paths in the activity.",
        }),
      ]),
    ),
    EvaluationWaitTime: Type.Optional(
      Type.Intersect([
        WaitTimeSchema,
        Type.Any({
          description:
            'The amount of time to wait or the date and time when Amazon Pinpoint determines whether the conditions are met.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiConditionalSplitActivity',
    description:
      '<p>Specifies the settings for a multivariate split activity in a journey. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.</p> <note><p>To create multivariate split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  },
)

export type MultiConditionalSplitActivity = Static<typeof MultiConditionalSplitActivitySchema>

export const JourneyPushMessageSchema = Type.Object(
  {
    TimeToLive: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The number of seconds that the push notification service should keep the message, if the service is unable to deliver the notification the first time. This value is converted to an expiration value when it's sent to a push-notification service. If this value is 0, the service treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>This value doesn't apply to messages that are sent through the Amazon Device Messaging (ADM) service.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'JourneyPushMessage',
    description:
      "Specifies the message configuration for a push notification that's sent to participants in a journey.",
  },
)

export type JourneyPushMessage = Static<typeof JourneyPushMessageSchema>

export const PushMessageActivitySchema = Type.Object(
  {
    MessageConfig: Type.Optional(
      Type.Intersect([
        JourneyPushMessageSchema,
        Type.Any({
          description:
            'Specifies the time to live (TTL) value for push notifications that are sent to participants in a journey.',
        }),
      ]),
    ),
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after the message is sent.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the push notification template to use for the message. If specified, this value must match the name of an existing message template.',
        }),
      ]),
    ),
    TemplateVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The unique identifier for the version of the push notification template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PushMessageActivity',
    description:
      'Specifies the settings for a push notification activity in a journey. This type of activity sends a push notification to participants.',
  },
)

export type PushMessageActivity = Static<typeof PushMessageActivitySchema>

export const RandomSplitEntrySchema = Type.Object(
  {
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after completing the activity for the path.',
        }),
      ]),
    ),
    Percentage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The percentage of participants to send down the activity path.</p> <p>To determine which participants are sent down each path, Amazon Pinpoint applies a probability-based algorithm to the percentages that you specify for the paths. Therefore, the actual percentage of participants who are sent down a path may not be equal to the percentage that you specify.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RandomSplitEntry',
    description: 'Specifies the settings for a path in a random split activity in a journey.',
  },
)

export type RandomSplitEntry = Static<typeof RandomSplitEntrySchema>

export const ListOfRandomSplitEntrySchema = Type.Array(RandomSplitEntrySchema, {
  ref: 'ListOfRandomSplitEntry',
})

export type ListOfRandomSplitEntry = Static<typeof ListOfRandomSplitEntrySchema>

export const RandomSplitActivitySchema = Type.Object(
  {
    Branches: Type.Optional(
      Type.Intersect([
        ListOfRandomSplitEntrySchema,
        Type.Any({
          description:
            'The paths for the activity, including the percentage of participants to enter each path and the activity to perform for each path.',
        }),
      ]),
    ),
  },
  {
    ref: 'RandomSplitActivity',
    description:
      'Specifies the settings for a random split activity in a journey. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
  },
)

export type RandomSplitActivity = Static<typeof RandomSplitActivitySchema>

export const JourneySMSMessageSchema = Type.Object(
  {
    MessageType: Type.Optional(
      Type.Intersect([
        MessageTypeSchema,
        Type.Any({
          description:
            "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
        }),
      ]),
    ),
    OriginationNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The long code to send the SMS message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code using an E.164 format to ensure prompt and accurate delivery of the message. For example, +12065550100.",
        }),
      ]),
    ),
    SenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The sender ID to display as the sender of the message on a recipient\'s device. Support for sender IDs varies by country or region. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-sms-countries.html">Supported Countries and Regions</a> in the Amazon Pinpoint User Guide.',
        }),
      ]),
    ),
    EntityId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
        }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The template ID received from the regulatory body for sending SMS in your country.',
        }),
      ]),
    ),
  },
  {
    ref: 'JourneySMSMessage',
    description:
      "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
  },
)

export type JourneySMSMessage = Static<typeof JourneySMSMessageSchema>

export const SMSMessageActivitySchema = Type.Object(
  {
    MessageConfig: Type.Optional(
      Type.Intersect([
        JourneySMSMessageSchema,
        Type.Any({
          description:
            "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
        }),
      ]),
    ),
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after the message is sent.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the SMS message template to use for the message. If specified, this value must match the name of an existing message template.',
        }),
      ]),
    ),
    TemplateVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The unique identifier for the version of the SMS template to use for the message. If specified, this value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend=\"templates-template-name-template-type-versions\">Template Versions</link> resource.</p> <p>If you don't specify a value for this property, Amazon Pinpoint uses the <i>active version</i> of the template. The <i>active version</i> is typically the version of a template that's been most recently reviewed and approved for use, depending on your workflow. It isn't necessarily the latest version of a template.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'SMSMessageActivity',
    description:
      'Specifies the settings for an SMS activity in a journey. This type of activity sends a text message to participants.',
  },
)

export type SMSMessageActivity = Static<typeof SMSMessageActivitySchema>

export const WaitActivitySchema = Type.Object(
  {
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform, after performing the wait activity.',
        }),
      ]),
    ),
    WaitTime: Type.Optional(
      Type.Intersect([
        WaitTimeSchema,
        Type.Any({
          description:
            'The amount of time to wait or the date and time when the activity moves participants to the next activity in the journey.',
        }),
      ]),
    ),
  },
  {
    ref: 'WaitActivity',
    description:
      'Specifies the settings for a wait activity in a journey. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
  },
)

export type WaitActivity = Static<typeof WaitActivitySchema>

export const ContactCenterActivitySchema = Type.Object(
  {
    NextActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the next activity to perform after the this activity.',
        }),
      ]),
    ),
  },
  { ref: 'ContactCenterActivity' },
)

export type ContactCenterActivity = Static<typeof ContactCenterActivitySchema>

export const ActivitySchema = Type.Object(
  {
    CUSTOM: Type.Optional(
      Type.Intersect([
        CustomMessageActivitySchema,
        Type.Any({
          description:
            'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
        }),
      ]),
    ),
    ConditionalSplit: Type.Optional(
      Type.Intersect([
        ConditionalSplitActivitySchema,
        Type.Any({
          description:
            'The settings for a yes/no split activity. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the activity.' }),
      ]),
    ),
    EMAIL: Type.Optional(
      Type.Intersect([
        EmailMessageActivitySchema,
        Type.Any({
          description:
            'The settings for an email activity. This type of activity sends an email message to participants.',
        }),
      ]),
    ),
    Holdout: Type.Optional(
      Type.Intersect([
        HoldoutActivitySchema,
        Type.Any({
          description:
            'The settings for a holdout activity. This type of activity stops a journey for a specified percentage of participants.',
        }),
      ]),
    ),
    MultiCondition: Type.Optional(
      Type.Intersect([
        MultiConditionalSplitActivitySchema,
        Type.Any({
          description:
            'The settings for a multivariate split activity. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.',
        }),
      ]),
    ),
    PUSH: Type.Optional(
      Type.Intersect([
        PushMessageActivitySchema,
        Type.Any({
          description:
            'The settings for a push notification activity. This type of activity sends a push notification to participants.',
        }),
      ]),
    ),
    RandomSplit: Type.Optional(
      Type.Intersect([
        RandomSplitActivitySchema,
        Type.Any({
          description:
            'The settings for a random split activity. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
        }),
      ]),
    ),
    SMS: Type.Optional(
      Type.Intersect([
        SMSMessageActivitySchema,
        Type.Any({
          description:
            'The settings for an SMS activity. This type of activity sends a text message to participants.',
        }),
      ]),
    ),
    Wait: Type.Optional(
      Type.Intersect([
        WaitActivitySchema,
        Type.Any({
          description:
            'The settings for a wait activity. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
        }),
      ]),
    ),
    ContactCenter: Type.Optional(
      Type.Intersect([
        ContactCenterActivitySchema,
        Type.Any({
          description:
            'The settings for a connect activity. This type of activity initiates a contact center call to participants.',
        }),
      ]),
    ),
  },
  {
    ref: 'Activity',
    description: 'Specifies the configuration and other settings for an activity in a journey.',
  },
)

export type Activity = Static<typeof ActivitySchema>

export const MapOfActivitySchema = Type.Record(Type.String(), ActivitySchema, {
  ref: 'MapOfActivity',
})

export type MapOfActivity = Static<typeof MapOfActivitySchema>

export const JourneyLimitsSchema = Type.Object(
  {
    DailyCap: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of messages that the journey can send to a single participant during a 24-hour period. The maximum value is 100.',
        }),
      ]),
    ),
    EndpointReentryCap: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of times that a participant can enter the journey. The maximum value is 100. To allow participants to enter the journey an unlimited number of times, set this value to 0.',
        }),
      ]),
    ),
    MessagesPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of messages that the journey can send each second.',
        }),
      ]),
    ),
    EndpointReentryInterval: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Minimum time that must pass before an endpoint can re-enter a given journey. The duration should use an ISO 8601 format, such as PT1H. ',
        }),
      ]),
    ),
  },
  {
    ref: 'JourneyLimits',
    description:
      'Specifies limits on the messages that a journey can send and the number of times participants can enter a journey.',
  },
)

export type JourneyLimits = Static<typeof JourneyLimitsSchema>

export const TimestampIso8601Schema = Type.String({
  ref: '__timestampIso8601',
  format: 'date-time',
})

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const JourneyScheduleSchema = Type.Object(
  {
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The scheduled time, in ISO 8601 format, when the journey ended or will end.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The scheduled time, in ISO 8601 format, when the journey began or will begin.',
        }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The starting UTC offset for the journey schedule, if the value of the journey's LocalTime property is true. Valid values are: UTC,\n                  UTC+01, UTC+02, UTC+03, UTC+03:30, UTC+04, UTC+04:30, UTC+05, UTC+05:30,\n                  UTC+05:45, UTC+06, UTC+06:30, UTC+07, UTC+08, UTC+08:45, UTC+09, UTC+09:30,\n                  UTC+10, UTC+10:30, UTC+11, UTC+12, UTC+12:45, UTC+13, UTC+13:45, UTC-02,\n                  UTC-02:30, UTC-03, UTC-03:30, UTC-04, UTC-05, UTC-06, UTC-07, UTC-08, UTC-09,\n                  UTC-09:30, UTC-10, and UTC-11.",
        }),
      ]),
    ),
  },
  { ref: 'JourneySchedule', description: 'Specifies the schedule settings for a journey.' },
)

export type JourneySchedule = Static<typeof JourneyScheduleSchema>

export const EventFilterSchema = Type.Object(
  {
    Dimensions: Type.Intersect([
      EventDimensionsSchema,
      Type.Any({
        description:
          'The dimensions for the event filter to use for the campaign or the journey activity.',
      }),
    ]),
    FilterType: Type.Intersect([
      FilterTypeSchema,
      Type.Any({
        description:
          'The type of event that causes the campaign to be sent or the journey activity to be performed. Valid values are: SYSTEM, sends the campaign or performs the activity when a system event occurs; and, ENDPOINT, sends the campaign or performs the activity when an endpoint event (<link  linkend="apps-application-id-events">Events resource</link>) occurs.',
      }),
    ]),
  },
  {
    ref: 'EventFilter',
    description:
      'Specifies the settings for an event that causes a campaign to be sent or a journey activity to be performed.',
  },
)

export type EventFilter = Static<typeof EventFilterSchema>

export const EventStartConditionSchema = Type.Object(
  { EventFilter: Type.Optional(EventFilterSchema), SegmentId: Type.Optional(StringSchema) },
  {
    ref: 'EventStartCondition',
    description: 'Specifies the settings for an event that causes a journey activity to start.',
  },
)

export type EventStartCondition = Static<typeof EventStartConditionSchema>

export const StartConditionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the condition.' }),
      ]),
    ),
    EventStartCondition: Type.Optional(EventStartConditionSchema),
    SegmentStartCondition: Type.Optional(
      Type.Intersect([
        SegmentConditionSchema,
        Type.Any({
          description:
            "The segment that's associated with the first activity in the journey. This segment determines which users are participants in the journey.",
        }),
      ]),
    ),
  },
  {
    ref: 'StartCondition',
    description:
      'Specifies the conditions for the first activity in a journey. This activity and its conditions determine which users are participants in a journey.',
  },
)

export type StartCondition = Static<typeof StartConditionSchema>

export const StateSchema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('ACTIVE'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLED'),
    Type.Literal('CLOSED'),
    Type.Literal('PAUSED'),
  ],
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const JourneyChannelSettingsSchema = Type.Object(
  {
    ConnectCampaignArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the Connect Campaign.' }),
      ]),
    ),
    ConnectCampaignExecutionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'IAM role ARN to be assumed when invoking Connect campaign execution APIs for dialing.',
        }),
      ]),
    ),
  },
  {
    ref: 'JourneyChannelSettings',
    description: 'The channel-specific configurations for the journey.',
  },
)

export type JourneyChannelSettings = Static<typeof JourneyChannelSettingsSchema>

export const OpenHoursRuleSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Local start time in ISO 8601 format.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Local start time in ISO 8601 format.' }),
      ]),
    ),
  },
  { ref: 'OpenHoursRule', description: 'List of OpenHours Rules.' },
)

export type OpenHoursRule = Static<typeof OpenHoursRuleSchema>

export const ListOfOpenHoursRulesSchema = Type.Array(
  Type.Intersect([OpenHoursRuleSchema, Type.Any({ description: 'Open Hour Rule Details.' })]),
  { ref: 'ListOfOpenHoursRules' },
)

export type ListOfOpenHoursRules = Static<typeof ListOfOpenHoursRulesSchema>

export const MapOfListOfOpenHoursRulesSchema = Type.Record(
  Type.String(),
  ListOfOpenHoursRulesSchema,
  { ref: 'MapOfListOfOpenHoursRules' },
)

export type MapOfListOfOpenHoursRules = Static<typeof MapOfListOfOpenHoursRulesSchema>

export const OpenHoursSchema = Type.Object(
  {
    EMAIL: Type.Optional(
      Type.Intersect([
        MapOfListOfOpenHoursRulesSchema,
        Type.Any({ description: 'Rules for Email Channel.' }),
      ]),
    ),
    SMS: Type.Optional(
      Type.Intersect([
        MapOfListOfOpenHoursRulesSchema,
        Type.Any({ description: 'Rules for SMS Channel.' }),
      ]),
    ),
    PUSH: Type.Optional(
      Type.Intersect([
        MapOfListOfOpenHoursRulesSchema,
        Type.Any({ description: 'Rules for Push Channel.' }),
      ]),
    ),
    VOICE: Type.Optional(
      Type.Intersect([
        MapOfListOfOpenHoursRulesSchema,
        Type.Any({ description: 'Rules for Voice Channel.' }),
      ]),
    ),
    CUSTOM: Type.Optional(
      Type.Intersect([
        MapOfListOfOpenHoursRulesSchema,
        Type.Any({ description: 'Rules for Custom Channel.' }),
      ]),
    ),
  },
  {
    ref: 'OpenHours',
    description:
      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
  },
)

export type OpenHours = Static<typeof OpenHoursSchema>

export const ClosedDaysRuleSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the rule.' })]),
    ),
    StartDateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Start Datetime in ISO 8601 format.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'End Datetime in ISO 8601 format.' })]),
    ),
  },
  { ref: 'ClosedDaysRule', description: 'Closed Days Rule. Part of Journey sending schedule.' },
)

export type ClosedDaysRule = Static<typeof ClosedDaysRuleSchema>

export const ListOfClosedDaysRulesSchema = Type.Array(
  Type.Intersect([ClosedDaysRuleSchema, Type.Any({ description: 'ClosedDays rule details.' })]),
  { ref: 'ListOfClosedDaysRules' },
)

export type ListOfClosedDaysRules = Static<typeof ListOfClosedDaysRulesSchema>

export const ClosedDaysSchema = Type.Object(
  {
    EMAIL: Type.Optional(
      Type.Intersect([
        ListOfClosedDaysRulesSchema,
        Type.Any({ description: 'Rules for Email Channel.' }),
      ]),
    ),
    SMS: Type.Optional(
      Type.Intersect([
        ListOfClosedDaysRulesSchema,
        Type.Any({ description: 'Rules for SMS Channel.' }),
      ]),
    ),
    PUSH: Type.Optional(
      Type.Intersect([
        ListOfClosedDaysRulesSchema,
        Type.Any({ description: 'Rules for Push Channel.' }),
      ]),
    ),
    VOICE: Type.Optional(
      Type.Intersect([
        ListOfClosedDaysRulesSchema,
        Type.Any({ description: 'Rules for Voice Channel.' }),
      ]),
    ),
    CUSTOM: Type.Optional(
      Type.Intersect([
        ListOfClosedDaysRulesSchema,
        Type.Any({ description: 'Rules for Custom Channel.' }),
      ]),
    ),
  },
  { ref: 'ClosedDays', description: 'The time when journey will stop sending messages.' },
)

export type ClosedDays = Static<typeof ClosedDaysSchema>

export const JourneyResponseSchema = Type.Object(
  {
    Activities: Type.Optional(
      Type.Intersect([
        MapOfActivitySchema,
        Type.Any({
          description:
            'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity.',
        }),
      ]),
    ),
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the journey applies to.',
      }),
    ]),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date, in ISO 8601 format, when the journey was created.' }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the journey.' }),
    ]),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date, in ISO 8601 format, when the journey was last modified.',
        }),
      ]),
    ),
    Limits: Type.Optional(
      Type.Intersect([
        JourneyLimitsSchema,
        Type.Any({ description: 'The messaging and entry limits for the journey.' }),
      ]),
    ),
    LocalTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the journey's scheduled start and end times use each participant's local time. If this value is true, the schedule uses each participant's local time.",
        }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the journey.' })]),
    QuietTime: Type.Optional(
      Type.Intersect([
        QuietTimeSchema,
        Type.Any({
          description:
            "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
        }),
      ]),
    ),
    RefreshFrequency: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        JourneyScheduleSchema,
        Type.Any({ description: 'The schedule settings for the journey.' }),
      ]),
    ),
    StartActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the first activity in the journey.' }),
      ]),
    ),
    StartCondition: Type.Optional(
      Type.Intersect([
        StartConditionSchema,
        Type.Any({
          description: 'The segment that defines which users are participants in the journey.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            "<p>The current status of the journey. Possible values are:</p> <ul><li><p>DRAFT - The journey is being developed and hasn't been published yet.</p></li> <li><p>ACTIVE - The journey has been developed and published. Depending on the journey's schedule, the journey may currently be running or scheduled to start running at a later time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li> <li><p>COMPLETED - The journey has been published and has finished running. All participants have entered the journey and no participants are waiting to complete the journey or any activities in the journey.</p></li> <li><p>CANCELLED - The journey has been stopped. If a journey's status is CANCELLED, you can't add, change, or remove activities or segment settings from the journey.</p></li> <li><p>CLOSED - The journey has been published and has started running. It may have also passed its scheduled end time, or passed its scheduled start time and a refresh frequency hasn't been specified for it. If a journey's status is CLOSED, you can't add participants to it, and no existing participants can enter the journey for the first time. However, any existing participants who are currently waiting to start an activity may continue the journey.</p></li></ul>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'This object is not used or supported.' }),
      ]),
    ),
    WaitForQuietTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
        }),
      ]),
    ),
    RefreshOnSegmentUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether a journey should be refreshed on segment update.',
        }),
      ]),
    ),
    JourneyChannelSettings: Type.Optional(
      Type.Intersect([
        JourneyChannelSettingsSchema,
        Type.Any({ description: 'The channel-specific configurations for the journey.' }),
      ]),
    ),
    SendingSchedule: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
        }),
      ]),
    ),
    OpenHours: Type.Optional(
      Type.Intersect([
        OpenHoursSchema,
        Type.Any({
          description:
            'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
        }),
      ]),
    ),
    ClosedDays: Type.Optional(
      Type.Intersect([
        ClosedDaysSchema,
        Type.Any({
          description:
            'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
        }),
      ]),
    ),
  },
  {
    ref: 'JourneyResponse',
    description:
      'Provides information about the status, configuration, and other settings for a journey.',
  },
)

export type JourneyResponse = Static<typeof JourneyResponseSchema>

export const CreateJourneyResponseSchema = Type.Object(
  { JourneyResponse: JourneyResponseSchema },
  { ref: 'CreateJourneyResponse' },
)

export type CreateJourneyResponse = Static<typeof CreateJourneyResponseSchema>

export const CreatePushTemplateResponseSchema = Type.Object(
  { CreateTemplateMessageBody: CreateTemplateMessageBodySchema },
  { ref: 'CreatePushTemplateResponse' },
)

export type CreatePushTemplateResponse = Static<typeof CreatePushTemplateResponseSchema>

export const AndroidPushNotificationTemplateSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message body to use in a push notification that's based on the message template.",
        }),
      ]),
    ),
    ImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL of the large icon image to display in the content view of a push notification that's based on the message template.",
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL of an image to display in a push notification that's based on the message template.",
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The raw, JSON-formatted string to use as the payload for a push notification that's based on the message template. If specified, this value overrides all other content for the message template.",
        }),
      ]),
    ),
    SmallImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL of the small icon image to display in the status bar and the content view of a push notification that's based on the message template.",
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to use in a push notification that's based on the message template. This title appears above the notification message on a recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'AndroidPushNotificationTemplate',
    description:
      'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the ADM (Amazon Device Messaging), Baidu (Baidu Cloud Push), or GCM (Firebase Cloud Messaging, formerly Google Cloud Messaging) channel.',
  },
)

export type AndroidPushNotificationTemplate = Static<typeof AndroidPushNotificationTemplateSchema>

export const APNSPushNotificationTemplateSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message body to use in push notifications that are based on the message template.',
        }),
      ]),
    ),
    MediaUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of an image or video to display in push notifications that are based on the message template.',
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for push notifications that are based on the message template. If specified, this value overrides all other content for the message template.',
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key for the sound to play when the recipient receives a push notification that's based on the message template. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in the recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'APNSPushNotificationTemplate',
    description:
      'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the APNs (Apple Push Notification service) channel.',
  },
)

export type APNSPushNotificationTemplate = Static<typeof APNSPushNotificationTemplateSchema>

export const DefaultPushNotificationTemplateSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if a recipient taps a push notification that's based on the message template. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message body to use in push notifications that are based on the message template.',
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The sound to play when a recipient receives a push notification that's based on the message template. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.</p> <p>For an iOS platform, this value is the key for the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.</p>",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to use in push notifications that are based on the message template. This title appears above the notification message on a recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in a recipient's default mobile browser, if a recipient taps a push notification that's based on the message template and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultPushNotificationTemplate',
    description:
      'Specifies the default settings and content for a message template that can be used in messages that are sent through a push notification channel.',
  },
)

export type DefaultPushNotificationTemplate = Static<typeof DefaultPushNotificationTemplateSchema>

export const RecommenderConfigurationResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            "<p>A map that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date, in extended ISO 8601 format, when the configuration was created for the recommender model.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The custom description of the configuration for the recommender model.',
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the recommender model configuration.' }),
    ]),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date, in extended ISO 8601 format, when the configuration for the recommender model was last modified.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The custom name of the configuration for the recommender model.',
        }),
      ]),
    ),
    RecommendationProviderIdType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of Amazon Pinpoint ID that's associated with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Possible values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Each user in the model is associated with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Each user in the model is associated with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If this value is specified, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
        }),
      ]),
    ),
    RecommendationProviderRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
      }),
    ]),
    RecommendationProviderUri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the recommender model that Amazon Pinpoint retrieves the recommendation data from. This value is the ARN of an Amazon Personalize campaign.',
      }),
    ]),
    RecommendationTransformerUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the AWS Lambda function that Amazon Pinpoint invokes to perform additional processing of recommendation data that it retrieves from the recommender model.',
        }),
      ]),
    ),
    RecommendationsDisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console.</p> <p>This value is null if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>",
        }),
      ]),
    ),
    RecommendationsPerMessage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of recommended items that are retrieved from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommenderConfigurationResponse',
    description:
      'Provides information about Amazon Pinpoint configuration settings for retrieving and processing data from a recommender model.',
  },
)

export type RecommenderConfigurationResponse = Static<typeof RecommenderConfigurationResponseSchema>

export const CreateRecommenderConfigurationResponseSchema = Type.Object(
  { RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema },
  { ref: 'CreateRecommenderConfigurationResponse' },
)

export type CreateRecommenderConfigurationResponse = Static<
  typeof CreateRecommenderConfigurationResponseSchema
>

export const MapOfIntegerSchema = Type.Record(Type.String(), IntegerSchema, {
  ref: 'MapOf__integer',
})

export type MapOfInteger = Static<typeof MapOfIntegerSchema>

export const SegmentImportResourceSchema = Type.Object(
  {
    ChannelCounts: Type.Optional(
      Type.Intersect([
        MapOfIntegerSchema,
        Type.Any({
          description:
            'The number of channel types in the endpoint definitions that were imported to create the segment.',
        }),
      ]),
    ),
    ExternalId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
      }),
    ]),
    Format: Type.Intersect([
      FormatSchema,
      Type.Any({
        description:
          'The format of the files that were imported to create the segment. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format.',
      }),
    ]),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorized Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
      }),
    ]),
    S3Url: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL of the Amazon Simple Storage Service (Amazon S3) bucket that the endpoint definitions were imported from to create the segment.',
      }),
    ]),
    Size: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of endpoint definitions that were imported successfully to create the segment.',
      }),
    ]),
  },
  {
    ref: 'SegmentImportResource',
    description:
      'Provides information about the import job that created a segment. An import job is a job that creates a user segment by importing endpoint definitions.',
  },
)

export type SegmentImportResource = Static<typeof SegmentImportResourceSchema>

export const ListOfSegmentDimensionsSchema = Type.Array(SegmentDimensionsSchema, {
  ref: 'ListOfSegmentDimensions',
})

export type ListOfSegmentDimensions = Static<typeof ListOfSegmentDimensionsSchema>

export const SegmentReferenceSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the segment.' }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The version number of the segment.' }),
      ]),
    ),
  },
  {
    ref: 'SegmentReference',
    description: 'Specifies the segment identifier and version of a segment.',
  },
)

export type SegmentReference = Static<typeof SegmentReferenceSchema>

export const ListOfSegmentReferenceSchema = Type.Array(SegmentReferenceSchema, {
  ref: 'ListOfSegmentReference',
})

export type ListOfSegmentReference = Static<typeof ListOfSegmentReferenceSchema>

export const SourceTypeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ANY'), Type.Literal('NONE')],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const TypeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ANY'), Type.Literal('NONE')],
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const SegmentGroupSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        ListOfSegmentDimensionsSchema,
        Type.Any({ description: 'An array that defines the dimensions for the segment.' }),
      ]),
    ),
    SourceSegments: Type.Optional(
      Type.Intersect([
        ListOfSegmentReferenceSchema,
        Type.Any({
          description:
            '<p>The base segment to build the segment on. A base segment, also referred to as a <i>source segment</i>, defines the initial population of endpoints for a segment. When you add dimensions to a segment, Amazon Pinpoint filters the base segment by using the dimensions that you specify.</p> <p>You can specify more than one dimensional segment or only one imported segment. If you specify an imported segment, the Amazon Pinpoint console displays a segment size estimate that indicates the size of the imported segment without any filters applied to it.</p>',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'Specifies how to handle multiple base segments for the segment. For example, if you specify three base segments for the segment, whether the resulting segment is based on all, any, or none of the base segments.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            'Specifies how to handle multiple dimensions for the segment. For example, if you specify three dimensions for the segment, whether the resulting segment includes endpoints that match all, any, or none of the dimensions.',
        }),
      ]),
    ),
  },
  {
    ref: 'SegmentGroup',
    description:
      'Specifies the base segments and dimensions for a segment, and the relationships between these base segments and dimensions.',
  },
)

export type SegmentGroup = Static<typeof SegmentGroupSchema>

export const ListOfSegmentGroupSchema = Type.Array(SegmentGroupSchema, {
  ref: 'ListOfSegmentGroup',
})

export type ListOfSegmentGroup = Static<typeof ListOfSegmentGroupSchema>

export const IncludeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ANY'), Type.Literal('NONE')],
  { ref: 'Include' },
)

export type Include = Static<typeof IncludeSchema>

export const SegmentGroupListSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        ListOfSegmentGroupSchema,
        Type.Any({
          description:
            'An array that defines the set of segment criteria to evaluate when handling segment groups for the segment.',
        }),
      ]),
    ),
    Include: Type.Optional(
      Type.Intersect([
        IncludeSchema,
        Type.Any({
          description:
            'Specifies how to handle multiple segment groups for the segment. For example, if the segment includes three segment groups, whether the resulting segment includes endpoints that match all, any, or none of the segment groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'SegmentGroupList',
    description:
      'Specifies the settings that define the relationships between segment groups for a segment.',
  },
)

export type SegmentGroupList = Static<typeof SegmentGroupListSchema>

export const SegmentTypeSchema = Type.Union([Type.Literal('DIMENSIONAL'), Type.Literal('IMPORT')], {
  ref: 'SegmentType',
})

export type SegmentType = Static<typeof SegmentTypeSchema>

export const SegmentResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier for the application that the segment is associated with.',
      }),
    ]),
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the segment.' }),
    ]),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time when the segment was created.' }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        SegmentDimensionsSchema,
        Type.Any({ description: 'The dimension settings for the segment.' }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the segment.' }),
    ]),
    ImportDefinition: Type.Optional(
      Type.Intersect([
        SegmentImportResourceSchema,
        Type.Any({
          description: "The settings for the import job that's associated with the segment.",
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the segment was last modified.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the segment.' })]),
    ),
    SegmentGroups: Type.Optional(
      Type.Intersect([
        SegmentGroupListSchema,
        Type.Any({
          description:
            'A list of one or more segment groups that apply to the segment. Each segment group consists of zero or more base segments and the dimensions that are applied to those base segments.',
        }),
      ]),
    ),
    SegmentType: Type.Intersect([
      SegmentTypeSchema,
      Type.Any({
        description:
          "<p>The segment type. Valid values are:</p> <ul><li><p>DIMENSIONAL - A dynamic segment, which is a segment that uses selection criteria that you specify and is based on endpoint data that's reported by your app. Dynamic segments can change over time.</p></li> <li><p>IMPORT - A static segment, which is a segment that uses selection criteria that you specify and is based on endpoint definitions that you import from a file. Imported segments are static; they don't change over time.</p></li></ul>",
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the segment. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The version number of the segment.' }),
      ]),
    ),
  },
  {
    ref: 'SegmentResponse',
    description:
      'Provides information about the configuration, dimension, and other settings for a segment.',
  },
)

export type SegmentResponse = Static<typeof SegmentResponseSchema>

export const CreateSegmentResponseSchema = Type.Object(
  { SegmentResponse: SegmentResponseSchema },
  { ref: 'CreateSegmentResponse' },
)

export type CreateSegmentResponse = Static<typeof CreateSegmentResponseSchema>

export const CreateSmsTemplateResponseSchema = Type.Object(
  { CreateTemplateMessageBody: CreateTemplateMessageBodySchema },
  { ref: 'CreateSmsTemplateResponse' },
)

export type CreateSmsTemplateResponse = Static<typeof CreateSmsTemplateResponseSchema>

export const CreateVoiceTemplateResponseSchema = Type.Object(
  { CreateTemplateMessageBody: CreateTemplateMessageBodySchema },
  { ref: 'CreateVoiceTemplateResponse' },
)

export type CreateVoiceTemplateResponse = Static<typeof CreateVoiceTemplateResponseSchema>

export const ADMChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the application that the ADM channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the ADM channel was enabled.' }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the ADM channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the ADM channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the ADM channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the ADM channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the ADM channel was last modified.' }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the ADM channel, this value is ADM.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the ADM channel.' }),
      ]),
    ),
  },
  {
    ref: 'ADMChannelResponse',
    description:
      'Provides information about the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  },
)

export type ADMChannelResponse = Static<typeof ADMChannelResponseSchema>

export const DeleteAdmChannelResponseSchema = Type.Object(
  { ADMChannelResponse: ADMChannelResponseSchema },
  { ref: 'DeleteAdmChannelResponse' },
)

export type DeleteAdmChannelResponse = Static<typeof DeleteAdmChannelResponseSchema>

export const APNSChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the APNs channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the APNs channel was enabled.' }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the APNs channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    HasTokenKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the APNs channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the APNs channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the APNs channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the APNs channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the APNs channel was last modified.' }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' <p>The type of messaging or notification platform for the channel. For the APNs channel, this value is APNS.</p>',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the APNs channel.' }),
      ]),
    ),
  },
  {
    ref: 'APNSChannelResponse',
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  },
)

export type APNSChannelResponse = Static<typeof APNSChannelResponseSchema>

export const DeleteApnsChannelResponseSchema = Type.Object(
  { APNSChannelResponse: APNSChannelResponseSchema },
  { ref: 'DeleteApnsChannelResponse' },
)

export type DeleteApnsChannelResponse = Static<typeof DeleteApnsChannelResponseSchema>

export const APNSSandboxChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the APNs sandbox channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the APNs sandbox channel was enabled.' }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the APNs sandbox channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    HasTokenKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the APNs sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the APNs sandbox channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the APNs sandbox channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the APNs sandbox channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time when the APNs sandbox channel was last modified.',
        }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the APNs sandbox channel, this value is APNS_SANDBOX.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the APNs sandbox channel.' }),
      ]),
    ),
  },
  {
    ref: 'APNSSandboxChannelResponse',
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  },
)

export type APNSSandboxChannelResponse = Static<typeof APNSSandboxChannelResponseSchema>

export const DeleteApnsSandboxChannelResponseSchema = Type.Object(
  { APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema },
  { ref: 'DeleteApnsSandboxChannelResponse' },
)

export type DeleteApnsSandboxChannelResponse = Static<typeof DeleteApnsSandboxChannelResponseSchema>

export const APNSVoipChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the APNs VoIP channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the APNs VoIP channel was enabled.' }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that Amazon Pinpoint uses to authenticate with APNs for this channel, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the APNs VoIP channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    HasTokenKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the APNs VoIP channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the APNs VoIP channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the APNs VoIP channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the APNs VoIP channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time when the APNs VoIP channel was last modified.',
        }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the APNs VoIP channel, this value is APNS_VOIP.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the APNs VoIP channel.' }),
      ]),
    ),
  },
  {
    ref: 'APNSVoipChannelResponse',
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  },
)

export type APNSVoipChannelResponse = Static<typeof APNSVoipChannelResponseSchema>

export const DeleteApnsVoipChannelResponseSchema = Type.Object(
  { APNSVoipChannelResponse: APNSVoipChannelResponseSchema },
  { ref: 'DeleteApnsVoipChannelResponse' },
)

export type DeleteApnsVoipChannelResponse = Static<typeof DeleteApnsVoipChannelResponseSchema>

export const APNSVoipSandboxChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the APNs VoIP sandbox channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time when the APNs VoIP sandbox channel was enabled.',
        }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that Amazon Pinpoint uses to authenticate with the APNs sandbox environment for this channel, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    HasTokenKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the APNs VoIP sandbox channel is configured to communicate with APNs by using APNs tokens. To provide an authentication key for APNs tokens, set the TokenKey property of the channel.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the APNs VoIP sandbox channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the APNs VoIP sandbox channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the APNs VoIP sandbox channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time when the APNs VoIP sandbox channel was last modified.',
        }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the APNs VoIP sandbox channel, this value is APNS_VOIP_SANDBOX.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the APNs VoIP sandbox channel.' }),
      ]),
    ),
  },
  {
    ref: 'APNSVoipSandboxChannelResponse',
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  },
)

export type APNSVoipSandboxChannelResponse = Static<typeof APNSVoipSandboxChannelResponseSchema>

export const DeleteApnsVoipSandboxChannelResponseSchema = Type.Object(
  { APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema },
  { ref: 'DeleteApnsVoipSandboxChannelResponse' },
)

export type DeleteApnsVoipSandboxChannelResponse = Static<
  typeof DeleteApnsVoipSandboxChannelResponseSchema
>

export const DeleteAppResponseSchema = Type.Object(
  { ApplicationResponse: ApplicationResponseSchema },
  { ref: 'DeleteAppResponse' },
)

export type DeleteAppResponse = Static<typeof DeleteAppResponseSchema>

export const BaiduChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the Baidu channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the Baidu channel was enabled.' }),
      ]),
    ),
    Credential: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the Baidu channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the Baidu channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the Baidu channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the Baidu channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the Baidu channel was last modified.' }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the Baidu channel, this value is BAIDU.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the Baidu channel.' }),
      ]),
    ),
  },
  {
    ref: 'BaiduChannelResponse',
    description:
      'Provides information about the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  },
)

export type BaiduChannelResponse = Static<typeof BaiduChannelResponseSchema>

export const DeleteBaiduChannelResponseSchema = Type.Object(
  { BaiduChannelResponse: BaiduChannelResponseSchema },
  { ref: 'DeleteBaiduChannelResponse' },
)

export type DeleteBaiduChannelResponse = Static<typeof DeleteBaiduChannelResponseSchema>

export const DeleteCampaignResponseSchema = Type.Object(
  { CampaignResponse: CampaignResponseSchema },
  { ref: 'DeleteCampaignResponse' },
)

export type DeleteCampaignResponse = Static<typeof DeleteCampaignResponseSchema>

export const EmailChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the email channel applies to.',
        }),
      ]),
    ),
    ConfigurationSet: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that\'s applied to messages that are sent through the channel.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the email channel was enabled.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the email channel is enabled for the application.',
        }),
      ]),
    ),
    FromAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The verified email address that email is sent from when you send email through the channel.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the email channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Identity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that's used when you send email through the channel.</p>",
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the email channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the email channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The date and time, in ISO 8601 format, when the email channel was last modified.',
        }),
      ]),
    ),
    MessagesPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of emails that can be sent through the channel each second.',
        }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the email channel, this value is EMAIL.',
      }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' <p>The ARN of the AWS Identity and Access Management (IAM) role that Amazon Pinpoint uses to submit email-related event data for the channel.</p>',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the email channel.' }),
      ]),
    ),
  },
  {
    ref: 'EmailChannelResponse',
    description:
      'Provides information about the status and settings of the email channel for an application.',
  },
)

export type EmailChannelResponse = Static<typeof EmailChannelResponseSchema>

export const DeleteEmailChannelResponseSchema = Type.Object(
  { EmailChannelResponse: EmailChannelResponseSchema },
  { ref: 'DeleteEmailChannelResponse' },
)

export type DeleteEmailChannelResponse = Static<typeof DeleteEmailChannelResponseSchema>

export const MessageBodySchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The message that's returned from the API." }),
      ]),
    ),
    RequestID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the request or response.' }),
      ]),
    ),
  },
  { ref: 'MessageBody', description: 'Provides information about an API request or response.' },
)

export type MessageBody = Static<typeof MessageBodySchema>

export const DeleteEmailTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'DeleteEmailTemplateResponse' },
)

export type DeleteEmailTemplateResponse = Static<typeof DeleteEmailTemplateResponseSchema>

export const MapOfListOfStringSchema = Type.Record(Type.String(), ListOfStringSchema, {
  ref: 'MapOfListOf__string',
})

export type MapOfListOfString = Static<typeof MapOfListOfStringSchema>

export const ChannelTypeSchema = Type.Union(
  [
    Type.Literal('PUSH'),
    Type.Literal('GCM'),
    Type.Literal('APNS'),
    Type.Literal('APNS_SANDBOX'),
    Type.Literal('APNS_VOIP'),
    Type.Literal('APNS_VOIP_SANDBOX'),
    Type.Literal('ADM'),
    Type.Literal('SMS'),
    Type.Literal('VOICE'),
    Type.Literal('EMAIL'),
    Type.Literal('BAIDU'),
    Type.Literal('CUSTOM'),
    Type.Literal('IN_APP'),
  ],
  { ref: 'ChannelType' },
)

export type ChannelType = Static<typeof ChannelTypeSchema>

export const EndpointDemographicSchema = Type.Object(
  {
    AppVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The version of the app that's associated with the endpoint." }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The locale of the endpoint, in the following format: the ISO 639-1 alpha-2 code, followed by an underscore (_), followed by an ISO 3166-1 alpha-2 value.',
        }),
      ]),
    ),
    Make: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The manufacturer of the endpoint device, such as apple or samsung.',
        }),
      ]),
    ),
    Model: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The model name or number of the endpoint device, such as iPhone or SM-G900F.',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The model version of the endpoint device.' }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The platform of the endpoint device, such as ios.' }),
      ]),
    ),
    PlatformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The platform version of the endpoint device.' }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time zone of the endpoint, specified as a tz database name value, such as America/Los_Angeles.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointDemographic',
    description:
      'Specifies demographic information about an endpoint, such as the applicable time zone and platform.',
  },
)

export type EndpointDemographic = Static<typeof EndpointDemographicSchema>

export const EndpointLocationSchema = Type.Object(
  {
    City: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the city where the endpoint is located.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the endpoint is located. For example, US for the United States.',
        }),
      ]),
    ),
    Latitude: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The latitude coordinate of the endpoint location, rounded to one decimal place.',
        }),
      ]),
    ),
    Longitude: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The longitude coordinate of the endpoint location, rounded to one decimal place.',
        }),
      ]),
    ),
    PostalCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The postal or ZIP code for the area where the endpoint is located.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the region where the endpoint is located. For locations in the United States, this value is the name of a state.',
        }),
      ]),
    ),
  },
  { ref: 'EndpointLocation', description: 'Specifies geographic information about an endpoint.' },
)

export type EndpointLocation = Static<typeof EndpointLocationSchema>

export const MapOfDoubleSchema = Type.Record(Type.String(), DoubleSchema, { ref: 'MapOf__double' })

export type MapOfDouble = Static<typeof MapOfDoubleSchema>

export const EndpointUserSchema = Type.Object(
  {
    UserAttributes: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            '<p>One or more custom attributes that describe the user by associating a name with an array of values. For example, the value of an attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
        }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the user.' }),
      ]),
    ),
  },
  {
    ref: 'EndpointUser',
    description:
      "Specifies data for one or more attributes that describe the user who's associated with an endpoint.",
  },
)

export type EndpointUser = Static<typeof EndpointUserSchema>

export const EndpointResponseSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For example, the address for a push-notification channel is typically the token provided by a push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. The address for the SMS channel is a phone number in E.164 format, such as +12065550100. The address for the email channel is an email address.',
        }),
      ]),
    ),
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the application that's associated with the endpoint.",
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments.',
        }),
      ]),
    ),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            "The channel that's used when sending messages or push notifications to the endpoint.",
        }),
      ]),
    ),
    CohortId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A number from 0-99 that represents the cohort that the endpoint is assigned to. Endpoints are grouped into cohorts randomly, and each cohort contains approximately 1 percent of the endpoints for an application. Amazon Pinpoint assigns cohorts to the holdout or treatment allocations for campaigns.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the endpoint was created.',
        }),
      ]),
    ),
    Demographic: Type.Optional(
      Type.Intersect([
        EndpointDemographicSchema,
        Type.Any({
          description:
            'The demographic information for the endpoint, such as the time zone and platform.',
        }),
      ]),
    ),
    EffectiveDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the endpoint was last updated.',
        }),
      ]),
    ),
    EndpointStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies whether messages or push notifications are sent to the endpoint. Possible values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier that you assigned to the endpoint. The identifier should be a globally unique identifier (GUID) to ensure that it doesn't conflict with other endpoint identifiers that are associated with the application.",
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        EndpointLocationSchema,
        Type.Any({ description: 'The geographic information for the endpoint.' }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfDoubleSchema,
        Type.Any({
          description:
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
        }),
      ]),
    ),
    OptOut: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the most recent request to update the endpoint.',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        EndpointUserSchema,
        Type.Any({
          description:
            "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointResponse',
    description: 'Provides information about the channel type and other settings for an endpoint.',
  },
)

export type EndpointResponse = Static<typeof EndpointResponseSchema>

export const DeleteEndpointResponseSchema = Type.Object(
  { EndpointResponse: EndpointResponseSchema },
  { ref: 'DeleteEndpointResponse' },
)

export type DeleteEndpointResponse = Static<typeof DeleteEndpointResponseSchema>

export const EventStreamSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application to publish event data for.',
      }),
    ]),
    DestinationStreamArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
      }),
    ]),
    ExternalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when publishing event data, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date, in ISO 8601 format, when the event stream was last modified.',
        }),
      ]),
    ),
    LastUpdatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IAM user who last modified the event stream.' }),
      ]),
    ),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
      }),
    ]),
  },
  {
    ref: 'EventStream',
    description:
      'Specifies settings for publishing event data to an Amazon Kinesis data stream or an Amazon Kinesis Data Firehose delivery stream.',
  },
)

export type EventStream = Static<typeof EventStreamSchema>

export const DeleteEventStreamResponseSchema = Type.Object(
  { EventStream: EventStreamSchema },
  { ref: 'DeleteEventStreamResponse' },
)

export type DeleteEventStreamResponse = Static<typeof DeleteEventStreamResponseSchema>

export const GCMChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the application that the GCM channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the GCM channel was enabled.' }),
      ]),
    ),
    Credential: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the GCM channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the GCM channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the GCM channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the GCM channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the GCM channel was last modified.' }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the GCM channel, this value is GCM.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the GCM channel.' }),
      ]),
    ),
  },
  {
    ref: 'GCMChannelResponse',
    description:
      'Provides information about the status and settings of the GCM channel for an application. The GCM channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  },
)

export type GCMChannelResponse = Static<typeof GCMChannelResponseSchema>

export const DeleteGcmChannelResponseSchema = Type.Object(
  { GCMChannelResponse: GCMChannelResponseSchema },
  { ref: 'DeleteGcmChannelResponse' },
)

export type DeleteGcmChannelResponse = Static<typeof DeleteGcmChannelResponseSchema>

export const DeleteInAppTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'DeleteInAppTemplateResponse' },
)

export type DeleteInAppTemplateResponse = Static<typeof DeleteInAppTemplateResponseSchema>

export const DeleteJourneyResponseSchema = Type.Object(
  { JourneyResponse: JourneyResponseSchema },
  { ref: 'DeleteJourneyResponse' },
)

export type DeleteJourneyResponse = Static<typeof DeleteJourneyResponseSchema>

export const DeletePushTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'DeletePushTemplateResponse' },
)

export type DeletePushTemplateResponse = Static<typeof DeletePushTemplateResponseSchema>

export const DeleteRecommenderConfigurationResponseSchema = Type.Object(
  { RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema },
  { ref: 'DeleteRecommenderConfigurationResponse' },
)

export type DeleteRecommenderConfigurationResponse = Static<
  typeof DeleteRecommenderConfigurationResponseSchema
>

export const DeleteSegmentResponseSchema = Type.Object(
  { SegmentResponse: SegmentResponseSchema },
  { ref: 'DeleteSegmentResponse' },
)

export type DeleteSegmentResponse = Static<typeof DeleteSegmentResponseSchema>

export const SMSChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the application that the SMS channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the SMS channel was enabled.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the SMS channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the SMS channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the SMS channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the SMS channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The date and time, in ISO 8601 format, when the SMS channel was last modified.',
        }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the SMS channel, this value is SMS.',
      }),
    ]),
    PromotionalMessagesPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of promotional messages that you can send through the SMS channel each second.',
        }),
      ]),
    ),
    SenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identity that displays on recipients' devices when they receive messages from the SMS channel.",
        }),
      ]),
    ),
    ShortCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The registered short code to use when you send messages through the SMS channel.',
        }),
      ]),
    ),
    TransactionalMessagesPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of transactional messages that you can send through the SMS channel each second.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the SMS channel.' }),
      ]),
    ),
  },
  {
    ref: 'SMSChannelResponse',
    description:
      'Provides information about the status and settings of the SMS channel for an application.',
  },
)

export type SMSChannelResponse = Static<typeof SMSChannelResponseSchema>

export const DeleteSmsChannelResponseSchema = Type.Object(
  { SMSChannelResponse: SMSChannelResponseSchema },
  { ref: 'DeleteSmsChannelResponse' },
)

export type DeleteSmsChannelResponse = Static<typeof DeleteSmsChannelResponseSchema>

export const DeleteSmsTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'DeleteSmsTemplateResponse' },
)

export type DeleteSmsTemplateResponse = Static<typeof DeleteSmsTemplateResponseSchema>

export const ListOfEndpointResponseSchema = Type.Array(EndpointResponseSchema, {
  ref: 'ListOfEndpointResponse',
})

export type ListOfEndpointResponse = Static<typeof ListOfEndpointResponseSchema>

export const EndpointsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfEndpointResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each endpoint that's associated with the user ID.",
      }),
    ]),
  },
  {
    ref: 'EndpointsResponse',
    description: 'Provides information about all the endpoints that are associated with a user ID.',
  },
)

export type EndpointsResponse = Static<typeof EndpointsResponseSchema>

export const DeleteUserEndpointsResponseSchema = Type.Object(
  { EndpointsResponse: EndpointsResponseSchema },
  { ref: 'DeleteUserEndpointsResponse' },
)

export type DeleteUserEndpointsResponse = Static<typeof DeleteUserEndpointsResponseSchema>

export const VoiceChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the application that the voice channel applies to.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the voice channel was enabled.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the voice channel is enabled for the application.',
        }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the voice channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the voice channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the voice channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The date and time, in ISO 8601 format, when the voice channel was last modified.',
        }),
      ]),
    ),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of messaging or notification platform for the channel. For the voice channel, this value is VOICE.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the voice channel.' }),
      ]),
    ),
  },
  {
    ref: 'VoiceChannelResponse',
    description:
      'Provides information about the status and settings of the voice channel for an application.',
  },
)

export type VoiceChannelResponse = Static<typeof VoiceChannelResponseSchema>

export const DeleteVoiceChannelResponseSchema = Type.Object(
  { VoiceChannelResponse: VoiceChannelResponseSchema },
  { ref: 'DeleteVoiceChannelResponse' },
)

export type DeleteVoiceChannelResponse = Static<typeof DeleteVoiceChannelResponseSchema>

export const DeleteVoiceTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'DeleteVoiceTemplateResponse' },
)

export type DeleteVoiceTemplateResponse = Static<typeof DeleteVoiceTemplateResponseSchema>

export const GetAdmChannelResponseSchema = Type.Object(
  { ADMChannelResponse: ADMChannelResponseSchema },
  { ref: 'GetAdmChannelResponse' },
)

export type GetAdmChannelResponse = Static<typeof GetAdmChannelResponseSchema>

export const GetApnsChannelResponseSchema = Type.Object(
  { APNSChannelResponse: APNSChannelResponseSchema },
  { ref: 'GetApnsChannelResponse' },
)

export type GetApnsChannelResponse = Static<typeof GetApnsChannelResponseSchema>

export const GetApnsSandboxChannelResponseSchema = Type.Object(
  { APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema },
  { ref: 'GetApnsSandboxChannelResponse' },
)

export type GetApnsSandboxChannelResponse = Static<typeof GetApnsSandboxChannelResponseSchema>

export const GetApnsVoipChannelResponseSchema = Type.Object(
  { APNSVoipChannelResponse: APNSVoipChannelResponseSchema },
  { ref: 'GetApnsVoipChannelResponse' },
)

export type GetApnsVoipChannelResponse = Static<typeof GetApnsVoipChannelResponseSchema>

export const GetApnsVoipSandboxChannelResponseSchema = Type.Object(
  { APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema },
  { ref: 'GetApnsVoipSandboxChannelResponse' },
)

export type GetApnsVoipSandboxChannelResponse = Static<
  typeof GetApnsVoipSandboxChannelResponseSchema
>

export const GetAppResponseSchema = Type.Object(
  { ApplicationResponse: ApplicationResponseSchema },
  { ref: 'GetAppResponse' },
)

export type GetAppResponse = Static<typeof GetAppResponseSchema>

export const ResultRowValueSchema = Type.Object(
  {
    Key: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The friendly name of the metric whose value is specified by the Value property.',
      }),
    ]),
    Type: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The data type of the value specified by the Value property.' }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'In a Values object, the value for the metric that the query retrieved data for. In a GroupedBys object, the value for the field that was used to group data in a result set that contains multiple results (Values objects).',
      }),
    ]),
  },
  {
    ref: 'ResultRowValue',
    description:
      'Provides a single value and metadata about that value as part of an array of query results for a standard metric that applies to an application, campaign, or journey.',
  },
)

export type ResultRowValue = Static<typeof ResultRowValueSchema>

export const ListOfResultRowValueSchema = Type.Array(ResultRowValueSchema, {
  ref: 'ListOfResultRowValue',
})

export type ListOfResultRowValue = Static<typeof ListOfResultRowValueSchema>

export const ResultRowSchema = Type.Object(
  {
    GroupedBys: Type.Intersect([
      ListOfResultRowValueSchema,
      Type.Any({
        description:
          'An array of objects that defines the field and field values that were used to group data in a result set that contains multiple results. This value is null if the data in a result set isn’t grouped.',
      }),
    ]),
    Values: Type.Intersect([
      ListOfResultRowValueSchema,
      Type.Any({
        description:
          'An array of objects that provides pre-aggregated values for a standard metric that applies to an application, campaign, or journey.',
      }),
    ]),
  },
  {
    ref: 'ResultRow',
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  },
)

export type ResultRow = Static<typeof ResultRowSchema>

export const ListOfResultRowSchema = Type.Array(ResultRowSchema, { ref: 'ListOfResultRow' })

export type ListOfResultRow = Static<typeof ListOfResultRowSchema>

export const BaseKpiResultSchema = Type.Object(
  {
    Rows: Type.Intersect([
      ListOfResultRowSchema,
      Type.Any({
        description:
          'An array of objects that provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
      }),
    ]),
  },
  {
    ref: 'BaseKpiResult',
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  },
)

export type BaseKpiResult = Static<typeof BaseKpiResultSchema>

export const ApplicationDateRangeKpiResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the metric applies to.',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
      }),
    ]),
    KpiName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
      }),
    ]),
    KpiResult: Type.Intersect([
      BaseKpiResultSchema,
      Type.Any({
        description:
          'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Application Metrics resource because the resource returns all results in a single page.',
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
      }),
    ]),
  },
  {
    ref: 'ApplicationDateRangeKpiResponse',
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, and provides information about that query.',
  },
)

export type ApplicationDateRangeKpiResponse = Static<typeof ApplicationDateRangeKpiResponseSchema>

export const GetApplicationDateRangeKpiResponseSchema = Type.Object(
  { ApplicationDateRangeKpiResponse: ApplicationDateRangeKpiResponseSchema },
  { ref: 'GetApplicationDateRangeKpiResponse' },
)

export type GetApplicationDateRangeKpiResponse = Static<
  typeof GetApplicationDateRangeKpiResponseSchema
>

export const ApplicationSettingsResourceSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier for the application. This identifier is displayed as the <b>Project ID</b> on the Amazon Pinpoint console.',
      }),
    ]),
    CampaignHook: Type.Optional(
      Type.Intersect([
        CampaignHookSchema,
        Type.Any({
          description:
            'The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The date and time, in ISO 8601 format, when the application's settings were last modified.",
        }),
      ]),
    ),
    Limits: Type.Optional(
      Type.Intersect([
        CampaignLimitsSchema,
        Type.Any({ description: 'The default sending limits for campaigns in the application.' }),
      ]),
    ),
    QuietTime: Type.Optional(
      Type.Intersect([
        QuietTimeSchema,
        Type.Any({
          description:
            "<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren't sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint's time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint's time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn't met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationSettingsResource',
    description:
      'Provides information about an application, including the default settings for an application.',
  },
)

export type ApplicationSettingsResource = Static<typeof ApplicationSettingsResourceSchema>

export const GetApplicationSettingsResponseSchema = Type.Object(
  { ApplicationSettingsResource: ApplicationSettingsResourceSchema },
  { ref: 'GetApplicationSettingsResponse' },
)

export type GetApplicationSettingsResponse = Static<typeof GetApplicationSettingsResponseSchema>

export const ListOfApplicationResponseSchema = Type.Array(ApplicationResponseSchema, {
  ref: 'ListOfApplicationResponse',
})

export type ListOfApplicationResponse = Static<typeof ListOfApplicationResponseSchema>

export const ApplicationsResponseSchema = Type.Object(
  {
    Item: Type.Optional(
      Type.Intersect([
        ListOfApplicationResponseSchema,
        Type.Any({
          description: 'An array of responses, one for each application that was returned.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationsResponse',
    description: 'Provides information about all of your applications.',
  },
)

export type ApplicationsResponse = Static<typeof ApplicationsResponseSchema>

export const GetAppsResponseSchema = Type.Object(
  { ApplicationsResponse: ApplicationsResponseSchema },
  { ref: 'GetAppsResponse' },
)

export type GetAppsResponse = Static<typeof GetAppsResponseSchema>

export const GetBaiduChannelResponseSchema = Type.Object(
  { BaiduChannelResponse: BaiduChannelResponseSchema },
  { ref: 'GetBaiduChannelResponse' },
)

export type GetBaiduChannelResponse = Static<typeof GetBaiduChannelResponseSchema>

export const GetCampaignResponseSchema = Type.Object(
  { CampaignResponse: CampaignResponseSchema },
  { ref: 'GetCampaignResponse' },
)

export type GetCampaignResponse = Static<typeof GetCampaignResponseSchema>

export const ActivityResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the campaign applies to.',
      }),
    ]),
    CampaignId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the campaign that the activity applies to.',
      }),
    ]),
    End: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The actual time, in ISO 8601 format, when the activity was marked CANCELLED or COMPLETED.',
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the activity.' }),
    ]),
    Result: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies whether the activity succeeded. Possible values are SUCCESS and FAIL.',
        }),
      ]),
    ),
    ScheduledStart: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The scheduled start time, in ISO 8601 format, for the activity.',
        }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The actual start time, in ISO 8601 format, of the activity.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current status of the activity. Possible values are: PENDING, INITIALIZING, RUNNING, PAUSED, CANCELLED, and COMPLETED.',
        }),
      ]),
    ),
    SuccessfulEndpointCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of endpoints that the campaign successfully delivered messages to.',
        }),
      ]),
    ),
    TimezonesCompletedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of time zones that were completed.' }),
      ]),
    ),
    TimezonesTotalCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of unique time zones that are in the segment for the campaign.',
        }),
      ]),
    ),
    TotalEndpointCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of endpoints that the campaign attempted to deliver messages to.',
        }),
      ]),
    ),
    TreatmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the campaign treatment that the activity applies to. A treatment is a variation of a campaign that's used for A/B testing of a campaign.",
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityResponse',
    description: 'Provides information about an activity that was performed by a campaign.',
  },
)

export type ActivityResponse = Static<typeof ActivityResponseSchema>

export const ListOfActivityResponseSchema = Type.Array(ActivityResponseSchema, {
  ref: 'ListOfActivityResponse',
})

export type ListOfActivityResponse = Static<typeof ListOfActivityResponseSchema>

export const ActivitiesResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfActivityResponseSchema,
      Type.Any({
        description:
          'An array of responses, one for each activity that was performed by the campaign.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivitiesResponse',
    description: 'Provides information about the activities that were performed by a campaign.',
  },
)

export type ActivitiesResponse = Static<typeof ActivitiesResponseSchema>

export const GetCampaignActivitiesResponseSchema = Type.Object(
  { ActivitiesResponse: ActivitiesResponseSchema },
  { ref: 'GetCampaignActivitiesResponse' },
)

export type GetCampaignActivitiesResponse = Static<typeof GetCampaignActivitiesResponseSchema>

export const CampaignDateRangeKpiResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the metric applies to.',
      }),
    ]),
    CampaignId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the campaign that the metric applies to.',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
      }),
    ]),
    KpiName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
      }),
    ]),
    KpiResult: Type.Intersect([
      BaseKpiResultSchema,
      Type.Any({
        description:
          'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Campaign Metrics resource because the resource returns all results in a single page.',
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
      }),
    ]),
  },
  {
    ref: 'CampaignDateRangeKpiResponse',
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to a campaign, and provides information about that query.',
  },
)

export type CampaignDateRangeKpiResponse = Static<typeof CampaignDateRangeKpiResponseSchema>

export const GetCampaignDateRangeKpiResponseSchema = Type.Object(
  { CampaignDateRangeKpiResponse: CampaignDateRangeKpiResponseSchema },
  { ref: 'GetCampaignDateRangeKpiResponse' },
)

export type GetCampaignDateRangeKpiResponse = Static<typeof GetCampaignDateRangeKpiResponseSchema>

export const GetCampaignVersionResponseSchema = Type.Object(
  { CampaignResponse: CampaignResponseSchema },
  { ref: 'GetCampaignVersionResponse' },
)

export type GetCampaignVersionResponse = Static<typeof GetCampaignVersionResponseSchema>

export const ListOfCampaignResponseSchema = Type.Array(CampaignResponseSchema, {
  ref: 'ListOfCampaignResponse',
})

export type ListOfCampaignResponse = Static<typeof ListOfCampaignResponseSchema>

export const CampaignsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfCampaignResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each campaign that's associated with the application.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignsResponse',
    description:
      'Provides information about the configuration and other settings for all the campaigns that are associated with an application.',
  },
)

export type CampaignsResponse = Static<typeof CampaignsResponseSchema>

export const GetCampaignVersionsResponseSchema = Type.Object(
  { CampaignsResponse: CampaignsResponseSchema },
  { ref: 'GetCampaignVersionsResponse' },
)

export type GetCampaignVersionsResponse = Static<typeof GetCampaignVersionsResponseSchema>

export const GetCampaignsResponseSchema = Type.Object(
  { CampaignsResponse: CampaignsResponseSchema },
  { ref: 'GetCampaignsResponse' },
)

export type GetCampaignsResponse = Static<typeof GetCampaignsResponseSchema>

export const ChannelResponseSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the application.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the channel was enabled.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the channel is enabled for the application.' }),
      ]),
    ),
    HasCredential: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '(Not used) This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) An identifier for the channel. This property is retained only for backward compatibility.',
        }),
      ]),
    ),
    IsArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the channel is archived.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user who last modified the channel.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the channel was last modified.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The current version of the channel.' }),
      ]),
    ),
  },
  {
    ref: 'ChannelResponse',
    description:
      'Provides information about the general settings and status of a channel for an application.',
  },
)

export type ChannelResponse = Static<typeof ChannelResponseSchema>

export const MapOfChannelResponseSchema = Type.Record(Type.String(), ChannelResponseSchema, {
  ref: 'MapOfChannelResponse',
})

export type MapOfChannelResponse = Static<typeof MapOfChannelResponseSchema>

export const ChannelsResponseSchema = Type.Object(
  {
    Channels: Type.Intersect([
      MapOfChannelResponseSchema,
      Type.Any({
        description:
          'A map that contains a multipart response for each channel. For each item in this object, the ChannelType is the key and the Channel is the value.',
      }),
    ]),
  },
  {
    ref: 'ChannelsResponse',
    description:
      "Provides information about the general settings and status of all channels for an application, including channels that aren't enabled for the application.",
  },
)

export type ChannelsResponse = Static<typeof ChannelsResponseSchema>

export const GetChannelsResponseSchema = Type.Object(
  { ChannelsResponse: ChannelsResponseSchema },
  { ref: 'GetChannelsResponse' },
)

export type GetChannelsResponse = Static<typeof GetChannelsResponseSchema>

export const GetEmailChannelResponseSchema = Type.Object(
  { EmailChannelResponse: EmailChannelResponseSchema },
  { ref: 'GetEmailChannelResponse' },
)

export type GetEmailChannelResponse = Static<typeof GetEmailChannelResponseSchema>

export const TemplateTypeSchema = Type.Union(
  [
    Type.Literal('EMAIL'),
    Type.Literal('SMS'),
    Type.Literal('VOICE'),
    Type.Literal('PUSH'),
    Type.Literal('INAPP'),
  ],
  { ref: 'TemplateType' },
)

export type TemplateType = Static<typeof TemplateTypeSchema>

export const EmailTemplateResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was created.',
      }),
    ]),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
        }),
      ]),
    ),
    HtmlPart: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message body, in HTML format, that's used in email messages that are based on the message template.",
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was last modified.',
      }),
    ]),
    RecommenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the recommender model that's used by the message template.",
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The subject line, or title, that's used in email messages that are based on the message template.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the message template.' }),
      ]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the message template.' }),
    ]),
    TemplateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({
        description:
          'The type of channel that the message template is designed for. For an email template, this value is EMAIL.',
      }),
    ]),
    TextPart: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message body, in plain text format, that's used in email messages that are based on the message template.",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
        }),
      ]),
    ),
  },
  {
    ref: 'EmailTemplateResponse',
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through the email channel.',
  },
)

export type EmailTemplateResponse = Static<typeof EmailTemplateResponseSchema>

export const GetEmailTemplateResponseSchema = Type.Object(
  { EmailTemplateResponse: EmailTemplateResponseSchema },
  { ref: 'GetEmailTemplateResponse' },
)

export type GetEmailTemplateResponse = Static<typeof GetEmailTemplateResponseSchema>

export const GetEndpointResponseSchema = Type.Object(
  { EndpointResponse: EndpointResponseSchema },
  { ref: 'GetEndpointResponse' },
)

export type GetEndpointResponse = Static<typeof GetEndpointResponseSchema>

export const GetEventStreamResponseSchema = Type.Object(
  { EventStream: EventStreamSchema },
  { ref: 'GetEventStreamResponse' },
)

export type GetEventStreamResponse = Static<typeof GetEventStreamResponseSchema>

export const GetExportJobResponseSchema = Type.Object(
  { ExportJobResponse: ExportJobResponseSchema },
  { ref: 'GetExportJobResponse' },
)

export type GetExportJobResponse = Static<typeof GetExportJobResponseSchema>

export const ListOfExportJobResponseSchema = Type.Array(ExportJobResponseSchema, {
  ref: 'ListOfExportJobResponse',
})

export type ListOfExportJobResponse = Static<typeof ListOfExportJobResponseSchema>

export const ExportJobsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfExportJobResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each export job that's associated with the application (Export Jobs resource) or segment (Segment Export Jobs resource).",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportJobsResponse',
    description:
      'Provides information about all the export jobs that are associated with an application or segment. An export job is a job that exports endpoint definitions to a file.',
  },
)

export type ExportJobsResponse = Static<typeof ExportJobsResponseSchema>

export const GetExportJobsResponseSchema = Type.Object(
  { ExportJobsResponse: ExportJobsResponseSchema },
  { ref: 'GetExportJobsResponse' },
)

export type GetExportJobsResponse = Static<typeof GetExportJobsResponseSchema>

export const GetGcmChannelResponseSchema = Type.Object(
  { GCMChannelResponse: GCMChannelResponseSchema },
  { ref: 'GetGcmChannelResponse' },
)

export type GetGcmChannelResponse = Static<typeof GetGcmChannelResponseSchema>

export const GetImportJobResponseSchema = Type.Object(
  { ImportJobResponse: ImportJobResponseSchema },
  { ref: 'GetImportJobResponse' },
)

export type GetImportJobResponse = Static<typeof GetImportJobResponseSchema>

export const ListOfImportJobResponseSchema = Type.Array(ImportJobResponseSchema, {
  ref: 'ListOfImportJobResponse',
})

export type ListOfImportJobResponse = Static<typeof ListOfImportJobResponseSchema>

export const ImportJobsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfImportJobResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each import job that's associated with the application (Import Jobs resource) or segment (Segment Import Jobs resource).",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportJobsResponse',
    description:
      'Provides information about the status and settings of all the import jobs that are associated with an application or segment. An import job is a job that imports endpoint definitions from one or more files.',
  },
)

export type ImportJobsResponse = Static<typeof ImportJobsResponseSchema>

export const GetImportJobsResponseSchema = Type.Object(
  { ImportJobsResponse: ImportJobsResponseSchema },
  { ref: 'GetImportJobsResponse' },
)

export type GetImportJobsResponse = Static<typeof GetImportJobsResponseSchema>

export const InAppMessageSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        ListOfInAppMessageContentSchema,
        Type.Any({ description: 'In-app message content.' }),
      ]),
    ),
    CustomConfig: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'Custom config to be sent to SDK.' }),
      ]),
    ),
    Layout: Type.Optional(
      Type.Intersect([LayoutSchema, Type.Any({ description: 'The layout of the message.' })]),
    ),
  },
  {
    ref: 'InAppMessage',
    description: 'Provides all fields required for building an in-app message.',
  },
)

export type InAppMessage = Static<typeof InAppMessageSchema>

export const InAppCampaignScheduleSchema = Type.Object(
  {
    EndDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The scheduled time after which the in-app message should not be shown. Timestamp is in ISO 8601 format.',
        }),
      ]),
    ),
    EventFilter: Type.Optional(
      Type.Intersect([
        CampaignEventFilterSchema,
        Type.Any({
          description:
            'The event filter the SDK has to use to show the in-app message in the application.',
        }),
      ]),
    ),
    QuietTime: Type.Optional(
      Type.Intersect([
        QuietTimeSchema,
        Type.Any({
          description: 'Time during which the in-app message should not be shown to the user.',
        }),
      ]),
    ),
  },
  { ref: 'InAppCampaignSchedule', description: 'Schedule of the campaign.' },
)

export type InAppCampaignSchedule = Static<typeof InAppCampaignScheduleSchema>

export const InAppMessageCampaignSchema = Type.Object(
  {
    CampaignId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Campaign id of the corresponding campaign.' }),
      ]),
    ),
    DailyCap: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Daily cap which controls the number of times any in-app messages can be shown to the endpoint during a day.',
        }),
      ]),
    ),
    InAppMessage: Type.Optional(
      Type.Intersect([
        InAppMessageSchema,
        Type.Any({
          description:
            'In-app message content with all fields required for rendering an in-app message.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Priority of the in-app message.' })]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        InAppCampaignScheduleSchema,
        Type.Any({ description: 'Schedule of the campaign.' }),
      ]),
    ),
    SessionCap: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Session cap which controls the number of times an in-app message can be shown to the endpoint during an application session.',
        }),
      ]),
    ),
    TotalCap: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Total cap which controls the number of times an in-app message can be shown to the endpoint.',
        }),
      ]),
    ),
    TreatmentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Treatment id of the campaign.' })]),
    ),
  },
  { ref: 'InAppMessageCampaign', description: 'Targeted in-app message campaign.' },
)

export type InAppMessageCampaign = Static<typeof InAppMessageCampaignSchema>

export const ListOfInAppMessageCampaignSchema = Type.Array(InAppMessageCampaignSchema, {
  ref: 'ListOfInAppMessageCampaign',
})

export type ListOfInAppMessageCampaign = Static<typeof ListOfInAppMessageCampaignSchema>

export const InAppMessagesResponseSchema = Type.Object(
  {
    InAppMessageCampaigns: Type.Optional(
      Type.Intersect([
        ListOfInAppMessageCampaignSchema,
        Type.Any({ description: 'List of targeted in-app message campaigns.' }),
      ]),
    ),
  },
  { ref: 'InAppMessagesResponse', description: 'Get in-app messages response object.' },
)

export type InAppMessagesResponse = Static<typeof InAppMessagesResponseSchema>

export const GetInAppMessagesResponseSchema = Type.Object(
  { InAppMessagesResponse: InAppMessagesResponseSchema },
  { ref: 'GetInAppMessagesResponse' },
)

export type GetInAppMessagesResponse = Static<typeof GetInAppMessagesResponseSchema>

export const InAppTemplateResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource arn of the template.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        ListOfInAppMessageContentSchema,
        Type.Any({
          description:
            'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The creation date of the template.' }),
    ]),
    CustomConfig: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'Custom config to be sent to client.' }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The last modified date of the template.' }),
    ]),
    Layout: Type.Optional(
      Type.Intersect([LayoutSchema, Type.Any({ description: 'The layout of the message.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the template.' })]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the template.' }),
    ]),
    TemplateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The type of the template.' }),
    ]),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The version id of the template.' })]),
    ),
  },
  { ref: 'InAppTemplateResponse', description: 'In-App Template Response.' },
)

export type InAppTemplateResponse = Static<typeof InAppTemplateResponseSchema>

export const GetInAppTemplateResponseSchema = Type.Object(
  { InAppTemplateResponse: InAppTemplateResponseSchema },
  { ref: 'GetInAppTemplateResponse' },
)

export type GetInAppTemplateResponse = Static<typeof GetInAppTemplateResponseSchema>

export const GetJourneyResponseSchema = Type.Object(
  { JourneyResponse: JourneyResponseSchema },
  { ref: 'GetJourneyResponse' },
)

export type GetJourneyResponse = Static<typeof GetJourneyResponseSchema>

export const JourneyDateRangeKpiResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the metric applies to.',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          'The last date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
      }),
    ]),
    JourneyId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the journey that the metric applies to.',
      }),
    ]),
    KpiName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the metric, also referred to as a <i>key performance indicator (KPI)</i>, that the data was retrieved for. This value describes the associated metric and consists of two or more terms, which are comprised of lowercase alphanumeric characters, separated by a hyphen. For a list of possible values, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
      }),
    ]),
    KpiResult: Type.Intersect([
      BaseKpiResultSchema,
      Type.Any({
        description:
          'An array of objects that contains the results of the query. Each object contains the value for the metric and metadata about that value.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null for the Journey Engagement Metrics resource because the resource returns all results in a single page.',
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          'The first date and time of the date range that was used to filter the query results, in extended ISO 8601 format. The date range is inclusive.',
      }),
    ]),
  },
  {
    ref: 'JourneyDateRangeKpiResponse',
    description:
      'Provides the results of a query that retrieved the data for a standard engagement metric that applies to a journey, and provides information about that query.',
  },
)

export type JourneyDateRangeKpiResponse = Static<typeof JourneyDateRangeKpiResponseSchema>

export const GetJourneyDateRangeKpiResponseSchema = Type.Object(
  { JourneyDateRangeKpiResponse: JourneyDateRangeKpiResponseSchema },
  { ref: 'GetJourneyDateRangeKpiResponse' },
)

export type GetJourneyDateRangeKpiResponse = Static<typeof GetJourneyDateRangeKpiResponseSchema>

export const JourneyExecutionActivityMetricsResponseSchema = Type.Object(
  {
    ActivityType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The type of activity that the metric applies to. Possible values are:</p> <ul><li><p>CONDITIONAL_SPLIT - For a yes/no split activity, which is an activity that sends participants down one of two paths in a journey.</p></li> <li><p>HOLDOUT - For a holdout activity, which is an activity that stops a journey for a specified percentage of participants.</p></li> <li><p>MESSAGE - For an email activity, which is an activity that sends an email message to participants.</p></li> <li><p>MULTI_CONDITIONAL_SPLIT - For a multivariate split activity, which is an activity that sends participants down one of as many as five paths in a journey.</p></li> <li><p>RANDOM_SPLIT - For a random split activity, which is an activity that sends specified percentages of participants down one of as many as five paths in a journey.</p></li> <li><p>WAIT - For a wait activity, which is an activity that waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.</p></li></ul>',
      }),
    ]),
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the metric applies to.',
      }),
    ]),
    JourneyActivityId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the activity that the metric applies to.',
      }),
    ]),
    JourneyId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the journey that the metric applies to.',
      }),
    ]),
    LastEvaluatedTime: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the execution status of the activity and updated the data for the metric.',
      }),
    ]),
    Metrics: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          'A JSON object that contains the results of the query. The results vary depending on the type of activity (ActivityType). For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
      }),
    ]),
  },
  {
    ref: 'JourneyExecutionActivityMetricsResponse',
    description:
      'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey activity, and provides information about that query.',
  },
)

export type JourneyExecutionActivityMetricsResponse = Static<
  typeof JourneyExecutionActivityMetricsResponseSchema
>

export const GetJourneyExecutionActivityMetricsResponseSchema = Type.Object(
  { JourneyExecutionActivityMetricsResponse: JourneyExecutionActivityMetricsResponseSchema },
  { ref: 'GetJourneyExecutionActivityMetricsResponse' },
)

export type GetJourneyExecutionActivityMetricsResponse = Static<
  typeof GetJourneyExecutionActivityMetricsResponseSchema
>

export const JourneyExecutionMetricsResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that the metric applies to.',
      }),
    ]),
    JourneyId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the journey that the metric applies to.',
      }),
    ]),
    LastEvaluatedTime: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date and time, in ISO 8601 format, when Amazon Pinpoint last evaluated the journey and updated the data for the metric.',
      }),
    ]),
    Metrics: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          'A JSON object that contains the results of the query. For information about the structure and contents of the results, see the <a href="https://docs.aws.amazon.com//pinpoint/latest/developerguide/analytics-standard-metrics.html">Amazon Pinpoint Developer Guide</a>.',
      }),
    ]),
  },
  {
    ref: 'JourneyExecutionMetricsResponse',
    description:
      'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey, and provides information about that query.',
  },
)

export type JourneyExecutionMetricsResponse = Static<typeof JourneyExecutionMetricsResponseSchema>

export const GetJourneyExecutionMetricsResponseSchema = Type.Object(
  { JourneyExecutionMetricsResponse: JourneyExecutionMetricsResponseSchema },
  { ref: 'GetJourneyExecutionMetricsResponse' },
)

export type GetJourneyExecutionMetricsResponse = Static<
  typeof GetJourneyExecutionMetricsResponseSchema
>

export const PushNotificationTemplateResponseSchema = Type.Object(
  {
    ADM: Type.Optional(
      Type.Intersect([
        AndroidPushNotificationTemplateSchema,
        Type.Any({
          description:
            "The message template that's used for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
        }),
      ]),
    ),
    APNS: Type.Optional(
      Type.Intersect([
        APNSPushNotificationTemplateSchema,
        Type.Any({
          description:
            "The message template that's used for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      ]),
    ),
    Baidu: Type.Optional(
      Type.Intersect([
        AndroidPushNotificationTemplateSchema,
        Type.Any({
          description:
            "The message template that's used for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was created.',
      }),
    ]),
    Default: Type.Optional(
      Type.Intersect([
        DefaultPushNotificationTemplateSchema,
        Type.Any({
          description: "The default message template that's used for push notification channels.",
        }),
      ]),
    ),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
        }),
      ]),
    ),
    GCM: Type.Optional(
      Type.Intersect([
        AndroidPushNotificationTemplateSchema,
        Type.Any({
          description:
            "The message template that's used for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).",
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was last modified.',
      }),
    ]),
    RecommenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the recommender model that's used by the message template.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the message template.' }),
      ]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the message template.' }),
    ]),
    TemplateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({
        description:
          'The type of channel that the message template is designed for. For a push notification template, this value is PUSH.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
        }),
      ]),
    ),
  },
  {
    ref: 'PushNotificationTemplateResponse',
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  },
)

export type PushNotificationTemplateResponse = Static<typeof PushNotificationTemplateResponseSchema>

export const GetPushTemplateResponseSchema = Type.Object(
  { PushNotificationTemplateResponse: PushNotificationTemplateResponseSchema },
  { ref: 'GetPushTemplateResponse' },
)

export type GetPushTemplateResponse = Static<typeof GetPushTemplateResponseSchema>

export const GetRecommenderConfigurationResponseSchema = Type.Object(
  { RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema },
  { ref: 'GetRecommenderConfigurationResponse' },
)

export type GetRecommenderConfigurationResponse = Static<
  typeof GetRecommenderConfigurationResponseSchema
>

export const ListOfRecommenderConfigurationResponseSchema = Type.Array(
  RecommenderConfigurationResponseSchema,
  { ref: 'ListOfRecommenderConfigurationResponse' },
)

export type ListOfRecommenderConfigurationResponse = Static<
  typeof ListOfRecommenderConfigurationResponseSchema
>

export const ListRecommenderConfigurationsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfRecommenderConfigurationResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each recommender model configuration that's associated with your Amazon Pinpoint account.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRecommenderConfigurationsResponse',
    description:
      'Provides information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
  },
)

export type ListRecommenderConfigurationsResponse = Static<
  typeof ListRecommenderConfigurationsResponseSchema
>

export const GetRecommenderConfigurationsResponseSchema = Type.Object(
  { ListRecommenderConfigurationsResponse: ListRecommenderConfigurationsResponseSchema },
  { ref: 'GetRecommenderConfigurationsResponse' },
)

export type GetRecommenderConfigurationsResponse = Static<
  typeof GetRecommenderConfigurationsResponseSchema
>

export const GetSegmentResponseSchema = Type.Object(
  { SegmentResponse: SegmentResponseSchema },
  { ref: 'GetSegmentResponse' },
)

export type GetSegmentResponse = Static<typeof GetSegmentResponseSchema>

export const GetSegmentExportJobsResponseSchema = Type.Object(
  { ExportJobsResponse: ExportJobsResponseSchema },
  { ref: 'GetSegmentExportJobsResponse' },
)

export type GetSegmentExportJobsResponse = Static<typeof GetSegmentExportJobsResponseSchema>

export const GetSegmentImportJobsResponseSchema = Type.Object(
  { ImportJobsResponse: ImportJobsResponseSchema },
  { ref: 'GetSegmentImportJobsResponse' },
)

export type GetSegmentImportJobsResponse = Static<typeof GetSegmentImportJobsResponseSchema>

export const GetSegmentVersionResponseSchema = Type.Object(
  { SegmentResponse: SegmentResponseSchema },
  { ref: 'GetSegmentVersionResponse' },
)

export type GetSegmentVersionResponse = Static<typeof GetSegmentVersionResponseSchema>

export const ListOfSegmentResponseSchema = Type.Array(SegmentResponseSchema, {
  ref: 'ListOfSegmentResponse',
})

export type ListOfSegmentResponse = Static<typeof ListOfSegmentResponseSchema>

export const SegmentsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfSegmentResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each segment that's associated with the application (Segments resource) or each version of a segment that's associated with the application (Segment Versions resource).",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'SegmentsResponse',
    description:
      'Provides information about all the segments that are associated with an application.',
  },
)

export type SegmentsResponse = Static<typeof SegmentsResponseSchema>

export const GetSegmentVersionsResponseSchema = Type.Object(
  { SegmentsResponse: SegmentsResponseSchema },
  { ref: 'GetSegmentVersionsResponse' },
)

export type GetSegmentVersionsResponse = Static<typeof GetSegmentVersionsResponseSchema>

export const GetSegmentsResponseSchema = Type.Object(
  { SegmentsResponse: SegmentsResponseSchema },
  { ref: 'GetSegmentsResponse' },
)

export type GetSegmentsResponse = Static<typeof GetSegmentsResponseSchema>

export const GetSmsChannelResponseSchema = Type.Object(
  { SMSChannelResponse: SMSChannelResponseSchema },
  { ref: 'GetSmsChannelResponse' },
)

export type GetSmsChannelResponse = Static<typeof GetSmsChannelResponseSchema>

export const SMSTemplateResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message body that's used in text messages that are based on the message template.",
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was created.',
      }),
    ]),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was last modified.',
      }),
    ]),
    RecommenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the recommender model that's used by the message template.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the message template.' }),
      ]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the message template.' }),
    ]),
    TemplateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({
        description:
          'The type of channel that the message template is designed for. For an SMS template, this value is SMS.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
        }),
      ]),
    ),
  },
  {
    ref: 'SMSTemplateResponse',
    description:
      'Provides information about the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  },
)

export type SMSTemplateResponse = Static<typeof SMSTemplateResponseSchema>

export const GetSmsTemplateResponseSchema = Type.Object(
  { SMSTemplateResponse: SMSTemplateResponseSchema },
  { ref: 'GetSmsTemplateResponse' },
)

export type GetSmsTemplateResponse = Static<typeof GetSmsTemplateResponseSchema>

export const GetUserEndpointsResponseSchema = Type.Object(
  { EndpointsResponse: EndpointsResponseSchema },
  { ref: 'GetUserEndpointsResponse' },
)

export type GetUserEndpointsResponse = Static<typeof GetUserEndpointsResponseSchema>

export const GetVoiceChannelResponseSchema = Type.Object(
  { VoiceChannelResponse: VoiceChannelResponseSchema },
  { ref: 'GetVoiceChannelResponse' },
)

export type GetVoiceChannelResponse = Static<typeof GetVoiceChannelResponseSchema>

export const VoiceTemplateResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the message template.' }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The text of the script that's used in messages that are based on the message template, in plain text format.",
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was created.',
      }),
    ]),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The JSON object that specifies the default values that are used for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The code for the language that\'s used when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was last modified.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that identifies the tags that are associated with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the message template.' }),
      ]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the message template.' }),
    ]),
    TemplateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({
        description:
          'The type of channel that the message template is designed for. For a voice template, this value is VOICE.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier, as an integer, for the active version of the message template, or the version of the template that you specified by using the version parameter in your request.',
        }),
      ]),
    ),
    VoiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the voice that\'s used when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceTemplateResponse',
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  },
)

export type VoiceTemplateResponse = Static<typeof VoiceTemplateResponseSchema>

export const GetVoiceTemplateResponseSchema = Type.Object(
  { VoiceTemplateResponse: VoiceTemplateResponseSchema },
  { ref: 'GetVoiceTemplateResponse' },
)

export type GetVoiceTemplateResponse = Static<typeof GetVoiceTemplateResponseSchema>

export const ListOfJourneyResponseSchema = Type.Array(JourneyResponseSchema, {
  ref: 'ListOfJourneyResponse',
})

export type ListOfJourneyResponse = Static<typeof ListOfJourneyResponseSchema>

export const JourneysResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfJourneyResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each journey that's associated with the application.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'JourneysResponse',
    description:
      'Provides information about the status, configuration, and other settings for all the journeys that are associated with an application.',
  },
)

export type JourneysResponse = Static<typeof JourneysResponseSchema>

export const ListJourneysResponseSchema = Type.Object(
  { JourneysResponse: JourneysResponseSchema },
  { ref: 'ListJourneysResponse' },
)

export type ListJourneysResponse = Static<typeof ListJourneysResponseSchema>

export const TagsModelSchema = Type.Object(
  {
    tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
      }),
    ]),
  },
  {
    ref: 'TagsModel',
    description:
      'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
  },
)

export type TagsModel = Static<typeof TagsModelSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  { TagsModel: TagsModelSchema },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TemplateVersionResponseSchema = Type.Object(
  {
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date, in ISO 8601 format, when the version of the message template was created.',
      }),
    ]),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON object that specifies the default values that are used for message variables in the version of the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date, in ISO 8601 format, when the version of the message template was last modified.',
      }),
    ]),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the version of the message template.' }),
      ]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the message template.' }),
    ]),
    TemplateType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the version of the message template. This value is an integer that Amazon Pinpoint automatically increments and assigns to each new version of a template.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateVersionResponse',
    description: 'Provides information about a specific version of a message template.',
  },
)

export type TemplateVersionResponse = Static<typeof TemplateVersionResponseSchema>

export const ListOfTemplateVersionResponseSchema = Type.Array(TemplateVersionResponseSchema, {
  ref: 'ListOfTemplateVersionResponse',
})

export type ListOfTemplateVersionResponse = Static<typeof ListOfTemplateVersionResponseSchema>

export const TemplateVersionsResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfTemplateVersionResponseSchema,
      Type.Any({
        description: 'An array of responses, one for each version of the message template.',
      }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message that's returned from the API for the request to retrieve information about all the versions of the message template.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
    RequestID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the request to retrieve information about all the versions of the message template.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateVersionsResponse',
    description: 'Provides information about all the versions of a specific message template.',
  },
)

export type TemplateVersionsResponse = Static<typeof TemplateVersionsResponseSchema>

export const ListTemplateVersionsResponseSchema = Type.Object(
  { TemplateVersionsResponse: TemplateVersionsResponseSchema },
  { ref: 'ListTemplateVersionsResponse' },
)

export type ListTemplateVersionsResponse = Static<typeof ListTemplateVersionsResponseSchema>

export const TemplateResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the message template. This value isn't included in a TemplateResponse object. To retrieve the ARN of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the ARN for.",
        }),
      ]),
    ),
    CreationDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was created.',
      }),
    ]),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The JSON object that specifies the default values that are used for message variables in the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
        }),
      ]),
    ),
    LastModifiedDate: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The date, in ISO 8601 format, when the message template was last modified.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            "A map of key-value pairs that identifies the tags that are associated with the message template. This object isn't included in a TemplateResponse object. To retrieve this object for a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the object for.",
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The custom description of the message template. This value isn't included in a TemplateResponse object. To retrieve the description of a template, use the GetEmailTemplate, GetPushTemplate, GetSmsTemplate, or GetVoiceTemplate operation, depending on the type of template that you want to retrieve the description for.",
        }),
      ]),
    ),
    TemplateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the message template.' }),
    ]),
    TemplateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({
        description:
          'The type of channel that the message template is designed for. Possible values are: EMAIL, PUSH, SMS, and VOICE.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier, as an integer, for the active version of the message template.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateResponse',
    description:
      "Provides information about a message template that's associated with your Amazon Pinpoint account.",
  },
)

export type TemplateResponse = Static<typeof TemplateResponseSchema>

export const ListOfTemplateResponseSchema = Type.Array(TemplateResponseSchema, {
  ref: 'ListOfTemplateResponse',
})

export type ListOfTemplateResponse = Static<typeof ListOfTemplateResponseSchema>

export const TemplatesResponseSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfTemplateResponseSchema,
      Type.Any({
        description:
          "An array of responses, one for each message template that's associated with your Amazon Pinpoint account and meets any filter criteria that you specified in the request.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplatesResponse',
    description:
      'Provides information about all the message templates that are associated with your Amazon Pinpoint account.',
  },
)

export type TemplatesResponse = Static<typeof TemplatesResponseSchema>

export const ListTemplatesResponseSchema = Type.Object(
  { TemplatesResponse: TemplatesResponseSchema },
  { ref: 'ListTemplatesResponse' },
)

export type ListTemplatesResponse = Static<typeof ListTemplatesResponseSchema>

export const NumberValidateResponseSchema = Type.Object(
  {
    Carrier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The carrier or service provider that the phone number is currently registered with. In some countries and regions, this value may be the carrier or service provider that the phone number was originally registered with.',
        }),
      ]),
    ),
    City: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the city where the phone number was originally registered.',
        }),
      ]),
    ),
    CleansedPhoneNumberE164: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cleansed phone number, in E.164 format, for the location where the phone number was originally registered.',
        }),
      ]),
    ),
    CleansedPhoneNumberNational: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cleansed phone number, in the format for the location where the phone number was originally registered.',
        }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the country or region where the phone number was originally registered.',
        }),
      ]),
    ),
    CountryCodeIso2: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
        }),
      ]),
    ),
    CountryCodeNumeric: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The numeric code for the country or region where the phone number was originally registered.',
        }),
      ]),
    ),
    County: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the county where the phone number was originally registered.',
        }),
      ]),
    ),
    OriginalCountryCodeIso2: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The two-character code, in ISO 3166-1 alpha-2 format, that was sent in the request body.',
        }),
      ]),
    ),
    OriginalPhoneNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The phone number that was sent in the request body.' }),
      ]),
    ),
    PhoneType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The description of the phone type. Valid values are: MOBILE, LANDLINE, VOIP,\n                  INVALID, PREPAID, and OTHER.',
        }),
      ]),
    ),
    PhoneTypeCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The phone type, represented by an integer. Valid values are: 0 (mobile), 1 (landline), 2 (VoIP), 3 (invalid), 4 (other), and 5 (prepaid).',
        }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time zone for the location where the phone number was originally registered.',
        }),
      ]),
    ),
    ZipCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The postal or ZIP code for the location where the phone number was originally registered.',
        }),
      ]),
    ),
  },
  { ref: 'NumberValidateResponse', description: 'Provides information about a phone number.' },
)

export type NumberValidateResponse = Static<typeof NumberValidateResponseSchema>

export const PhoneNumberValidateResponseSchema = Type.Object(
  { NumberValidateResponse: NumberValidateResponseSchema },
  { ref: 'PhoneNumberValidateResponse' },
)

export type PhoneNumberValidateResponse = Static<typeof PhoneNumberValidateResponseSchema>

export const PutEventStreamResponseSchema = Type.Object(
  { EventStream: EventStreamSchema },
  { ref: 'PutEventStreamResponse' },
)

export type PutEventStreamResponse = Static<typeof PutEventStreamResponseSchema>

export const EndpointItemResponseSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The custom message that's returned in the response as a result of processing the endpoint data.",
        }),
      ]),
    ),
    StatusCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The status code that's returned in the response as a result of processing the endpoint data.",
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointItemResponse',
    description:
      'Provides the status code and message that result from processing data for an endpoint.',
  },
)

export type EndpointItemResponse = Static<typeof EndpointItemResponseSchema>

export const EventItemResponseSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A custom message that's returned in the response as a result of processing the event.",
        }),
      ]),
    ),
    StatusCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The status code that's returned in the response as a result of processing the event. Possible values are: 202, for events that were accepted; and, 400, for events that weren't valid.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventItemResponse',
    description: 'Provides the status code and message that result from processing an event.',
  },
)

export type EventItemResponse = Static<typeof EventItemResponseSchema>

export const MapOfEventItemResponseSchema = Type.Record(Type.String(), EventItemResponseSchema, {
  ref: 'MapOfEventItemResponse',
})

export type MapOfEventItemResponse = Static<typeof MapOfEventItemResponseSchema>

export const ItemResponseSchema = Type.Object(
  {
    EndpointItemResponse: Type.Optional(
      Type.Intersect([
        EndpointItemResponseSchema,
        Type.Any({
          description: 'The response that was received after the endpoint data was accepted.',
        }),
      ]),
    ),
    EventsItemResponse: Type.Optional(
      Type.Intersect([
        MapOfEventItemResponseSchema,
        Type.Any({
          description:
            'A multipart response object that contains a key and a value for each event in the request. In each object, the event ID is the key and an EventItemResponse object is the value.',
        }),
      ]),
    ),
  },
  {
    ref: 'ItemResponse',
    description:
      "Provides information about the results of a request to create or update an endpoint that's associated with an event.",
  },
)

export type ItemResponse = Static<typeof ItemResponseSchema>

export const MapOfItemResponseSchema = Type.Record(Type.String(), ItemResponseSchema, {
  ref: 'MapOfItemResponse',
})

export type MapOfItemResponse = Static<typeof MapOfItemResponseSchema>

export const EventsResponseSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        MapOfItemResponseSchema,
        Type.Any({
          description:
            "A map that contains a multipart response for each endpoint. For each item in this object, the endpoint ID is the key and the item response is the value. If no item response exists, the value can also be one of the following: 202, the request was processed successfully; or 400, the payload wasn't valid or required fields were missing.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventsResponse',
    description:
      "Provides information about endpoints and the events that they're associated with.",
  },
)

export type EventsResponse = Static<typeof EventsResponseSchema>

export const PutEventsResponseSchema = Type.Object(
  { EventsResponse: EventsResponseSchema },
  { ref: 'PutEventsResponse' },
)

export type PutEventsResponse = Static<typeof PutEventsResponseSchema>

export const PublicEndpointSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the recipient, such as a device token, email address, or mobile phone number.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'One or more custom attributes that describe the endpoint by associating a name with an array of values. You can use these attributes as filter criteria when you create segments.',
        }),
      ]),
    ),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            "The channel that's used when sending messages or push notifications to the endpoint.",
        }),
      ]),
    ),
    Demographic: Type.Optional(
      Type.Intersect([
        EndpointDemographicSchema,
        Type.Any({
          description:
            'The demographic information for the endpoint, such as the time zone and platform.',
        }),
      ]),
    ),
    EffectiveDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the endpoint was last updated.',
        }),
      ]),
    ),
    EndpointStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        EndpointLocationSchema,
        Type.Any({ description: 'The geographic information for the endpoint.' }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfDoubleSchema,
        Type.Any({
          description:
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
        }),
      ]),
    ),
    OptOut: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "A unique identifier that's generated each time the endpoint is updated.",
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        EndpointUserSchema,
        Type.Any({
          description:
            "One or more custom user attributes that your app reports to Amazon Pinpoint for the user who's associated with the endpoint.",
        }),
      ]),
    ),
  },
  {
    ref: 'PublicEndpoint',
    description:
      "Specifies the properties and attributes of an endpoint that's associated with an event.",
  },
)

export type PublicEndpoint = Static<typeof PublicEndpointSchema>

export const SessionSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The duration of the session, in milliseconds.' }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the session.' }),
    ]),
    StartTimestamp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time when the session began.' }),
    ]),
    StopTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time when the session ended.' }),
      ]),
    ),
  },
  { ref: 'Session', description: 'Provides information about a session.' },
)

export type Session = Static<typeof SessionSchema>

export const EventSchema = Type.Object(
  {
    AppPackageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The package name of the app that's recording the event." }),
      ]),
    ),
    AppTitle: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The title of the app that's recording the event." }),
      ]),
    ),
    AppVersionCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The version number of the app that's recording the event." }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: 'One or more custom attributes that are associated with the event.',
        }),
      ]),
    ),
    ClientSdkVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The version of the SDK that's running on the client device." }),
      ]),
    ),
    EventType: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the event.' })]),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfDoubleSchema,
        Type.Any({ description: 'One or more custom metrics that are associated with the event.' }),
      ]),
    ),
    SdkName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name of the SDK that's being used to record the event." }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionSchema,
        Type.Any({ description: 'Information about the session in which the event occurred.' }),
      ]),
    ),
    Timestamp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time, in ISO 8601 format, when the event occurred.' }),
    ]),
  },
  {
    ref: 'Event',
    description: 'Specifies information about an event that reports data to Amazon Pinpoint.',
  },
)

export type Event = Static<typeof EventSchema>

export const MapOfEventSchema = Type.Record(Type.String(), EventSchema, { ref: 'MapOfEvent' })

export type MapOfEvent = Static<typeof MapOfEventSchema>

export const EventsBatchSchema = Type.Object(
  {
    Endpoint: Type.Intersect([
      PublicEndpointSchema,
      Type.Any({
        description: 'A set of properties and attributes that are associated with the endpoint.',
      }),
    ]),
    Events: Type.Intersect([
      MapOfEventSchema,
      Type.Any({ description: 'A set of properties that are associated with the event.' }),
    ]),
  },
  { ref: 'EventsBatch', description: 'Specifies a batch of endpoints and events to process.' },
)

export type EventsBatch = Static<typeof EventsBatchSchema>

export const MapOfEventsBatchSchema = Type.Record(Type.String(), EventsBatchSchema, {
  ref: 'MapOfEventsBatch',
})

export type MapOfEventsBatch = Static<typeof MapOfEventsBatchSchema>

export const AttributesResourceSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the application.' }),
    ]),
    AttributeType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The type of attribute or attributes that were removed from the endpoints. Valid values are:</p> <ul><li><p>endpoint-custom-attributes - Custom attributes that describe endpoints.</p></li> <li><p>endpoint-metric-attributes - Custom metrics that your app reports to Amazon Pinpoint for endpoints.</p></li> <li><p>endpoint-user-attributes - Custom attributes that describe users.</p></li></ul>',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array that specifies the names of the attributes that were removed from the endpoints.',
        }),
      ]),
    ),
  },
  {
    ref: 'AttributesResource',
    description:
      'Provides information about the type and the names of attributes that were removed from all the endpoints that are associated with an application.',
  },
)

export type AttributesResource = Static<typeof AttributesResourceSchema>

export const RemoveAttributesResponseSchema = Type.Object(
  { AttributesResource: AttributesResourceSchema },
  { ref: 'RemoveAttributesResponse' },
)

export type RemoveAttributesResponse = Static<typeof RemoveAttributesResponseSchema>

export const DeliveryStatusSchema = Type.Union(
  [
    Type.Literal('SUCCESSFUL'),
    Type.Literal('THROTTLED'),
    Type.Literal('TEMPORARY_FAILURE'),
    Type.Literal('PERMANENT_FAILURE'),
    Type.Literal('UNKNOWN_FAILURE'),
    Type.Literal('OPT_OUT'),
    Type.Literal('DUPLICATE'),
  ],
  { ref: 'DeliveryStatus' },
)

export type DeliveryStatus = Static<typeof DeliveryStatusSchema>

export const EndpointMessageResultSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint address that the message was delivered to.' }),
      ]),
    ),
    DeliveryStatus: Type.Intersect([
      DeliveryStatusSchema,
      Type.Any({
        description:
          "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>OPT_OUT - The user who's associated with the endpoint has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint. Amazon Pinpoint won't attempt to send the message again.</p></li>    <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
      }),
    ]),
    MessageId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the message that was sent.' }),
      ]),
    ),
    StatusCode: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The downstream service status code for delivering the message.' }),
    ]),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for delivering the message.' }),
      ]),
    ),
    UpdatedToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointMessageResult',
    description:
      'Provides information about the delivery status and results of sending a message directly to an endpoint.',
  },
)

export type EndpointMessageResult = Static<typeof EndpointMessageResultSchema>

export const MapOfEndpointMessageResultSchema = Type.Record(
  Type.String(),
  EndpointMessageResultSchema,
  { ref: 'MapOfEndpointMessageResult' },
)

export type MapOfEndpointMessageResult = Static<typeof MapOfEndpointMessageResultSchema>

export const MessageResultSchema = Type.Object(
  {
    DeliveryStatus: Type.Intersect([
      DeliveryStatusSchema,
      Type.Any({
        description:
          "<p>The delivery status of the message. Possible values are:</p> <ul> <li><p>DUPLICATE - The endpoint address is a duplicate of another endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>OPT_OUT - The user who's associated with the endpoint address has opted out of receiving messages from you. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>PERMANENT_FAILURE - An error occurred when delivering the message to the endpoint address. Amazon Pinpoint won't attempt to send the message again.</p></li>   <li><p>SUCCESSFUL - The message was successfully delivered to the endpoint address.</p></li> <li><p>TEMPORARY_FAILURE - A temporary error occurred. Amazon Pinpoint won't attempt to send the message again.</p></li> <li><p>THROTTLED - Amazon Pinpoint throttled the operation to send the message to the endpoint address.</p></li> <li><p>TIMEOUT - The message couldn't be sent within the timeout period.</p></li> <li><p>UNKNOWN_FAILURE - An unknown error occurred.</p></li></ul>",
      }),
    ]),
    MessageId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the message that was sent.' }),
      ]),
    ),
    StatusCode: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The downstream service status code for delivering the message.' }),
    ]),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for delivering the message.' }),
      ]),
    ),
    UpdatedToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "For push notifications that are sent through the GCM channel, specifies whether the endpoint's device registration token was updated as part of delivering the message.",
        }),
      ]),
    ),
  },
  {
    ref: 'MessageResult',
    description:
      'Provides information about the results of sending a message directly to an endpoint address.',
  },
)

export type MessageResult = Static<typeof MessageResultSchema>

export const MapOfMessageResultSchema = Type.Record(Type.String(), MessageResultSchema, {
  ref: 'MapOfMessageResult',
})

export type MapOfMessageResult = Static<typeof MapOfMessageResultSchema>

export const MessageResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that was used to send the message.',
      }),
    ]),
    EndpointResult: Type.Optional(
      Type.Intersect([
        MapOfEndpointMessageResultSchema,
        Type.Any({
          description:
            'A map that contains a multipart response for each address that the message was sent to. In the map, the endpoint ID is the key and the result is the value.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the original request that the message was delivered for.',
        }),
      ]),
    ),
    Result: Type.Optional(
      Type.Intersect([
        MapOfMessageResultSchema,
        Type.Any({
          description:
            'A map that contains a multipart response for each address (email address, phone number, or push notification token) that the message was sent to. In the map, the address is the key and the result is the value.',
        }),
      ]),
    ),
  },
  {
    ref: 'MessageResponse',
    description:
      'Provides information about the results of a request to send a message to an endpoint address.',
  },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const SendMessagesResponseSchema = Type.Object(
  { MessageResponse: MessageResponseSchema },
  { ref: 'SendMessagesResponse' },
)

export type SendMessagesResponse = Static<typeof SendMessagesResponseSchema>

export const AddressConfigurationSchema = Type.Object(
  {
    BodyOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message body to use instead of the default message body. This value overrides the default message body.',
        }),
      ]),
    ),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({ description: 'The channel to use when sending the message.' }),
      ]),
    ),
    Context: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            '<p>An object that maps custom attributes to attributes for the address and is attached to the message. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'A map of the message variables to merge with the variables specified by properties of the DefaultMessage object. The variables specified in this map take precedence over all other variables.',
        }),
      ]),
    ),
    TitleOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message title to use instead of the default message title. This value overrides the default message title.',
        }),
      ]),
    ),
  },
  {
    ref: 'AddressConfiguration',
    description:
      "Specifies address-based configuration settings for a message that's sent directly to an endpoint.",
  },
)

export type AddressConfiguration = Static<typeof AddressConfigurationSchema>

export const MapOfAddressConfigurationSchema = Type.Record(
  Type.String(),
  AddressConfigurationSchema,
  { ref: 'MapOfAddressConfiguration' },
)

export type MapOfAddressConfiguration = Static<typeof MapOfAddressConfigurationSchema>

export const EndpointSendConfigurationSchema = Type.Object(
  {
    BodyOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The body of the message. If specified, this value overrides the default message body.',
        }),
      ]),
    ),
    Context: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            '<p>A map of custom attributes to attach to the message for the address. Attribute names are case sensitive.</p> <p>For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.</p>',
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the message. If specified, this value overrides all other values for the message.',
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'A map of the message variables to merge with the variables specified for the default message (DefaultMessage.Substitutions). The variables specified in this map take precedence over all other variables.',
        }),
      ]),
    ),
    TitleOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The title or subject line of the message. If specified, this value overrides the default message title or subject line.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointSendConfiguration',
    description:
      "Specifies the content, including message variables and attributes, to use in a message that's sent directly to an endpoint.",
  },
)

export type EndpointSendConfiguration = Static<typeof EndpointSendConfigurationSchema>

export const MapOfEndpointSendConfigurationSchema = Type.Record(
  Type.String(),
  EndpointSendConfigurationSchema,
  { ref: 'MapOfEndpointSendConfiguration' },
)

export type MapOfEndpointSendConfiguration = Static<typeof MapOfEndpointSendConfigurationSchema>

export const ADMMessageSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The body of the notification message.' }),
      ]),
    ),
    ConsolidationKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An arbitrary string that indicates that multiple messages are logically the same and that Amazon Device Messaging (ADM) can drop previously enqueued messages in favor of this message.',
        }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
        }),
      ]),
    ),
    ExpiresAfter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The amount of time, in seconds, that ADM should store the message if the recipient's device is offline. Amazon Pinpoint specifies this value in the expiresAfter parameter when it sends the notification message to ADM.",
        }),
      ]),
    ),
    IconReference: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The icon image name of the asset saved in your app.' }),
      ]),
    ),
    ImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the large icon image to display in the content view of the push notification.',
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of an image to display in the push notification.' }),
      ]),
    ),
    MD5: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The base64-encoded, MD5 checksum of the value specified by the Data property. ADM uses the MD5 value to verify the integrity of the data.',
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
        }),
      ]),
    ),
    SilentPush: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
        }),
      ]),
    ),
    SmallImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the small icon image to display in the status bar and the content view of the push notification.',
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to display above the notification message on the recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'ADMMessage',
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the ADM (Amazon Device Messaging) channel.",
  },
)

export type ADMMessage = Static<typeof ADMMessageSchema>

export const APNSMessageSchema = Type.Object(
  {
    APNSPushType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of push notification to send. Valid values are:</p> <ul><li><p>alert - For a standard notification that's displayed on recipients' devices and prompts a recipient to interact with the notification.</p></li> <li><p>background - For a silent notification that delivers content in the background and isn't displayed on recipients' devices.</p></li> <li><p>complication - For a notification that contains update information for an app’s complication timeline.</p></li> <li><p>fileprovider - For a notification that signals changes to a File Provider extension.</p></li> <li><p>mdm - For a notification that tells managed devices to contact the MDM server.</p></li> <li><p>voip - For a notification that provides information about an incoming VoIP call.</p></li></ul> <p>Amazon Pinpoint specifies this value in the apns-push-type request header when it sends the notification message to APNs. If you don't specify a value for this property, Amazon Pinpoint sets the value to alert or background automatically, based on the value that you specify for the SilentPush or RawContent property of the message.</p> <p>For more information about the apns-push-type request header, see <a href=\"https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/sending_notification_requests_to_apns\">Sending Notification Requests to APNs</a> on the Apple Developer website.</p>",
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Badge: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The key that indicates whether and how to modify the badge of your app's icon when the recipient receives the push notification. If this key isn't included in the dictionary, the badge doesn't change. To remove the badge, set this value to 0.",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The body of the notification message.' }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key that indicates the notification type for the push notification. This key is a value that's defined by the identifier property of one of your app's registered categories.",
        }),
      ]),
    ),
    CollapseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>An arbitrary identifier that, if assigned to multiple messages, APNs uses to coalesce the messages into a single push notification instead of delivering each message individually. This value can't exceed 64 bytes.</p> <p>Amazon Pinpoint specifies this value in the apns-collapse-id request header when it sends the notification message to APNs.</p>",
        }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The JSON payload to use for a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
        }),
      ]),
    ),
    MediaUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The URL of an image or video to display in the push notification.',
        }),
      ]),
    ),
    PreferredAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The authentication method that you want Amazon Pinpoint to use when authenticating with APNs, CERTIFICATE or TOKEN.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>para>5 - Low priority, the notification might be delayed, delivered as part of a group, or throttled.</p>/listitem> <li><p>10 - High priority, the notification is sent immediately. This is the default value. A high priority notification should trigger an alert, play a sound, or badge your app's icon on the recipient's device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the apns-priority request header when it sends the notification message to APNs.</p> <p>The equivalent values for Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), are normal, for 5, and high, for 10. If you specify an FCM value for this property, Amazon Pinpoint accepts and converts the value to the corresponding APNs value.</p>",
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. The value of the content-available key has to be an integer, and can only be 0 or 1. If you\'re sending a standard notification, set the value of content-available to 0. If you\'re sending a silent (background) notification, set the value of content-available to 1. Additionally, silent notification payloads can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p></note>',
        }),
      ]),
    ),
    SilentPush: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether the notification is a silent push notification. A silent (or background) push notification isn\'t displayed on recipients\' devices. You can use silent push notifications to make small updates to your app, or to display messages in an in-app message center.</p> <p>Amazon Pinpoint uses this property to determine the correct value for the apns-push-type request header when it sends the notification message to APNs. If you specify a value of true for this property, Amazon Pinpoint sets the value for the apns-push-type header field to background.</p> <note><p>If you specify the raw content of an APNs push notification, the message payload has to include the content-available key. For silent (background) notifications, set the value of content-available to 1. Additionally, the message payload for a silent notification can\'t include the alert, badge, or sound keys. For more information, see <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification">Generating a Remote Notification</a> and <a href="https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/pushing_background_updates_to_your_app">Pushing Background Updates to Your App</a> on the Apple Developer website.</p> <p>Apple has indicated that they will throttle "excessive" background notifications based on current traffic volumes. To prevent your notifications being throttled, Apple recommends that you send no more than 3 silent push notifications to each recipient per hour.</p></note>',
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key for the sound to play when the recipient receives the push notification. The value for this key is the name of a sound file in your app's main bundle or the Library/Sounds folder in your app's data container. If the sound file can't be found or you specify default for the value, the system plays the default alert sound.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the notification message. You can override these default variables with individual address variables.',
        }),
      ]),
    ),
    ThreadId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The key that represents your app-specific identifier for grouping notifications. If you provide a Notification Content app extension, you can use this value to group your notifications together.',
        }),
      ]),
    ),
    TimeToLive: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The amount of time, in seconds, that APNs should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If this value is 0, APNs treats the notification as if it expires immediately and the service doesn't store or try to deliver the notification again.</p> <p>Amazon Pinpoint specifies this value in the apns-expiration request header when it sends the notification message to APNs.</p>",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to display above the notification message on the recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'APNSMessage',
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the APNs (Apple Push Notification service) channel.",
  },
)

export type APNSMessage = Static<typeof APNSMessageSchema>

export const BaiduMessageSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The body of the notification message.' }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
        }),
      ]),
    ),
    IconReference: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The icon image name of the asset saved in your app.' }),
      ]),
    ),
    ImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the large icon image to display in the content view of the push notification.',
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of an image to display in the push notification.' }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
        }),
      ]),
    ),
    SilentPush: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
        }),
      ]),
    ),
    SmallImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the small icon image to display in the status bar and the content view of the push notification.',
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
    TimeToLive: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The amount of time, in seconds, that the Baidu Cloud Push service should store the message if the recipient's device is offline. The default value and maximum supported time is 604,800 seconds (7 days).",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to display above the notification message on the recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'BaiduMessage',
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the Baidu (Baidu Cloud Push) channel.",
  },
)

export type BaiduMessage = Static<typeof BaiduMessageSchema>

export const DefaultMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The default body of the message.' })]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the message. You can override these default variables with individual address variables.',
        }),
      ]),
    ),
  },
  { ref: 'DefaultMessage', description: 'Specifies the default message for all channels.' },
)

export type DefaultMessage = Static<typeof DefaultMessageSchema>

export const DefaultPushNotificationMessageSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The default action to occur if a recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This setting uses the deep-linking features of the iOS and Android platforms.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The default body of the notification message.' }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The JSON data payload to use for the default push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
        }),
      ]),
    ),
    SilentPush: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the default notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or delivering messages to an in-app notification center.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The default title to display above the notification message on a recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The default URL to open in a recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultPushNotificationMessage',
    description:
      "Specifies the default settings and content for a push notification that's sent directly to an endpoint.",
  },
)

export type DefaultPushNotificationMessage = Static<typeof DefaultPushNotificationMessageSchema>

export const BlobSchema = Type.String({ ref: '__blob' })

export type Blob = Static<typeof BlobSchema>

export const RawEmailSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            'The email message, represented as a raw MIME message. The entire message must be base64 encoded.',
        }),
      ]),
    ),
  },
  {
    ref: 'RawEmail',
    description: 'Specifies the contents of an email message, represented as a raw MIME message.',
  },
)

export type RawEmail = Static<typeof RawEmailSchema>

export const SimpleEmailPartSchema = Type.Object(
  {
    Charset: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The applicable character set for the message content.' }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The textual data of the message content.' }),
      ]),
    ),
  },
  {
    ref: 'SimpleEmailPart',
    description:
      'Specifies the subject or body of an email message, represented as textual email data and the applicable character set.',
  },
)

export type SimpleEmailPart = Static<typeof SimpleEmailPartSchema>

export const SimpleEmailSchema = Type.Object(
  {
    HtmlPart: Type.Optional(
      Type.Intersect([
        SimpleEmailPartSchema,
        Type.Any({
          description:
            'The body of the email message, in HTML format. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        SimpleEmailPartSchema,
        Type.Any({ description: 'The subject line, or title, of the email.' }),
      ]),
    ),
    TextPart: Type.Optional(
      Type.Intersect([
        SimpleEmailPartSchema,
        Type.Any({
          description:
            "The body of the email message, in plain text format. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
        }),
      ]),
    ),
  },
  {
    ref: 'SimpleEmail',
    description:
      'Specifies the contents of an email message, composed of a subject, a text part, and an HTML part.',
  },
)

export type SimpleEmail = Static<typeof SimpleEmailSchema>

export const EmailMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The body of the email message.' })]),
    ),
    FeedbackForwardingAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The email address to forward bounces and complaints to, if feedback forwarding is enabled.',
        }),
      ]),
    ),
    FromAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The verified email address to send the email message from. The default value is the FromAddress specified for the email channel.',
        }),
      ]),
    ),
    RawEmail: Type.Optional(
      Type.Intersect([
        RawEmailSchema,
        Type.Any({ description: 'The email message, represented as a raw MIME message.' }),
      ]),
    ),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The reply-to email address(es) for the email message. If a recipient replies to the email, each reply-to address receives the reply.',
        }),
      ]),
    ),
    SimpleEmail: Type.Optional(
      Type.Intersect([
        SimpleEmailSchema,
        Type.Any({
          description: 'The email message, composed of a subject, a text part, and an HTML part.',
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the email message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
  },
  {
    ref: 'EmailMessage',
    description:
      "Specifies the default settings and content for a one-time email message that's sent directly to an endpoint.",
  },
)

export type EmailMessage = Static<typeof EmailMessageSchema>

export const GCMMessageSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action to occur if the recipient taps the push notification. Valid values are:</p> <ul><li><p>OPEN_APP - Your app opens or it becomes the foreground app if it was sent to the background. This is the default action.</p></li> <li><p>DEEP_LINK - Your app opens and displays a designated user interface in the app. This action uses the deep-linking features of the Android platform.</p></li> <li><p>URL - The default mobile browser on the recipient's device opens and loads the web page at a URL that you specify.</p></li></ul>",
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The body of the notification message.' }),
      ]),
    ),
    CollapseKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>An arbitrary string that identifies a group of messages that can be collapsed to ensure that only the last message is sent when delivery can resume. This helps avoid sending too many instances of the same messages when the recipient's device comes online again or becomes active.</p> <p>Amazon Pinpoint specifies this value in the Firebase Cloud Messaging (FCM) collapse_key parameter when it sends the notification message to FCM.</p>",
        }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The JSON data payload to use for the push notification, if the notification is a silent push notification. This payload is added to the data.pinpoint.jsonBody object of the notification.',
        }),
      ]),
    ),
    IconReference: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The icon image name of the asset saved in your app.' }),
      ]),
    ),
    ImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the large icon image to display in the content view of the push notification.',
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of an image to display in the push notification.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>para>normal - The notification might be delayed. Delivery is optimized for battery usage on the recipient's device. Use this value unless immediate delivery is required.</p>/listitem> <li><p>high - The notification is sent immediately and might wake a sleeping device.</p></li>/para> <p>Amazon Pinpoint specifies this value in the FCM priority parameter when it sends the notification message to FCM.</p> <p>The equivalent values for Apple Push Notification service (APNs) are 5, for normal, and 10, for high. If you specify an APNs value for this property, Amazon Pinpoint accepts and converts the value to the corresponding FCM value.</p>",
        }),
      ]),
    ),
    RawContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The raw, JSON-formatted string to use as the payload for the notification message. If specified, this value overrides all other content for the message.',
        }),
      ]),
    ),
    RestrictedPackageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The package name of the application where registration tokens must match in order for the recipient to receive the message.',
        }),
      ]),
    ),
    SilentPush: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the notification is a silent push notification, which is a push notification that doesn't display on a recipient's device. Silent push notifications can be used for cases such as updating an app's configuration or supporting phone home functionality.",
        }),
      ]),
    ),
    SmallImageIconUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the small icon image to display in the status bar and the content view of the push notification.',
        }),
      ]),
    ),
    Sound: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The sound to play when the recipient receives the push notification. You can use the default stream or specify the file name of a sound resource that's bundled in your app. On an Android platform, the sound file must reside in /res/raw/.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the notification message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
    TimeToLive: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The amount of time, in seconds, that FCM should store and attempt to deliver the push notification, if the service is unable to deliver the notification the first time. If you don't specify this value, FCM defaults to the maximum value, which is 2,419,200 seconds (28 days).</p> <p>Amazon Pinpoint specifies this value in the FCM time_to_live parameter when it sends the notification message to FCM.</p>",
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The title to display above the notification message on the recipient's device.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL to open in the recipient's default mobile browser, if a recipient taps the push notification and the value of the Action property is URL.",
        }),
      ]),
    ),
  },
  {
    ref: 'GCMMessage',
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the GCM channel. The GCM channel enables Amazon Pinpoint to send messages to the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.",
  },
)

export type GCMMessage = Static<typeof GCMMessageSchema>

export const SMSMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The body of the SMS message.' })]),
    ),
    Keyword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The SMS program name that you provided to AWS Support when you requested your dedicated number.',
        }),
      ]),
    ),
    MediaUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This field is reserved for future use.' }),
      ]),
    ),
    MessageType: Type.Optional(
      Type.Intersect([
        MessageTypeSchema,
        Type.Any({
          description:
            "The SMS message type. Valid values are TRANSACTIONAL (for messages that are critical or time-sensitive, such as a one-time passwords) and PROMOTIONAL (for messsages that aren't critical or time-sensitive, such as marketing messages).",
        }),
      ]),
    ),
    OriginationNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The number to send the SMS message from. This value should be one of the dedicated long or short codes that's assigned to your AWS account. If you don't specify a long or short code, Amazon Pinpoint assigns a random long code to the SMS message and sends the message from that code.",
        }),
      ]),
    ),
    SenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The sender ID to display as the sender of the message on a recipient's device. Support for sender IDs varies by country or region.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The message variables to use in the SMS message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
    EntityId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The entity ID or Principal Entity (PE) id received from the regulatory body for sending SMS in your country.',
        }),
      ]),
    ),
    TemplateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The template ID received from the regulatory body for sending SMS in your country.',
        }),
      ]),
    ),
  },
  {
    ref: 'SMSMessage',
    description:
      "Specifies the default settings for a one-time SMS message that's sent directly to an endpoint.",
  },
)

export type SMSMessage = Static<typeof SMSMessageSchema>

export const VoiceMessageSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The text of the script to use for the voice message.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The code for the language to use when synthesizing the text of the message script. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
        }),
      ]),
    ),
    OriginationNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The long code to send the voice message from. This value should be one of the dedicated long codes that's assigned to your AWS account. Although it isn't required, we recommend that you specify the long code in E.164 format, for example +12065550100, to ensure prompt and accurate delivery of the message.",
        }),
      ]),
    ),
    Substitutions: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            'The default message variables to use in the voice message. You can override the default variables with individual address variables.',
        }),
      ]),
    ),
    VoiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the voice to use when delivering the message. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceMessage',
    description:
      "Specifies the settings for a one-time voice message that's sent directly to an endpoint through the voice channel.",
  },
)

export type VoiceMessage = Static<typeof VoiceMessageSchema>

export const DirectMessageConfigurationSchema = Type.Object(
  {
    ADMMessage: Type.Optional(
      Type.Intersect([
        ADMMessageSchema,
        Type.Any({
          description:
            'The default push notification message for the ADM (Amazon Device Messaging) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
        }),
      ]),
    ),
    APNSMessage: Type.Optional(
      Type.Intersect([
        APNSMessageSchema,
        Type.Any({
          description:
            'The default push notification message for the APNs (Apple Push Notification service) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
        }),
      ]),
    ),
    BaiduMessage: Type.Optional(
      Type.Intersect([
        BaiduMessageSchema,
        Type.Any({
          description:
            'The default push notification message for the Baidu (Baidu Cloud Push) channel. This message overrides the default push notification message (DefaultPushNotificationMessage).',
        }),
      ]),
    ),
    DefaultMessage: Type.Optional(
      Type.Intersect([
        DefaultMessageSchema,
        Type.Any({ description: 'The default message for all channels.' }),
      ]),
    ),
    DefaultPushNotificationMessage: Type.Optional(
      Type.Intersect([
        DefaultPushNotificationMessageSchema,
        Type.Any({
          description: 'The default push notification message for all push notification channels.',
        }),
      ]),
    ),
    EmailMessage: Type.Optional(
      Type.Intersect([
        EmailMessageSchema,
        Type.Any({
          description:
            'The default message for the email channel. This message overrides the default message (DefaultMessage).',
        }),
      ]),
    ),
    GCMMessage: Type.Optional(
      Type.Intersect([
        GCMMessageSchema,
        Type.Any({
          description:
            'The default push notification message for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message overrides the default push notification message (DefaultPushNotificationMessage).',
        }),
      ]),
    ),
    SMSMessage: Type.Optional(
      Type.Intersect([
        SMSMessageSchema,
        Type.Any({
          description:
            'The default message for the SMS channel. This message overrides the default message (DefaultMessage).',
        }),
      ]),
    ),
    VoiceMessage: Type.Optional(
      Type.Intersect([
        VoiceMessageSchema,
        Type.Any({
          description:
            'The default message for the voice channel. This message overrides the default message (DefaultMessage).',
        }),
      ]),
    ),
  },
  {
    ref: 'DirectMessageConfiguration',
    description:
      'Specifies the settings and content for the default message and any default messages that you tailored for specific channels.',
  },
)

export type DirectMessageConfiguration = Static<typeof DirectMessageConfigurationSchema>

export const SendOTPMessageResponseSchema = Type.Object(
  { MessageResponse: MessageResponseSchema },
  { ref: 'SendOTPMessageResponse' },
)

export type SendOTPMessageResponse = Static<typeof SendOTPMessageResponseSchema>

export const MapOfMapOfEndpointMessageResultSchema = Type.Record(
  Type.String(),
  MapOfEndpointMessageResultSchema,
  { ref: 'MapOfMapOfEndpointMessageResult' },
)

export type MapOfMapOfEndpointMessageResult = Static<typeof MapOfMapOfEndpointMessageResultSchema>

export const SendUsersMessageResponseSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier for the application that was used to send the message.',
      }),
    ]),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier that was assigned to the message request.',
        }),
      ]),
    ),
    Result: Type.Optional(
      Type.Intersect([
        MapOfMapOfEndpointMessageResultSchema,
        Type.Any({
          description:
            'An object that indicates which endpoints the message was sent to, for each user. The object lists user IDs and, for each user ID, provides the endpoint IDs that the message was sent to. For each endpoint ID, it provides an EndpointMessageResult object.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendUsersMessageResponse',
    description: 'Provides information about which users and endpoints a message was sent to.',
  },
)

export type SendUsersMessageResponse = Static<typeof SendUsersMessageResponseSchema>

export const SendUsersMessagesResponseSchema = Type.Object(
  { SendUsersMessageResponse: SendUsersMessageResponseSchema },
  { ref: 'SendUsersMessagesResponse' },
)

export type SendUsersMessagesResponse = Static<typeof SendUsersMessagesResponseSchema>

export const UpdateAdmChannelResponseSchema = Type.Object(
  { ADMChannelResponse: ADMChannelResponseSchema },
  { ref: 'UpdateAdmChannelResponse' },
)

export type UpdateAdmChannelResponse = Static<typeof UpdateAdmChannelResponseSchema>

export const UpdateApnsChannelResponseSchema = Type.Object(
  { APNSChannelResponse: APNSChannelResponseSchema },
  { ref: 'UpdateApnsChannelResponse' },
)

export type UpdateApnsChannelResponse = Static<typeof UpdateApnsChannelResponseSchema>

export const UpdateApnsSandboxChannelResponseSchema = Type.Object(
  { APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema },
  { ref: 'UpdateApnsSandboxChannelResponse' },
)

export type UpdateApnsSandboxChannelResponse = Static<typeof UpdateApnsSandboxChannelResponseSchema>

export const UpdateApnsVoipChannelResponseSchema = Type.Object(
  { APNSVoipChannelResponse: APNSVoipChannelResponseSchema },
  { ref: 'UpdateApnsVoipChannelResponse' },
)

export type UpdateApnsVoipChannelResponse = Static<typeof UpdateApnsVoipChannelResponseSchema>

export const UpdateApnsVoipSandboxChannelResponseSchema = Type.Object(
  { APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema },
  { ref: 'UpdateApnsVoipSandboxChannelResponse' },
)

export type UpdateApnsVoipSandboxChannelResponse = Static<
  typeof UpdateApnsVoipSandboxChannelResponseSchema
>

export const UpdateApplicationSettingsResponseSchema = Type.Object(
  { ApplicationSettingsResource: ApplicationSettingsResourceSchema },
  { ref: 'UpdateApplicationSettingsResponse' },
)

export type UpdateApplicationSettingsResponse = Static<
  typeof UpdateApplicationSettingsResponseSchema
>

export const UpdateBaiduChannelResponseSchema = Type.Object(
  { BaiduChannelResponse: BaiduChannelResponseSchema },
  { ref: 'UpdateBaiduChannelResponse' },
)

export type UpdateBaiduChannelResponse = Static<typeof UpdateBaiduChannelResponseSchema>

export const UpdateCampaignResponseSchema = Type.Object(
  { CampaignResponse: CampaignResponseSchema },
  { ref: 'UpdateCampaignResponse' },
)

export type UpdateCampaignResponse = Static<typeof UpdateCampaignResponseSchema>

export const UpdateEmailChannelResponseSchema = Type.Object(
  { EmailChannelResponse: EmailChannelResponseSchema },
  { ref: 'UpdateEmailChannelResponse' },
)

export type UpdateEmailChannelResponse = Static<typeof UpdateEmailChannelResponseSchema>

export const UpdateEmailTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateEmailTemplateResponse' },
)

export type UpdateEmailTemplateResponse = Static<typeof UpdateEmailTemplateResponseSchema>

export const UpdateEndpointResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateEndpointResponse' },
)

export type UpdateEndpointResponse = Static<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointsBatchResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateEndpointsBatchResponse' },
)

export type UpdateEndpointsBatchResponse = Static<typeof UpdateEndpointsBatchResponseSchema>

export const EndpointBatchItemSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
        }),
      ]),
    ),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            'The channel to use when sending messages or push notifications to the endpoint.',
        }),
      ]),
    ),
    Demographic: Type.Optional(
      Type.Intersect([
        EndpointDemographicSchema,
        Type.Any({
          description:
            'The demographic information for the endpoint, such as the time zone and platform.',
        }),
      ]),
    ),
    EffectiveDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The date and time, in ISO 8601 format, when the endpoint was created or updated.',
        }),
      ]),
    ),
    EndpointStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the endpoint in the context of the batch.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        EndpointLocationSchema,
        Type.Any({ description: 'The geographic information for the endpoint.' }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfDoubleSchema,
        Type.Any({
          description:
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
        }),
      ]),
    ),
    OptOut: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the request to create or update the endpoint.',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        EndpointUserSchema,
        Type.Any({
          description:
            "One or more custom attributes that describe the user who's associated with the endpoint.",
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointBatchItem',
    description:
      'Specifies an endpoint to create or update and the settings and attributes to set or change for the endpoint.',
  },
)

export type EndpointBatchItem = Static<typeof EndpointBatchItemSchema>

export const ListOfEndpointBatchItemSchema = Type.Array(EndpointBatchItemSchema, {
  ref: 'ListOfEndpointBatchItem',
})

export type ListOfEndpointBatchItem = Static<typeof ListOfEndpointBatchItemSchema>

export const UpdateGcmChannelResponseSchema = Type.Object(
  { GCMChannelResponse: GCMChannelResponseSchema },
  { ref: 'UpdateGcmChannelResponse' },
)

export type UpdateGcmChannelResponse = Static<typeof UpdateGcmChannelResponseSchema>

export const UpdateInAppTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateInAppTemplateResponse' },
)

export type UpdateInAppTemplateResponse = Static<typeof UpdateInAppTemplateResponseSchema>

export const UpdateJourneyResponseSchema = Type.Object(
  { JourneyResponse: JourneyResponseSchema },
  { ref: 'UpdateJourneyResponse' },
)

export type UpdateJourneyResponse = Static<typeof UpdateJourneyResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const UpdateJourneyStateResponseSchema = Type.Object(
  { JourneyResponse: JourneyResponseSchema },
  { ref: 'UpdateJourneyStateResponse' },
)

export type UpdateJourneyStateResponse = Static<typeof UpdateJourneyStateResponseSchema>

export const UpdatePushTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdatePushTemplateResponse' },
)

export type UpdatePushTemplateResponse = Static<typeof UpdatePushTemplateResponseSchema>

export const UpdateRecommenderConfigurationResponseSchema = Type.Object(
  { RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema },
  { ref: 'UpdateRecommenderConfigurationResponse' },
)

export type UpdateRecommenderConfigurationResponse = Static<
  typeof UpdateRecommenderConfigurationResponseSchema
>

export const UpdateSegmentResponseSchema = Type.Object(
  { SegmentResponse: SegmentResponseSchema },
  { ref: 'UpdateSegmentResponse' },
)

export type UpdateSegmentResponse = Static<typeof UpdateSegmentResponseSchema>

export const UpdateSmsChannelResponseSchema = Type.Object(
  { SMSChannelResponse: SMSChannelResponseSchema },
  { ref: 'UpdateSmsChannelResponse' },
)

export type UpdateSmsChannelResponse = Static<typeof UpdateSmsChannelResponseSchema>

export const UpdateSmsTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateSmsTemplateResponse' },
)

export type UpdateSmsTemplateResponse = Static<typeof UpdateSmsTemplateResponseSchema>

export const UpdateTemplateActiveVersionResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateTemplateActiveVersionResponse' },
)

export type UpdateTemplateActiveVersionResponse = Static<
  typeof UpdateTemplateActiveVersionResponseSchema
>

export const UpdateVoiceChannelResponseSchema = Type.Object(
  { VoiceChannelResponse: VoiceChannelResponseSchema },
  { ref: 'UpdateVoiceChannelResponse' },
)

export type UpdateVoiceChannelResponse = Static<typeof UpdateVoiceChannelResponseSchema>

export const UpdateVoiceTemplateResponseSchema = Type.Object(
  { MessageBody: MessageBodySchema },
  { ref: 'UpdateVoiceTemplateResponse' },
)

export type UpdateVoiceTemplateResponse = Static<typeof UpdateVoiceTemplateResponseSchema>

export const VerificationResponseSchema = Type.Object(
  {
    Valid: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the OTP is valid or not.' }),
      ]),
    ),
  },
  { ref: 'VerificationResponse', description: 'Verify OTP Message Response.' },
)

export type VerificationResponse = Static<typeof VerificationResponseSchema>

export const VerifyOTPMessageResponseSchema = Type.Object(
  { VerificationResponse: VerificationResponseSchema },
  { ref: 'VerifyOTPMessageResponse' },
)

export type VerifyOTPMessageResponse = Static<typeof VerifyOTPMessageResponseSchema>

export const ADMChannelRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Client ID that you received from Amazon to send messages by using ADM.',
      }),
    ]),
    ClientSecret: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Client Secret that you received from Amazon to send messages by using ADM.',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the ADM channel for the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'ADMChannelRequest',
    description:
      'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  },
)

export type ADMChannelRequest = Static<typeof ADMChannelRequestSchema>

export const APNSChannelRequestSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    Certificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
        }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the APNs channel for the application.',
        }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
        }),
      ]),
    ),
    TeamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    TokenKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The authentication key to use for APNs tokens.' }),
      ]),
    ),
    TokenKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
        }),
      ]),
    ),
  },
  {
    ref: 'APNSChannelRequest',
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  },
)

export type APNSChannelRequest = Static<typeof APNSChannelRequestSchema>

export const APNSSandboxChannelRequestSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    Certificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
        }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the APNs sandbox channel for the application.',
        }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
        }),
      ]),
    ),
    TeamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    TokenKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The authentication key to use for APNs tokens.' }),
      ]),
    ),
    TokenKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
        }),
      ]),
    ),
  },
  {
    ref: 'APNSSandboxChannelRequest',
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  },
)

export type APNSSandboxChannelRequest = Static<typeof APNSSandboxChannelRequestSchema>

export const APNSVoipChannelRequestSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    Certificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
        }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the APNs VoIP channel for the application.',
        }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
        }),
      ]),
    ),
    TeamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    TokenKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The authentication key to use for APNs tokens.' }),
      ]),
    ),
    TokenKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
        }),
      ]),
    ),
  },
  {
    ref: 'APNSVoipChannelRequest',
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  },
)

export type APNSVoipChannelRequest = Static<typeof APNSVoipChannelRequestSchema>

export const APNSVoipSandboxChannelRequestSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    Certificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
        }),
      ]),
    ),
    DefaultAuthenticationMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
        }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
        }),
      ]),
    ),
    TeamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
        }),
      ]),
    ),
    TokenKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The authentication key to use for APNs tokens.' }),
      ]),
    ),
    TokenKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
        }),
      ]),
    ),
  },
  {
    ref: 'APNSVoipSandboxChannelRequest',
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  },
)

export type APNSVoipSandboxChannelRequest = Static<typeof APNSVoipSandboxChannelRequestSchema>

export const BaiduChannelRequestSchema = Type.Object(
  {
    ApiKey: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the Baidu channel for the application.',
        }),
      ]),
    ),
    SecretKey: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
      }),
    ]),
  },
  {
    ref: 'BaiduChannelRequest',
    description:
      'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  },
)

export type BaiduChannelRequest = Static<typeof BaiduChannelRequestSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateApplicationRequest',
    description:
      'Specifies the display name of an application and the tags to associate with the application.',
  },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const CreateAppRequestSchema = Type.Object(
  { CreateApplicationRequest: CreateApplicationRequestSchema },
  { ref: 'CreateAppRequest' },
)

export type CreateAppRequest = Static<typeof CreateAppRequestSchema>

export const WriteCampaignRequestSchema = Type.Object(
  {
    AdditionalTreatments: Type.Optional(
      Type.Intersect([
        ListOfWriteTreatmentResourceSchema,
        Type.Any({
          description:
            'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
        }),
      ]),
    ),
    CustomDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        CustomDeliveryConfigurationSchema,
        Type.Any({
          description:
            'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A custom description of the campaign.' }),
      ]),
    ),
    HoldoutPercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
        }),
      ]),
    ),
    Hook: Type.Optional(
      Type.Intersect([
        CampaignHookSchema,
        Type.Any({
          description:
            "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
        }),
      ]),
    ),
    IsPaused: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
        }),
      ]),
    ),
    Limits: Type.Optional(
      Type.Intersect([
        CampaignLimitsSchema,
        Type.Any({ description: 'The messaging limits for the campaign.' }),
      ]),
    ),
    MessageConfiguration: Type.Optional(
      Type.Intersect([
        MessageConfigurationSchema,
        Type.Any({ description: 'The message configuration settings for the campaign.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A custom name for the campaign.' })]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule settings for the campaign.' }),
      ]),
    ),
    SegmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the segment to associate with the campaign.',
        }),
      ]),
    ),
    SegmentVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The version of the segment to associate with the campaign.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({ description: 'The message template to use for the campaign.' }),
      ]),
    ),
    TreatmentDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A custom description of the default treatment for the campaign.',
        }),
      ]),
    ),
    TreatmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
        }),
      ]),
    ),
  },
  {
    ref: 'WriteCampaignRequest',
    description: 'Specifies the configuration and other settings for a campaign.',
  },
)

export type WriteCampaignRequest = Static<typeof WriteCampaignRequestSchema>

export const CreateCampaignRequestSchema = Type.Object(
  { WriteCampaignRequest: WriteCampaignRequestSchema },
  { ref: 'CreateCampaignRequest' },
)

export type CreateCampaignRequest = Static<typeof CreateCampaignRequestSchema>

export const EmailTemplateRequestSchema = Type.Object(
  {
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
        }),
      ]),
    ),
    HtmlPart: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
        }),
      ]),
    ),
    RecommenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The subject line, or title, to use in email messages that are based on the message template.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A custom description of the message template.' }),
      ]),
    ),
    TextPart: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
        }),
      ]),
    ),
  },
  {
    ref: 'EmailTemplateRequest',
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
  },
)

export type EmailTemplateRequest = Static<typeof EmailTemplateRequestSchema>

export const CreateEmailTemplateRequestSchema = Type.Object(
  { EmailTemplateRequest: EmailTemplateRequestSchema },
  { ref: 'CreateEmailTemplateRequest' },
)

export type CreateEmailTemplateRequest = Static<typeof CreateEmailTemplateRequestSchema>

export const ExportJobRequestSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
      }),
    ]),
    S3UrlPrefix: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
      }),
    ]),
    SegmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
        }),
      ]),
    ),
    SegmentVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The version of the segment to export endpoint definitions from, if specified.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportJobRequest',
    description:
      'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
  },
)

export type ExportJobRequest = Static<typeof ExportJobRequestSchema>

export const CreateExportJobRequestSchema = Type.Object(
  { ExportJobRequest: ExportJobRequestSchema },
  { ref: 'CreateExportJobRequest' },
)

export type CreateExportJobRequest = Static<typeof CreateExportJobRequestSchema>

export const ImportJobRequestSchema = Type.Object(
  {
    DefineSegment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
        }),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
        }),
      ]),
    ),
    Format: Type.Intersect([
      FormatSchema,
      Type.Any({
        description:
          'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
      }),
    ]),
    RegisterEndpoints: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
      }),
    ]),
    S3Url: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
      }),
    ]),
    SegmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
        }),
      ]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
        }),
      ]),
    ),
  },
  {
    ref: 'ImportJobRequest',
    description:
      'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
  },
)

export type ImportJobRequest = Static<typeof ImportJobRequestSchema>

export const CreateImportJobRequestSchema = Type.Object(
  { ImportJobRequest: ImportJobRequestSchema },
  { ref: 'CreateImportJobRequest' },
)

export type CreateImportJobRequest = Static<typeof CreateImportJobRequestSchema>

export const InAppTemplateRequestSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        ListOfInAppMessageContentSchema,
        Type.Any({
          description:
            'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
        }),
      ]),
    ),
    CustomConfig: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'Custom config to be sent to client.' }),
      ]),
    ),
    Layout: Type.Optional(
      Type.Intersect([LayoutSchema, Type.Any({ description: 'The layout of the message.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the template.' })]),
    ),
  },
  { ref: 'InAppTemplateRequest', description: 'InApp Template Request.' },
)

export type InAppTemplateRequest = Static<typeof InAppTemplateRequestSchema>

export const CreateInAppTemplateRequestSchema = Type.Object(
  { InAppTemplateRequest: InAppTemplateRequestSchema },
  { ref: 'CreateInAppTemplateRequest' },
)

export type CreateInAppTemplateRequest = Static<typeof CreateInAppTemplateRequestSchema>

export const WriteJourneyRequestSchema = Type.Object(
  {
    Activities: Type.Optional(
      Type.Intersect([
        MapOfActivitySchema,
        Type.Any({
          description:
            'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date, in ISO 8601 format, when the journey was created.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date, in ISO 8601 format, when the journey was last modified.',
        }),
      ]),
    ),
    Limits: Type.Optional(
      Type.Intersect([
        JourneyLimitsSchema,
        Type.Any({ description: 'The messaging and entry limits for the journey.' }),
      ]),
    ),
    LocalTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
      }),
    ]),
    QuietTime: Type.Optional(
      Type.Intersect([
        QuietTimeSchema,
        Type.Any({
          description:
            "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
        }),
      ]),
    ),
    RefreshFrequency: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        JourneyScheduleSchema,
        Type.Any({ description: 'The schedule settings for the journey.' }),
      ]),
    ),
    StartActivity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
        }),
      ]),
    ),
    StartCondition: Type.Optional(
      Type.Intersect([
        StartConditionSchema,
        Type.Any({
          description: 'The segment that defines which users are participants in the journey.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
        }),
      ]),
    ),
    WaitForQuietTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
        }),
      ]),
    ),
    RefreshOnSegmentUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether a journey should be refreshed on segment update.',
        }),
      ]),
    ),
    JourneyChannelSettings: Type.Optional(
      Type.Intersect([
        JourneyChannelSettingsSchema,
        Type.Any({ description: 'The channel-specific configurations for the journey.' }),
      ]),
    ),
    SendingSchedule: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
        }),
      ]),
    ),
    OpenHours: Type.Optional(
      Type.Intersect([
        OpenHoursSchema,
        Type.Any({
          description:
            'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
        }),
      ]),
    ),
    ClosedDays: Type.Optional(
      Type.Intersect([
        ClosedDaysSchema,
        Type.Any({
          description:
            'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
        }),
      ]),
    ),
  },
  {
    ref: 'WriteJourneyRequest',
    description: 'Specifies the configuration and other settings for a journey.',
  },
)

export type WriteJourneyRequest = Static<typeof WriteJourneyRequestSchema>

export const CreateJourneyRequestSchema = Type.Object(
  { WriteJourneyRequest: WriteJourneyRequestSchema },
  { ref: 'CreateJourneyRequest' },
)

export type CreateJourneyRequest = Static<typeof CreateJourneyRequestSchema>

export const PushNotificationTemplateRequestSchema = Type.Object(
  {
    ADM: Type.Optional(
      Type.Intersect([
        AndroidPushNotificationTemplateSchema,
        Type.Any({
          description:
            'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
        }),
      ]),
    ),
    APNS: Type.Optional(
      Type.Intersect([
        APNSPushNotificationTemplateSchema,
        Type.Any({
          description:
            'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
        }),
      ]),
    ),
    Baidu: Type.Optional(
      Type.Intersect([
        AndroidPushNotificationTemplateSchema,
        Type.Any({
          description:
            'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
        }),
      ]),
    ),
    Default: Type.Optional(
      Type.Intersect([
        DefaultPushNotificationTemplateSchema,
        Type.Any({
          description: 'The default message template to use for push notification channels.',
        }),
      ]),
    ),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
        }),
      ]),
    ),
    GCM: Type.Optional(
      Type.Intersect([
        AndroidPushNotificationTemplateSchema,
        Type.Any({
          description:
            'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
        }),
      ]),
    ),
    RecommenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A custom description of the message template.' }),
      ]),
    ),
  },
  {
    ref: 'PushNotificationTemplateRequest',
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  },
)

export type PushNotificationTemplateRequest = Static<typeof PushNotificationTemplateRequestSchema>

export const CreatePushTemplateRequestSchema = Type.Object(
  { PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema },
  { ref: 'CreatePushTemplateRequest' },
)

export type CreatePushTemplateRequest = Static<typeof CreatePushTemplateRequestSchema>

export const CreateRecommenderConfigurationSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
        }),
      ]),
    ),
    RecommendationProviderIdType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
        }),
      ]),
    ),
    RecommendationProviderRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
      }),
    ]),
    RecommendationProviderUri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
      }),
    ]),
    RecommendationTransformerUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
        }),
      ]),
    ),
    RecommendationsDisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
        }),
      ]),
    ),
    RecommendationsPerMessage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRecommenderConfiguration',
    description:
      'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  },
)

export type CreateRecommenderConfiguration = Static<typeof CreateRecommenderConfigurationSchema>

export const CreateRecommenderConfigurationRequestSchema = Type.Object(
  { CreateRecommenderConfiguration: CreateRecommenderConfigurationSchema },
  { ref: 'CreateRecommenderConfigurationRequest' },
)

export type CreateRecommenderConfigurationRequest = Static<
  typeof CreateRecommenderConfigurationRequestSchema
>

export const WriteSegmentRequestSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        SegmentDimensionsSchema,
        Type.Any({ description: 'The criteria that define the dimensions for the segment.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the segment.' })]),
    ),
    SegmentGroups: Type.Optional(
      Type.Intersect([
        SegmentGroupListSchema,
        Type.Any({
          description:
            "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
  },
  {
    ref: 'WriteSegmentRequest',
    description:
      'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
  },
)

export type WriteSegmentRequest = Static<typeof WriteSegmentRequestSchema>

export const CreateSegmentRequestSchema = Type.Object(
  { WriteSegmentRequest: WriteSegmentRequestSchema },
  { ref: 'CreateSegmentRequest' },
)

export type CreateSegmentRequest = Static<typeof CreateSegmentRequestSchema>

export const SMSTemplateRequestSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message body to use in text messages that are based on the message template.',
        }),
      ]),
    ),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
        }),
      ]),
    ),
    RecommenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A custom description of the message template.' }),
      ]),
    ),
  },
  {
    ref: 'SMSTemplateRequest',
    description:
      'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  },
)

export type SMSTemplateRequest = Static<typeof SMSTemplateRequestSchema>

export const CreateSmsTemplateRequestSchema = Type.Object(
  { SMSTemplateRequest: SMSTemplateRequestSchema },
  { ref: 'CreateSmsTemplateRequest' },
)

export type CreateSmsTemplateRequest = Static<typeof CreateSmsTemplateRequestSchema>

export const VoiceTemplateRequestSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The text of the script to use in messages that are based on the message template, in plain text format.',
        }),
      ]),
    ),
    DefaultSubstitutions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
        }),
      ]),
    ),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A custom description of the message template.' }),
      ]),
    ),
    VoiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceTemplateRequest',
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  },
)

export type VoiceTemplateRequest = Static<typeof VoiceTemplateRequestSchema>

export const CreateVoiceTemplateRequestSchema = Type.Object(
  { VoiceTemplateRequest: VoiceTemplateRequestSchema },
  { ref: 'CreateVoiceTemplateRequest' },
)

export type CreateVoiceTemplateRequest = Static<typeof CreateVoiceTemplateRequestSchema>

export const DeleteAdmChannelRequestSchema = Type.Object({}, { ref: 'DeleteAdmChannelRequest' })

export type DeleteAdmChannelRequest = Static<typeof DeleteAdmChannelRequestSchema>

export const DeleteApnsChannelRequestSchema = Type.Object({}, { ref: 'DeleteApnsChannelRequest' })

export type DeleteApnsChannelRequest = Static<typeof DeleteApnsChannelRequestSchema>

export const DeleteApnsSandboxChannelRequestSchema = Type.Object(
  {},
  { ref: 'DeleteApnsSandboxChannelRequest' },
)

export type DeleteApnsSandboxChannelRequest = Static<typeof DeleteApnsSandboxChannelRequestSchema>

export const DeleteApnsVoipChannelRequestSchema = Type.Object(
  {},
  { ref: 'DeleteApnsVoipChannelRequest' },
)

export type DeleteApnsVoipChannelRequest = Static<typeof DeleteApnsVoipChannelRequestSchema>

export const DeleteApnsVoipSandboxChannelRequestSchema = Type.Object(
  {},
  { ref: 'DeleteApnsVoipSandboxChannelRequest' },
)

export type DeleteApnsVoipSandboxChannelRequest = Static<
  typeof DeleteApnsVoipSandboxChannelRequestSchema
>

export const DeleteAppRequestSchema = Type.Object({}, { ref: 'DeleteAppRequest' })

export type DeleteAppRequest = Static<typeof DeleteAppRequestSchema>

export const DeleteBaiduChannelRequestSchema = Type.Object({}, { ref: 'DeleteBaiduChannelRequest' })

export type DeleteBaiduChannelRequest = Static<typeof DeleteBaiduChannelRequestSchema>

export const DeleteCampaignRequestSchema = Type.Object({}, { ref: 'DeleteCampaignRequest' })

export type DeleteCampaignRequest = Static<typeof DeleteCampaignRequestSchema>

export const DeleteEmailChannelRequestSchema = Type.Object({}, { ref: 'DeleteEmailChannelRequest' })

export type DeleteEmailChannelRequest = Static<typeof DeleteEmailChannelRequestSchema>

export const DeleteEmailTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DeleteEmailTemplateRequest' },
)

export type DeleteEmailTemplateRequest = Static<typeof DeleteEmailTemplateRequestSchema>

export const DeleteEndpointRequestSchema = Type.Object({}, { ref: 'DeleteEndpointRequest' })

export type DeleteEndpointRequest = Static<typeof DeleteEndpointRequestSchema>

export const DeleteEventStreamRequestSchema = Type.Object({}, { ref: 'DeleteEventStreamRequest' })

export type DeleteEventStreamRequest = Static<typeof DeleteEventStreamRequestSchema>

export const DeleteGcmChannelRequestSchema = Type.Object({}, { ref: 'DeleteGcmChannelRequest' })

export type DeleteGcmChannelRequest = Static<typeof DeleteGcmChannelRequestSchema>

export const DeleteInAppTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DeleteInAppTemplateRequest' },
)

export type DeleteInAppTemplateRequest = Static<typeof DeleteInAppTemplateRequestSchema>

export const DeleteJourneyRequestSchema = Type.Object({}, { ref: 'DeleteJourneyRequest' })

export type DeleteJourneyRequest = Static<typeof DeleteJourneyRequestSchema>

export const DeletePushTemplateRequestSchema = Type.Object({}, { ref: 'DeletePushTemplateRequest' })

export type DeletePushTemplateRequest = Static<typeof DeletePushTemplateRequestSchema>

export const DeleteRecommenderConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRecommenderConfigurationRequest' },
)

export type DeleteRecommenderConfigurationRequest = Static<
  typeof DeleteRecommenderConfigurationRequestSchema
>

export const DeleteSegmentRequestSchema = Type.Object({}, { ref: 'DeleteSegmentRequest' })

export type DeleteSegmentRequest = Static<typeof DeleteSegmentRequestSchema>

export const DeleteSmsChannelRequestSchema = Type.Object({}, { ref: 'DeleteSmsChannelRequest' })

export type DeleteSmsChannelRequest = Static<typeof DeleteSmsChannelRequestSchema>

export const DeleteSmsTemplateRequestSchema = Type.Object({}, { ref: 'DeleteSmsTemplateRequest' })

export type DeleteSmsTemplateRequest = Static<typeof DeleteSmsTemplateRequestSchema>

export const DeleteUserEndpointsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteUserEndpointsRequest' },
)

export type DeleteUserEndpointsRequest = Static<typeof DeleteUserEndpointsRequestSchema>

export const DeleteVoiceChannelRequestSchema = Type.Object({}, { ref: 'DeleteVoiceChannelRequest' })

export type DeleteVoiceChannelRequest = Static<typeof DeleteVoiceChannelRequestSchema>

export const DeleteVoiceTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceTemplateRequest' },
)

export type DeleteVoiceTemplateRequest = Static<typeof DeleteVoiceTemplateRequestSchema>

export const EmailChannelRequestSchema = Type.Object(
  {
    ConfigurationSet: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the email channel for the application.',
        }),
      ]),
    ),
    FromAddress: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
      }),
    ]),
    Identity: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
      }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EmailChannelRequest',
    description: 'Specifies the status and settings of the email channel for an application.',
  },
)

export type EmailChannelRequest = Static<typeof EmailChannelRequestSchema>

export const EndpointBatchRequestSchema = Type.Object(
  {
    Item: Type.Intersect([
      ListOfEndpointBatchItemSchema,
      Type.Any({
        description:
          'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
      }),
    ]),
  },
  {
    ref: 'EndpointBatchRequest',
    description:
      'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
  },
)

export type EndpointBatchRequest = Static<typeof EndpointBatchRequestSchema>

export const EndpointRequestSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfListOfStringSchema,
        Type.Any({
          description:
            '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
        }),
      ]),
    ),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            'The channel to use when sending messages or push notifications to the endpoint.',
        }),
      ]),
    ),
    Demographic: Type.Optional(
      Type.Intersect([
        EndpointDemographicSchema,
        Type.Any({
          description:
            'The demographic information for the endpoint, such as the time zone and platform.',
        }),
      ]),
    ),
    EffectiveDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date and time, in ISO 8601 format, when the endpoint is updated.',
        }),
      ]),
    ),
    EndpointStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        EndpointLocationSchema,
        Type.Any({ description: 'The geographic information for the endpoint.' }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MapOfDoubleSchema,
        Type.Any({
          description:
            'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
        }),
      ]),
    ),
    OptOut: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the most recent request to update the endpoint.',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        EndpointUserSchema,
        Type.Any({
          description:
            "One or more custom attributes that describe the user who's associated with the endpoint.",
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointRequest',
    description: 'Specifies the channel type and other settings for an endpoint.',
  },
)

export type EndpointRequest = Static<typeof EndpointRequestSchema>

export const EventsRequestSchema = Type.Object(
  {
    BatchItem: Type.Intersect([
      MapOfEventsBatchSchema,
      Type.Any({
        description:
          'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
      }),
    ]),
  },
  { ref: 'EventsRequest', description: 'Specifies a batch of events to process.' },
)

export type EventsRequest = Static<typeof EventsRequestSchema>

export const GCMChannelRequestSchema = Type.Object(
  {
    ApiKey: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the GCM channel for the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'GCMChannelRequest',
    description:
      'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  },
)

export type GCMChannelRequest = Static<typeof GCMChannelRequestSchema>

export const GetAdmChannelRequestSchema = Type.Object({}, { ref: 'GetAdmChannelRequest' })

export type GetAdmChannelRequest = Static<typeof GetAdmChannelRequestSchema>

export const GetApnsChannelRequestSchema = Type.Object({}, { ref: 'GetApnsChannelRequest' })

export type GetApnsChannelRequest = Static<typeof GetApnsChannelRequestSchema>

export const GetApnsSandboxChannelRequestSchema = Type.Object(
  {},
  { ref: 'GetApnsSandboxChannelRequest' },
)

export type GetApnsSandboxChannelRequest = Static<typeof GetApnsSandboxChannelRequestSchema>

export const GetApnsVoipChannelRequestSchema = Type.Object({}, { ref: 'GetApnsVoipChannelRequest' })

export type GetApnsVoipChannelRequest = Static<typeof GetApnsVoipChannelRequestSchema>

export const GetApnsVoipSandboxChannelRequestSchema = Type.Object(
  {},
  { ref: 'GetApnsVoipSandboxChannelRequest' },
)

export type GetApnsVoipSandboxChannelRequest = Static<typeof GetApnsVoipSandboxChannelRequestSchema>

export const GetAppRequestSchema = Type.Object({}, { ref: 'GetAppRequest' })

export type GetAppRequest = Static<typeof GetAppRequestSchema>

export const GetApplicationDateRangeKpiRequestSchema = Type.Object(
  {},
  { ref: 'GetApplicationDateRangeKpiRequest' },
)

export type GetApplicationDateRangeKpiRequest = Static<
  typeof GetApplicationDateRangeKpiRequestSchema
>

export const GetApplicationSettingsRequestSchema = Type.Object(
  {},
  { ref: 'GetApplicationSettingsRequest' },
)

export type GetApplicationSettingsRequest = Static<typeof GetApplicationSettingsRequestSchema>

export const GetAppsRequestSchema = Type.Object({}, { ref: 'GetAppsRequest' })

export type GetAppsRequest = Static<typeof GetAppsRequestSchema>

export const GetBaiduChannelRequestSchema = Type.Object({}, { ref: 'GetBaiduChannelRequest' })

export type GetBaiduChannelRequest = Static<typeof GetBaiduChannelRequestSchema>

export const GetCampaignActivitiesRequestSchema = Type.Object(
  {},
  { ref: 'GetCampaignActivitiesRequest' },
)

export type GetCampaignActivitiesRequest = Static<typeof GetCampaignActivitiesRequestSchema>

export const GetCampaignDateRangeKpiRequestSchema = Type.Object(
  {},
  { ref: 'GetCampaignDateRangeKpiRequest' },
)

export type GetCampaignDateRangeKpiRequest = Static<typeof GetCampaignDateRangeKpiRequestSchema>

export const GetCampaignRequestSchema = Type.Object({}, { ref: 'GetCampaignRequest' })

export type GetCampaignRequest = Static<typeof GetCampaignRequestSchema>

export const GetCampaignVersionRequestSchema = Type.Object({}, { ref: 'GetCampaignVersionRequest' })

export type GetCampaignVersionRequest = Static<typeof GetCampaignVersionRequestSchema>

export const GetCampaignVersionsRequestSchema = Type.Object(
  {},
  { ref: 'GetCampaignVersionsRequest' },
)

export type GetCampaignVersionsRequest = Static<typeof GetCampaignVersionsRequestSchema>

export const GetCampaignsRequestSchema = Type.Object({}, { ref: 'GetCampaignsRequest' })

export type GetCampaignsRequest = Static<typeof GetCampaignsRequestSchema>

export const GetChannelsRequestSchema = Type.Object({}, { ref: 'GetChannelsRequest' })

export type GetChannelsRequest = Static<typeof GetChannelsRequestSchema>

export const GetEmailChannelRequestSchema = Type.Object({}, { ref: 'GetEmailChannelRequest' })

export type GetEmailChannelRequest = Static<typeof GetEmailChannelRequestSchema>

export const GetEmailTemplateRequestSchema = Type.Object({}, { ref: 'GetEmailTemplateRequest' })

export type GetEmailTemplateRequest = Static<typeof GetEmailTemplateRequestSchema>

export const GetEndpointRequestSchema = Type.Object({}, { ref: 'GetEndpointRequest' })

export type GetEndpointRequest = Static<typeof GetEndpointRequestSchema>

export const GetEventStreamRequestSchema = Type.Object({}, { ref: 'GetEventStreamRequest' })

export type GetEventStreamRequest = Static<typeof GetEventStreamRequestSchema>

export const GetExportJobRequestSchema = Type.Object({}, { ref: 'GetExportJobRequest' })

export type GetExportJobRequest = Static<typeof GetExportJobRequestSchema>

export const GetExportJobsRequestSchema = Type.Object({}, { ref: 'GetExportJobsRequest' })

export type GetExportJobsRequest = Static<typeof GetExportJobsRequestSchema>

export const GetGcmChannelRequestSchema = Type.Object({}, { ref: 'GetGcmChannelRequest' })

export type GetGcmChannelRequest = Static<typeof GetGcmChannelRequestSchema>

export const GetImportJobRequestSchema = Type.Object({}, { ref: 'GetImportJobRequest' })

export type GetImportJobRequest = Static<typeof GetImportJobRequestSchema>

export const GetImportJobsRequestSchema = Type.Object({}, { ref: 'GetImportJobsRequest' })

export type GetImportJobsRequest = Static<typeof GetImportJobsRequestSchema>

export const GetInAppMessagesRequestSchema = Type.Object({}, { ref: 'GetInAppMessagesRequest' })

export type GetInAppMessagesRequest = Static<typeof GetInAppMessagesRequestSchema>

export const GetInAppTemplateRequestSchema = Type.Object({}, { ref: 'GetInAppTemplateRequest' })

export type GetInAppTemplateRequest = Static<typeof GetInAppTemplateRequestSchema>

export const GetJourneyDateRangeKpiRequestSchema = Type.Object(
  {},
  { ref: 'GetJourneyDateRangeKpiRequest' },
)

export type GetJourneyDateRangeKpiRequest = Static<typeof GetJourneyDateRangeKpiRequestSchema>

export const GetJourneyExecutionActivityMetricsRequestSchema = Type.Object(
  {},
  { ref: 'GetJourneyExecutionActivityMetricsRequest' },
)

export type GetJourneyExecutionActivityMetricsRequest = Static<
  typeof GetJourneyExecutionActivityMetricsRequestSchema
>

export const GetJourneyExecutionMetricsRequestSchema = Type.Object(
  {},
  { ref: 'GetJourneyExecutionMetricsRequest' },
)

export type GetJourneyExecutionMetricsRequest = Static<
  typeof GetJourneyExecutionMetricsRequestSchema
>

export const GetJourneyRequestSchema = Type.Object({}, { ref: 'GetJourneyRequest' })

export type GetJourneyRequest = Static<typeof GetJourneyRequestSchema>

export const GetPushTemplateRequestSchema = Type.Object({}, { ref: 'GetPushTemplateRequest' })

export type GetPushTemplateRequest = Static<typeof GetPushTemplateRequestSchema>

export const GetRecommenderConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetRecommenderConfigurationRequest' },
)

export type GetRecommenderConfigurationRequest = Static<
  typeof GetRecommenderConfigurationRequestSchema
>

export const GetRecommenderConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'GetRecommenderConfigurationsRequest' },
)

export type GetRecommenderConfigurationsRequest = Static<
  typeof GetRecommenderConfigurationsRequestSchema
>

export const GetSegmentExportJobsRequestSchema = Type.Object(
  {},
  { ref: 'GetSegmentExportJobsRequest' },
)

export type GetSegmentExportJobsRequest = Static<typeof GetSegmentExportJobsRequestSchema>

export const GetSegmentImportJobsRequestSchema = Type.Object(
  {},
  { ref: 'GetSegmentImportJobsRequest' },
)

export type GetSegmentImportJobsRequest = Static<typeof GetSegmentImportJobsRequestSchema>

export const GetSegmentRequestSchema = Type.Object({}, { ref: 'GetSegmentRequest' })

export type GetSegmentRequest = Static<typeof GetSegmentRequestSchema>

export const GetSegmentVersionRequestSchema = Type.Object({}, { ref: 'GetSegmentVersionRequest' })

export type GetSegmentVersionRequest = Static<typeof GetSegmentVersionRequestSchema>

export const GetSegmentVersionsRequestSchema = Type.Object({}, { ref: 'GetSegmentVersionsRequest' })

export type GetSegmentVersionsRequest = Static<typeof GetSegmentVersionsRequestSchema>

export const GetSegmentsRequestSchema = Type.Object({}, { ref: 'GetSegmentsRequest' })

export type GetSegmentsRequest = Static<typeof GetSegmentsRequestSchema>

export const GetSmsChannelRequestSchema = Type.Object({}, { ref: 'GetSmsChannelRequest' })

export type GetSmsChannelRequest = Static<typeof GetSmsChannelRequestSchema>

export const GetSmsTemplateRequestSchema = Type.Object({}, { ref: 'GetSmsTemplateRequest' })

export type GetSmsTemplateRequest = Static<typeof GetSmsTemplateRequestSchema>

export const GetUserEndpointsRequestSchema = Type.Object({}, { ref: 'GetUserEndpointsRequest' })

export type GetUserEndpointsRequest = Static<typeof GetUserEndpointsRequestSchema>

export const GetVoiceChannelRequestSchema = Type.Object({}, { ref: 'GetVoiceChannelRequest' })

export type GetVoiceChannelRequest = Static<typeof GetVoiceChannelRequestSchema>

export const GetVoiceTemplateRequestSchema = Type.Object({}, { ref: 'GetVoiceTemplateRequest' })

export type GetVoiceTemplateRequest = Static<typeof GetVoiceTemplateRequestSchema>

export const JourneyStateRequestSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
        }),
      ]),
    ),
  },
  { ref: 'JourneyStateRequest', description: 'Changes the status of a journey.' },
)

export type JourneyStateRequest = Static<typeof JourneyStateRequestSchema>

export const ListJourneysRequestSchema = Type.Object({}, { ref: 'ListJourneysRequest' })

export type ListJourneysRequest = Static<typeof ListJourneysRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTemplateVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListTemplateVersionsRequest' },
)

export type ListTemplateVersionsRequest = Static<typeof ListTemplateVersionsRequestSchema>

export const ListTemplatesRequestSchema = Type.Object({}, { ref: 'ListTemplatesRequest' })

export type ListTemplatesRequest = Static<typeof ListTemplatesRequestSchema>

export const MessageRequestSchema = Type.Object(
  {
    Addresses: Type.Optional(
      Type.Intersect([
        MapOfAddressConfigurationSchema,
        Type.Any({
          description:
            'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
        }),
      ]),
    ),
    Context: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
        }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        MapOfEndpointSendConfigurationSchema,
        Type.Any({
          description:
            'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
        }),
      ]),
    ),
    MessageConfiguration: Type.Intersect([
      DirectMessageConfigurationSchema,
      Type.Any({
        description:
          'The settings and content for the default message and any default messages that you defined for specific channels.',
      }),
    ]),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({ description: 'The message template to use for the message.' }),
      ]),
    ),
    TraceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for tracing the message. This identifier is visible to message recipients.',
        }),
      ]),
    ),
  },
  {
    ref: 'MessageRequest',
    description: 'Specifies the configuration and other settings for a message.',
  },
)

export type MessageRequest = Static<typeof MessageRequestSchema>

export const NumberValidateRequestSchema = Type.Object(
  {
    IsoCountryCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
        }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
        }),
      ]),
    ),
  },
  {
    ref: 'NumberValidateRequest',
    description: 'Specifies a phone number to validate and retrieve information about.',
  },
)

export type NumberValidateRequest = Static<typeof NumberValidateRequestSchema>

export const PhoneNumberValidateRequestSchema = Type.Object(
  { NumberValidateRequest: NumberValidateRequestSchema },
  { ref: 'PhoneNumberValidateRequest' },
)

export type PhoneNumberValidateRequest = Static<typeof PhoneNumberValidateRequestSchema>

export const WriteEventStreamSchema = Type.Object(
  {
    DestinationStreamArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
      }),
    ]),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
      }),
    ]),
  },
  {
    ref: 'WriteEventStream',
    description:
      'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
  },
)

export type WriteEventStream = Static<typeof WriteEventStreamSchema>

export const PutEventStreamRequestSchema = Type.Object(
  { WriteEventStream: WriteEventStreamSchema },
  { ref: 'PutEventStreamRequest' },
)

export type PutEventStreamRequest = Static<typeof PutEventStreamRequestSchema>

export const PutEventsRequestSchema = Type.Object(
  { EventsRequest: EventsRequestSchema },
  { ref: 'PutEventsRequest' },
)

export type PutEventsRequest = Static<typeof PutEventsRequestSchema>

export const UpdateAttributesRequestSchema = Type.Object(
  {
    Blacklist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateAttributesRequest',
    description:
      'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
  },
)

export type UpdateAttributesRequest = Static<typeof UpdateAttributesRequestSchema>

export const RemoveAttributesRequestSchema = Type.Object(
  { UpdateAttributesRequest: UpdateAttributesRequestSchema },
  { ref: 'RemoveAttributesRequest' },
)

export type RemoveAttributesRequest = Static<typeof RemoveAttributesRequestSchema>

export const SMSChannelRequestSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the SMS channel for the application.',
        }),
      ]),
    ),
    SenderId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
        }),
      ]),
    ),
    ShortCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The registered short code that you want to use when you send messages through the SMS channel.',
        }),
      ]),
    ),
  },
  {
    ref: 'SMSChannelRequest',
    description: 'Specifies the status and settings of the SMS channel for an application.',
  },
)

export type SMSChannelRequest = Static<typeof SMSChannelRequestSchema>

export const SendMessagesRequestSchema = Type.Object(
  { MessageRequest: MessageRequestSchema },
  { ref: 'SendMessagesRequest' },
)

export type SendMessagesRequest = Static<typeof SendMessagesRequestSchema>

export const SendOTPMessageRequestParametersSchema = Type.Object(
  {
    AllowedAttempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The attempts allowed to validate an OTP.' }),
      ]),
    ),
    BrandName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
      }),
    ]),
    Channel: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Channel type for the OTP message. Supported values: [SMS].' }),
    ]),
    CodeLength: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of characters in the generated OTP.' }),
      ]),
    ),
    DestinationIdentity: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The destination identity to send OTP to.' }),
    ]),
    EntityId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique Entity ID received from DLT after entity registration is approved.',
        }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The language to be used for the outgoing message body containing the OTP.',
        }),
      ]),
    ),
    OriginationIdentity: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The origination identity used to send OTP from.' }),
    ]),
    ReferenceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Developer-specified reference identifier. Required to match during OTP verification.',
      }),
    ]),
    TemplateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique Template ID received from DLT after entity registration is approved.',
        }),
      ]),
    ),
    ValidityPeriod: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The time in minutes before the OTP is no longer valid.' }),
      ]),
    ),
  },
  { ref: 'SendOTPMessageRequestParameters', description: 'Send OTP message request parameters.' },
)

export type SendOTPMessageRequestParameters = Static<typeof SendOTPMessageRequestParametersSchema>

export const SendOTPMessageRequestSchema = Type.Object(
  { SendOTPMessageRequestParameters: SendOTPMessageRequestParametersSchema },
  { ref: 'SendOTPMessageRequest' },
)

export type SendOTPMessageRequest = Static<typeof SendOTPMessageRequestSchema>

export const SendUsersMessageRequestSchema = Type.Object(
  {
    Context: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
        }),
      ]),
    ),
    MessageConfiguration: Type.Intersect([
      DirectMessageConfigurationSchema,
      Type.Any({
        description:
          'The settings and content for the default message and any default messages that you defined for specific channels.',
      }),
    ]),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({ description: 'The message template to use for the message.' }),
      ]),
    ),
    TraceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for tracing the message. This identifier is visible to message recipients.',
        }),
      ]),
    ),
    Users: Type.Intersect([
      MapOfEndpointSendConfigurationSchema,
      Type.Any({
        description:
          'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
      }),
    ]),
  },
  {
    ref: 'SendUsersMessageRequest',
    description:
      'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
  },
)

export type SendUsersMessageRequest = Static<typeof SendUsersMessageRequestSchema>

export const SendUsersMessagesRequestSchema = Type.Object(
  { SendUsersMessageRequest: SendUsersMessageRequestSchema },
  { ref: 'SendUsersMessagesRequest' },
)

export type SendUsersMessagesRequest = Static<typeof SendUsersMessagesRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  { TagsModel: TagsModelSchema },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TemplateActiveVersionRequestSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateActiveVersionRequest',
    description:
      'Specifies which version of a message template to use as the active version of the template.',
  },
)

export type TemplateActiveVersionRequest = Static<typeof TemplateActiveVersionRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAdmChannelRequestSchema = Type.Object(
  { ADMChannelRequest: ADMChannelRequestSchema },
  { ref: 'UpdateAdmChannelRequest' },
)

export type UpdateAdmChannelRequest = Static<typeof UpdateAdmChannelRequestSchema>

export const UpdateApnsChannelRequestSchema = Type.Object(
  { APNSChannelRequest: APNSChannelRequestSchema },
  { ref: 'UpdateApnsChannelRequest' },
)

export type UpdateApnsChannelRequest = Static<typeof UpdateApnsChannelRequestSchema>

export const UpdateApnsSandboxChannelRequestSchema = Type.Object(
  { APNSSandboxChannelRequest: APNSSandboxChannelRequestSchema },
  { ref: 'UpdateApnsSandboxChannelRequest' },
)

export type UpdateApnsSandboxChannelRequest = Static<typeof UpdateApnsSandboxChannelRequestSchema>

export const UpdateApnsVoipChannelRequestSchema = Type.Object(
  { APNSVoipChannelRequest: APNSVoipChannelRequestSchema },
  { ref: 'UpdateApnsVoipChannelRequest' },
)

export type UpdateApnsVoipChannelRequest = Static<typeof UpdateApnsVoipChannelRequestSchema>

export const UpdateApnsVoipSandboxChannelRequestSchema = Type.Object(
  { APNSVoipSandboxChannelRequest: APNSVoipSandboxChannelRequestSchema },
  { ref: 'UpdateApnsVoipSandboxChannelRequest' },
)

export type UpdateApnsVoipSandboxChannelRequest = Static<
  typeof UpdateApnsVoipSandboxChannelRequestSchema
>

export const WriteApplicationSettingsRequestSchema = Type.Object(
  {
    CampaignHook: Type.Optional(
      Type.Intersect([
        CampaignHookSchema,
        Type.Any({
          description:
            '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
        }),
      ]),
    ),
    CloudWatchMetricsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
        }),
      ]),
    ),
    EventTaggingEnabled: Type.Optional(BooleanSchema),
    Limits: Type.Optional(
      Type.Intersect([
        CampaignLimitsSchema,
        Type.Any({
          description:
            'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
        }),
      ]),
    ),
    QuietTime: Type.Optional(
      Type.Intersect([
        QuietTimeSchema,
        Type.Any({
          description:
            '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WriteApplicationSettingsRequest',
    description: 'Specifies the default settings for an application.',
  },
)

export type WriteApplicationSettingsRequest = Static<typeof WriteApplicationSettingsRequestSchema>

export const UpdateApplicationSettingsRequestSchema = Type.Object(
  { WriteApplicationSettingsRequest: WriteApplicationSettingsRequestSchema },
  { ref: 'UpdateApplicationSettingsRequest' },
)

export type UpdateApplicationSettingsRequest = Static<typeof UpdateApplicationSettingsRequestSchema>

export const UpdateBaiduChannelRequestSchema = Type.Object(
  { BaiduChannelRequest: BaiduChannelRequestSchema },
  { ref: 'UpdateBaiduChannelRequest' },
)

export type UpdateBaiduChannelRequest = Static<typeof UpdateBaiduChannelRequestSchema>

export const UpdateCampaignRequestSchema = Type.Object(
  { WriteCampaignRequest: WriteCampaignRequestSchema },
  { ref: 'UpdateCampaignRequest' },
)

export type UpdateCampaignRequest = Static<typeof UpdateCampaignRequestSchema>

export const UpdateEmailChannelRequestSchema = Type.Object(
  { EmailChannelRequest: EmailChannelRequestSchema },
  { ref: 'UpdateEmailChannelRequest' },
)

export type UpdateEmailChannelRequest = Static<typeof UpdateEmailChannelRequestSchema>

export const UpdateEmailTemplateRequestSchema = Type.Object(
  { EmailTemplateRequest: EmailTemplateRequestSchema },
  { ref: 'UpdateEmailTemplateRequest' },
)

export type UpdateEmailTemplateRequest = Static<typeof UpdateEmailTemplateRequestSchema>

export const UpdateEndpointRequestSchema = Type.Object(
  { EndpointRequest: EndpointRequestSchema },
  { ref: 'UpdateEndpointRequest' },
)

export type UpdateEndpointRequest = Static<typeof UpdateEndpointRequestSchema>

export const UpdateEndpointsBatchRequestSchema = Type.Object(
  { EndpointBatchRequest: EndpointBatchRequestSchema },
  { ref: 'UpdateEndpointsBatchRequest' },
)

export type UpdateEndpointsBatchRequest = Static<typeof UpdateEndpointsBatchRequestSchema>

export const UpdateGcmChannelRequestSchema = Type.Object(
  { GCMChannelRequest: GCMChannelRequestSchema },
  { ref: 'UpdateGcmChannelRequest' },
)

export type UpdateGcmChannelRequest = Static<typeof UpdateGcmChannelRequestSchema>

export const UpdateInAppTemplateRequestSchema = Type.Object(
  { InAppTemplateRequest: InAppTemplateRequestSchema },
  { ref: 'UpdateInAppTemplateRequest' },
)

export type UpdateInAppTemplateRequest = Static<typeof UpdateInAppTemplateRequestSchema>

export const UpdateJourneyRequestSchema = Type.Object(
  { WriteJourneyRequest: WriteJourneyRequestSchema },
  { ref: 'UpdateJourneyRequest' },
)

export type UpdateJourneyRequest = Static<typeof UpdateJourneyRequestSchema>

export const UpdateJourneyStateRequestSchema = Type.Object(
  { JourneyStateRequest: JourneyStateRequestSchema },
  { ref: 'UpdateJourneyStateRequest' },
)

export type UpdateJourneyStateRequest = Static<typeof UpdateJourneyStateRequestSchema>

export const UpdatePushTemplateRequestSchema = Type.Object(
  { PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema },
  { ref: 'UpdatePushTemplateRequest' },
)

export type UpdatePushTemplateRequest = Static<typeof UpdatePushTemplateRequestSchema>

export const UpdateRecommenderConfigurationSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
        }),
      ]),
    ),
    RecommendationProviderIdType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
        }),
      ]),
    ),
    RecommendationProviderRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
      }),
    ]),
    RecommendationProviderUri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
      }),
    ]),
    RecommendationTransformerUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
        }),
      ]),
    ),
    RecommendationsDisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
        }),
      ]),
    ),
    RecommendationsPerMessage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateRecommenderConfiguration',
    description:
      'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  },
)

export type UpdateRecommenderConfiguration = Static<typeof UpdateRecommenderConfigurationSchema>

export const UpdateRecommenderConfigurationRequestSchema = Type.Object(
  { UpdateRecommenderConfiguration: UpdateRecommenderConfigurationSchema },
  { ref: 'UpdateRecommenderConfigurationRequest' },
)

export type UpdateRecommenderConfigurationRequest = Static<
  typeof UpdateRecommenderConfigurationRequestSchema
>

export const UpdateSegmentRequestSchema = Type.Object(
  { WriteSegmentRequest: WriteSegmentRequestSchema },
  { ref: 'UpdateSegmentRequest' },
)

export type UpdateSegmentRequest = Static<typeof UpdateSegmentRequestSchema>

export const UpdateSmsChannelRequestSchema = Type.Object(
  { SMSChannelRequest: SMSChannelRequestSchema },
  { ref: 'UpdateSmsChannelRequest' },
)

export type UpdateSmsChannelRequest = Static<typeof UpdateSmsChannelRequestSchema>

export const UpdateSmsTemplateRequestSchema = Type.Object(
  { SMSTemplateRequest: SMSTemplateRequestSchema },
  { ref: 'UpdateSmsTemplateRequest' },
)

export type UpdateSmsTemplateRequest = Static<typeof UpdateSmsTemplateRequestSchema>

export const UpdateTemplateActiveVersionRequestSchema = Type.Object(
  { TemplateActiveVersionRequest: TemplateActiveVersionRequestSchema },
  { ref: 'UpdateTemplateActiveVersionRequest' },
)

export type UpdateTemplateActiveVersionRequest = Static<
  typeof UpdateTemplateActiveVersionRequestSchema
>

export const VoiceChannelRequestSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether to enable the voice channel for the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceChannelRequest',
    description: 'Specifies the status and settings of the voice channel for an application.',
  },
)

export type VoiceChannelRequest = Static<typeof VoiceChannelRequestSchema>

export const UpdateVoiceChannelRequestSchema = Type.Object(
  { VoiceChannelRequest: VoiceChannelRequestSchema },
  { ref: 'UpdateVoiceChannelRequest' },
)

export type UpdateVoiceChannelRequest = Static<typeof UpdateVoiceChannelRequestSchema>

export const UpdateVoiceTemplateRequestSchema = Type.Object(
  { VoiceTemplateRequest: VoiceTemplateRequestSchema },
  { ref: 'UpdateVoiceTemplateRequest' },
)

export type UpdateVoiceTemplateRequest = Static<typeof UpdateVoiceTemplateRequestSchema>

export const VerifyOTPMessageRequestParametersSchema = Type.Object(
  {
    DestinationIdentity: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The destination identity to send OTP to.' }),
    ]),
    Otp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The OTP the end user provided for verification.' }),
    ]),
    ReferenceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The reference identifier provided when the OTP was previously sent.',
      }),
    ]),
  },
  { ref: 'VerifyOTPMessageRequestParameters', description: 'Verify OTP message request.' },
)

export type VerifyOTPMessageRequestParameters = Static<
  typeof VerifyOTPMessageRequestParametersSchema
>

export const VerifyOTPMessageRequestSchema = Type.Object(
  { VerifyOTPMessageRequestParameters: VerifyOTPMessageRequestParametersSchema },
  { ref: 'VerifyOTPMessageRequest' },
)

export type VerifyOTPMessageRequest = Static<typeof VerifyOTPMessageRequestSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
    Type.Literal('SUNDAY'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
