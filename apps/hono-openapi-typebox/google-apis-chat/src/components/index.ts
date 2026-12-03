import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const ActionParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The name of the parameter for the action script.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the parameter.' })),
  },
  {
    ref: 'ActionParameter',
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters.',
  },
)

export type ActionParameter = Static<typeof ActionParameterSchema>

export const ActionStatusSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('CANCELLED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
        ],
        { description: 'The status code.' },
      ),
    ),
    userFacingMessage: Type.Optional(
      Type.String({
        description:
          'The message to send users about the status of their request. If unset, a generic message based on the `status_code` is sent.',
      }),
    ),
  },
  {
    ref: 'ActionStatus',
    description:
      'Represents the status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
  },
)

export type ActionStatus = Static<typeof ActionStatusSchema>

export const GoogleAppsCardV1ActionParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The name of the parameter for the action script.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the parameter.' })),
  },
  {
    ref: 'GoogleAppsCardV1ActionParameter',
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, or snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters. To learn more, see [`CommonEventObject`](https://developers.google.com/chat/api/reference/rest/v1/Event#commoneventobject). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1ActionParameter = Static<typeof GoogleAppsCardV1ActionParameterSchema>

export const GoogleAppsCardV1ActionSchema = Type.Object(
  {
    function: Type.Optional(
      Type.String({
        description:
          'A custom function to invoke when the containing element is clicked or othrwise activated. For example usage, see [Create interactive cards](https://developers.google.com/chat/how-tos/cards-onclick).',
      }),
    ),
    interaction: Type.Optional(
      Type.Union([Type.Literal('INTERACTION_UNSPECIFIED'), Type.Literal('OPEN_DIALOG')], {
        description:
          "Optional. Required when opening a [dialog](https://developers.google.com/chat/how-tos/dialogs). What to do in response to an interaction with a user, such as a user clicking a button in a card message. If unspecified, the app responds by executing an `action`—like opening a link or running a function—as normal. By specifying an `interaction`, the app can respond in special interactive ways. For example, by setting `interaction` to `OPEN_DIALOG`, the app can open a [dialog](https://developers.google.com/chat/how-tos/dialogs). When specified, a loading indicator isn't shown. If specified for an add-on, the entire card is stripped and nothing is shown in the client. [Google Chat apps](https://developers.google.com/chat):",
      }),
    ),
    loadIndicator: Type.Optional(
      Type.Union([Type.Literal('SPINNER'), Type.Literal('NONE')], {
        description:
          'Specifies the loading indicator that the action displays while making the call to the action.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleAppsCardV1ActionParameterSchema, {
        description: 'List of action parameters.',
      }),
    ),
    persistValues: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. To let the user make changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `NONE`. For [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create) in Chat apps, you must also set the action's [`ResponseType`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#responsetype) to `UPDATE_MESSAGE` and use the same [`card_id`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#CardWithId) from the card that contained the action. If `false`, the form values are cleared when the action is triggered. To prevent the user from making changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `SPINNER`.",
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1Action',
    description:
      'An action that describes the behavior when the form is submitted. For example, you can invoke an Apps Script script to handle the form. If the action is triggered, the form values are sent to the server. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1Action = Static<typeof GoogleAppsCardV1ActionSchema>

export const GoogleAppsCardV1OpenLinkSchema = Type.Object(
  {
    onClose: Type.Optional(
      Type.Union([Type.Literal('NOTHING'), Type.Literal('RELOAD')], {
        description:
          'Whether the client forgets about a link after opening it, or observes it until the window closes. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      }),
    ),
    openAs: Type.Optional(
      Type.Union([Type.Literal('FULL_SIZE'), Type.Literal('OVERLAY')], {
        description:
          'How to open a link. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL to open.' })),
  },
  {
    ref: 'GoogleAppsCardV1OpenLink',
    description:
      'Represents an `onClick` event that opens a hyperlink. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1OpenLink = Static<typeof GoogleAppsCardV1OpenLinkSchema>

export const ColorSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    ref: 'Color',
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export type Color = Static<typeof ColorSchema>

export const GoogleAppsCardV1IconSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description:
          "Optional. A description of the icon used for accessibility. If unspecified, the default value `Button` is provided. As a best practice, you should set a helpful description for what the icon displays, and if applicable, what it does. For example, `A user's account portrait`, or `Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat`. If the icon is set in a `Button`, the `altText` appears as helper text when the user hovers over the button. However, if the button also sets `text`, the icon's `altText` is ignored.",
      }),
    ),
    iconUrl: Type.Optional(
      Type.String({
        description:
          'Display a custom icon hosted at an HTTPS URL. For example: ``` "iconUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png" ``` Supported file types include `.png` and `.jpg`.',
      }),
    ),
    imageType: Type.Optional(
      Type.Union([Type.Literal('SQUARE'), Type.Literal('CIRCLE')], {
        description:
          'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a built-in icon.',
      }),
    ),
    knownIcon: Type.Optional(
      Type.String({
        description:
          'Display one of the built-in icons provided by Google Workspace. For example, to display an airplane icon, specify `AIRPLANE`. For a bus, specify `BUS`. For a full list of supported icons, see [built-in icons](https://developers.google.com/chat/format-messages#builtinicons).',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1Icon',
    description:
      'An icon displayed in a widget on a card. For an example in Google Chat apps, see [Icon](https://developers.google.com/chat/ui/widgets/icon). Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1Icon = Static<typeof GoogleAppsCardV1IconSchema>

export const GoogleAppsCardV1CardHeaderSchema = Type.Object(
  {
    imageAltText: Type.Optional(
      Type.String({
        description: "The alternative text of this image that's used for accessibility.",
      }),
    ),
    imageType: Type.Optional(
      Type.Union([Type.Literal('SQUARE'), Type.Literal('CIRCLE')], {
        description:
          'The shape used to crop the image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({ description: 'The HTTPS URL of the image in the card header.' }),
    ),
    subtitle: Type.Optional(
      Type.String({
        description:
          'The subtitle of the card header. If specified, appears on its own line below the `title`.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Required. The title of the card header. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1CardHeader',
    description:
      'Represents a card header. For an example in Google Chat apps, see [Card header](https://developers.google.com/chat/ui/widgets/card-header). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1CardHeader = Static<typeof GoogleAppsCardV1CardHeaderSchema>

export const GoogleAppsCardV1DateTimePickerSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({
        description:
          'The text that prompts users to input a date, a time, or a date and time. For example, if users are scheduling an appointment, use a label such as `Appointment date` or `Appointment date and time`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name by which the `DateTimePicker` is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: Type.Optional(GoogleAppsCardV1ActionSchema),
    timezoneOffsetDate: Type.Optional(
      Type.Integer({
        description:
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If unset, the value defaults to the user's time zone setting.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('DATE_AND_TIME'), Type.Literal('DATE_ONLY'), Type.Literal('TIME_ONLY')],
        {
          description:
            'Whether the widget supports inputting a date, a time, or the date and time.',
        },
      ),
    ),
    valueMsEpoch: Type.Optional(
      Type.String({
        description:
          'The default value displayed in the widget, in milliseconds since [Unix epoch time](https://en.wikipedia.org/wiki/Unix_time). Specify the value based on the type of picker (`DateTimePickerType`): * `DATE_AND_TIME`: a calendar date and time in UTC. For example, to represent January 1, 2023 at 12:00 PM UTC, use `1672574400000`. * `DATE_ONLY`: a calendar date at 00:00:00 UTC. For example, to represent January 1, 2023, use `1672531200000`. * `TIME_ONLY`: a time in UTC. For example, to represent 12:00 PM, use `43200000` (or `12 * 60 * 60 * 1000`).',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1DateTimePicker',
    description:
      'Lets users input a date, a time, or both a date and a time. For an example in Google Chat apps, see [Date time picker](https://developers.google.com/chat/ui/widgets/date-time-picker). Users can input text or use the picker to select dates and times. If users input an invalid date or time, the picker shows an error that prompts users to input the information correctly. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1DateTimePicker = Static<typeof GoogleAppsCardV1DateTimePickerSchema>

export const GoogleAppsCardV1SwitchControlSchema = Type.Object(
  {
    controlType: Type.Optional(
      Type.Union([Type.Literal('SWITCH'), Type.Literal('CHECKBOX'), Type.Literal('CHECK_BOX')], {
        description:
          'How the switch appears in the user interface. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name by which the switch widget is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: Type.Optional(GoogleAppsCardV1ActionSchema),
    selected: Type.Optional(Type.Boolean({ description: 'When `true`, the switch is selected.' })),
    value: Type.Optional(
      Type.String({
        description:
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1SwitchControl',
    description:
      'Either a toggle-style switch or a checkbox inside a `decoratedText` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Only supported in the `decoratedText` widget.',
  },
)

export type GoogleAppsCardV1SwitchControl = Static<typeof GoogleAppsCardV1SwitchControlSchema>

export const GoogleAppsCardV1SelectionItemSchema = Type.Object(
  {
    bottomText: Type.Optional(
      Type.String({
        description:
          "For multiselect menus, a text description or label that's displayed below the item's `text` field.",
      }),
    ),
    selected: Type.Optional(
      Type.Boolean({
        description:
          'Whether the item is selected by default. If the selection input only accepts one value (such as for radio buttons or a dropdown menu), only set this field for one item.',
      }),
    ),
    startIconUri: Type.Optional(
      Type.String({
        description:
          "For multiselect menus, the URL for the icon displayed next to the item's `text` field. Supports PNG and JPEG files. Must be an `HTTPS` URL. For example, `https://developers.google.com/chat/images/quickstart-app-avatar.png`.",
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'The text that identifies or describes the item to users.' }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value associated with this item. The client should use this as a form input value. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1SelectionItem',
    description:
      'An item that users can select in a selection input, such as a checkbox or switch. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1SelectionItem = Static<typeof GoogleAppsCardV1SelectionItemSchema>

export const SpaceDataSourceSchema = Type.Object(
  {
    defaultToCurrentSpace: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, the multiselect menu selects the current Google Chat space as an item by default.',
      }),
    ),
  },
  {
    ref: 'SpaceDataSource',
    description:
      'A data source that populates Google Chat spaces as selection items for a multiselect menu. Only populates spaces that the user is a member of. [Google Chat apps](https://developers.google.com/chat):',
  },
)

export type SpaceDataSource = Static<typeof SpaceDataSourceSchema>

export const ChatClientDataSourceMarkupSchema = Type.Object(
  { spaceDataSource: Type.Optional(SpaceDataSourceSchema) },
  {
    ref: 'ChatClientDataSourceMarkup',
    description:
      "For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Chat. The data source populates selection items for the multiselect menu. For example, a user can select Google Chat spaces that they're a member of. [Google Chat apps](https://developers.google.com/chat):",
  },
)

export type ChatClientDataSourceMarkup = Static<typeof ChatClientDataSourceMarkupSchema>

export const HostAppDataSourceMarkupSchema = Type.Object(
  { chatDataSource: Type.Optional(ChatClientDataSourceMarkupSchema) },
  {
    ref: 'HostAppDataSourceMarkup',
    description:
      'For a `SelectionInput` widget that uses a multiselect menu, a data source from a Google Workspace application. The data source populates selection items for the multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  },
)

export type HostAppDataSourceMarkup = Static<typeof HostAppDataSourceMarkupSchema>

export const GoogleAppsCardV1PlatformDataSourceSchema = Type.Object(
  {
    commonDataSource: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('USER')], {
        description:
          'A data source shared by all Google Workspace applications, such as users in a Google Workspace organization.',
      }),
    ),
    hostAppDataSource: Type.Optional(HostAppDataSourceMarkupSchema),
  },
  {
    ref: 'GoogleAppsCardV1PlatformDataSource',
    description:
      'For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Workspace. Used to populate items in a multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  },
)

export type GoogleAppsCardV1PlatformDataSource = Static<
  typeof GoogleAppsCardV1PlatformDataSourceSchema
>

export const GoogleAppsCardV1SelectionInputSchema = Type.Object(
  {
    externalDataSource: Type.Optional(GoogleAppsCardV1ActionSchema),
    items: Type.Optional(
      Type.Array(GoogleAppsCardV1SelectionItemSchema, {
        description:
          'An array of selectable items. For example, an array of radio buttons or checkboxes. Supports up to 100 items.',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The text that appears above the selection input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if users are selecting the urgency of a work ticket from a drop-down menu, the label might be "Urgency" or "Select urgency".',
      }),
    ),
    multiSelectMaxSelectedItems: Type.Optional(
      Type.Integer({
        description:
          'For multiselect menus, the maximum number of items that a user can select. Minimum value is 1 item. If unspecified, defaults to 3 items.',
      }),
    ),
    multiSelectMinQueryLength: Type.Optional(
      Type.Integer({
        description:
          'For multiselect menus, the number of text characters that a user inputs before the Chat app queries autocomplete and displays suggested items in the menu. If unspecified, defaults to 0 characters for static data sources and 3 characters for external data sources.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name that identifies the selection input in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: Type.Optional(GoogleAppsCardV1ActionSchema),
    platformDataSource: Type.Optional(GoogleAppsCardV1PlatformDataSourceSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHECK_BOX'),
          Type.Literal('RADIO_BUTTON'),
          Type.Literal('SWITCH'),
          Type.Literal('DROPDOWN'),
          Type.Literal('MULTI_SELECT'),
        ],
        {
          description:
            'The type of items that are displayed to users in a `SelectionInput` widget. Selection types support different types of interactions. For example, users can select one or more checkboxes, but they can only select one value from a dropdown menu.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleAppsCardV1SelectionInput',
    description:
      'A widget that creates one or more UI items that users can select. For example, a dropdown menu or checkboxes. You can use this widget to collect data that can be predicted or enumerated. For an example in Google Chat apps, see [Selection input](https://developers.google.com/chat/ui/widgets/selection-input). Chat apps can process the value of items that users select or input. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). To collect undefined or abstract data from users, use the TextInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1SelectionInput = Static<typeof GoogleAppsCardV1SelectionInputSchema>

export const GoogleAppsCardV1SuggestionItemSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({
        description:
          'The value of a suggested input to a text input field. This is equivalent to what users enter themselves.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1SuggestionItem',
    description:
      'One suggested value that users can enter in a text input field. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1SuggestionItem = Static<typeof GoogleAppsCardV1SuggestionItemSchema>

export const GoogleAppsCardV1SuggestionsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GoogleAppsCardV1SuggestionItemSchema, {
        description:
          'A list of suggestions used for autocomplete recommendations in text input fields.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1Suggestions',
    description:
      "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  },
)

export type GoogleAppsCardV1Suggestions = Static<typeof GoogleAppsCardV1SuggestionsSchema>

export const GoogleAppsCardV1TextInputSchema = Type.Object(
  {
    autoCompleteAction: Type.Optional(GoogleAppsCardV1ActionSchema),
    hintText: Type.Optional(
      Type.String({
        description:
          'Text that appears below the text input field meant to assist users by prompting them to enter a certain value. This text is always visible. Required if `label` is unspecified. Otherwise, optional.',
      }),
    ),
    initialSuggestions: Type.Optional(GoogleAppsCardV1SuggestionsSchema),
    label: Type.Optional(
      Type.String({
        description:
          "The text that appears above the text input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if you are asking someone's name, but specifically need their surname, write `surname` instead of `name`. Required if `hintText` is unspecified. Otherwise, optional.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name by which the text input is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: Type.Optional(GoogleAppsCardV1ActionSchema),
    placeholderText: Type.Optional(
      Type.String({
        description:
          'Text that appears in the text input field when the field is empty. Use this text to prompt users to enter a value. For example, `Enter a number from 0 to 100`. [Google Chat apps](https://developers.google.com/chat):',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('SINGLE_LINE'), Type.Literal('MULTIPLE_LINE')], {
        description:
          'How a text input field appears in the user interface. For example, whether the field is single or multi-line.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCardV1TextInput',
    description:
      'A field in which users can enter text. Supports suggestions and on-change actions. For an example in Google Chat apps, see [Text input](https://developers.google.com/chat/ui/widgets/text-input). Chat apps receive and can process the value of entered text during form input events. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). When you need to collect undefined or abstract data from users, use a text input. To collect defined or enumerated data from users, use the SelectionInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1TextInput = Static<typeof GoogleAppsCardV1TextInputSchema>

export const GoogleAppsCardV1TextParagraphSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: "The text that's shown in the widget." })) },
  {
    ref: 'GoogleAppsCardV1TextParagraph',
    description:
      'A paragraph of text that supports formatting. For an example in Google Chat apps, see [Text paragraph](https://developers.google.com/chat/ui/widgets/text-paragraph). For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1TextParagraph = Static<typeof GoogleAppsCardV1TextParagraphSchema>

export const GoogleAppsCardV1DividerSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCardV1Divider',
    description:
      'Displays a divider between widgets as a horizontal line. For an example in Google Chat apps, see [Divider](https://developers.google.com/chat/ui/widgets/divider). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a divider: ``` "divider": {} ```',
  },
)

export type GoogleAppsCardV1Divider = Static<typeof GoogleAppsCardV1DividerSchema>

export const GoogleAppsCardV1BorderStyleSchema = Type.Object(
  {
    cornerRadius: Type.Optional(Type.Integer({ description: 'The corner radius for the border.' })),
    strokeColor: Type.Optional(ColorSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BORDER_TYPE_UNSPECIFIED'),
          Type.Literal('NO_BORDER'),
          Type.Literal('STROKE'),
        ],
        { description: 'The border type.' },
      ),
    ),
  },
  {
    ref: 'GoogleAppsCardV1BorderStyle',
    description:
      'The style options for the border of a card or widget, including the border type and color. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1BorderStyle = Static<typeof GoogleAppsCardV1BorderStyleSchema>

export const GoogleAppsCardV1ImageCropStyleSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Number({
        description:
          'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`. For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE_CROP_TYPE_UNSPECIFIED'),
          Type.Literal('SQUARE'),
          Type.Literal('CIRCLE'),
          Type.Literal('RECTANGLE_CUSTOM'),
          Type.Literal('RECTANGLE_4_3'),
        ],
        { description: 'The crop type.' },
      ),
    ),
  },
  {
    ref: 'GoogleAppsCardV1ImageCropStyle',
    description:
      'Represents the crop style applied to an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
  },
)

export type GoogleAppsCardV1ImageCropStyle = Static<typeof GoogleAppsCardV1ImageCropStyleSchema>

export const GoogleAppsCardV1ImageComponentSchema = Type.Object(
  {
    altText: Type.Optional(Type.String({ description: 'The accessibility label for the image.' })),
    borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
    cropStyle: Type.Optional(GoogleAppsCardV1ImageCropStyleSchema),
    imageUri: Type.Optional(Type.String({ description: 'The image URL.' })),
  },
  {
    ref: 'GoogleAppsCardV1ImageComponent',
    description:
      'Represents an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1ImageComponent = Static<typeof GoogleAppsCardV1ImageComponentSchema>

export const GoogleAppsCardV1GridItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "A user-specified identifier for this grid item. This identifier is returned in the parent grid's `onClick` callback parameters.",
      }),
    ),
    image: Type.Optional(GoogleAppsCardV1ImageComponentSchema),
    layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('GRID_ITEM_LAYOUT_UNSPECIFIED'),
          Type.Literal('TEXT_BELOW'),
          Type.Literal('TEXT_ABOVE'),
        ],
        { description: 'The layout to use for the grid item.' },
      ),
    ),
    subtitle: Type.Optional(Type.String({ description: "The grid item's subtitle." })),
    title: Type.Optional(Type.String({ description: "The grid item's title." })),
  },
  {
    ref: 'GoogleAppsCardV1GridItem',
    description:
      'Represents an item in a grid layout. Items can contain text, an image, or both text and an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export type GoogleAppsCardV1GridItem = Static<typeof GoogleAppsCardV1GridItemSchema>

export const GoogleAppsCardV1CardSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
  },
  'GoogleAppsCardV1CardSchema',
  { ref: 'GoogleAppsCardV1Card' },
)

export type GoogleAppsCardV1Card = Static<typeof GoogleAppsCardV1CardSchema>

export const GoogleAppsCardV1CardActionSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
  },
  'GoogleAppsCardV1CardActionSchema',
  { ref: 'GoogleAppsCardV1CardAction' },
)

export type GoogleAppsCardV1CardAction = Static<typeof GoogleAppsCardV1CardActionSchema>

export const GoogleAppsCardV1OnClickSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
  },
  'GoogleAppsCardV1OnClickSchema',
  { ref: 'GoogleAppsCardV1OnClick' },
)

export type GoogleAppsCardV1OnClick = Static<typeof GoogleAppsCardV1OnClickSchema>

export const GoogleAppsCardV1CardFixedFooterSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
  },
  'GoogleAppsCardV1CardFixedFooterSchema',
  { ref: 'GoogleAppsCardV1CardFixedFooter' },
)

export type GoogleAppsCardV1CardFixedFooter = Static<typeof GoogleAppsCardV1CardFixedFooterSchema>

export const GoogleAppsCardV1ButtonSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
  },
  'GoogleAppsCardV1ButtonSchema',
  { ref: 'GoogleAppsCardV1Button' },
)

export type GoogleAppsCardV1Button = Static<typeof GoogleAppsCardV1ButtonSchema>

export const GoogleAppsCardV1SectionSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
  },
  'GoogleAppsCardV1SectionSchema',
  { ref: 'GoogleAppsCardV1Section' },
)

export type GoogleAppsCardV1Section = Static<typeof GoogleAppsCardV1SectionSchema>

export const GoogleAppsCardV1WidgetSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
  },
  'GoogleAppsCardV1WidgetSchema',
  { ref: 'GoogleAppsCardV1Widget' },
)

export type GoogleAppsCardV1Widget = Static<typeof GoogleAppsCardV1WidgetSchema>

export const GoogleAppsCardV1ButtonListSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
  },
  'GoogleAppsCardV1ButtonListSchema',
  { ref: 'GoogleAppsCardV1ButtonList' },
)

export type GoogleAppsCardV1ButtonList = Static<typeof GoogleAppsCardV1ButtonListSchema>

export const GoogleAppsCardV1ColumnsSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
  },
  'GoogleAppsCardV1ColumnsSchema',
  { ref: 'GoogleAppsCardV1Columns' },
)

export type GoogleAppsCardV1Columns = Static<typeof GoogleAppsCardV1ColumnsSchema>

export const GoogleAppsCardV1ColumnSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
  },
  'GoogleAppsCardV1ColumnSchema',
  { ref: 'GoogleAppsCardV1Column' },
)

export type GoogleAppsCardV1Column = Static<typeof GoogleAppsCardV1ColumnSchema>

export const GoogleAppsCardV1WidgetsSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
  },
  'GoogleAppsCardV1WidgetsSchema',
  { ref: 'GoogleAppsCardV1Widgets' },
)

export type GoogleAppsCardV1Widgets = Static<typeof GoogleAppsCardV1WidgetsSchema>

export const GoogleAppsCardV1DecoratedTextSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
  },
  'GoogleAppsCardV1DecoratedTextSchema',
  { ref: 'GoogleAppsCardV1DecoratedText' },
)

export type GoogleAppsCardV1DecoratedText = Static<typeof GoogleAppsCardV1DecoratedTextSchema>

export const GoogleAppsCardV1ImageSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
  },
  'GoogleAppsCardV1ImageSchema',
  { ref: 'GoogleAppsCardV1Image' },
)

export type GoogleAppsCardV1Image = Static<typeof GoogleAppsCardV1ImageSchema>

export const GoogleAppsCardV1GridSchema = Type.Cyclic(
  {
    GoogleAppsCardV1CardActionSchema: Type.Object(
      {
        actionLabel: Type.Optional(
          Type.String({ description: 'The label that displays as the action menu item.' }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'The `onClick` action for this action item.',
          }),
        ),
      },
      {
        description:
          'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      },
    ),
    GoogleAppsCardV1CardFixedFooterSchema: Type.Object(
      {
        primaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The primary button of the fixed footer. The button must be a text button with text and color set.',
          }),
        ),
        secondaryButton: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description:
              'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          }),
        ),
      },
      {
        description:
          'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1DecoratedTextSchema: Type.Object(
      {
        bottomLabel: Type.Optional(
          Type.String({ description: 'The text that appears below `text`. Always wraps.' }),
        ),
        button: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonSchema', {
            description: 'A button that a user can click to trigger an action.',
          }),
        ),
        endIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
          }),
        ),
        startIcon: Type.Optional(GoogleAppsCardV1IconSchema),
        switchControl: Type.Optional(GoogleAppsCardV1SwitchControlSchema),
        text: Type.Optional(
          Type.String({
            description:
              'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        topLabel: Type.Optional(
          Type.String({ description: 'The text that appears above `text`. Always truncates.' }),
        ),
        wrapText: Type.Optional(
          Type.Boolean({
            description:
              'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          }),
        ),
      },
      {
        description:
          'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ImageSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description: "The alternative text of this image that's used for accessibility.",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description: 'When a user clicks the image, the click triggers this action.',
          }),
        ),
      },
      {
        description:
          'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1WidgetsSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', { description: 'ButtonList widget.' }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', { description: 'DecoratedText widget.' }),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', { description: 'Image widget.' }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
      },
    ),
    GoogleAppsCardV1ColumnSchema: Type.Object(
      {
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        horizontalSizeStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
              Type.Literal('FILL_AVAILABLE_SPACE'),
              Type.Literal('FILL_MINIMUM_SPACE'),
            ],
            {
              description:
                'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        verticalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('CENTER'),
              Type.Literal('TOP'),
              Type.Literal('BOTTOM'),
            ],
            {
              description:
                'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
            },
          ),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetsSchema'), {
            description:
              'An array of widgets included in a column. Widgets appear in the order that they are specified.',
          }),
        ),
      },
      { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
    ),
    GoogleAppsCardV1ColumnsSchema: Type.Object(
      {
        columnItems: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ColumnSchema'), {
            description:
              'An array of columns. You can include up to 2 columns in a card or dialog.',
          }),
        ),
      },
      {
        description:
          "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
      },
    ),
    GoogleAppsCardV1WidgetSchema: Type.Object(
      {
        buttonList: Type.Optional(
          Type.Ref('GoogleAppsCardV1ButtonListSchema', {
            description:
              'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
          }),
        ),
        columns: Type.Optional(
          Type.Ref('GoogleAppsCardV1ColumnsSchema', {
            description:
              'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
          }),
        ),
        dateTimePicker: Type.Optional(GoogleAppsCardV1DateTimePickerSchema),
        decoratedText: Type.Optional(
          Type.Ref('GoogleAppsCardV1DecoratedTextSchema', {
            description:
              'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
          }),
        ),
        divider: Type.Optional(GoogleAppsCardV1DividerSchema),
        grid: Type.Optional(
          Type.Ref('GoogleAppsCardV1GridSchema', {
            description:
              'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
          }),
        ),
        horizontalAlignment: Type.Optional(
          Type.Union(
            [
              Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
              Type.Literal('START'),
              Type.Literal('CENTER'),
              Type.Literal('END'),
            ],
            {
              description:
                'Specifies whether widgets align to the left, right, or center of a column.',
            },
          ),
        ),
        image: Type.Optional(
          Type.Ref('GoogleAppsCardV1ImageSchema', {
            description:
              'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
          }),
        ),
        selectionInput: Type.Optional(GoogleAppsCardV1SelectionInputSchema),
        textInput: Type.Optional(GoogleAppsCardV1TextInputSchema),
        textParagraph: Type.Optional(GoogleAppsCardV1TextParagraphSchema),
      },
      {
        description:
          'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
      },
    ),
    GoogleAppsCardV1SectionSchema: Type.Object(
      {
        collapsible: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
          }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          }),
        ),
        uncollapsibleWidgetsCount: Type.Optional(
          Type.Integer({
            description:
              'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
          }),
        ),
        widgets: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1WidgetSchema'), {
            description: 'All the widgets in the section. Must contain at least one widget.',
          }),
        ),
      },
      {
        description:
          "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
      },
    ),
    GoogleAppsCardV1CardSchema: Type.Object(
      {
        cardActions: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1CardActionSchema'), {
            description:
              'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          }),
        ),
        displayStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
              Type.Literal('PEEK'),
              Type.Literal('REPLACE'),
            ],
            {
              description:
                'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
            },
          ),
        ),
        fixedFooter: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardFixedFooterSchema', {
            description:
              'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
          }),
        ),
        header: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        peekCardHeader: Type.Optional(GoogleAppsCardV1CardHeaderSchema),
        sectionDividerStyle: Type.Optional(
          Type.Union(
            [
              Type.Literal('DIVIDER_STYLE_UNSPECIFIED'),
              Type.Literal('SOLID_DIVIDER'),
              Type.Literal('NO_DIVIDER'),
            ],
            { description: 'The divider style between sections.' },
          ),
        ),
        sections: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1SectionSchema'), {
            description:
              'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
          }),
        ),
      },
      {
        description:
          'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
      },
    ),
    GoogleAppsCardV1OnClickSchema: Type.Object(
      {
        action: Type.Optional(GoogleAppsCardV1ActionSchema),
        card: Type.Optional(
          Type.Ref('GoogleAppsCardV1CardSchema', {
            description:
              'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          }),
        ),
        openDynamicLinkAction: Type.Optional(GoogleAppsCardV1ActionSchema),
        openLink: Type.Optional(GoogleAppsCardV1OpenLinkSchema),
      },
      {
        description:
          'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonSchema: Type.Object(
      {
        altText: Type.Optional(
          Type.String({
            description:
              'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
          }),
        ),
        color: Type.Optional(ColorSchema),
        disabled: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
          }),
        ),
        icon: Type.Optional(GoogleAppsCardV1IconSchema),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'The text displayed inside the button.' })),
      },
      {
        description:
          'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1ButtonListSchema: Type.Object(
      {
        buttons: Type.Optional(
          Type.Array(Type.Ref('GoogleAppsCardV1ButtonSchema'), {
            description: 'An array of buttons.',
          }),
        ),
      },
      {
        description:
          'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      },
    ),
    GoogleAppsCardV1GridSchema: Type.Object(
      {
        borderStyle: Type.Optional(GoogleAppsCardV1BorderStyleSchema),
        columnCount: Type.Optional(
          Type.Integer({
            description:
              "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          }),
        ),
        items: Type.Optional(
          Type.Array(GoogleAppsCardV1GridItemSchema, {
            description: 'The items to display in the grid.',
          }),
        ),
        onClick: Type.Optional(
          Type.Ref('GoogleAppsCardV1OnClickSchema', {
            description:
              "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The text that displays in the grid header.' }),
        ),
      },
      {
        description:
          'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      },
    ),
  },
  'GoogleAppsCardV1GridSchema',
  { ref: 'GoogleAppsCardV1Grid' },
)

export type GoogleAppsCardV1Grid = Static<typeof GoogleAppsCardV1GridSchema>

export const DialogSchema = Type.Object(
  { body: Type.Optional(GoogleAppsCardV1CardSchema) },
  { ref: 'Dialog', description: 'Wrapper around the card body of the dialog.' },
)

export type Dialog = Static<typeof DialogSchema>

export const DialogActionSchema = Type.Object(
  { actionStatus: Type.Optional(ActionStatusSchema), dialog: Type.Optional(DialogSchema) },
  {
    ref: 'DialogAction',
    description:
      'Contains a [dialog](https://developers.google.com/chat/how-tos/dialogs) and request status code.',
  },
)

export type DialogAction = Static<typeof DialogActionSchema>

export const SelectionItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GoogleAppsCardV1SelectionItemSchema, {
        description: 'An array of the SelectionItem objects.',
      }),
    ),
  },
  { ref: 'SelectionItems', description: 'List of widget autocomplete results.' },
)

export type SelectionItems = Static<typeof SelectionItemsSchema>

export const UpdatedWidgetSchema = Type.Object(
  {
    suggestions: Type.Optional(SelectionItemsSchema),
    widget: Type.Optional(
      Type.String({
        description:
          'The ID of the updated widget. The ID must match the one for the widget that triggered the update request.',
      }),
    ),
  },
  {
    ref: 'UpdatedWidget',
    description:
      'The response of the updated widget. Used to provide autocomplete options for a widget.',
  },
)

export type UpdatedWidget = Static<typeof UpdatedWidgetSchema>

export const ActionResponseSchema = Type.Object(
  {
    dialogAction: Type.Optional(DialogActionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('NEW_MESSAGE'),
          Type.Literal('UPDATE_MESSAGE'),
          Type.Literal('UPDATE_USER_MESSAGE_CARDS'),
          Type.Literal('REQUEST_CONFIG'),
          Type.Literal('DIALOG'),
          Type.Literal('UPDATE_WIDGET'),
        ],
        { description: 'Input only. The type of Chat app response.' },
      ),
    ),
    updatedWidget: Type.Optional(UpdatedWidgetSchema),
    url: Type.Optional(
      Type.String({
        description:
          'Input only. URL for users to authenticate or configure. (Only for `REQUEST_CONFIG` response types.)',
      }),
    ),
  },
  {
    ref: 'ActionResponse',
    description: 'Parameters that a Chat app can use to configure how its response is posted.',
  },
)

export type ActionResponse = Static<typeof ActionResponseSchema>

export const UserSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: "Output only. The user's display name.", readOnly: true }),
    ),
    domainId: Type.Optional(
      Type.String({ description: "Unique identifier of the user's Google Workspace domain." }),
    ),
    isAnonymous: Type.Optional(
      Type.Boolean({
        description:
          'Output only. When `true`, the user is deleted or their profile is not visible.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Resource name for a Google Chat user. Format: `users/{user}`. `users/app` can be used as an alias for the calling app bot user. For human users, `{user}` is the same user identifier as: - the `id` for the [Person](https://developers.google.com/people/api/rest/v1/people) in the People API. For example, `users/123456789` in Chat API represents the same person as the `123456789` Person profile ID in People API. - the `id` for a [user](https://developers.google.com/admin-sdk/directory/reference/rest/v1/users) in the Admin SDK Directory API. - the user's email address can be used as an alias for `{user}` in API requests. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can use `users/user@example.com` as an alias to reference `users/123456789`. Only the canonical resource name (for example `users/123456789`) will be returned from the API.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('HUMAN'), Type.Literal('BOT')], {
        description: 'User type.',
      }),
    ),
  },
  {
    ref: 'User',
    description:
      "A user in Google Chat. When returned as an output from a request, if your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output for a `User` resource only populates the user's `name` and `type`.",
  },
)

export type User = Static<typeof UserSchema>

export const SlashCommandMetadataSchema = Type.Object(
  {
    bot: Type.Optional(UserSchema),
    commandId: Type.Optional(
      Type.String({ description: 'The command ID of the invoked slash command.' }),
    ),
    commandName: Type.Optional(
      Type.String({ description: 'The name of the invoked slash command.' }),
    ),
    triggersDialog: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the slash command is for a dialog.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('ADD'), Type.Literal('INVOKE')], {
        description: 'The type of slash command.',
      }),
    ),
  },
  { ref: 'SlashCommandMetadata', description: 'Annotation metadata for slash commands (/).' },
)

export type SlashCommandMetadata = Static<typeof SlashCommandMetadataSchema>

export const UserMentionMetadataSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('ADD'), Type.Literal('MENTION')], {
        description: 'The type of user mention.',
      }),
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserMentionMetadata', description: 'Annotation metadata for user mentions (@).' },
)

export type UserMentionMetadata = Static<typeof UserMentionMetadataSchema>

export const AnnotationSchema = Type.Object(
  {
    length: Type.Optional(
      Type.Integer({
        description:
          'Length of the substring in the plain-text message body this annotation corresponds to.',
      }),
    ),
    slashCommand: Type.Optional(SlashCommandMetadataSchema),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'Start index (0-based, inclusive) in the plain-text message body this annotation corresponds to.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOTATION_TYPE_UNSPECIFIED'),
          Type.Literal('USER_MENTION'),
          Type.Literal('SLASH_COMMAND'),
        ],
        { description: 'The type of this annotation.' },
      ),
    ),
    userMention: Type.Optional(UserMentionMetadataSchema),
  },
  {
    ref: 'Annotation',
    description:
      'Output only. Annotations associated with the plain-text body of the message. To add basic formatting to a text message, see [Format text messages](https://developers.google.com/chat/format-messages). Example plain-text message body: ``` Hello @FooBot how are you!" ``` The corresponding annotations metadata: ``` "annotations":[{ "type":"USER_MENTION", "startIndex":6, "length":7, "userMention": { "user": { "name":"users/{user}", "displayName":"FooBot", "avatarUrl":"https://goo.gl/aeDtrS", "type":"BOT" }, "type":"MENTION" } }] ```',
  },
)

export type Annotation = Static<typeof AnnotationSchema>

export const AttachedGifSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description: 'Output only. The URL that hosts the GIF image.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AttachedGif', description: "A GIF image that's specified by a URL." },
)

export type AttachedGif = Static<typeof AttachedGifSchema>

export const AttachmentDataRefSchema = Type.Object(
  {
    attachmentUploadToken: Type.Optional(
      Type.String({
        description:
          'Opaque token containing a reference to an uploaded attachment. Treated by clients as an opaque string and used to create or update Chat messages with attachments.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'The resource name of the attachment data. This field is used with the media API to download the attachment data.',
      }),
    ),
  },
  { ref: 'AttachmentDataRef' },
)

export type AttachmentDataRef = Static<typeof AttachmentDataRefSchema>

export const DriveDataRefSchema = Type.Object(
  {
    driveFileId: Type.Optional(
      Type.String({ description: 'The ID for the drive file. Use with the Drive API.' }),
    ),
  },
  { ref: 'DriveDataRef', description: 'A reference to the data of a drive attachment.' },
)

export type DriveDataRef = Static<typeof DriveDataRefSchema>

export const AttachmentSchema = Type.Object(
  {
    attachmentDataRef: Type.Optional(AttachmentDataRefSchema),
    contentName: Type.Optional(
      Type.String({
        description: 'Output only. The original file name for the content, not the full path.',
        readOnly: true,
      }),
    ),
    contentType: Type.Optional(
      Type.String({
        description: 'Output only. The content type (MIME type) of the file.',
        readOnly: true,
      }),
    ),
    downloadUri: Type.Optional(
      Type.String({
        description:
          "Output only. The download URL which should be used to allow a human user to download the attachment. Chat apps shouldn't use this URL to download attachment content.",
        readOnly: true,
      }),
    ),
    driveDataRef: Type.Optional(DriveDataRefSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the attachment, in the form `spaces/*/messages/*/attachments/*`.',
      }),
    ),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_UNSPECIFIED'),
          Type.Literal('DRIVE_FILE'),
          Type.Literal('UPLOADED_CONTENT'),
        ],
        { description: 'Output only. The source of the attachment.', readOnly: true },
      ),
    ),
    thumbnailUri: Type.Optional(
      Type.String({
        description:
          "Output only. The thumbnail URL which should be used to preview the attachment to a human user. Chat apps shouldn't use this URL to download attachment content.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'Attachment', description: 'An attachment in Google Chat.' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const FormActionSchema = Type.Object(
  {
    actionMethodName: Type.Optional(
      Type.String({
        description:
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. You can use the same method name for several elements that trigger a common behavior.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(ActionParameterSchema, { description: 'List of action parameters.' }),
    ),
  },
  {
    ref: 'FormAction',
    description:
      'A form action describes the behavior when the form is submitted. For example, you can invoke Apps Script to handle the form.',
  },
)

export type FormAction = Static<typeof FormActionSchema>

export const OpenLinkSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'The URL to open.' })) },
  { ref: 'OpenLink', description: 'A link that opens a new window.' },
)

export type OpenLink = Static<typeof OpenLinkSchema>

export const OnClickSchema = Type.Object(
  { action: Type.Optional(FormActionSchema), openLink: Type.Optional(OpenLinkSchema) },
  { ref: 'OnClick', description: 'An `onclick` action (for example, open a link).' },
)

export type OnClick = Static<typeof OnClickSchema>

export const ImageButtonSchema = Type.Object(
  {
    icon: Type.Optional(
      Type.Union(
        [
          Type.Literal('ICON_UNSPECIFIED'),
          Type.Literal('AIRPLANE'),
          Type.Literal('BOOKMARK'),
          Type.Literal('BUS'),
          Type.Literal('CAR'),
          Type.Literal('CLOCK'),
          Type.Literal('CONFIRMATION_NUMBER_ICON'),
          Type.Literal('DOLLAR'),
          Type.Literal('DESCRIPTION'),
          Type.Literal('EMAIL'),
          Type.Literal('EVENT_PERFORMER'),
          Type.Literal('EVENT_SEAT'),
          Type.Literal('FLIGHT_ARRIVAL'),
          Type.Literal('FLIGHT_DEPARTURE'),
          Type.Literal('HOTEL'),
          Type.Literal('HOTEL_ROOM_TYPE'),
          Type.Literal('INVITE'),
          Type.Literal('MAP_PIN'),
          Type.Literal('MEMBERSHIP'),
          Type.Literal('MULTIPLE_PEOPLE'),
          Type.Literal('OFFER'),
          Type.Literal('PERSON'),
          Type.Literal('PHONE'),
          Type.Literal('RESTAURANT_ICON'),
          Type.Literal('SHOPPING_CART'),
          Type.Literal('STAR'),
          Type.Literal('STORE'),
          Type.Literal('TICKET'),
          Type.Literal('TRAIN'),
          Type.Literal('VIDEO_CAMERA'),
          Type.Literal('VIDEO_PLAY'),
        ],
        {
          description:
            'The icon specified by an `enum` that indices to an icon provided by Chat API.',
        },
      ),
    ),
    iconUrl: Type.Optional(Type.String({ description: 'The icon specified by a URL.' })),
    name: Type.Optional(
      Type.String({
        description:
          "The name of this `image_button` that's used for accessibility. Default value is provided if this name isn't specified.",
      }),
    ),
    onClick: Type.Optional(OnClickSchema),
  },
  { ref: 'ImageButton', description: 'An image button with an `onclick` action.' },
)

export type ImageButton = Static<typeof ImageButtonSchema>

export const TextButtonSchema = Type.Object(
  {
    onClick: Type.Optional(OnClickSchema),
    text: Type.Optional(Type.String({ description: 'The text of the button.' })),
  },
  { ref: 'TextButton', description: 'A button with text and `onclick` action.' },
)

export type TextButton = Static<typeof TextButtonSchema>

export const ButtonSchema = Type.Object(
  { imageButton: Type.Optional(ImageButtonSchema), textButton: Type.Optional(TextButtonSchema) },
  { ref: 'Button', description: 'A button. Can be a text button or an image button.' },
)

export type Button = Static<typeof ButtonSchema>

export const CardActionSchema = Type.Object(
  {
    actionLabel: Type.Optional(
      Type.String({ description: 'The label used to be displayed in the action menu item.' }),
    ),
    onClick: Type.Optional(OnClickSchema),
  },
  {
    ref: 'CardAction',
    description:
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  },
)

export type CardAction = Static<typeof CardActionSchema>

export const CardHeaderSchema = Type.Object(
  {
    imageStyle: Type.Optional(
      Type.Union(
        [Type.Literal('IMAGE_STYLE_UNSPECIFIED'), Type.Literal('IMAGE'), Type.Literal('AVATAR')],
        { description: "The image's type (for example, square border or circular border)." },
      ),
    ),
    imageUrl: Type.Optional(
      Type.String({ description: 'The URL of the image in the card header.' }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'The subtitle of the card header.' })),
    title: Type.Optional(
      Type.String({
        description:
          'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each takes up one line. If only the title is specified, it takes up both lines.',
      }),
    ),
  },
  { ref: 'CardHeader' },
)

export type CardHeader = Static<typeof CardHeaderSchema>

export const ImageSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Number({
        description:
          "The aspect ratio of this image (width and height). This field lets you reserve the right height for the image while waiting for it to load. It's not meant to override the built-in aspect ratio of the image. If unset, the server fills it by prefetching the image.",
      }),
    ),
    imageUrl: Type.Optional(Type.String({ description: 'The URL of the image.' })),
    onClick: Type.Optional(OnClickSchema),
  },
  {
    ref: 'Image',
    description: "An image that's specified by a URL and can have an `onclick` action.",
  },
)

export type Image = Static<typeof ImageSchema>

export const KeyValueSchema = Type.Object(
  {
    bottomLabel: Type.Optional(
      Type.String({
        description:
          'The text of the bottom label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
    button: Type.Optional(ButtonSchema),
    content: Type.Optional(
      Type.String({
        description:
          'The text of the content. Formatted text supported and always required. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
    contentMultiline: Type.Optional(
      Type.Boolean({ description: 'If the content should be multiline.' }),
    ),
    icon: Type.Optional(
      Type.Union(
        [
          Type.Literal('ICON_UNSPECIFIED'),
          Type.Literal('AIRPLANE'),
          Type.Literal('BOOKMARK'),
          Type.Literal('BUS'),
          Type.Literal('CAR'),
          Type.Literal('CLOCK'),
          Type.Literal('CONFIRMATION_NUMBER_ICON'),
          Type.Literal('DOLLAR'),
          Type.Literal('DESCRIPTION'),
          Type.Literal('EMAIL'),
          Type.Literal('EVENT_PERFORMER'),
          Type.Literal('EVENT_SEAT'),
          Type.Literal('FLIGHT_ARRIVAL'),
          Type.Literal('FLIGHT_DEPARTURE'),
          Type.Literal('HOTEL'),
          Type.Literal('HOTEL_ROOM_TYPE'),
          Type.Literal('INVITE'),
          Type.Literal('MAP_PIN'),
          Type.Literal('MEMBERSHIP'),
          Type.Literal('MULTIPLE_PEOPLE'),
          Type.Literal('OFFER'),
          Type.Literal('PERSON'),
          Type.Literal('PHONE'),
          Type.Literal('RESTAURANT_ICON'),
          Type.Literal('SHOPPING_CART'),
          Type.Literal('STAR'),
          Type.Literal('STORE'),
          Type.Literal('TICKET'),
          Type.Literal('TRAIN'),
          Type.Literal('VIDEO_CAMERA'),
          Type.Literal('VIDEO_PLAY'),
        ],
        {
          description:
            "An enum value that's replaced by the Chat API with the corresponding icon image.",
        },
      ),
    ),
    iconUrl: Type.Optional(Type.String({ description: 'The icon specified by a URL.' })),
    onClick: Type.Optional(OnClickSchema),
    topLabel: Type.Optional(
      Type.String({
        description:
          'The text of the top label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
  },
  {
    ref: 'KeyValue',
    description:
      'A UI element contains a key (label) and a value (content). This element can also contain some actions such as `onclick` button.',
  },
)

export type KeyValue = Static<typeof KeyValueSchema>

export const TextParagraphSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  {
    ref: 'TextParagraph',
    description:
      'A paragraph of text. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  },
)

export type TextParagraph = Static<typeof TextParagraphSchema>

export const WidgetMarkupSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(ButtonSchema, {
        description:
          'A list of buttons. Buttons is also `oneof data` and only one of these fields should be set.',
      }),
    ),
    image: Type.Optional(ImageSchema),
    keyValue: Type.Optional(KeyValueSchema),
    textParagraph: Type.Optional(TextParagraphSchema),
  },
  { ref: 'WidgetMarkup', description: 'A widget is a UI element that presents text and images.' },
)

export type WidgetMarkup = Static<typeof WidgetMarkupSchema>

export const SectionSchema = Type.Object(
  {
    header: Type.Optional(
      Type.String({
        description:
          'The header of the section. Formatted text is supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
    widgets: Type.Optional(
      Type.Array(WidgetMarkupSchema, {
        description: 'A section must contain at least one widget.',
      }),
    ),
  },
  {
    ref: 'Section',
    description:
      "A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there's currently no need for layout properties (for example, float).",
  },
)

export type Section = Static<typeof SectionSchema>

export const CardSchema = Type.Object(
  {
    cardActions: Type.Optional(
      Type.Array(CardActionSchema, { description: 'The actions of this card.' }),
    ),
    header: Type.Optional(CardHeaderSchema),
    name: Type.Optional(Type.String({ description: 'Name of the card.' })),
    sections: Type.Optional(
      Type.Array(SectionSchema, { description: 'Sections are separated by a line divider.' }),
    ),
  },
  {
    ref: 'Card',
    description: 'A card is a UI element that can contain UI widgets such as text and images.',
  },
)

export type Card = Static<typeof CardSchema>

export const CardWithIdSchema = Type.Object(
  {
    card: Type.Optional(GoogleAppsCardV1CardSchema),
    cardId: Type.Optional(
      Type.String({
        description:
          'Required if the message contains multiple cards. A unique identifier for a card in a message.',
      }),
    ),
  },
  {
    ref: 'CardWithId',
    description:
      "A [card](https://developers.google.com/chat/api/reference/rest/v1/cards) in a Google Chat message. Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the message can't contain cards. [Card builder](https://addons.gsuite.google.com/uikit/builder)",
  },
)

export type CardWithId = Static<typeof CardWithIdSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const ChatAppLogEntrySchema = Type.Object(
  {
    deployment: Type.Optional(
      Type.String({
        description:
          'The deployment that caused the error. For Chat apps built in Apps Script, this is the deployment ID defined by Apps Script.',
      }),
    ),
    deploymentFunction: Type.Optional(
      Type.String({
        description:
          'The unencrypted `callback_method` name that was running when the error was encountered.',
      }),
    ),
    error: Type.Optional(StatusSchema),
  },
  {
    ref: 'ChatAppLogEntry',
    description:
      'JSON payload of error messages. If the Cloud Logging API is enabled, these error messages are logged to [Google Cloud Logging](https://cloud.google.com/logging/docs).',
  },
)

export type ChatAppLogEntry = Static<typeof ChatAppLogEntrySchema>

export const DateInputSchema = Type.Object(
  {
    msSinceEpoch: Type.Optional(
      Type.String({ description: 'Time since epoch time, in milliseconds.' }),
    ),
  },
  { ref: 'DateInput', description: 'Date input values.' },
)

export type DateInput = Static<typeof DateInputSchema>

export const DateTimeInputSchema = Type.Object(
  {
    hasDate: Type.Optional(
      Type.Boolean({ description: 'Whether the `datetime` input includes a calendar date.' }),
    ),
    hasTime: Type.Optional(
      Type.Boolean({ description: 'Whether the `datetime` input includes a timestamp.' }),
    ),
    msSinceEpoch: Type.Optional(
      Type.String({ description: 'Time since epoch time, in milliseconds.' }),
    ),
  },
  { ref: 'DateTimeInput', description: 'Date and time input values.' },
)

export type DateTimeInput = Static<typeof DateTimeInputSchema>

export const StringInputsSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Array(Type.String(), { description: 'An list of strings entered by the user.' }),
    ),
  },
  {
    ref: 'StringInputs',
    description:
      'Input parameter for regular widgets. For single-valued widgets, it is a single value list. For multi-valued widgets, such as checkbox, all the values are presented.',
  },
)

export type StringInputs = Static<typeof StringInputsSchema>

export const TimeInputSchema = Type.Object(
  {
    hours: Type.Optional(Type.Integer({ description: 'The hour on a 24-hour clock.' })),
    minutes: Type.Optional(
      Type.Integer({
        description: 'The number of minutes past the hour. Valid values are 0 to 59.',
      }),
    ),
  },
  { ref: 'TimeInput', description: 'Time input values.' },
)

export type TimeInput = Static<typeof TimeInputSchema>

export const InputsSchema = Type.Object(
  {
    dateInput: Type.Optional(DateInputSchema),
    dateTimeInput: Type.Optional(DateTimeInputSchema),
    stringInputs: Type.Optional(StringInputsSchema),
    timeInput: Type.Optional(TimeInputSchema),
  },
  {
    ref: 'Inputs',
    description:
      'Types of data that users can [input on cards or dialogs](https://developers.google.com/chat/ui/read-form-data). The input type depends on the type of values that the widget accepts.',
  },
)

export type Inputs = Static<typeof InputsSchema>

export const TimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The [IANA TZ](https://www.iana.org/time-zones) time zone database code, such as "America/Toronto".',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The user timezone offset, in milliseconds, from Coordinated Universal Time (UTC).',
      }),
    ),
  },
  {
    ref: 'TimeZone',
    description:
      'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
  },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const CommonEventObjectSchema = Type.Object(
  {
    formInputs: Type.Optional(
      Type.Record(Type.String(), InputsSchema, {
        description:
          'A map containing the values that a user inputs in a widget from a card or dialog. The map keys are the string IDs assigned to each widget, and the values represent inputs to the widget. For details, see [Process information inputted by users](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    hostApp: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_HOST_APP'),
          Type.Literal('GMAIL'),
          Type.Literal('CALENDAR'),
          Type.Literal('DRIVE'),
          Type.Literal('DEMO'),
          Type.Literal('DOCS'),
          Type.Literal('MEET'),
          Type.Literal('SHEETS'),
          Type.Literal('SLIDES'),
          Type.Literal('DRAWINGS'),
          Type.Literal('CHAT'),
          Type.Literal('CHAT_IN_GMAIL'),
        ],
        {
          description:
            'The hostApp enum which indicates the app the add-on is invoked from. Always `CHAT` for Chat apps.',
        },
      ),
    ),
    invokedFunction: Type.Optional(
      Type.String({
        description:
          'Name of the invoked function associated with the widget. Only set for Chat apps.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Custom [parameters](/chat/api/reference/rest/v1/cards#ActionParameter) passed to the invoked function. Both keys and values must be strings.',
      }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_PLATFORM'),
          Type.Literal('WEB'),
          Type.Literal('IOS'),
          Type.Literal('ANDROID'),
        ],
        {
          description:
            'The platform enum which indicates the platform where the event originates (`WEB`, `IOS`, or `ANDROID`). Not supported by Chat apps.',
        },
      ),
    ),
    timeZone: Type.Optional(TimeZoneSchema),
    userLocale: Type.Optional(
      Type.String({
        description:
          'The full `locale.displayName` in the format of [ISO 639 language code]-[ISO 3166 country/region code] such as "en-US".',
      }),
    ),
  },
  {
    ref: 'CommonEventObject',
    description:
      "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes data submitted by users interacting with cards, like data entered in [dialogs](https://developers.google.com/chat/how-tos/dialogs).",
  },
)

export type CommonEventObject = Static<typeof CommonEventObjectSchema>

export const CompleteImportSpaceRequestSchema = Type.Object(
  {},
  {
    ref: 'CompleteImportSpaceRequest',
    description: 'Request message for completing the import process for a space.',
  },
)

export type CompleteImportSpaceRequest = Static<typeof CompleteImportSpaceRequestSchema>

export const SpaceDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          "Optional. A description of the space. For example, describe the space's discussion topic, functional purpose, or participants. Supports up to 150 characters.",
      }),
    ),
    guidelines: Type.Optional(
      Type.String({
        description:
          "Optional. The space's rules, expectations, and etiquette. Supports up to 5,000 characters.",
      }),
    ),
  },
  { ref: 'SpaceDetails', description: 'Details about the space including description and rules.' },
)

export type SpaceDetails = Static<typeof SpaceDetailsSchema>

export const SpaceSchema = Type.Object(
  {
    adminInstalled: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the Chat app was installed by a Google Workspace administrator. Administrators can install a Chat app for their domain, organizational unit, or a group of users. Administrators can only install Chat apps for direct messaging between users and the app. To support admin install, your app must feature direct messaging.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Optional. Immutable. For spaces created in Chat, the time the space was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the space was created in the source in order to preserve the original creation time. Only populated in the output when `spaceType` is `GROUP_CHAT` or `SPACE`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          "The space's display name. Required when [creating a space](https://developers.google.com/chat/api/reference/rest/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space or updating the `displayName`, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. For direct messages, this field might be empty. Supports up to 128 characters.",
      }),
    ),
    externalUserAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Immutable. Whether this space permits any Google Chat user as a member. Input when creating a space in a Google Workspace organization. Omit this field when creating spaces in the following conditions: * The authenticated user uses a Google Account. By default, the space permits any Google Chat user. * The space is used to [import data to Google Chat] (https://developers.google.com/chat/api/guides/import-data-overview). Import mode spaces must only permit members from the same Google Workspace organization. For existing spaces, this field is output only.',
      }),
    ),
    importMode: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Whether this space is created in `Import Mode` as part of a data migration into Google Workspace. While spaces are being imported, they aren't visible to users until the import is complete.",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Resource name of the space. Format: `spaces/{space}`' }),
    ),
    singleUserBotDm: Type.Optional(
      Type.Boolean({
        description: 'Optional. Whether the space is a DM between a Chat app and a single human.',
      }),
    ),
    spaceDetails: Type.Optional(SpaceDetailsSchema),
    spaceHistoryState: Type.Optional(
      Type.Union(
        [
          Type.Literal('HISTORY_STATE_UNSPECIFIED'),
          Type.Literal('HISTORY_OFF'),
          Type.Literal('HISTORY_ON'),
        ],
        { description: 'The message history state for messages and threads in this space.' },
      ),
    ),
    spaceThreadingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPACE_THREADING_STATE_UNSPECIFIED'),
          Type.Literal('THREADED_MESSAGES'),
          Type.Literal('GROUPED_MESSAGES'),
          Type.Literal('UNTHREADED_MESSAGES'),
        ],
        { description: 'Output only. The threading state in the Chat space.', readOnly: true },
      ),
    ),
    spaceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPACE_TYPE_UNSPECIFIED'),
          Type.Literal('SPACE'),
          Type.Literal('GROUP_CHAT'),
          Type.Literal('DIRECT_MESSAGE'),
        ],
        {
          description:
            'The type of space. Required when creating a space or updating the space type of a space. Output only for other usage.',
        },
      ),
    ),
    threaded: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Deprecated: Use `spaceThreadingState` instead. Whether messages are threaded in this space.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('ROOM'), Type.Literal('DM')], {
        description: 'Output only. Deprecated: Use `space_type` instead. The type of a space.',
        deprecated: true,
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Space',
    description:
      'A space in Google Chat. Spaces are conversations between two or more users or 1:1 messages between a user and a Chat app.',
  },
)

export type Space = Static<typeof SpaceSchema>

export const CompleteImportSpaceResponseSchema = Type.Object(
  { space: Type.Optional(SpaceSchema) },
  { ref: 'CompleteImportSpaceResponse' },
)

export type CompleteImportSpaceResponse = Static<typeof CompleteImportSpaceResponseSchema>

export const CustomEmojiSchema = Type.Object(
  { uid: Type.Optional(Type.String({ description: 'Unique key for the custom emoji resource.' })) },
  { ref: 'CustomEmoji', description: 'Represents a custom emoji.' },
)

export type CustomEmoji = Static<typeof CustomEmojiSchema>

export const DeletionMetadataSchema = Type.Object(
  {
    deletionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELETION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATOR'),
          Type.Literal('SPACE_OWNER'),
          Type.Literal('ADMIN'),
          Type.Literal('APP_MESSAGE_EXPIRY'),
          Type.Literal('CREATOR_VIA_APP'),
          Type.Literal('SPACE_OWNER_VIA_APP'),
        ],
        { description: 'Indicates who deleted the message.' },
      ),
    ),
  },
  {
    ref: 'DeletionMetadata',
    description:
      'Information about a deleted message. A message is deleted when `delete_time` is set.',
  },
)

export type DeletionMetadata = Static<typeof DeletionMetadataSchema>

export const EmojiSchema = Type.Object(
  {
    customEmoji: Type.Optional(CustomEmojiSchema),
    unicode: Type.Optional(
      Type.String({ description: 'A basic emoji represented by a unicode string.' }),
    ),
  },
  { ref: 'Emoji', description: 'An emoji that is used as a reaction to a message.' },
)

export type Emoji = Static<typeof EmojiSchema>

export const EmojiReactionSummarySchema = Type.Object(
  {
    emoji: Type.Optional(EmojiSchema),
    reactionCount: Type.Optional(
      Type.Integer({ description: 'The total number of reactions using the associated emoji.' }),
    ),
  },
  {
    ref: 'EmojiReactionSummary',
    description: 'The number of people who reacted to a message with a specific emoji.',
  },
)

export type EmojiReactionSummary = Static<typeof EmojiReactionSummarySchema>

export const MatchedUrlSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({ description: 'Output only. The URL that was matched.', readOnly: true }),
    ),
  },
  {
    ref: 'MatchedUrl',
    description:
      'A matched URL in a Chat message. Chat apps can preview matched URLs. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
  },
)

export type MatchedUrl = Static<typeof MatchedUrlSchema>

export const QuotedMessageMetadataSchema = Type.Object(
  {
    lastUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the quoted message was created or when the quoted message was last updated.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the quoted message. Format: `spaces/{space}/messages/{message}`',
        readOnly: true,
      }),
    ),
  },
  { ref: 'QuotedMessageMetadata', description: 'Information about a quoted message.' },
)

export type QuotedMessageMetadata = Static<typeof QuotedMessageMetadataSchema>

export const SlashCommandSchema = Type.Object(
  {
    commandId: Type.Optional(Type.String({ description: 'The ID of the slash command invoked.' })),
  },
  {
    ref: 'SlashCommand',
    description:
      'A [slash command](https://developers.google.com/chat/how-tos/slash-commands) in Google Chat.',
  },
)

export type SlashCommand = Static<typeof SlashCommandSchema>

export const ThreadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the thread. Example: `spaces/{space}/threads/{thread}`',
      }),
    ),
    threadKey: Type.Optional(
      Type.String({
        description:
          'Optional. Input for creating or updating a thread. Otherwise, output only. ID for the thread. Supports up to 4000 characters. This ID is unique to the Chat app that sets it. For example, if multiple Chat apps create a message using the same thread key, the messages are posted in different threads. To reply in a thread created by a person or another Chat app, specify the thread `name` field instead.',
      }),
    ),
  },
  {
    ref: 'Thread',
    description:
      'A thread in a Google Chat space. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread). If you specify a thread when creating a message, you can set the [`messageReplyOption`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#messagereplyoption) field to determine what happens if no matching thread is found.',
  },
)

export type Thread = Static<typeof ThreadSchema>

export const MessageSchema = Type.Object(
  {
    actionResponse: Type.Optional(ActionResponseSchema),
    annotations: Type.Optional(
      Type.Array(AnnotationSchema, {
        description: 'Output only. Annotations associated with the `text` in this message.',
        readOnly: true,
      }),
    ),
    argumentText: Type.Optional(
      Type.String({
        description:
          'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
        readOnly: true,
      }),
    ),
    attachedGifs: Type.Optional(
      Type.Array(AttachedGifSchema, {
        description: 'Output only. GIF images that are attached to the message.',
        readOnly: true,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'User-uploaded attachment.' }),
    ),
    cards: Type.Optional(
      Type.Array(CardSchema, {
        description:
          'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
        deprecated: true,
      }),
    ),
    cardsV2: Type.Optional(
      Type.Array(CardWithIdSchema, {
        description:
          "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
      }),
    ),
    clientAssignedMessageId: Type.Optional(
      Type.String({
        description:
          'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
        readOnly: true,
      }),
    ),
    deletionMetadata: Type.Optional(DeletionMetadataSchema),
    emojiReactionSummaries: Type.Optional(
      Type.Array(EmojiReactionSummarySchema, {
        description: 'Output only. The list of emoji reaction summaries on the message.',
        readOnly: true,
      }),
    ),
    fallbackText: Type.Optional(
      Type.String({
        description:
          "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
      }),
    ),
    formattedText: Type.Optional(
      Type.String({
        description:
          "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
        readOnly: true,
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
        readOnly: true,
      }),
    ),
    matchedUrl: Type.Optional(MatchedUrlSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
      }),
    ),
    privateMessageViewer: Type.Optional(UserSchema),
    quotedMessageMetadata: Type.Optional(QuotedMessageMetadataSchema),
    sender: Type.Optional(UserSchema),
    slashCommand: Type.Optional(SlashCommandSchema),
    space: Type.Optional(SpaceSchema),
    text: Type.Optional(
      Type.String({
        description:
          'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
      }),
    ),
    thread: Type.Optional(ThreadSchema),
    threadReply: Type.Optional(
      Type.Boolean({
        description:
          "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'Message', description: 'A message in a Google Chat space.' },
)

export type Message = Static<typeof MessageSchema>

export const DeprecatedEventSchema = Type.Object(
  {
    action: Type.Optional(FormActionSchema),
    common: Type.Optional(CommonEventObjectSchema),
    configCompleteRedirectUrl: Type.Optional(
      Type.String({
        description:
          'The URL the Chat app should redirect the user to after they have completed an authorization or configuration flow outside of Google Chat. For more information, see [Connect a Chat app with other services & tools](https://developers.google.com/chat/how-tos/connect-web-services-tools).',
      }),
    ),
    dialogEventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('REQUEST_DIALOG'),
          Type.Literal('SUBMIT_DIALOG'),
          Type.Literal('CANCEL_DIALOG'),
        ],
        {
          description:
            'The type of [dialog](https://developers.google.com/chat/how-tos/dialogs) interaction event received.',
        },
      ),
    ),
    eventTime: Type.Optional(
      Type.String({ description: 'The timestamp indicating when the interaction event occurred.' }),
    ),
    isDialogEvent: Type.Optional(
      Type.Boolean({
        description:
          'For `CARD_CLICKED` interaction events, whether the user interacted with a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
      }),
    ),
    message: Type.Optional(MessageSchema),
    space: Type.Optional(SpaceSchema),
    threadKey: Type.Optional(
      Type.String({
        description:
          'The Chat app-defined key for the thread related to the interaction event. See [`spaces.messages.thread.threadKey`](/chat/api/reference/rest/v1/spaces.messages#Thread.FIELDS.thread_key) for more information.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          "A secret value that legacy Chat apps can use to verify if a request is from Google. Google randomly generates the token, and its value remains static. You can obtain, revoke, or regenerate the token from the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat) in the Google Cloud Console. Modern Chat apps don't use this field. It is absent from API responses and the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat).",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('MESSAGE'),
          Type.Literal('ADDED_TO_SPACE'),
          Type.Literal('REMOVED_FROM_SPACE'),
          Type.Literal('CARD_CLICKED'),
          Type.Literal('WIDGET_UPDATED'),
        ],
        {
          description:
            'The type of interaction event. For details, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
        },
      ),
    ),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'DeprecatedEvent',
    description:
      'A Google Chat app interaction event. To learn about interaction events, see [Receive and respond to interactions with your Google Chat app](https://developers.google.com/chat/api/guides/message-formats). To learn about event types and for example event payloads, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
  },
)

export type DeprecatedEvent = Static<typeof DeprecatedEventSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for a Google Group. Represents a [group](https://cloud.google.com/identity/docs/reference/rest/v1/groups) in Cloud Identity Groups API. Format: groups/{group}',
      }),
    ),
  },
  { ref: 'Group', description: 'A Google Group in Google Chat.' },
)

export type Group = Static<typeof GroupSchema>

export const MembershipSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Optional. Immutable. The creation time of the membership, such as when a member joined or was invited to join a space. This field is output only, except when used to import historical memberships in import mode spaces.',
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Optional. Immutable. The deletion time of the membership, such as when a member left or was removed from a space. This field is output only, except when used to import historical memberships in import mode spaces.',
      }),
    ),
    groupMember: Type.Optional(GroupSchema),
    member: Type.Optional(UserSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the membership, assigned by the server. Format: `spaces/{space}/members/{member}`',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMBERSHIP_ROLE_UNSPECIFIED'),
          Type.Literal('ROLE_MEMBER'),
          Type.Literal('ROLE_MANAGER'),
        ],
        {
          description:
            "Optional. User's role within a Chat space, which determines their permitted actions in the space. [Developer Preview](https://developers.google.com/workspace/preview): This field can only be used as input in `UpdateMembership`.",
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMBERSHIP_STATE_UNSPECIFIED'),
          Type.Literal('JOINED'),
          Type.Literal('INVITED'),
          Type.Literal('NOT_A_MEMBER'),
        ],
        { description: 'Output only. State of the membership.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'Membership',
    description:
      'Represents a membership relation in Google Chat, such as whether a user or Chat app is invited to, part of, or absent from a space.',
  },
)

export type Membership = Static<typeof MembershipSchema>

export const ListMembershipsResponseSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Array(MembershipSchema, {
        description: 'Unordered list. List of memberships in the requested (or first) page.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that you can send as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListMembershipsResponse' },
)

export type ListMembershipsResponse = Static<typeof ListMembershipsResponseSchema>

export const ListMessagesResponseSchema = Type.Object(
  {
    messages: Type.Optional(Type.Array(MessageSchema, { description: 'List of messages.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListMessagesResponse' },
)

export type ListMessagesResponse = Static<typeof ListMessagesResponseSchema>

export const ReactionSchema = Type.Object(
  {
    emoji: Type.Optional(EmojiSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
      }),
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'Reaction', description: 'A reaction to a message.' },
)

export type Reaction = Static<typeof ReactionSchema>

export const ListReactionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "Continuation token to retrieve the next page of results. It's empty for the last page of results.",
      }),
    ),
    reactions: Type.Optional(
      Type.Array(ReactionSchema, {
        description: 'List of reactions in the requested (or first) page.',
      }),
    ),
  },
  { ref: 'ListReactionsResponse' },
)

export type ListReactionsResponse = Static<typeof ListReactionsResponseSchema>

export const ListSpacesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
      }),
    ),
    spaces: Type.Optional(
      Type.Array(SpaceSchema, { description: 'List of spaces in the requested (or first) page.' }),
    ),
  },
  { ref: 'ListSpacesResponse' },
)

export type ListSpacesResponse = Static<typeof ListSpacesResponseSchema>

export const MediaSchema = Type.Object(
  { resourceName: Type.Optional(Type.String({ description: 'Name of the media resource.' })) },
  { ref: 'Media', description: 'Media resource.' },
)

export type Media = Static<typeof MediaSchema>

export const SetUpSpaceRequestSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Array(MembershipSchema, {
        description:
          "Optional. The Google Chat users to invite to join the space. Omit the calling user, as they are added automatically. The set currently allows up to 20 memberships (in addition to the caller). The `Membership.member` field must contain a `user` with `name` populated (format: `users/{user}`) and `type` set to `User.Type.HUMAN`. You can only add human users when setting up a space (adding Chat apps is only supported for direct message setup with the calling app). You can also add members using the user's email as an alias for {user}. For example, the `user.name` can be `users/example@gmail.com`.\" To invite Gmail users or users from external Google Workspace domains, user's email must be used for `{user}`. Optional when setting `Space.spaceType` to `SPACE`. Required when setting `Space.spaceType` to `GROUP_CHAT`, along with at least two memberships. Required when setting `Space.spaceType` to `DIRECT_MESSAGE` with a human user, along with exactly one membership. Must be empty when creating a 1:1 conversation between a human and the calling Chat app (when setting `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`).",
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique identifier for this request. A random UUID is recommended. Specifying an existing request ID returns the space created with that ID instead of creating a new space. Specifying an existing request ID from the same Chat app with a different authenticated user returns an error.',
      }),
    ),
    space: Type.Optional(SpaceSchema),
  },
  { ref: 'SetUpSpaceRequest' },
)

export type SetUpSpaceRequest = Static<typeof SetUpSpaceRequestSchema>

export const UploadAttachmentRequestSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({
        description: 'Required. The filename of the attachment, including the file extension.',
      }),
    ),
  },
  { ref: 'UploadAttachmentRequest' },
)

export type UploadAttachmentRequest = Static<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = Type.Object(
  { attachmentDataRef: Type.Optional(AttachmentDataRefSchema) },
  { ref: 'UploadAttachmentResponse' },
)

export type UploadAttachmentResponse = Static<typeof UploadAttachmentResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/chat.bot':
          'Private Service: https://www.googleapis.com/auth/chat.bot',
        'https://www.googleapis.com/auth/chat.delete':
          'Delete conversations and spaces & remove access to associated files in Google Chat',
        'https://www.googleapis.com/auth/chat.import':
          'Import spaces, messages, and memberships into Google Chat.',
        'https://www.googleapis.com/auth/chat.memberships':
          'View, add, and remove members from conversations in Google Chat',
        'https://www.googleapis.com/auth/chat.memberships.app':
          'Add and remove itself from conversations in Google Chat',
        'https://www.googleapis.com/auth/chat.memberships.readonly':
          'View members in Google Chat conversations.',
        'https://www.googleapis.com/auth/chat.messages':
          'View, compose, send, update, and delete messages, and add, view, and delete reactions to messages.',
        'https://www.googleapis.com/auth/chat.messages.create':
          'Compose and send messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.reactions':
          'View, add, and delete reactions to messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.reactions.create':
          'Add reactions to messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.reactions.readonly':
          'View reactions to messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.readonly':
          'View messages and reactions in Google Chat',
        'https://www.googleapis.com/auth/chat.spaces':
          'Create conversations and spaces and see or edit metadata (including history settings and access settings) in Google Chat',
        'https://www.googleapis.com/auth/chat.spaces.create':
          'Create new conversations in Google Chat',
        'https://www.googleapis.com/auth/chat.spaces.readonly':
          'View chat and spaces in Google Chat',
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
        'https://www.googleapis.com/auth/chat.bot':
          'Private Service: https://www.googleapis.com/auth/chat.bot',
        'https://www.googleapis.com/auth/chat.delete':
          'Delete conversations and spaces & remove access to associated files in Google Chat',
        'https://www.googleapis.com/auth/chat.import':
          'Import spaces, messages, and memberships into Google Chat.',
        'https://www.googleapis.com/auth/chat.memberships':
          'View, add, and remove members from conversations in Google Chat',
        'https://www.googleapis.com/auth/chat.memberships.app':
          'Add and remove itself from conversations in Google Chat',
        'https://www.googleapis.com/auth/chat.memberships.readonly':
          'View members in Google Chat conversations.',
        'https://www.googleapis.com/auth/chat.messages':
          'View, compose, send, update, and delete messages, and add, view, and delete reactions to messages.',
        'https://www.googleapis.com/auth/chat.messages.create':
          'Compose and send messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.reactions':
          'View, add, and delete reactions to messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.reactions.create':
          'Add reactions to messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.reactions.readonly':
          'View reactions to messages in Google Chat',
        'https://www.googleapis.com/auth/chat.messages.readonly':
          'View messages and reactions in Google Chat',
        'https://www.googleapis.com/auth/chat.spaces':
          'Create conversations and spaces and see or edit metadata (including history settings and access settings) in Google Chat',
        'https://www.googleapis.com/auth/chat.spaces.create':
          'Create new conversations in Google Chat',
        'https://www.googleapis.com/auth/chat.spaces.readonly':
          'View chat and spaces in Google Chat',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
