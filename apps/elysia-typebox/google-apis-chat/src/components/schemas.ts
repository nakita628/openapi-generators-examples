import { t } from 'elysia'

export const ActionParameterSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The name of the parameter for the action script.' })),
    value: t.Optional(t.String({ description: 'The value of the parameter.' })),
  },
  {
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters.',
  },
)

export const ActionStatusSchema = t.Object(
  {
    statusCode: t.Optional(
      t.UnionEnum(
        [
          'OK',
          'CANCELLED',
          'UNKNOWN',
          'INVALID_ARGUMENT',
          'DEADLINE_EXCEEDED',
          'NOT_FOUND',
          'ALREADY_EXISTS',
          'PERMISSION_DENIED',
          'UNAUTHENTICATED',
          'RESOURCE_EXHAUSTED',
          'FAILED_PRECONDITION',
          'ABORTED',
          'OUT_OF_RANGE',
          'UNIMPLEMENTED',
          'INTERNAL',
          'UNAVAILABLE',
          'DATA_LOSS',
        ],
        { description: 'The status code.', default: undefined },
      ),
    ),
    userFacingMessage: t.Optional(
      t.String({
        description:
          'The message to send users about the status of their request. If unset, a generic message based on the `status_code` is sent.',
      }),
    ),
  },
  {
    description:
      'Represents the status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
  },
)

export const GoogleAppsCardV1ActionParameterSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The name of the parameter for the action script.' })),
    value: t.Optional(t.String({ description: 'The value of the parameter.' })),
  },
  {
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, or snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters. To learn more, see [`CommonEventObject`](https://developers.google.com/chat/api/reference/rest/v1/Event#commoneventobject). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1ActionSchema = t.Object(
  {
    function: t.Optional(
      t.String({
        description:
          'A custom function to invoke when the containing element is clicked or othrwise activated. For example usage, see [Create interactive cards](https://developers.google.com/chat/how-tos/cards-onclick).',
      }),
    ),
    interaction: t.Optional(
      t.UnionEnum(['INTERACTION_UNSPECIFIED', 'OPEN_DIALOG'], {
        description:
          "Optional. Required when opening a [dialog](https://developers.google.com/chat/how-tos/dialogs). What to do in response to an interaction with a user, such as a user clicking a button in a card message. If unspecified, the app responds by executing an `action`—like opening a link or running a function—as normal. By specifying an `interaction`, the app can respond in special interactive ways. For example, by setting `interaction` to `OPEN_DIALOG`, the app can open a [dialog](https://developers.google.com/chat/how-tos/dialogs). When specified, a loading indicator isn't shown. If specified for an add-on, the entire card is stripped and nothing is shown in the client. [Google Chat apps](https://developers.google.com/chat):",
        default: undefined,
      }),
    ),
    loadIndicator: t.Optional(
      t.UnionEnum(['SPINNER', 'NONE'], {
        description:
          'Specifies the loading indicator that the action displays while making the call to the action.',
        default: undefined,
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleAppsCardV1ActionParameterSchema, { description: 'List of action parameters.' }),
    ),
    persistValues: t.Optional(
      t.Boolean({
        description:
          "Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. To let the user make changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `NONE`. For [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create) in Chat apps, you must also set the action's [`ResponseType`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#responsetype) to `UPDATE_MESSAGE` and use the same [`card_id`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#CardWithId) from the card that contained the action. If `false`, the form values are cleared when the action is triggered. To prevent the user from making changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `SPINNER`.",
      }),
    ),
  },
  {
    description:
      'An action that describes the behavior when the form is submitted. For example, you can invoke an Apps Script script to handle the form. If the action is triggered, the form values are sent to the server. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1OpenLinkSchema = t.Object(
  {
    onClose: t.Optional(
      t.UnionEnum(['NOTHING', 'RELOAD'], {
        description:
          'Whether the client forgets about a link after opening it, or observes it until the window closes. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        default: undefined,
      }),
    ),
    openAs: t.Optional(
      t.UnionEnum(['FULL_SIZE', 'OVERLAY'], {
        description:
          'How to open a link. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        default: undefined,
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL to open.' })),
  },
  {
    description:
      'Represents an `onClick` event that opens a hyperlink. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const ColorSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export const GoogleAppsCardV1IconSchema = t.Object(
  {
    altText: t.Optional(
      t.String({
        description:
          "Optional. A description of the icon used for accessibility. If unspecified, the default value `Button` is provided. As a best practice, you should set a helpful description for what the icon displays, and if applicable, what it does. For example, `A user's account portrait`, or `Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat`. If the icon is set in a `Button`, the `altText` appears as helper text when the user hovers over the button. However, if the button also sets `text`, the icon's `altText` is ignored.",
      }),
    ),
    iconUrl: t.Optional(
      t.String({
        description:
          'Display a custom icon hosted at an HTTPS URL. For example: ``` "iconUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png" ``` Supported file types include `.png` and `.jpg`.',
      }),
    ),
    imageType: t.Optional(
      t.UnionEnum(['SQUARE', 'CIRCLE'], {
        description:
          'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a built-in icon.',
        default: undefined,
      }),
    ),
    knownIcon: t.Optional(
      t.String({
        description:
          'Display one of the built-in icons provided by Google Workspace. For example, to display an airplane icon, specify `AIRPLANE`. For a bus, specify `BUS`. For a full list of supported icons, see [built-in icons](https://developers.google.com/chat/format-messages#builtinicons).',
      }),
    ),
  },
  {
    description:
      'An icon displayed in a widget on a card. For an example in Google Chat apps, see [Icon](https://developers.google.com/chat/ui/widgets/icon). Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1CardHeaderSchema = t.Object(
  {
    imageAltText: t.Optional(
      t.String({
        description: "The alternative text of this image that's used for accessibility.",
      }),
    ),
    imageType: t.Optional(
      t.UnionEnum(['SQUARE', 'CIRCLE'], {
        description:
          'The shape used to crop the image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
        default: undefined,
      }),
    ),
    imageUrl: t.Optional(
      t.String({ description: 'The HTTPS URL of the image in the card header.' }),
    ),
    subtitle: t.Optional(
      t.String({
        description:
          'The subtitle of the card header. If specified, appears on its own line below the `title`.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Required. The title of the card header. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
      }),
    ),
  },
  {
    description:
      'Represents a card header. For an example in Google Chat apps, see [Card header](https://developers.google.com/chat/ui/widgets/card-header). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1DateTimePickerSchema = t.Object(
  {
    label: t.Optional(
      t.String({
        description:
          'The text that prompts users to input a date, a time, or a date and time. For example, if users are scheduling an appointment, use a label such as `Appointment date` or `Appointment date and time`.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name by which the `DateTimePicker` is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: t.Optional(GoogleAppsCardV1ActionSchema),
    timezoneOffsetDate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If unset, the value defaults to the user's time zone setting.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY'], {
        description: 'Whether the widget supports inputting a date, a time, or the date and time.',
        default: undefined,
      }),
    ),
    valueMsEpoch: t.Optional(
      t.String({
        description:
          'The default value displayed in the widget, in milliseconds since [Unix epoch time](https://en.wikipedia.org/wiki/Unix_time). Specify the value based on the type of picker (`DateTimePickerType`): * `DATE_AND_TIME`: a calendar date and time in UTC. For example, to represent January 1, 2023 at 12:00 PM UTC, use `1672574400000`. * `DATE_ONLY`: a calendar date at 00:00:00 UTC. For example, to represent January 1, 2023, use `1672531200000`. * `TIME_ONLY`: a time in UTC. For example, to represent 12:00 PM, use `43200000` (or `12 * 60 * 60 * 1000`).',
      }),
    ),
  },
  {
    description:
      'Lets users input a date, a time, or both a date and a time. For an example in Google Chat apps, see [Date time picker](https://developers.google.com/chat/ui/widgets/date-time-picker). Users can input text or use the picker to select dates and times. If users input an invalid date or time, the picker shows an error that prompts users to input the information correctly. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1SwitchControlSchema = t.Object(
  {
    controlType: t.Optional(
      t.UnionEnum(['SWITCH', 'CHECKBOX', 'CHECK_BOX'], {
        description:
          'How the switch appears in the user interface. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name by which the switch widget is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: t.Optional(GoogleAppsCardV1ActionSchema),
    selected: t.Optional(t.Boolean({ description: 'When `true`, the switch is selected.' })),
    value: t.Optional(
      t.String({
        description:
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
  },
  {
    description:
      'Either a toggle-style switch or a checkbox inside a `decoratedText` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Only supported in the `decoratedText` widget.',
  },
)

export const GoogleAppsCardV1SelectionItemSchema = t.Object(
  {
    bottomText: t.Optional(
      t.String({
        description:
          "For multiselect menus, a text description or label that's displayed below the item's `text` field.",
      }),
    ),
    selected: t.Optional(
      t.Boolean({
        description:
          'Whether the item is selected by default. If the selection input only accepts one value (such as for radio buttons or a dropdown menu), only set this field for one item.',
      }),
    ),
    startIconUri: t.Optional(
      t.String({
        description:
          "For multiselect menus, the URL for the icon displayed next to the item's `text` field. Supports PNG and JPEG files. Must be an `HTTPS` URL. For example, `https://developers.google.com/chat/images/quickstart-app-avatar.png`.",
      }),
    ),
    text: t.Optional(
      t.String({ description: 'The text that identifies or describes the item to users.' }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value associated with this item. The client should use this as a form input value. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
  },
  {
    description:
      'An item that users can select in a selection input, such as a checkbox or switch. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const SpaceDataSourceSchema = t.Object(
  {
    defaultToCurrentSpace: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, the multiselect menu selects the current Google Chat space as an item by default.',
      }),
    ),
  },
  {
    description:
      'A data source that populates Google Chat spaces as selection items for a multiselect menu. Only populates spaces that the user is a member of. [Google Chat apps](https://developers.google.com/chat):',
  },
)

export const ChatClientDataSourceMarkupSchema = t.Object(
  { spaceDataSource: t.Optional(SpaceDataSourceSchema) },
  {
    description:
      "For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Chat. The data source populates selection items for the multiselect menu. For example, a user can select Google Chat spaces that they're a member of. [Google Chat apps](https://developers.google.com/chat):",
  },
)

export const HostAppDataSourceMarkupSchema = t.Object(
  { chatDataSource: t.Optional(ChatClientDataSourceMarkupSchema) },
  {
    description:
      'For a `SelectionInput` widget that uses a multiselect menu, a data source from a Google Workspace application. The data source populates selection items for the multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  },
)

export const GoogleAppsCardV1PlatformDataSourceSchema = t.Object(
  {
    commonDataSource: t.Optional(
      t.UnionEnum(['UNKNOWN', 'USER'], {
        description:
          'A data source shared by all Google Workspace applications, such as users in a Google Workspace organization.',
        default: undefined,
      }),
    ),
    hostAppDataSource: t.Optional(HostAppDataSourceMarkupSchema),
  },
  {
    description:
      'For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Workspace. Used to populate items in a multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  },
)

export const GoogleAppsCardV1SelectionInputSchema = t.Object(
  {
    externalDataSource: t.Optional(GoogleAppsCardV1ActionSchema),
    items: t.Optional(
      t.Array(GoogleAppsCardV1SelectionItemSchema, {
        description:
          'An array of selectable items. For example, an array of radio buttons or checkboxes. Supports up to 100 items.',
      }),
    ),
    label: t.Optional(
      t.String({
        description:
          'The text that appears above the selection input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if users are selecting the urgency of a work ticket from a drop-down menu, the label might be "Urgency" or "Select urgency".',
      }),
    ),
    multiSelectMaxSelectedItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For multiselect menus, the maximum number of items that a user can select. Minimum value is 1 item. If unspecified, defaults to 3 items.',
      }),
    ),
    multiSelectMinQueryLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For multiselect menus, the number of text characters that a user inputs before the Chat app queries autocomplete and displays suggested items in the menu. If unspecified, defaults to 0 characters for static data sources and 3 characters for external data sources.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name that identifies the selection input in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: t.Optional(GoogleAppsCardV1ActionSchema),
    platformDataSource: t.Optional(GoogleAppsCardV1PlatformDataSourceSchema),
    type: t.Optional(
      t.UnionEnum(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN', 'MULTI_SELECT'], {
        description:
          'The type of items that are displayed to users in a `SelectionInput` widget. Selection types support different types of interactions. For example, users can select one or more checkboxes, but they can only select one value from a dropdown menu.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A widget that creates one or more UI items that users can select. For example, a dropdown menu or checkboxes. You can use this widget to collect data that can be predicted or enumerated. For an example in Google Chat apps, see [Selection input](https://developers.google.com/chat/ui/widgets/selection-input). Chat apps can process the value of items that users select or input. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). To collect undefined or abstract data from users, use the TextInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1SuggestionItemSchema = t.Object(
  {
    text: t.Optional(
      t.String({
        description:
          'The value of a suggested input to a text input field. This is equivalent to what users enter themselves.',
      }),
    ),
  },
  {
    description:
      'One suggested value that users can enter in a text input field. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1SuggestionsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GoogleAppsCardV1SuggestionItemSchema, {
        description:
          'A list of suggestions used for autocomplete recommendations in text input fields.',
      }),
    ),
  },
  {
    description:
      "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  },
)

export const GoogleAppsCardV1TextInputSchema = t.Object(
  {
    autoCompleteAction: t.Optional(GoogleAppsCardV1ActionSchema),
    hintText: t.Optional(
      t.String({
        description:
          'Text that appears below the text input field meant to assist users by prompting them to enter a certain value. This text is always visible. Required if `label` is unspecified. Otherwise, optional.',
      }),
    ),
    initialSuggestions: t.Optional(GoogleAppsCardV1SuggestionsSchema),
    label: t.Optional(
      t.String({
        description:
          "The text that appears above the text input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if you are asking someone's name, but specifically need their surname, write `surname` instead of `name`. Required if `hintText` is unspecified. Otherwise, optional.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name by which the text input is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    onChangeAction: t.Optional(GoogleAppsCardV1ActionSchema),
    placeholderText: t.Optional(
      t.String({
        description:
          'Text that appears in the text input field when the field is empty. Use this text to prompt users to enter a value. For example, `Enter a number from 0 to 100`. [Google Chat apps](https://developers.google.com/chat):',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['SINGLE_LINE', 'MULTIPLE_LINE'], {
        description:
          'How a text input field appears in the user interface. For example, whether the field is single or multi-line.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
  },
  {
    description:
      'A field in which users can enter text. Supports suggestions and on-change actions. For an example in Google Chat apps, see [Text input](https://developers.google.com/chat/ui/widgets/text-input). Chat apps receive and can process the value of entered text during form input events. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). When you need to collect undefined or abstract data from users, use a text input. To collect defined or enumerated data from users, use the SelectionInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1TextParagraphSchema = t.Object(
  { text: t.Optional(t.String({ description: "The text that's shown in the widget." })) },
  {
    description:
      'A paragraph of text that supports formatting. For an example in Google Chat apps, see [Text paragraph](https://developers.google.com/chat/ui/widgets/text-paragraph). For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1DividerSchema = t.Object(
  {},
  {
    description:
      'Displays a divider between widgets as a horizontal line. For an example in Google Chat apps, see [Divider](https://developers.google.com/chat/ui/widgets/divider). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a divider: ``` "divider": {} ```',
  },
)

export const GoogleAppsCardV1BorderStyleSchema = t.Object(
  {
    cornerRadius: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The corner radius for the border.',
      }),
    ),
    strokeColor: t.Optional(ColorSchema),
    type: t.Optional(
      t.UnionEnum(['BORDER_TYPE_UNSPECIFIED', 'NO_BORDER', 'STROKE'], {
        description: 'The border type.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The style options for the border of a card or widget, including the border type and color. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1ImageCropStyleSchema = t.Object(
  {
    aspectRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`. For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['IMAGE_CROP_TYPE_UNSPECIFIED', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'],
        { description: 'The crop type.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents the crop style applied to an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
  },
)

export const GoogleAppsCardV1ImageComponentSchema = t.Object(
  {
    altText: t.Optional(t.String({ description: 'The accessibility label for the image.' })),
    borderStyle: t.Optional(GoogleAppsCardV1BorderStyleSchema),
    cropStyle: t.Optional(GoogleAppsCardV1ImageCropStyleSchema),
    imageUri: t.Optional(t.String({ description: 'The image URL.' })),
  },
  {
    description:
      'Represents an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

export const GoogleAppsCardV1GridItemSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "A user-specified identifier for this grid item. This identifier is returned in the parent grid's `onClick` callback parameters.",
      }),
    ),
    image: t.Optional(GoogleAppsCardV1ImageComponentSchema),
    layout: t.Optional(
      t.UnionEnum(['GRID_ITEM_LAYOUT_UNSPECIFIED', 'TEXT_BELOW', 'TEXT_ABOVE'], {
        description: 'The layout to use for the grid item.',
        default: undefined,
      }),
    ),
    subtitle: t.Optional(t.String({ description: "The grid item's subtitle." })),
    title: t.Optional(t.String({ description: "The grid item's title." })),
  },
  {
    description:
      'Represents an item in a grid layout. Items can contain text, an image, or both text and an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  },
)

const GoogleAppsCardV1GridModule = t.Module({
  GoogleAppsCardV1Grid: t.Object(
    {
      borderStyle: t.Optional(GoogleAppsCardV1BorderStyleSchema),
      columnCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
        }),
      ),
      items: t.Optional(
        t.Array(GoogleAppsCardV1GridItemSchema, {
          description: 'The items to display in the grid.',
        }),
      ),
      onClick: t.Optional(t.Ref('GoogleAppsCardV1OnClick')),
      title: t.Optional(t.String({ description: 'The text that displays in the grid header.' })),
    },
    {
      description:
        'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
    },
  ),
  GoogleAppsCardV1Image: t.Object(
    {
      altText: t.Optional(
        t.String({
          description: "The alternative text of this image that's used for accessibility.",
        }),
      ),
      imageUrl: t.Optional(
        t.String({
          description:
            'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
        }),
      ),
      onClick: t.Optional(t.Ref('GoogleAppsCardV1OnClick')),
    },
    {
      description:
        'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    },
  ),
  GoogleAppsCardV1DecoratedText: t.Object(
    {
      bottomLabel: t.Optional(
        t.String({ description: 'The text that appears below `text`. Always wraps.' }),
      ),
      button: t.Optional(t.Ref('GoogleAppsCardV1Button')),
      endIcon: t.Optional(GoogleAppsCardV1IconSchema),
      icon: t.Optional(GoogleAppsCardV1IconSchema),
      onClick: t.Optional(t.Ref('GoogleAppsCardV1OnClick')),
      startIcon: t.Optional(GoogleAppsCardV1IconSchema),
      switchControl: t.Optional(GoogleAppsCardV1SwitchControlSchema),
      text: t.Optional(
        t.String({
          description:
            'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        }),
      ),
      topLabel: t.Optional(
        t.String({ description: 'The text that appears above `text`. Always truncates.' }),
      ),
      wrapText: t.Optional(
        t.Boolean({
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
  GoogleAppsCardV1Widgets: t.Object(
    {
      buttonList: t.Optional(t.Ref('GoogleAppsCardV1ButtonList')),
      dateTimePicker: t.Optional(GoogleAppsCardV1DateTimePickerSchema),
      decoratedText: t.Optional(t.Ref('GoogleAppsCardV1DecoratedText')),
      image: t.Optional(t.Ref('GoogleAppsCardV1Image')),
      selectionInput: t.Optional(GoogleAppsCardV1SelectionInputSchema),
      textInput: t.Optional(GoogleAppsCardV1TextInputSchema),
      textParagraph: t.Optional(GoogleAppsCardV1TextParagraphSchema),
    },
    {
      description:
        'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
    },
  ),
  GoogleAppsCardV1Column: t.Object(
    {
      horizontalAlignment: t.Optional(
        t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
          description: 'Specifies whether widgets align to the left, right, or center of a column.',
          default: undefined,
        }),
      ),
      horizontalSizeStyle: t.Optional(
        t.UnionEnum(
          ['HORIZONTAL_SIZE_STYLE_UNSPECIFIED', 'FILL_AVAILABLE_SPACE', 'FILL_MINIMUM_SPACE'],
          {
            description:
              'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
            default: undefined,
          },
        ),
      ),
      verticalAlignment: t.Optional(
        t.UnionEnum(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'CENTER', 'TOP', 'BOTTOM'], {
          description:
            'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
          default: undefined,
        }),
      ),
      widgets: t.Optional(
        t.Array(t.Ref('GoogleAppsCardV1Widgets'), {
          description:
            'An array of widgets included in a column. Widgets appear in the order that they are specified.',
        }),
      ),
    },
    { description: 'A column. [Google Chat apps](https://developers.google.com/chat):' },
  ),
  GoogleAppsCardV1Columns: t.Object(
    {
      columnItems: t.Optional(
        t.Array(t.Ref('GoogleAppsCardV1Column'), {
          description: 'An array of columns. You can include up to 2 columns in a card or dialog.',
        }),
      ),
    },
    {
      description:
        "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
    },
  ),
  GoogleAppsCardV1ButtonList: t.Object(
    {
      buttons: t.Optional(
        t.Array(t.Ref('GoogleAppsCardV1Button'), { description: 'An array of buttons.' }),
      ),
    },
    {
      description:
        'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    },
  ),
  GoogleAppsCardV1Widget: t.Object(
    {
      buttonList: t.Optional(t.Ref('GoogleAppsCardV1ButtonList')),
      columns: t.Optional(t.Ref('GoogleAppsCardV1Columns')),
      dateTimePicker: t.Optional(GoogleAppsCardV1DateTimePickerSchema),
      decoratedText: t.Optional(t.Ref('GoogleAppsCardV1DecoratedText')),
      divider: t.Optional(GoogleAppsCardV1DividerSchema),
      grid: t.Optional(t.Ref('GoogleAppsCardV1Grid')),
      horizontalAlignment: t.Optional(
        t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
          description: 'Specifies whether widgets align to the left, right, or center of a column.',
          default: undefined,
        }),
      ),
      image: t.Optional(t.Ref('GoogleAppsCardV1Image')),
      selectionInput: t.Optional(GoogleAppsCardV1SelectionInputSchema),
      textInput: t.Optional(GoogleAppsCardV1TextInputSchema),
      textParagraph: t.Optional(GoogleAppsCardV1TextParagraphSchema),
    },
    {
      description:
        'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
    },
  ),
  GoogleAppsCardV1Section: t.Object(
    {
      collapsible: t.Optional(
        t.Boolean({
          description:
            'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
        }),
      ),
      header: t.Optional(
        t.String({
          description:
            'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        }),
      ),
      uncollapsibleWidgetsCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
        }),
      ),
      widgets: t.Optional(
        t.Array(t.Ref('GoogleAppsCardV1Widget'), {
          description: 'All the widgets in the section. Must contain at least one widget.',
        }),
      ),
    },
    {
      description:
        "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
    },
  ),
  GoogleAppsCardV1Button: t.Object(
    {
      altText: t.Optional(
        t.String({
          description:
            'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
        }),
      ),
      color: t.Optional(ColorSchema),
      disabled: t.Optional(
        t.Boolean({
          description:
            "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
        }),
      ),
      icon: t.Optional(GoogleAppsCardV1IconSchema),
      onClick: t.Optional(t.Ref('GoogleAppsCardV1OnClick')),
      text: t.Optional(t.String({ description: 'The text displayed inside the button.' })),
    },
    {
      description:
        'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    },
  ),
  GoogleAppsCardV1CardFixedFooter: t.Object(
    {
      primaryButton: t.Optional(t.Ref('GoogleAppsCardV1Button')),
      secondaryButton: t.Optional(t.Ref('GoogleAppsCardV1Button')),
    },
    {
      description:
        'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    },
  ),
  GoogleAppsCardV1OnClick: t.Object(
    {
      action: t.Optional(GoogleAppsCardV1ActionSchema),
      card: t.Optional(t.Ref('GoogleAppsCardV1Card')),
      openDynamicLinkAction: t.Optional(GoogleAppsCardV1ActionSchema),
      openLink: t.Optional(GoogleAppsCardV1OpenLinkSchema),
    },
    {
      description:
        'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    },
  ),
  GoogleAppsCardV1CardAction: t.Object(
    {
      actionLabel: t.Optional(
        t.String({ description: 'The label that displays as the action menu item.' }),
      ),
      onClick: t.Optional(t.Ref('GoogleAppsCardV1OnClick')),
    },
    {
      description:
        'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
    },
  ),
  GoogleAppsCardV1Card: t.Object(
    {
      cardActions: t.Optional(
        t.Array(t.Ref('GoogleAppsCardV1CardAction'), {
          description:
            'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
        }),
      ),
      displayStyle: t.Optional(
        t.UnionEnum(['DISPLAY_STYLE_UNSPECIFIED', 'PEEK', 'REPLACE'], {
          description:
            'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
          default: undefined,
        }),
      ),
      fixedFooter: t.Optional(t.Ref('GoogleAppsCardV1CardFixedFooter')),
      header: t.Optional(GoogleAppsCardV1CardHeaderSchema),
      name: t.Optional(
        t.String({
          description:
            'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        }),
      ),
      peekCardHeader: t.Optional(GoogleAppsCardV1CardHeaderSchema),
      sectionDividerStyle: t.Optional(
        t.UnionEnum(['DIVIDER_STYLE_UNSPECIFIED', 'SOLID_DIVIDER', 'NO_DIVIDER'], {
          description: 'The divider style between sections.',
          default: undefined,
        }),
      ),
      sections: t.Optional(
        t.Array(t.Ref('GoogleAppsCardV1Section'), {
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
})

export const GoogleAppsCardV1GridSchema = GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Grid')

export const GoogleAppsCardV1ImageSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Image')

export const GoogleAppsCardV1DecoratedTextSchema = GoogleAppsCardV1GridModule.Import(
  'GoogleAppsCardV1DecoratedText',
)

export const GoogleAppsCardV1WidgetsSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Widgets')

export const GoogleAppsCardV1ColumnSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Column')

export const GoogleAppsCardV1ColumnsSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Columns')

export const GoogleAppsCardV1ButtonListSchema = GoogleAppsCardV1GridModule.Import(
  'GoogleAppsCardV1ButtonList',
)

export const GoogleAppsCardV1WidgetSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Widget')

export const GoogleAppsCardV1SectionSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Section')

export const GoogleAppsCardV1ButtonSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Button')

export const GoogleAppsCardV1CardFixedFooterSchema = GoogleAppsCardV1GridModule.Import(
  'GoogleAppsCardV1CardFixedFooter',
)

export const GoogleAppsCardV1OnClickSchema =
  GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1OnClick')

export const GoogleAppsCardV1CardActionSchema = GoogleAppsCardV1GridModule.Import(
  'GoogleAppsCardV1CardAction',
)

export const GoogleAppsCardV1CardSchema = GoogleAppsCardV1GridModule.Import('GoogleAppsCardV1Card')

export const DialogSchema = t.Object(
  { body: t.Optional(GoogleAppsCardV1CardSchema) },
  { description: 'Wrapper around the card body of the dialog.' },
)

export const DialogActionSchema = t.Object(
  { actionStatus: t.Optional(ActionStatusSchema), dialog: t.Optional(DialogSchema) },
  {
    description:
      'Contains a [dialog](https://developers.google.com/chat/how-tos/dialogs) and request status code.',
  },
)

export const SelectionItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GoogleAppsCardV1SelectionItemSchema, {
        description: 'An array of the SelectionItem objects.',
      }),
    ),
  },
  { description: 'List of widget autocomplete results.' },
)

export const UpdatedWidgetSchema = t.Object(
  {
    suggestions: t.Optional(SelectionItemsSchema),
    widget: t.Optional(
      t.String({
        description:
          'The ID of the updated widget. The ID must match the one for the widget that triggered the update request.',
      }),
    ),
  },
  {
    description:
      'The response of the updated widget. Used to provide autocomplete options for a widget.',
  },
)

export const ActionResponseSchema = t.Object(
  {
    dialogAction: t.Optional(DialogActionSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'NEW_MESSAGE',
          'UPDATE_MESSAGE',
          'UPDATE_USER_MESSAGE_CARDS',
          'REQUEST_CONFIG',
          'DIALOG',
          'UPDATE_WIDGET',
        ],
        { description: 'Input only. The type of Chat app response.', default: undefined },
      ),
    ),
    updatedWidget: t.Optional(UpdatedWidgetSchema),
    url: t.Optional(
      t.String({
        description:
          'Input only. URL for users to authenticate or configure. (Only for `REQUEST_CONFIG` response types.)',
      }),
    ),
  },
  { description: 'Parameters that a Chat app can use to configure how its response is posted.' },
)

export const UserSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: "Output only. The user's display name.", readOnly: true }),
    ),
    domainId: t.Optional(
      t.String({ description: "Unique identifier of the user's Google Workspace domain." }),
    ),
    isAnonymous: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. When `true`, the user is deleted or their profile is not visible.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Resource name for a Google Chat user. Format: `users/{user}`. `users/app` can be used as an alias for the calling app bot user. For human users, `{user}` is the same user identifier as: - the `id` for the [Person](https://developers.google.com/people/api/rest/v1/people) in the People API. For example, `users/123456789` in Chat API represents the same person as the `123456789` Person profile ID in People API. - the `id` for a [user](https://developers.google.com/admin-sdk/directory/reference/rest/v1/users) in the Admin SDK Directory API. - the user's email address can be used as an alias for `{user}` in API requests. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can use `users/user@example.com` as an alias to reference `users/123456789`. Only the canonical resource name (for example `users/123456789`) will be returned from the API.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'HUMAN', 'BOT'], {
        description: 'User type.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A user in Google Chat. When returned as an output from a request, if your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output for a `User` resource only populates the user's `name` and `type`.",
  },
)

export const SlashCommandMetadataSchema = t.Object(
  {
    bot: t.Optional(UserSchema),
    commandId: t.Optional(
      t.String({ description: 'The command ID of the invoked slash command.' }),
    ),
    commandName: t.Optional(t.String({ description: 'The name of the invoked slash command.' })),
    triggersDialog: t.Optional(
      t.Boolean({ description: 'Indicates whether the slash command is for a dialog.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ADD', 'INVOKE'], {
        description: 'The type of slash command.',
        default: undefined,
      }),
    ),
  },
  { description: 'Annotation metadata for slash commands (/).' },
)

export const UserMentionMetadataSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ADD', 'MENTION'], {
        description: 'The type of user mention.',
        default: undefined,
      }),
    ),
    user: t.Optional(UserSchema),
  },
  { description: 'Annotation metadata for user mentions (@).' },
)

export const AnnotationSchema = t.Object(
  {
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Length of the substring in the plain-text message body this annotation corresponds to.',
      }),
    ),
    slashCommand: t.Optional(SlashCommandMetadataSchema),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Start index (0-based, inclusive) in the plain-text message body this annotation corresponds to.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['ANNOTATION_TYPE_UNSPECIFIED', 'USER_MENTION', 'SLASH_COMMAND'], {
        description: 'The type of this annotation.',
        default: undefined,
      }),
    ),
    userMention: t.Optional(UserMentionMetadataSchema),
  },
  {
    description:
      'Output only. Annotations associated with the plain-text body of the message. To add basic formatting to a text message, see [Format text messages](https://developers.google.com/chat/format-messages). Example plain-text message body: ``` Hello @FooBot how are you!" ``` The corresponding annotations metadata: ``` "annotations":[{ "type":"USER_MENTION", "startIndex":6, "length":7, "userMention": { "user": { "name":"users/{user}", "displayName":"FooBot", "avatarUrl":"https://goo.gl/aeDtrS", "type":"BOT" }, "type":"MENTION" } }] ```',
  },
)

export const AttachedGifSchema = t.Object(
  {
    uri: t.ReadonlyOptional(
      t.String({ description: 'Output only. The URL that hosts the GIF image.', readOnly: true }),
    ),
  },
  { description: "A GIF image that's specified by a URL." },
)

export const AttachmentDataRefSchema = t.Object({
  attachmentUploadToken: t.Optional(
    t.String({
      description:
        'Opaque token containing a reference to an uploaded attachment. Treated by clients as an opaque string and used to create or update Chat messages with attachments.',
    }),
  ),
  resourceName: t.Optional(
    t.String({
      description:
        'The resource name of the attachment data. This field is used with the media API to download the attachment data.',
    }),
  ),
})

export const DriveDataRefSchema = t.Object(
  {
    driveFileId: t.Optional(
      t.String({ description: 'The ID for the drive file. Use with the Drive API.' }),
    ),
  },
  { description: 'A reference to the data of a drive attachment.' },
)

export const AttachmentSchema = t.Object(
  {
    attachmentDataRef: t.Optional(AttachmentDataRefSchema),
    contentName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The original file name for the content, not the full path.',
        readOnly: true,
      }),
    ),
    contentType: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The content type (MIME type) of the file.',
        readOnly: true,
      }),
    ),
    downloadUri: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The download URL which should be used to allow a human user to download the attachment. Chat apps shouldn't use this URL to download attachment content.",
        readOnly: true,
      }),
    ),
    driveDataRef: t.ReadonlyOptional(DriveDataRefSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the attachment, in the form `spaces/*/messages/*/attachments/*`.',
      }),
    ),
    source: t.ReadonlyOptional(
      t.UnionEnum(['SOURCE_UNSPECIFIED', 'DRIVE_FILE', 'UPLOADED_CONTENT'], {
        description: 'Output only. The source of the attachment.',
        readOnly: true,
        default: undefined,
      }),
    ),
    thumbnailUri: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The thumbnail URL which should be used to preview the attachment to a human user. Chat apps shouldn't use this URL to download attachment content.",
        readOnly: true,
      }),
    ),
  },
  { description: 'An attachment in Google Chat.' },
)

export const FormActionSchema = t.Object(
  {
    actionMethodName: t.Optional(
      t.String({
        description:
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. You can use the same method name for several elements that trigger a common behavior.',
      }),
    ),
    parameters: t.Optional(
      t.Array(ActionParameterSchema, { description: 'List of action parameters.' }),
    ),
  },
  {
    description:
      'A form action describes the behavior when the form is submitted. For example, you can invoke Apps Script to handle the form.',
  },
)

export const OpenLinkSchema = t.Object(
  { url: t.Optional(t.String({ description: 'The URL to open.' })) },
  { description: 'A link that opens a new window.' },
)

export const OnClickSchema = t.Object(
  { action: t.Optional(FormActionSchema), openLink: t.Optional(OpenLinkSchema) },
  { description: 'An `onclick` action (for example, open a link).' },
)

export const ImageButtonSchema = t.Object(
  {
    icon: t.Optional(
      t.UnionEnum(
        [
          'ICON_UNSPECIFIED',
          'AIRPLANE',
          'BOOKMARK',
          'BUS',
          'CAR',
          'CLOCK',
          'CONFIRMATION_NUMBER_ICON',
          'DOLLAR',
          'DESCRIPTION',
          'EMAIL',
          'EVENT_PERFORMER',
          'EVENT_SEAT',
          'FLIGHT_ARRIVAL',
          'FLIGHT_DEPARTURE',
          'HOTEL',
          'HOTEL_ROOM_TYPE',
          'INVITE',
          'MAP_PIN',
          'MEMBERSHIP',
          'MULTIPLE_PEOPLE',
          'OFFER',
          'PERSON',
          'PHONE',
          'RESTAURANT_ICON',
          'SHOPPING_CART',
          'STAR',
          'STORE',
          'TICKET',
          'TRAIN',
          'VIDEO_CAMERA',
          'VIDEO_PLAY',
        ],
        {
          description:
            'The icon specified by an `enum` that indices to an icon provided by Chat API.',
          default: undefined,
        },
      ),
    ),
    iconUrl: t.Optional(t.String({ description: 'The icon specified by a URL.' })),
    name: t.Optional(
      t.String({
        description:
          "The name of this `image_button` that's used for accessibility. Default value is provided if this name isn't specified.",
      }),
    ),
    onClick: t.Optional(OnClickSchema),
  },
  { description: 'An image button with an `onclick` action.' },
)

export const TextButtonSchema = t.Object(
  {
    onClick: t.Optional(OnClickSchema),
    text: t.Optional(t.String({ description: 'The text of the button.' })),
  },
  { description: 'A button with text and `onclick` action.' },
)

export const ButtonSchema = t.Object(
  { imageButton: t.Optional(ImageButtonSchema), textButton: t.Optional(TextButtonSchema) },
  { description: 'A button. Can be a text button or an image button.' },
)

export const CardActionSchema = t.Object(
  {
    actionLabel: t.Optional(
      t.String({ description: 'The label used to be displayed in the action menu item.' }),
    ),
    onClick: t.Optional(OnClickSchema),
  },
  {
    description:
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  },
)

export const CardHeaderSchema = t.Object({
  imageStyle: t.Optional(
    t.UnionEnum(['IMAGE_STYLE_UNSPECIFIED', 'IMAGE', 'AVATAR'], {
      description: "The image's type (for example, square border or circular border).",
      default: undefined,
    }),
  ),
  imageUrl: t.Optional(t.String({ description: 'The URL of the image in the card header.' })),
  subtitle: t.Optional(t.String({ description: 'The subtitle of the card header.' })),
  title: t.Optional(
    t.String({
      description:
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each takes up one line. If only the title is specified, it takes up both lines.',
    }),
  ),
})

export const ImageSchema = t.Object(
  {
    aspectRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The aspect ratio of this image (width and height). This field lets you reserve the right height for the image while waiting for it to load. It's not meant to override the built-in aspect ratio of the image. If unset, the server fills it by prefetching the image.",
      }),
    ),
    imageUrl: t.Optional(t.String({ description: 'The URL of the image.' })),
    onClick: t.Optional(OnClickSchema),
  },
  { description: "An image that's specified by a URL and can have an `onclick` action." },
)

export const KeyValueSchema = t.Object(
  {
    bottomLabel: t.Optional(
      t.String({
        description:
          'The text of the bottom label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
    button: t.Optional(ButtonSchema),
    content: t.Optional(
      t.String({
        description:
          'The text of the content. Formatted text supported and always required. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
    contentMultiline: t.Optional(t.Boolean({ description: 'If the content should be multiline.' })),
    icon: t.Optional(
      t.UnionEnum(
        [
          'ICON_UNSPECIFIED',
          'AIRPLANE',
          'BOOKMARK',
          'BUS',
          'CAR',
          'CLOCK',
          'CONFIRMATION_NUMBER_ICON',
          'DOLLAR',
          'DESCRIPTION',
          'EMAIL',
          'EVENT_PERFORMER',
          'EVENT_SEAT',
          'FLIGHT_ARRIVAL',
          'FLIGHT_DEPARTURE',
          'HOTEL',
          'HOTEL_ROOM_TYPE',
          'INVITE',
          'MAP_PIN',
          'MEMBERSHIP',
          'MULTIPLE_PEOPLE',
          'OFFER',
          'PERSON',
          'PHONE',
          'RESTAURANT_ICON',
          'SHOPPING_CART',
          'STAR',
          'STORE',
          'TICKET',
          'TRAIN',
          'VIDEO_CAMERA',
          'VIDEO_PLAY',
        ],
        {
          description:
            "An enum value that's replaced by the Chat API with the corresponding icon image.",
          default: undefined,
        },
      ),
    ),
    iconUrl: t.Optional(t.String({ description: 'The icon specified by a URL.' })),
    onClick: t.Optional(OnClickSchema),
    topLabel: t.Optional(
      t.String({
        description:
          'The text of the top label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
  },
  {
    description:
      'A UI element contains a key (label) and a value (content). This element can also contain some actions such as `onclick` button.',
  },
)

export const TextParagraphSchema = t.Object(
  { text: t.Optional(t.String()) },
  {
    description:
      'A paragraph of text. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  },
)

export const WidgetMarkupSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(ButtonSchema, {
        description:
          'A list of buttons. Buttons is also `oneof data` and only one of these fields should be set.',
      }),
    ),
    image: t.Optional(ImageSchema),
    keyValue: t.Optional(KeyValueSchema),
    textParagraph: t.Optional(TextParagraphSchema),
  },
  { description: 'A widget is a UI element that presents text and images.' },
)

export const SectionSchema = t.Object(
  {
    header: t.Optional(
      t.String({
        description:
          'The header of the section. Formatted text is supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      }),
    ),
    widgets: t.Optional(
      t.Array(WidgetMarkupSchema, { description: 'A section must contain at least one widget.' }),
    ),
  },
  {
    description:
      "A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there's currently no need for layout properties (for example, float).",
  },
)

export const CardSchema = t.Object(
  {
    cardActions: t.Optional(
      t.Array(CardActionSchema, { description: 'The actions of this card.' }),
    ),
    header: t.Optional(CardHeaderSchema),
    name: t.Optional(t.String({ description: 'Name of the card.' })),
    sections: t.Optional(
      t.Array(SectionSchema, { description: 'Sections are separated by a line divider.' }),
    ),
  },
  { description: 'A card is a UI element that can contain UI widgets such as text and images.' },
)

export const CardWithIdSchema = t.Object(
  {
    card: t.Optional(GoogleAppsCardV1CardSchema),
    cardId: t.Optional(
      t.String({
        description:
          'Required if the message contains multiple cards. A unique identifier for a card in a message.',
      }),
    ),
  },
  {
    description:
      "A [card](https://developers.google.com/chat/api/reference/rest/v1/cards) in a Google Chat message. Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the message can't contain cards. [Card builder](https://addons.gsuite.google.com/uikit/builder)",
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const ChatAppLogEntrySchema = t.Object(
  {
    deployment: t.Optional(
      t.String({
        description:
          'The deployment that caused the error. For Chat apps built in Apps Script, this is the deployment ID defined by Apps Script.',
      }),
    ),
    deploymentFunction: t.Optional(
      t.String({
        description:
          'The unencrypted `callback_method` name that was running when the error was encountered.',
      }),
    ),
    error: t.Optional(StatusSchema),
  },
  {
    description:
      'JSON payload of error messages. If the Cloud Logging API is enabled, these error messages are logged to [Google Cloud Logging](https://cloud.google.com/logging/docs).',
  },
)

export const DateInputSchema = t.Object(
  {
    msSinceEpoch: t.Optional(t.String({ description: 'Time since epoch time, in milliseconds.' })),
  },
  { description: 'Date input values.' },
)

export const DateTimeInputSchema = t.Object(
  {
    hasDate: t.Optional(
      t.Boolean({ description: 'Whether the `datetime` input includes a calendar date.' }),
    ),
    hasTime: t.Optional(
      t.Boolean({ description: 'Whether the `datetime` input includes a timestamp.' }),
    ),
    msSinceEpoch: t.Optional(t.String({ description: 'Time since epoch time, in milliseconds.' })),
  },
  { description: 'Date and time input values.' },
)

export const StringInputsSchema = t.Object(
  {
    value: t.Optional(
      t.Array(t.String(), { description: 'An list of strings entered by the user.' }),
    ),
  },
  {
    description:
      'Input parameter for regular widgets. For single-valued widgets, it is a single value list. For multi-valued widgets, such as checkbox, all the values are presented.',
  },
)

export const TimeInputSchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The hour on a 24-hour clock.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of minutes past the hour. Valid values are 0 to 59.',
      }),
    ),
  },
  { description: 'Time input values.' },
)

export const InputsSchema = t.Object(
  {
    dateInput: t.Optional(DateInputSchema),
    dateTimeInput: t.Optional(DateTimeInputSchema),
    stringInputs: t.Optional(StringInputsSchema),
    timeInput: t.Optional(TimeInputSchema),
  },
  {
    description:
      'Types of data that users can [input on cards or dialogs](https://developers.google.com/chat/ui/read-form-data). The input type depends on the type of values that the widget accepts.',
  },
)

export const TimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The [IANA TZ](https://www.iana.org/time-zones) time zone database code, such as "America/Toronto".',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The user timezone offset, in milliseconds, from Coordinated Universal Time (UTC).',
      }),
    ),
  },
  {
    description:
      'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
  },
)

export const CommonEventObjectSchema = t.Object(
  {
    formInputs: t.Optional(
      t.Record(t.String(), InputsSchema, {
        description:
          'A map containing the values that a user inputs in a widget from a card or dialog. The map keys are the string IDs assigned to each widget, and the values represent inputs to the widget. For details, see [Process information inputted by users](https://developers.google.com/chat/ui/read-form-data).',
      }),
    ),
    hostApp: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED_HOST_APP',
          'GMAIL',
          'CALENDAR',
          'DRIVE',
          'DEMO',
          'DOCS',
          'MEET',
          'SHEETS',
          'SLIDES',
          'DRAWINGS',
          'CHAT',
          'CHAT_IN_GMAIL',
        ],
        {
          description:
            'The hostApp enum which indicates the app the add-on is invoked from. Always `CHAT` for Chat apps.',
          default: undefined,
        },
      ),
    ),
    invokedFunction: t.Optional(
      t.String({
        description:
          'Name of the invoked function associated with the widget. Only set for Chat apps.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Custom [parameters](/chat/api/reference/rest/v1/cards#ActionParameter) passed to the invoked function. Both keys and values must be strings.',
      }),
    ),
    platform: t.Optional(
      t.UnionEnum(['UNKNOWN_PLATFORM', 'WEB', 'IOS', 'ANDROID'], {
        description:
          'The platform enum which indicates the platform where the event originates (`WEB`, `IOS`, or `ANDROID`). Not supported by Chat apps.',
        default: undefined,
      }),
    ),
    timeZone: t.Optional(TimeZoneSchema),
    userLocale: t.Optional(
      t.String({
        description:
          'The full `locale.displayName` in the format of [ISO 639 language code]-[ISO 3166 country/region code] such as "en-US".',
      }),
    ),
  },
  {
    description:
      "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes data submitted by users interacting with cards, like data entered in [dialogs](https://developers.google.com/chat/how-tos/dialogs).",
  },
)

export const CompleteImportSpaceRequestSchema = t.Object(
  {},
  { description: 'Request message for completing the import process for a space.' },
)

export const SpaceDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          "Optional. A description of the space. For example, describe the space's discussion topic, functional purpose, or participants. Supports up to 150 characters.",
      }),
    ),
    guidelines: t.Optional(
      t.String({
        description:
          "Optional. The space's rules, expectations, and etiquette. Supports up to 5,000 characters.",
      }),
    ),
  },
  { description: 'Details about the space including description and rules.' },
)

export const SpaceSchema = t.Object(
  {
    adminInstalled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the Chat app was installed by a Google Workspace administrator. Administrators can install a Chat app for their domain, organizational unit, or a group of users. Administrators can only install Chat apps for direct messaging between users and the app. To support admin install, your app must feature direct messaging.',
        readOnly: true,
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Optional. Immutable. For spaces created in Chat, the time the space was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the space was created in the source in order to preserve the original creation time. Only populated in the output when `spaceType` is `GROUP_CHAT` or `SPACE`.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          "The space's display name. Required when [creating a space](https://developers.google.com/chat/api/reference/rest/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space or updating the `displayName`, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. For direct messages, this field might be empty. Supports up to 128 characters.",
      }),
    ),
    externalUserAllowed: t.Optional(
      t.Boolean({
        description:
          'Immutable. Whether this space permits any Google Chat user as a member. Input when creating a space in a Google Workspace organization. Omit this field when creating spaces in the following conditions: * The authenticated user uses a Google Account. By default, the space permits any Google Chat user. * The space is used to [import data to Google Chat] (https://developers.google.com/chat/api/guides/import-data-overview). Import mode spaces must only permit members from the same Google Workspace organization. For existing spaces, this field is output only.',
      }),
    ),
    importMode: t.Optional(
      t.Boolean({
        description:
          "Optional. Whether this space is created in `Import Mode` as part of a data migration into Google Workspace. While spaces are being imported, they aren't visible to users until the import is complete.",
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Resource name of the space. Format: `spaces/{space}`' }),
    ),
    singleUserBotDm: t.Optional(
      t.Boolean({
        description: 'Optional. Whether the space is a DM between a Chat app and a single human.',
      }),
    ),
    spaceDetails: t.Optional(SpaceDetailsSchema),
    spaceHistoryState: t.Optional(
      t.UnionEnum(['HISTORY_STATE_UNSPECIFIED', 'HISTORY_OFF', 'HISTORY_ON'], {
        description: 'The message history state for messages and threads in this space.',
        default: undefined,
      }),
    ),
    spaceThreadingState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'SPACE_THREADING_STATE_UNSPECIFIED',
          'THREADED_MESSAGES',
          'GROUPED_MESSAGES',
          'UNTHREADED_MESSAGES',
        ],
        {
          description: 'Output only. The threading state in the Chat space.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    spaceType: t.Optional(
      t.UnionEnum(['SPACE_TYPE_UNSPECIFIED', 'SPACE', 'GROUP_CHAT', 'DIRECT_MESSAGE'], {
        description:
          'The type of space. Required when creating a space or updating the space type of a space. Output only for other usage.',
        default: undefined,
      }),
    ),
    threaded: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Deprecated: Use `spaceThreadingState` instead. Whether messages are threaded in this space.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ROOM', 'DM'], {
        description: 'Output only. Deprecated: Use `space_type` instead. The type of a space.',
        readOnly: true,
        deprecated: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A space in Google Chat. Spaces are conversations between two or more users or 1:1 messages between a user and a Chat app.',
  },
)

export const CompleteImportSpaceResponseSchema = t.Object({ space: t.Optional(SpaceSchema) })

export const CustomEmojiSchema = t.Object(
  { uid: t.Optional(t.String({ description: 'Unique key for the custom emoji resource.' })) },
  { description: 'Represents a custom emoji.' },
)

export const DeletionMetadataSchema = t.Object(
  {
    deletionType: t.Optional(
      t.UnionEnum(
        [
          'DELETION_TYPE_UNSPECIFIED',
          'CREATOR',
          'SPACE_OWNER',
          'ADMIN',
          'APP_MESSAGE_EXPIRY',
          'CREATOR_VIA_APP',
          'SPACE_OWNER_VIA_APP',
        ],
        { description: 'Indicates who deleted the message.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Information about a deleted message. A message is deleted when `delete_time` is set.',
  },
)

export const EmojiSchema = t.Object(
  {
    customEmoji: t.ReadonlyOptional(CustomEmojiSchema),
    unicode: t.Optional(
      t.String({ description: 'A basic emoji represented by a unicode string.' }),
    ),
  },
  { description: 'An emoji that is used as a reaction to a message.' },
)

export const EmojiReactionSummarySchema = t.Object(
  {
    emoji: t.Optional(EmojiSchema),
    reactionCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of reactions using the associated emoji.',
      }),
    ),
  },
  { description: 'The number of people who reacted to a message with a specific emoji.' },
)

export const MatchedUrlSchema = t.Object(
  {
    url: t.ReadonlyOptional(
      t.String({ description: 'Output only. The URL that was matched.', readOnly: true }),
    ),
  },
  {
    description:
      'A matched URL in a Chat message. Chat apps can preview matched URLs. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
  },
)

export const QuotedMessageMetadataSchema = t.Object(
  {
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the quoted message was created or when the quoted message was last updated.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the quoted message. Format: `spaces/{space}/messages/{message}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about a quoted message.' },
)

export const SlashCommandSchema = t.Object(
  { commandId: t.Optional(t.String({ description: 'The ID of the slash command invoked.' })) },
  {
    description:
      'A [slash command](https://developers.google.com/chat/how-tos/slash-commands) in Google Chat.',
  },
)

export const ThreadSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Output only. Resource name of the thread. Example: `spaces/{space}/threads/{thread}`',
      }),
    ),
    threadKey: t.Optional(
      t.String({
        description:
          'Optional. Input for creating or updating a thread. Otherwise, output only. ID for the thread. Supports up to 4000 characters. This ID is unique to the Chat app that sets it. For example, if multiple Chat apps create a message using the same thread key, the messages are posted in different threads. To reply in a thread created by a person or another Chat app, specify the thread `name` field instead.',
      }),
    ),
  },
  {
    description:
      'A thread in a Google Chat space. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread). If you specify a thread when creating a message, you can set the [`messageReplyOption`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#messagereplyoption) field to determine what happens if no matching thread is found.',
  },
)

export const MessageSchema = t.Object(
  {
    actionResponse: t.Optional(ActionResponseSchema),
    annotations: t.ReadonlyOptional(
      t.Array(AnnotationSchema, {
        description: 'Output only. Annotations associated with the `text` in this message.',
        readOnly: true,
      }),
    ),
    argumentText: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
        readOnly: true,
      }),
    ),
    attachedGifs: t.ReadonlyOptional(
      t.Array(AttachedGifSchema, {
        description: 'Output only. GIF images that are attached to the message.',
        readOnly: true,
      }),
    ),
    attachment: t.Optional(t.Array(AttachmentSchema, { description: 'User-uploaded attachment.' })),
    cards: t.Optional(
      t.Array(CardSchema, {
        description:
          'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
        deprecated: true,
      }),
    ),
    cardsV2: t.Optional(
      t.Array(CardWithIdSchema, {
        description:
          "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
      }),
    ),
    clientAssignedMessageId: t.Optional(
      t.String({
        description:
          'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
        readOnly: true,
      }),
    ),
    deletionMetadata: t.ReadonlyOptional(DeletionMetadataSchema),
    emojiReactionSummaries: t.ReadonlyOptional(
      t.Array(EmojiReactionSummarySchema, {
        description: 'Output only. The list of emoji reaction summaries on the message.',
        readOnly: true,
      }),
    ),
    fallbackText: t.Optional(
      t.String({
        description:
          "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
      }),
    ),
    formattedText: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
        readOnly: true,
      }),
    ),
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
        readOnly: true,
      }),
    ),
    matchedUrl: t.ReadonlyOptional(MatchedUrlSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
      }),
    ),
    privateMessageViewer: t.Optional(UserSchema),
    quotedMessageMetadata: t.ReadonlyOptional(QuotedMessageMetadataSchema),
    sender: t.ReadonlyOptional(UserSchema),
    slashCommand: t.ReadonlyOptional(SlashCommandSchema),
    space: t.Optional(SpaceSchema),
    text: t.Optional(
      t.String({
        description:
          'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
      }),
    ),
    thread: t.Optional(ThreadSchema),
    threadReply: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
        readOnly: true,
      }),
    ),
  },
  { description: 'A message in a Google Chat space.' },
)

export const DeprecatedEventSchema = t.Object(
  {
    action: t.Optional(FormActionSchema),
    common: t.Optional(CommonEventObjectSchema),
    configCompleteRedirectUrl: t.Optional(
      t.String({
        description:
          'The URL the Chat app should redirect the user to after they have completed an authorization or configuration flow outside of Google Chat. For more information, see [Connect a Chat app with other services & tools](https://developers.google.com/chat/how-tos/connect-web-services-tools).',
      }),
    ),
    dialogEventType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'REQUEST_DIALOG', 'SUBMIT_DIALOG', 'CANCEL_DIALOG'], {
        description:
          'The type of [dialog](https://developers.google.com/chat/how-tos/dialogs) interaction event received.',
        default: undefined,
      }),
    ),
    eventTime: t.Optional(
      t.String({ description: 'The timestamp indicating when the interaction event occurred.' }),
    ),
    isDialogEvent: t.Optional(
      t.Boolean({
        description:
          'For `CARD_CLICKED` interaction events, whether the user interacted with a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
      }),
    ),
    message: t.Optional(MessageSchema),
    space: t.Optional(SpaceSchema),
    threadKey: t.Optional(
      t.String({
        description:
          'The Chat app-defined key for the thread related to the interaction event. See [`spaces.messages.thread.threadKey`](/chat/api/reference/rest/v1/spaces.messages#Thread.FIELDS.thread_key) for more information.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          "A secret value that legacy Chat apps can use to verify if a request is from Google. Google randomly generates the token, and its value remains static. You can obtain, revoke, or regenerate the token from the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat) in the Google Cloud Console. Modern Chat apps don't use this field. It is absent from API responses and the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat).",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'MESSAGE',
          'ADDED_TO_SPACE',
          'REMOVED_FROM_SPACE',
          'CARD_CLICKED',
          'WIDGET_UPDATED',
        ],
        {
          description:
            'The type of interaction event. For details, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
          default: undefined,
        },
      ),
    ),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'A Google Chat app interaction event. To learn about interaction events, see [Receive and respond to interactions with your Google Chat app](https://developers.google.com/chat/api/guides/message-formats). To learn about event types and for example event payloads, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GroupSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Resource name for a Google Group. Represents a [group](https://cloud.google.com/identity/docs/reference/rest/v1/groups) in Cloud Identity Groups API. Format: groups/{group}',
      }),
    ),
  },
  { description: 'A Google Group in Google Chat.' },
)

export const MembershipSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description:
          'Optional. Immutable. The creation time of the membership, such as when a member joined or was invited to join a space. This field is output only, except when used to import historical memberships in import mode spaces.',
      }),
    ),
    deleteTime: t.Optional(
      t.String({
        description:
          'Optional. Immutable. The deletion time of the membership, such as when a member left or was removed from a space. This field is output only, except when used to import historical memberships in import mode spaces.',
      }),
    ),
    groupMember: t.Optional(GroupSchema),
    member: t.Optional(UserSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the membership, assigned by the server. Format: `spaces/{space}/members/{member}`',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['MEMBERSHIP_ROLE_UNSPECIFIED', 'ROLE_MEMBER', 'ROLE_MANAGER'], {
        description:
          "Optional. User's role within a Chat space, which determines their permitted actions in the space. [Developer Preview](https://developers.google.com/workspace/preview): This field can only be used as input in `UpdateMembership`.",
        default: undefined,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['MEMBERSHIP_STATE_UNSPECIFIED', 'JOINED', 'INVITED', 'NOT_A_MEMBER'], {
        description: 'Output only. State of the membership.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a membership relation in Google Chat, such as whether a user or Chat app is invited to, part of, or absent from a space.',
  },
)

export const ListMembershipsResponseSchema = t.Object({
  memberships: t.Optional(
    t.Array(MembershipSchema, {
      description: 'Unordered list. List of memberships in the requested (or first) page.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token that you can send as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
    }),
  ),
})

export const ListMessagesResponseSchema = t.Object({
  messages: t.Optional(t.Array(MessageSchema, { description: 'List of messages.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
    }),
  ),
})

export const ReactionSchema = t.Object(
  {
    emoji: t.Optional(EmojiSchema),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
      }),
    ),
    user: t.ReadonlyOptional(UserSchema),
  },
  { description: 'A reaction to a message.' },
)

export const ListReactionsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        "Continuation token to retrieve the next page of results. It's empty for the last page of results.",
    }),
  ),
  reactions: t.Optional(
    t.Array(ReactionSchema, { description: 'List of reactions in the requested (or first) page.' }),
  ),
})

export const ListSpacesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
    }),
  ),
  spaces: t.Optional(
    t.Array(SpaceSchema, { description: 'List of spaces in the requested (or first) page.' }),
  ),
})

export const MediaSchema = t.Object(
  { resourceName: t.Optional(t.String({ description: 'Name of the media resource.' })) },
  { description: 'Media resource.' },
)

export const SetUpSpaceRequestSchema = t.Object({
  memberships: t.Optional(
    t.Array(MembershipSchema, {
      description:
        "Optional. The Google Chat users to invite to join the space. Omit the calling user, as they are added automatically. The set currently allows up to 20 memberships (in addition to the caller). The `Membership.member` field must contain a `user` with `name` populated (format: `users/{user}`) and `type` set to `User.Type.HUMAN`. You can only add human users when setting up a space (adding Chat apps is only supported for direct message setup with the calling app). You can also add members using the user's email as an alias for {user}. For example, the `user.name` can be `users/example@gmail.com`.\" To invite Gmail users or users from external Google Workspace domains, user's email must be used for `{user}`. Optional when setting `Space.spaceType` to `SPACE`. Required when setting `Space.spaceType` to `GROUP_CHAT`, along with at least two memberships. Required when setting `Space.spaceType` to `DIRECT_MESSAGE` with a human user, along with exactly one membership. Must be empty when creating a 1:1 conversation between a human and the calling Chat app (when setting `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`).",
    }),
  ),
  requestId: t.Optional(
    t.String({
      description:
        'Optional. A unique identifier for this request. A random UUID is recommended. Specifying an existing request ID returns the space created with that ID instead of creating a new space. Specifying an existing request ID from the same Chat app with a different authenticated user returns an error.',
    }),
  ),
  space: t.Optional(SpaceSchema),
})

export const UploadAttachmentRequestSchema = t.Object({
  filename: t.Optional(
    t.String({
      description: 'Required. The filename of the attachment, including the file extension.',
    }),
  ),
})

export const UploadAttachmentResponseSchema = t.Object({
  attachmentDataRef: t.Optional(AttachmentDataRefSchema),
})
