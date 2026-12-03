import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AndroidFcmOptionsSchema = z
  .object({
    analyticsLabel: z
      .string()
      .meta({ description: "Label associated with the message's analytics data." })
      .exactOptional(),
  })
  .meta({ description: 'Options for features provided by the FCM SDK for Android.' })

export type AndroidFcmOptions = z.infer<typeof AndroidFcmOptionsSchema>

export const ColorSchema = z
  .object({
    alpha: z
      .float32()
      .meta({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      })
      .exactOptional(),
    blue: z
      .float32()
      .meta({ description: 'The amount of blue in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The amount of green in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    red: z
      .float32()
      .meta({ description: 'The amount of red in the color as a value in the interval [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  })

export type Color = z.infer<typeof ColorSchema>

export const LightSettingsSchema = z
  .object({
    color: ColorSchema.meta({
      description:
        'Required. Set `color` of the LED with [google.type.Color](https://github.com/googleapis/googleapis/blob/master/google/type/color.proto).',
    }).exactOptional(),
    lightOffDuration: z
      .string()
      .meta({
        description:
          'Required. Along with `light_on_duration `, define the blink rate of LED flashes. Resolution defined by [proto.Duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Duration)',
      })
      .exactOptional(),
    lightOnDuration: z
      .string()
      .meta({
        description:
          'Required. Along with `light_off_duration`, define the blink rate of LED flashes. Resolution defined by [proto.Duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Duration)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings to control notification LED.' })

export type LightSettings = z.infer<typeof LightSettingsSchema>

export const AndroidNotificationSchema = z
  .object({
    body: z
      .string()
      .meta({
        description:
          "The notification's body text. If present, it will override google.firebase.fcm.v1.Notification.body.",
      })
      .exactOptional(),
    bodyLocArgs: z
      .array(z.string())
      .meta({
        description:
          "Variable string values to be used in place of the format specifiers in body_loc_key to use to localize the body text to the user's current localization. See [Formatting and Styling](https://goo.gl/MalYE3) for more information.",
      })
      .exactOptional(),
    bodyLocKey: z
      .string()
      .meta({
        description:
          "The key to the body string in the app's string resources to use to localize the body text to the user's current localization. See [String Resources](https://goo.gl/NdFZGI) for more information.",
      })
      .exactOptional(),
    bypassProxyNotification: z
      .boolean()
      .meta({
        description:
          'If set, display notifications delivered to the device will be handled by the app instead of the proxy.',
      })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description:
          "The [notification's channel id](https://developer.android.com/guide/topics/ui/notifiers/notifications#ManageChannels) (new in Android O). The app must create a channel with this channel ID before any notification with this channel ID is received. If you don't send this channel ID in the request, or if the channel ID provided has not yet been created by the app, FCM uses the channel ID specified in the app manifest.",
      })
      .exactOptional(),
    clickAction: z
      .string()
      .meta({
        description:
          'The action associated with a user click on the notification. If specified, an activity with a matching intent filter is launched when a user clicks on the notification.',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: "The notification's icon color, expressed in #rrggbb format." })
      .exactOptional(),
    defaultLightSettings: z
      .boolean()
      .meta({
        description:
          "If set to true, use the Android framework's default LED light settings for the notification. Default values are specified in [config.xml](https://android.googlesource.com/platform/frameworks/base/+/master/core/res/res/values/config.xml). If `default_light_settings` is set to true and `light_settings` is also set, the user-specified `light_settings` is used instead of the default value.",
      })
      .exactOptional(),
    defaultSound: z
      .boolean()
      .meta({
        description:
          "If set to true, use the Android framework's default sound for the notification. Default values are specified in [config.xml](https://android.googlesource.com/platform/frameworks/base/+/master/core/res/res/values/config.xml).",
      })
      .exactOptional(),
    defaultVibrateTimings: z
      .boolean()
      .meta({
        description:
          "If set to true, use the Android framework's default vibrate pattern for the notification. Default values are specified in [config.xml](https://android.googlesource.com/platform/frameworks/base/+/master/core/res/res/values/config.xml). If `default_vibrate_timings` is set to true and `vibrate_timings` is also set, the default value is used instead of the user-specified `vibrate_timings`.",
      })
      .exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'Set the time that the event in the notification occurred. Notifications in the panel are sorted by this time. A point in time is represented using [protobuf.Timestamp](https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/Timestamp).',
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          "The notification's icon. Sets the notification icon to myicon for drawable resource myicon. If you don't send this key in the request, FCM displays the launcher icon specified in your app manifest.",
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Contains the URL of an image that is going to be displayed in a notification. If present, it will override google.firebase.fcm.v1.Notification.image.',
      })
      .exactOptional(),
    lightSettings: LightSettingsSchema.meta({
      description:
        "Settings to control the notification's LED blinking rate and color if LED is available on the device. The total blinking time is controlled by the OS.",
    }).exactOptional(),
    localOnly: z
      .boolean()
      .meta({
        description:
          'Set whether or not this notification is relevant only to the current device. Some notifications can be bridged to other devices for remote display, such as a Wear OS watch. This hint can be set to recommend this notification not be bridged. See [Wear OS guides](https://developer.android.com/training/wearables/notifications/bridger#existing-method-of-preventing-bridging)',
      })
      .exactOptional(),
    notificationCount: z
      .int32()
      .meta({
        description:
          "Sets the number of items this notification represents. May be displayed as a badge count for launchers that support badging.See [Notification Badge](https://developer.android.com/training/notify-user/badges). For example, this might be useful if you're using just one notification to represent multiple new messages but you want the count here to represent the number of total new messages. If zero or unspecified, systems that support badging use the default, which is to increment a number displayed on the long-press menu each time a new notification arrives.",
      })
      .exactOptional(),
    notificationPriority: z
      .enum([
        'PRIORITY_UNSPECIFIED',
        'PRIORITY_MIN',
        'PRIORITY_LOW',
        'PRIORITY_DEFAULT',
        'PRIORITY_HIGH',
        'PRIORITY_MAX',
      ])
      .meta({
        description:
          "Set the relative priority for this notification. Priority is an indication of how much of the user's attention should be consumed by this notification. Low-priority notifications may be hidden from the user in certain situations, while the user might be interrupted for a higher-priority notification. The effect of setting the same priorities may differ slightly on different platforms. Note this priority differs from `AndroidMessagePriority`. This priority is processed by the client after the message has been delivered, whereas [AndroidMessagePriority](https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages#androidmessagepriority) is an FCM concept that controls when the message is delivered.",
      })
      .exactOptional(),
    sound: z
      .string()
      .meta({
        description:
          'The sound to play when the device receives the notification. Supports "default" or the filename of a sound resource bundled in the app. Sound files must reside in /res/raw/.',
      })
      .exactOptional(),
    sticky: z
      .boolean()
      .meta({
        description:
          'When set to false or unset, the notification is automatically dismissed when the user clicks it in the panel. When set to true, the notification persists even when the user clicks it.',
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'Identifier used to replace existing notifications in the notification drawer. If not specified, each request creates a new notification. If specified and a notification with the same tag is already being shown, the new notification replaces the existing one in the notification drawer.',
      })
      .exactOptional(),
    ticker: z
      .string()
      .meta({
        description:
          'Sets the "ticker" text, which is sent to accessibility services. Prior to API level 21 (`Lollipop`), sets the text that is displayed in the status bar when the notification first arrives.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          "The notification's title. If present, it will override google.firebase.fcm.v1.Notification.title.",
      })
      .exactOptional(),
    titleLocArgs: z
      .array(z.string())
      .meta({
        description:
          "Variable string values to be used in place of the format specifiers in title_loc_key to use to localize the title text to the user's current localization. See [Formatting and Styling](https://goo.gl/MalYE3) for more information.",
      })
      .exactOptional(),
    titleLocKey: z
      .string()
      .meta({
        description:
          "The key to the title string in the app's string resources to use to localize the title text to the user's current localization. See [String Resources](https://goo.gl/NdFZGI) for more information.",
      })
      .exactOptional(),
    vibrateTimings: z
      .array(z.string())
      .meta({
        description:
          'Set the vibration pattern to use. Pass in an array of [protobuf.Duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Duration) to turn on or off the vibrator. The first value indicates the `Duration` to wait before turning the vibrator on. The next value indicates the `Duration` to keep the vibrator on. Subsequent values alternate between `Duration` to turn the vibrator off and to turn the vibrator on. If `vibrate_timings` is set and `default_vibrate_timings` is set to `true`, the default value is used instead of the user-specified `vibrate_timings`.',
      })
      .exactOptional(),
    visibility: z
      .enum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PUBLIC', 'SECRET'])
      .meta({
        description:
          'Set the [Notification.visibility](https://developer.android.com/reference/android/app/Notification.html#visibility) of the notification.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Notification to send to android devices.' })

export type AndroidNotification = z.infer<typeof AndroidNotificationSchema>

export const AndroidConfigSchema = z
  .object({
    collapseKey: z
      .string()
      .meta({
        description:
          'An identifier of a group of messages that can be collapsed, so that only the last message gets sent when delivery can be resumed. A maximum of 4 different collapse keys is allowed at any given time.',
      })
      .exactOptional(),
    data: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Arbitrary key/value payload. If present, it will override google.firebase.fcm.v1.Message.data.',
      })
      .exactOptional(),
    directBootOk: z
      .boolean()
      .meta({
        description:
          'If set to true, messages will be allowed to be delivered to the app while the device is in direct boot mode. See [Support Direct Boot mode](https://developer.android.com/training/articles/direct-boot).',
      })
      .exactOptional(),
    fcmOptions: AndroidFcmOptionsSchema.meta({
      description: 'Options for features provided by the FCM SDK for Android.',
    }).exactOptional(),
    notification: AndroidNotificationSchema.meta({
      description: 'Notification to send to android devices.',
    }).exactOptional(),
    priority: z
      .enum(['NORMAL', 'HIGH'])
      .meta({
        description:
          'Message priority. Can take "normal" and "high" values. For more information, see [Setting the priority of a message](https://goo.gl/GjONJv).',
      })
      .exactOptional(),
    restrictedPackageName: z
      .string()
      .meta({
        description:
          'Package name of the application where the registration token must match in order to receive the message.',
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'How long (in seconds) the message should be kept in FCM storage if the device is offline. The maximum time to live supported is 4 weeks, and the default value is 4 weeks if not set. Set it to 0 if want to send the message immediately. In JSON format, the Duration type is encoded as a string rather than an object, where the string ends in the suffix "s" (indicating seconds) and is preceded by the number of seconds, with nanoseconds expressed as fractional seconds. For example, 3 seconds with 0 nanoseconds should be encoded in JSON format as "3s", while 3 seconds and 1 nanosecond should be expressed in JSON format as "3.000000001s". The ttl will be rounded down to the nearest second.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Android specific options for messages sent through [FCM connection server](https://goo.gl/4GLdUl).',
  })

export type AndroidConfig = z.infer<typeof AndroidConfigSchema>

export const ApnsFcmOptionsSchema = z
  .object({
    analyticsLabel: z
      .string()
      .meta({ description: "Label associated with the message's analytics data." })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Contains the URL of an image that is going to be displayed in a notification. If present, it will override google.firebase.fcm.v1.Notification.image.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for features provided by the FCM SDK for iOS.' })

export type ApnsFcmOptions = z.infer<typeof ApnsFcmOptionsSchema>

export const ApnsConfigSchema = z
  .object({
    fcmOptions: ApnsFcmOptionsSchema.meta({
      description: 'Options for features provided by the FCM SDK for iOS.',
    }).exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'HTTP request headers defined in Apple Push Notification Service. Refer to [APNs request headers](https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/sending_notification_requests_to_apns) for supported headers such as `apns-expiration` and `apns-priority`. The backend sets a default value for `apns-expiration` of 30 days and a default value for `apns-priority` of 10 if not explicitly set.',
      })
      .exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'APNs payload as a JSON object, including both `aps` dictionary and custom payload. See [Payload Key Reference](https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification). If present, it overrides google.firebase.fcm.v1.Notification.title and google.firebase.fcm.v1.Notification.body.',
      })
      .exactOptional(),
  })
  .meta({
    description: '[Apple Push Notification Service](https://goo.gl/MXRTPa) specific options.',
  })

export type ApnsConfig = z.infer<typeof ApnsConfigSchema>

export const FcmOptionsSchema = z
  .object({
    analyticsLabel: z
      .string()
      .meta({ description: "Label associated with the message's analytics data." })
      .exactOptional(),
  })
  .meta({ description: 'Platform independent options for features provided by the FCM SDKs.' })

export type FcmOptions = z.infer<typeof FcmOptionsSchema>

export const NotificationSchema = z
  .object({
    body: z.string().meta({ description: "The notification's body text." }).exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Contains the URL of an image that is going to be downloaded on the device and displayed in a notification. JPEG, PNG, BMP have full support across platforms. Animated GIF and video only work on iOS. WebP and HEIF have varying levels of support across platforms and platform versions. Android has 1MB image size limit. Quota usage and implications/costs for hosting image on Firebase Storage: https://firebase.google.com/pricing',
      })
      .exactOptional(),
    title: z.string().meta({ description: "The notification's title." }).exactOptional(),
  })
  .meta({ description: 'Basic notification template to use across all platforms.' })

export type Notification = z.infer<typeof NotificationSchema>

export const WebpushFcmOptionsSchema = z
  .object({
    analyticsLabel: z
      .string()
      .meta({ description: "Label associated with the message's analytics data." })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The link to open when the user clicks on the notification. For all URL values, HTTPS is required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for features provided by the FCM SDK for Web.' })

export type WebpushFcmOptions = z.infer<typeof WebpushFcmOptionsSchema>

export const WebpushConfigSchema = z
  .object({
    data: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Arbitrary key/value payload. If present, it will override google.firebase.fcm.v1.Message.data.',
      })
      .exactOptional(),
    fcmOptions: WebpushFcmOptionsSchema.meta({
      description: 'Options for features provided by the FCM SDK for Web.',
    }).exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'HTTP headers defined in webpush protocol. Refer to [Webpush protocol](https://tools.ietf.org/html/rfc8030#section-5) for supported headers, e.g. "TTL": "15".',
      })
      .exactOptional(),
    notification: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Web Notification options as a JSON object. Supports Notification instance properties as defined in [Web Notification API](https://developer.mozilla.org/en-US/docs/Web/API/Notification). If present, "title" and "body" fields override [google.firebase.fcm.v1.Notification.title] and [google.firebase.fcm.v1.Notification.body].',
      })
      .exactOptional(),
  })
  .meta({ description: '[Webpush protocol](https://tools.ietf.org/html/rfc8030) options.' })

export type WebpushConfig = z.infer<typeof WebpushConfigSchema>

export const MessageSchema = z
  .object({
    android: AndroidConfigSchema.meta({
      description:
        'Input only. Android specific options for messages sent through [FCM connection server](https://goo.gl/4GLdUl).',
    }).exactOptional(),
    apns: ApnsConfigSchema.meta({
      description:
        'Input only. [Apple Push Notification Service](https://goo.gl/MXRTPa) specific options.',
    }).exactOptional(),
    condition: z
      .string()
      .meta({
        description: "Condition to send a message to, e.g. \"'foo' in topics && 'bar' in topics\".",
      })
      .exactOptional(),
    data: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Input only. Arbitrary key/value payload, which must be UTF-8 encoded. The key should not be a reserved word ("from", "message_type", or any word starting with "google" or "gcm"). When sending payloads containing only data fields to iOS devices, only normal priority (`"apns-priority": "5"`) is allowed in [`ApnsConfig`](/docs/reference/fcm/rest/v1/projects.messages#apnsconfig).',
      })
      .exactOptional(),
    fcmOptions: FcmOptionsSchema.meta({
      description: 'Input only. Template for FCM SDK feature options to use across all platforms.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output Only. The identifier of the message sent, in the format of `projects/*/messages/{message_id}`.',
      })
      .exactOptional(),
    notification: NotificationSchema.meta({
      description: 'Input only. Basic notification template to use across all platforms.',
    }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'Registration token to send a message to.' })
      .exactOptional(),
    topic: z
      .string()
      .meta({
        description:
          'Topic name to send a message to, e.g. "weather". Note: "/topics/" prefix should not be provided.',
      })
      .exactOptional(),
    webpush: WebpushConfigSchema.meta({
      description: 'Input only. [Webpush protocol](https://tools.ietf.org/html/rfc8030) options.',
    }).exactOptional(),
  })
  .meta({ description: 'Message to send by Firebase Cloud Messaging Service.' })

export type Message = z.infer<typeof MessageSchema>

export const SendMessageRequestSchema = z
  .object({
    message: MessageSchema.meta({ description: 'Required. Message to send.' }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description: 'Flag for testing the request without actually delivering the message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to send a message to specified target.' })

export type SendMessageRequest = z.infer<typeof SendMessageRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/firebase.messaging':
          'Send messages and manage messaging subscriptions for your Firebase applications',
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/firebase.messaging':
          'Send messages and manage messaging subscriptions for your Firebase applications',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1ParentMessagesSendHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SendMessageRequestSchema,
  response: MessageSchema,
})
