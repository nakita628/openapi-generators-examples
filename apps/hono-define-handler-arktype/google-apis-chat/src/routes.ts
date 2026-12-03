import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ActionParameterSchema = type({
  'key?': type('string').describe('The name of the parameter for the action script.'),
  'value?': type('string').describe('The value of the parameter.'),
}).describe(
  'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters.',
)

export type ActionParameter = typeof ActionParameterSchema.infer

export const ActionStatusSchema = type({
  'statusCode?': type
    .enumerated(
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
    )
    .describe('The status code.'),
  'userFacingMessage?': type('string').describe(
    'The message to send users about the status of their request. If unset, a generic message based on the `status_code` is sent.',
  ),
}).describe(
  'Represents the status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
)

export type ActionStatus = typeof ActionStatusSchema.infer

export const GoogleAppsCardV1ActionParameterSchema = type({
  'key?': type('string').describe('The name of the parameter for the action script.'),
  'value?': type('string').describe('The value of the parameter.'),
}).describe(
  'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, or snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters. To learn more, see [`CommonEventObject`](https://developers.google.com/chat/api/reference/rest/v1/Event#commoneventobject). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1ActionParameter = typeof GoogleAppsCardV1ActionParameterSchema.infer

export const GoogleAppsCardV1ActionSchema = type({
  'function?': type('string').describe(
    'A custom function to invoke when the containing element is clicked or othrwise activated. For example usage, see [Create interactive cards](https://developers.google.com/chat/how-tos/cards-onclick).',
  ),
  'interaction?': type("'INTERACTION_UNSPECIFIED' | 'OPEN_DIALOG'").describe(
    "Optional. Required when opening a [dialog](https://developers.google.com/chat/how-tos/dialogs). What to do in response to an interaction with a user, such as a user clicking a button in a card message. If unspecified, the app responds by executing an `action`—like opening a link or running a function—as normal. By specifying an `interaction`, the app can respond in special interactive ways. For example, by setting `interaction` to `OPEN_DIALOG`, the app can open a [dialog](https://developers.google.com/chat/how-tos/dialogs). When specified, a loading indicator isn't shown. If specified for an add-on, the entire card is stripped and nothing is shown in the client. [Google Chat apps](https://developers.google.com/chat):",
  ),
  'loadIndicator?': type("'SPINNER' | 'NONE'").describe(
    'Specifies the loading indicator that the action displays while making the call to the action.',
  ),
  'parameters?': type(GoogleAppsCardV1ActionParameterSchema)
    .array()
    .describe('List of action parameters.'),
  'persistValues?': type('boolean').describe(
    "Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. To let the user make changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `NONE`. For [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create) in Chat apps, you must also set the action's [`ResponseType`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#responsetype) to `UPDATE_MESSAGE` and use the same [`card_id`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#CardWithId) from the card that contained the action. If `false`, the form values are cleared when the action is triggered. To prevent the user from making changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `SPINNER`.",
  ),
}).describe(
  'An action that describes the behavior when the form is submitted. For example, you can invoke an Apps Script script to handle the form. If the action is triggered, the form values are sent to the server. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1Action = typeof GoogleAppsCardV1ActionSchema.infer

export const GoogleAppsCardV1OpenLinkSchema = type({
  'onClose?': type("'NOTHING' | 'RELOAD'").describe(
    'Whether the client forgets about a link after opening it, or observes it until the window closes. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ),
  'openAs?': type("'FULL_SIZE' | 'OVERLAY'").describe(
    'How to open a link. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ),
  'url?': type('string').describe('The URL to open.'),
}).describe(
  'Represents an `onClick` event that opens a hyperlink. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1OpenLink = typeof GoogleAppsCardV1OpenLinkSchema.infer

export const ColorSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    ),
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
}).describe(
  "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
)

export type Color = typeof ColorSchema.infer

export const GoogleAppsCardV1IconSchema = type({
  'altText?': type('string').describe(
    "Optional. A description of the icon used for accessibility. If unspecified, the default value `Button` is provided. As a best practice, you should set a helpful description for what the icon displays, and if applicable, what it does. For example, `A user's account portrait`, or `Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat`. If the icon is set in a `Button`, the `altText` appears as helper text when the user hovers over the button. However, if the button also sets `text`, the icon's `altText` is ignored.",
  ),
  'iconUrl?': type('string').describe(
    'Display a custom icon hosted at an HTTPS URL. For example: ``` "iconUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png" ``` Supported file types include `.png` and `.jpg`.',
  ),
  'imageType?': type("'SQUARE' | 'CIRCLE'").describe(
    'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a built-in icon.',
  ),
  'knownIcon?': type('string').describe(
    'Display one of the built-in icons provided by Google Workspace. For example, to display an airplane icon, specify `AIRPLANE`. For a bus, specify `BUS`. For a full list of supported icons, see [built-in icons](https://developers.google.com/chat/format-messages#builtinicons).',
  ),
}).describe(
  'An icon displayed in a widget on a card. For an example in Google Chat apps, see [Icon](https://developers.google.com/chat/ui/widgets/icon). Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1Icon = typeof GoogleAppsCardV1IconSchema.infer

export const GoogleAppsCardV1CardHeaderSchema = type({
  'imageAltText?': type('string').describe(
    "The alternative text of this image that's used for accessibility.",
  ),
  'imageType?': type("'SQUARE' | 'CIRCLE'").describe(
    'The shape used to crop the image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
  'imageUrl?': type('string').describe('The HTTPS URL of the image in the card header.'),
  'subtitle?': type('string').describe(
    'The subtitle of the card header. If specified, appears on its own line below the `title`.',
  ),
  'title?': type('string').describe(
    'Required. The title of the card header. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
  ),
}).describe(
  'Represents a card header. For an example in Google Chat apps, see [Card header](https://developers.google.com/chat/ui/widgets/card-header). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1CardHeader = typeof GoogleAppsCardV1CardHeaderSchema.infer

export const GoogleAppsCardV1DateTimePickerSchema = type({
  'label?': type('string').describe(
    'The text that prompts users to input a date, a time, or a date and time. For example, if users are scheduling an appointment, use a label such as `Appointment date` or `Appointment date and time`.',
  ),
  'name?': type('string').describe(
    'The name by which the `DateTimePicker` is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'onChangeAction?': GoogleAppsCardV1ActionSchema.describe(
    'Triggered when the user clicks **Save** or **Clear** from the `DateTimePicker` interface.',
  ),
  'timezoneOffsetDate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If unset, the value defaults to the user's time zone setting.",
  ),
  'type?': type("'DATE_AND_TIME' | 'DATE_ONLY' | 'TIME_ONLY'").describe(
    'Whether the widget supports inputting a date, a time, or the date and time.',
  ),
  'valueMsEpoch?': type('string').describe(
    'The default value displayed in the widget, in milliseconds since [Unix epoch time](https://en.wikipedia.org/wiki/Unix_time). Specify the value based on the type of picker (`DateTimePickerType`): * `DATE_AND_TIME`: a calendar date and time in UTC. For example, to represent January 1, 2023 at 12:00 PM UTC, use `1672574400000`. * `DATE_ONLY`: a calendar date at 00:00:00 UTC. For example, to represent January 1, 2023, use `1672531200000`. * `TIME_ONLY`: a time in UTC. For example, to represent 12:00 PM, use `43200000` (or `12 * 60 * 60 * 1000`).',
  ),
}).describe(
  'Lets users input a date, a time, or both a date and a time. For an example in Google Chat apps, see [Date time picker](https://developers.google.com/chat/ui/widgets/date-time-picker). Users can input text or use the picker to select dates and times. If users input an invalid date or time, the picker shows an error that prompts users to input the information correctly. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1DateTimePicker = typeof GoogleAppsCardV1DateTimePickerSchema.infer

export const GoogleAppsCardV1SwitchControlSchema = type({
  'controlType?': type("'SWITCH' | 'CHECKBOX' | 'CHECK_BOX'").describe(
    'How the switch appears in the user interface. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
  'name?': type('string').describe(
    'The name by which the switch widget is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'onChangeAction?': GoogleAppsCardV1ActionSchema.describe(
    'The action to perform when the switch state is changed, such as what function to run.',
  ),
  'selected?': type('boolean').describe('When `true`, the switch is selected.'),
  'value?': type('string').describe(
    'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
}).describe(
  'Either a toggle-style switch or a checkbox inside a `decoratedText` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Only supported in the `decoratedText` widget.',
)

export type GoogleAppsCardV1SwitchControl = typeof GoogleAppsCardV1SwitchControlSchema.infer

export const GoogleAppsCardV1SelectionItemSchema = type({
  'bottomText?': type('string').describe(
    "For multiselect menus, a text description or label that's displayed below the item's `text` field.",
  ),
  'selected?': type('boolean').describe(
    'Whether the item is selected by default. If the selection input only accepts one value (such as for radio buttons or a dropdown menu), only set this field for one item.',
  ),
  'startIconUri?': type('string').describe(
    "For multiselect menus, the URL for the icon displayed next to the item's `text` field. Supports PNG and JPEG files. Must be an `HTTPS` URL. For example, `https://developers.google.com/chat/images/quickstart-app-avatar.png`.",
  ),
  'text?': type('string').describe('The text that identifies or describes the item to users.'),
  'value?': type('string').describe(
    'The value associated with this item. The client should use this as a form input value. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
}).describe(
  'An item that users can select in a selection input, such as a checkbox or switch. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1SelectionItem = typeof GoogleAppsCardV1SelectionItemSchema.infer

export const SpaceDataSourceSchema = type({
  'defaultToCurrentSpace?': type('boolean').describe(
    'If set to `true`, the multiselect menu selects the current Google Chat space as an item by default.',
  ),
}).describe(
  'A data source that populates Google Chat spaces as selection items for a multiselect menu. Only populates spaces that the user is a member of. [Google Chat apps](https://developers.google.com/chat):',
)

export type SpaceDataSource = typeof SpaceDataSourceSchema.infer

export const ChatClientDataSourceMarkupSchema = type({
  'spaceDataSource?': SpaceDataSourceSchema.describe(
    'Google Chat spaces that the user is a member of.',
  ),
}).describe(
  "For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Chat. The data source populates selection items for the multiselect menu. For example, a user can select Google Chat spaces that they're a member of. [Google Chat apps](https://developers.google.com/chat):",
)

export type ChatClientDataSourceMarkup = typeof ChatClientDataSourceMarkupSchema.infer

export const HostAppDataSourceMarkupSchema = type({
  'chatDataSource?': ChatClientDataSourceMarkupSchema.describe('A data source from Google Chat.'),
}).describe(
  'For a `SelectionInput` widget that uses a multiselect menu, a data source from a Google Workspace application. The data source populates selection items for the multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
)

export type HostAppDataSourceMarkup = typeof HostAppDataSourceMarkupSchema.infer

export const GoogleAppsCardV1PlatformDataSourceSchema = type({
  'commonDataSource?': type("'UNKNOWN' | 'USER'").describe(
    'A data source shared by all Google Workspace applications, such as users in a Google Workspace organization.',
  ),
  'hostAppDataSource?': HostAppDataSourceMarkupSchema.describe(
    "A data source that's unique to a Google Workspace host application, such spaces in Google Chat.",
  ),
}).describe(
  'For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Workspace. Used to populate items in a multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
)

export type GoogleAppsCardV1PlatformDataSource =
  typeof GoogleAppsCardV1PlatformDataSourceSchema.infer

export const GoogleAppsCardV1SelectionInputSchema = type({
  'externalDataSource?': GoogleAppsCardV1ActionSchema.describe(
    'An external data source, such as a relational data base.',
  ),
  'items?': type(GoogleAppsCardV1SelectionItemSchema)
    .array()
    .describe(
      'An array of selectable items. For example, an array of radio buttons or checkboxes. Supports up to 100 items.',
    ),
  'label?': type('string').describe(
    'The text that appears above the selection input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if users are selecting the urgency of a work ticket from a drop-down menu, the label might be "Urgency" or "Select urgency".',
  ),
  'multiSelectMaxSelectedItems?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'For multiselect menus, the maximum number of items that a user can select. Minimum value is 1 item. If unspecified, defaults to 3 items.',
  ),
  'multiSelectMinQueryLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'For multiselect menus, the number of text characters that a user inputs before the Chat app queries autocomplete and displays suggested items in the menu. If unspecified, defaults to 0 characters for static data sources and 3 characters for external data sources.',
  ),
  'name?': type('string').describe(
    'The name that identifies the selection input in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'onChangeAction?': GoogleAppsCardV1ActionSchema.describe(
    'If specified, the form is submitted when the selection changes. If not specified, you must specify a separate button that submits the form. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'platformDataSource?': GoogleAppsCardV1PlatformDataSourceSchema.describe(
    'A data source from Google Workspace.',
  ),
  'type?': type("'CHECK_BOX' | 'RADIO_BUTTON' | 'SWITCH' | 'DROPDOWN' | 'MULTI_SELECT'").describe(
    'The type of items that are displayed to users in a `SelectionInput` widget. Selection types support different types of interactions. For example, users can select one or more checkboxes, but they can only select one value from a dropdown menu.',
  ),
}).describe(
  'A widget that creates one or more UI items that users can select. For example, a dropdown menu or checkboxes. You can use this widget to collect data that can be predicted or enumerated. For an example in Google Chat apps, see [Selection input](https://developers.google.com/chat/ui/widgets/selection-input). Chat apps can process the value of items that users select or input. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). To collect undefined or abstract data from users, use the TextInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1SelectionInput = typeof GoogleAppsCardV1SelectionInputSchema.infer

export const GoogleAppsCardV1SuggestionItemSchema = type({
  'text?': type('string').describe(
    'The value of a suggested input to a text input field. This is equivalent to what users enter themselves.',
  ),
}).describe(
  'One suggested value that users can enter in a text input field. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1SuggestionItem = typeof GoogleAppsCardV1SuggestionItemSchema.infer

export const GoogleAppsCardV1SuggestionsSchema = type({
  'items?': type(GoogleAppsCardV1SuggestionItemSchema)
    .array()
    .describe('A list of suggestions used for autocomplete recommendations in text input fields.'),
}).describe(
  "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
)

export type GoogleAppsCardV1Suggestions = typeof GoogleAppsCardV1SuggestionsSchema.infer

export const GoogleAppsCardV1TextInputSchema = type({
  'autoCompleteAction?': GoogleAppsCardV1ActionSchema.describe(
    'Optional. Specify what action to take when the text input field provides suggestions to users who interact with it. If unspecified, the suggestions are set by `initialSuggestions` and are processed by the client. If specified, the app takes the action specified here, such as running a custom function. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ),
  'hintText?': type('string').describe(
    'Text that appears below the text input field meant to assist users by prompting them to enter a certain value. This text is always visible. Required if `label` is unspecified. Otherwise, optional.',
  ),
  'initialSuggestions?': GoogleAppsCardV1SuggestionsSchema.describe(
    "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show just `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ),
  'label?': type('string').describe(
    "The text that appears above the text input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if you are asking someone's name, but specifically need their surname, write `surname` instead of `name`. Required if `hintText` is unspecified. Otherwise, optional.",
  ),
  'name?': type('string').describe(
    'The name by which the text input is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'onChangeAction?': GoogleAppsCardV1ActionSchema.describe(
    'What to do when a change occurs in the text input field. For example, a user adding to the field or deleting text. Examples of actions to take include running a custom function or opening a [dialog](https://developers.google.com/chat/how-tos/dialogs) in Google Chat.',
  ),
  'placeholderText?': type('string').describe(
    'Text that appears in the text input field when the field is empty. Use this text to prompt users to enter a value. For example, `Enter a number from 0 to 100`. [Google Chat apps](https://developers.google.com/chat):',
  ),
  'type?': type("'SINGLE_LINE' | 'MULTIPLE_LINE'").describe(
    'How a text input field appears in the user interface. For example, whether the field is single or multi-line.',
  ),
  'value?': type('string').describe(
    'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
  ),
}).describe(
  'A field in which users can enter text. Supports suggestions and on-change actions. For an example in Google Chat apps, see [Text input](https://developers.google.com/chat/ui/widgets/text-input). Chat apps receive and can process the value of entered text during form input events. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). When you need to collect undefined or abstract data from users, use a text input. To collect defined or enumerated data from users, use the SelectionInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1TextInput = typeof GoogleAppsCardV1TextInputSchema.infer

export const GoogleAppsCardV1TextParagraphSchema = type({
  'text?': type('string').describe("The text that's shown in the widget."),
}).describe(
  'A paragraph of text that supports formatting. For an example in Google Chat apps, see [Text paragraph](https://developers.google.com/chat/ui/widgets/text-paragraph). For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1TextParagraph = typeof GoogleAppsCardV1TextParagraphSchema.infer

export const GoogleAppsCardV1DividerSchema = type({}).describe(
  'Displays a divider between widgets as a horizontal line. For an example in Google Chat apps, see [Divider](https://developers.google.com/chat/ui/widgets/divider). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a divider: ``` "divider": {} ```',
)

export type GoogleAppsCardV1Divider = typeof GoogleAppsCardV1DividerSchema.infer

export const GoogleAppsCardV1BorderStyleSchema = type({
  'cornerRadius?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The corner radius for the border.',
  ),
  'strokeColor?': ColorSchema.describe('The colors to use when the type is `BORDER_TYPE_STROKE`.'),
  'type?': type("'BORDER_TYPE_UNSPECIFIED' | 'NO_BORDER' | 'STROKE'").describe('The border type.'),
}).describe(
  'The style options for the border of a card or widget, including the border type and color. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1BorderStyle = typeof GoogleAppsCardV1BorderStyleSchema.infer

export const GoogleAppsCardV1ImageCropStyleSchema = type({
  'aspectRatio?': type('number').describe(
    'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`. For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
  ),
  'type?': type(
    "'IMAGE_CROP_TYPE_UNSPECIFIED' | 'SQUARE' | 'CIRCLE' | 'RECTANGLE_CUSTOM' | 'RECTANGLE_4_3'",
  ).describe('The crop type.'),
}).describe(
  'Represents the crop style applied to an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
)

export type GoogleAppsCardV1ImageCropStyle = typeof GoogleAppsCardV1ImageCropStyleSchema.infer

export const GoogleAppsCardV1ImageComponentSchema = type({
  'altText?': type('string').describe('The accessibility label for the image.'),
  'borderStyle?': GoogleAppsCardV1BorderStyleSchema.describe(
    'The border style to apply to the image.',
  ),
  'cropStyle?': GoogleAppsCardV1ImageCropStyleSchema.describe(
    'The crop style to apply to the image.',
  ),
  'imageUri?': type('string').describe('The image URL.'),
}).describe(
  'Represents an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1ImageComponent = typeof GoogleAppsCardV1ImageComponentSchema.infer

export const GoogleAppsCardV1GridItemSchema = type({
  'id?': type('string').describe(
    "A user-specified identifier for this grid item. This identifier is returned in the parent grid's `onClick` callback parameters.",
  ),
  'image?': GoogleAppsCardV1ImageComponentSchema.describe(
    'The image that displays in the grid item.',
  ),
  'layout?': type("'GRID_ITEM_LAYOUT_UNSPECIFIED' | 'TEXT_BELOW' | 'TEXT_ABOVE'").describe(
    'The layout to use for the grid item.',
  ),
  'subtitle?': type('string').describe("The grid item's subtitle."),
  'title?': type('string').describe("The grid item's title."),
}).describe(
  'Represents an item in a grid layout. Items can contain text, an image, or both text and an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
)

export type GoogleAppsCardV1GridItem = typeof GoogleAppsCardV1GridItemSchema.infer

export const GoogleAppsCardV1CardSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1CardSchema

export type GoogleAppsCardV1Card = typeof GoogleAppsCardV1CardSchema.infer

export const GoogleAppsCardV1CardActionSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1CardActionSchema

export type GoogleAppsCardV1CardAction = typeof GoogleAppsCardV1CardActionSchema.infer

export const GoogleAppsCardV1OnClickSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1OnClickSchema

export type GoogleAppsCardV1OnClick = typeof GoogleAppsCardV1OnClickSchema.infer

export const GoogleAppsCardV1CardFixedFooterSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1CardFixedFooterSchema

export type GoogleAppsCardV1CardFixedFooter = typeof GoogleAppsCardV1CardFixedFooterSchema.infer

export const GoogleAppsCardV1ButtonSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1ButtonSchema

export type GoogleAppsCardV1Button = typeof GoogleAppsCardV1ButtonSchema.infer

export const GoogleAppsCardV1SectionSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1SectionSchema

export type GoogleAppsCardV1Section = typeof GoogleAppsCardV1SectionSchema.infer

export const GoogleAppsCardV1WidgetSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1WidgetSchema

export type GoogleAppsCardV1Widget = typeof GoogleAppsCardV1WidgetSchema.infer

export const GoogleAppsCardV1ButtonListSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1ButtonListSchema

export type GoogleAppsCardV1ButtonList = typeof GoogleAppsCardV1ButtonListSchema.infer

export const GoogleAppsCardV1ColumnsSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1ColumnsSchema

export type GoogleAppsCardV1Columns = typeof GoogleAppsCardV1ColumnsSchema.infer

export const GoogleAppsCardV1ColumnSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1ColumnSchema

export type GoogleAppsCardV1Column = typeof GoogleAppsCardV1ColumnSchema.infer

export const GoogleAppsCardV1WidgetsSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1WidgetsSchema

export type GoogleAppsCardV1Widgets = typeof GoogleAppsCardV1WidgetsSchema.infer

export const GoogleAppsCardV1DecoratedTextSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1DecoratedTextSchema

export type GoogleAppsCardV1DecoratedText = typeof GoogleAppsCardV1DecoratedTextSchema.infer

export const GoogleAppsCardV1ImageSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1ImageSchema

export type GoogleAppsCardV1Image = typeof GoogleAppsCardV1ImageSchema.infer

export const GoogleAppsCardV1GridSchema = scope({
  GoogleAppsCardV1CardHeaderSchema: GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ActionSchema: GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1OpenLinkSchema: GoogleAppsCardV1OpenLinkSchema,
  ColorSchema: ColorSchema,
  GoogleAppsCardV1IconSchema: GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1DateTimePickerSchema: GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DividerSchema: GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1SelectionInputSchema: GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1TextInputSchema: GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema: GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1SwitchControlSchema: GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1BorderStyleSchema: GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1GridItemSchema: GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1CardActionSchema: [
    {
      'actionLabel?': ['string', '@', 'The label that displays as the action menu item.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'The `onClick` action for this action item.',
      ],
    },
    '@',
    'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  ],
  GoogleAppsCardV1CardFixedFooterSchema: [
    {
      'primaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The primary button of the fixed footer. The button must be a text button with text and color set.',
      ],
      'secondaryButton?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
      ],
    },
    '@',
    'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1DecoratedTextSchema: [
    {
      'bottomLabel?': ['string', '@', 'The text that appears below `text`. Always wraps.'],
      'button?': [
        'GoogleAppsCardV1ButtonSchema',
        '@',
        'A button that a user can click to trigger an action.',
      ],
      'endIcon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
      ],
      'icon?': ['GoogleAppsCardV1IconSchema', '@', 'Deprecated in favor of `startIcon`.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'This action is triggered when users click `topLabel` or `bottomLabel`.',
      ],
      'startIcon?': ['GoogleAppsCardV1IconSchema', '@', 'The icon displayed in front of the text.'],
      'switchControl?': [
        'GoogleAppsCardV1SwitchControlSchema',
        '@',
        'A switch widget that a user can click to change its state and trigger an action.',
      ],
      'text?': [
        'string',
        '@',
        'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'topLabel?': ['string', '@', 'The text that appears above `text`. Always truncates.'],
      'wrapText?': [
        'boolean',
        '@',
        'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      ],
    },
    '@',
    'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ImageSchema: [
    {
      'altText?': [
        'string',
        '@',
        "The alternative text of this image that's used for accessibility.",
      ],
      'imageUrl?': [
        'string',
        '@',
        'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'When a user clicks the image, the click triggers this action.',
      ],
    },
    '@',
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1WidgetsSchema: [
    {
      'buttonList?': ['GoogleAppsCardV1ButtonListSchema', '@', 'ButtonList widget.'],
      'dateTimePicker?': ['GoogleAppsCardV1DateTimePickerSchema', '@', 'DateTimePicker widget.'],
      'decoratedText?': ['GoogleAppsCardV1DecoratedTextSchema', '@', 'DecoratedText widget.'],
      'image?': ['GoogleAppsCardV1ImageSchema', '@', 'Image widget.'],
      'selectionInput?': ['GoogleAppsCardV1SelectionInputSchema', '@', 'SelectionInput widget.'],
      'textInput?': ['GoogleAppsCardV1TextInputSchema', '@', 'TextInput widget.'],
      'textParagraph?': ['GoogleAppsCardV1TextParagraphSchema', '@', 'TextParagraph widget.'],
    },
    '@',
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnSchema: [
    {
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'horizontalSizeStyle?': [
        "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
        '@',
        'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'verticalAlignment?': [
        "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
        '@',
        'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetsSchema[]',
        '@',
        'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      ],
    },
    '@',
    'A column. [Google Chat apps](https://developers.google.com/chat):',
  ],
  GoogleAppsCardV1ColumnsSchema: [
    {
      'columnItems?': [
        'GoogleAppsCardV1ColumnSchema[]',
        '@',
        'An array of columns. You can include up to 2 columns in a card or dialog.',
      ],
    },
    '@',
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ],
  GoogleAppsCardV1GridSchema: [
    {
      'borderStyle?': [
        'GoogleAppsCardV1BorderStyleSchema',
        '@',
        'The border style to apply to each grid item.',
      ],
      'columnCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      ],
      'items?': ['GoogleAppsCardV1GridItemSchema[]', '@', 'The items to display in the grid.'],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      ],
      'title?': ['string', '@', 'The text that displays in the grid header.'],
    },
    '@',
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ],
  GoogleAppsCardV1WidgetSchema: [
    {
      'buttonList?': [
        'GoogleAppsCardV1ButtonListSchema',
        '@',
        'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      ],
      'columns?': [
        'GoogleAppsCardV1ColumnsSchema',
        '@',
        'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      ],
      'dateTimePicker?': [
        'GoogleAppsCardV1DateTimePickerSchema',
        '@',
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
      ],
      'decoratedText?': [
        'GoogleAppsCardV1DecoratedTextSchema',
        '@',
        'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      ],
      'divider?': [
        'GoogleAppsCardV1DividerSchema',
        '@',
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
      ],
      'grid?': [
        'GoogleAppsCardV1GridSchema',
        '@',
        'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      ],
      'horizontalAlignment?': [
        "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
        '@',
        'Specifies whether widgets align to the left, right, or center of a column.',
      ],
      'image?': [
        'GoogleAppsCardV1ImageSchema',
        '@',
        'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      ],
      'selectionInput?': [
        'GoogleAppsCardV1SelectionInputSchema',
        '@',
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
      ],
      'textInput?': [
        'GoogleAppsCardV1TextInputSchema',
        '@',
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
      ],
      'textParagraph?': [
        'GoogleAppsCardV1TextParagraphSchema',
        '@',
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
      ],
    },
    '@',
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ],
  GoogleAppsCardV1SectionSchema: [
    {
      'collapsible?': [
        'boolean',
        '@',
        'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      ],
      'header?': [
        'string',
        '@',
        'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      ],
      'uncollapsibleWidgetsCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      ],
      'widgets?': [
        'GoogleAppsCardV1WidgetSchema[]',
        '@',
        'All the widgets in the section. Must contain at least one widget.',
      ],
    },
    '@',
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ],
  GoogleAppsCardV1CardSchema: [
    {
      'cardActions?': [
        'GoogleAppsCardV1CardActionSchema[]',
        '@',
        'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      ],
      'displayStyle?': [
        "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
        '@',
        'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'fixedFooter?': [
        'GoogleAppsCardV1CardFixedFooterSchema',
        '@',
        'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      ],
      'header?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
      ],
      'name?': [
        'string',
        '@',
        'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'peekCardHeader?': [
        'GoogleAppsCardV1CardHeaderSchema',
        '@',
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'sectionDividerStyle?': [
        "'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'",
        '@',
        'The divider style between sections.',
      ],
      'sections?': [
        'GoogleAppsCardV1SectionSchema[]',
        '@',
        'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      ],
    },
    '@',
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ],
  GoogleAppsCardV1OnClickSchema: [
    {
      'action?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'If specified, an action is triggered by this `onClick`.',
      ],
      'card?': [
        'GoogleAppsCardV1CardSchema',
        '@',
        'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openDynamicLinkAction?': [
        'GoogleAppsCardV1ActionSchema',
        '@',
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      ],
      'openLink?': [
        'GoogleAppsCardV1OpenLinkSchema',
        '@',
        'If specified, this `onClick` triggers an open link action.',
      ],
    },
    '@',
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonSchema: [
    {
      'altText?': [
        'string',
        '@',
        'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      ],
      'color?': [
        'ColorSchema',
        '@',
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
      ],
      'disabled?': [
        'boolean',
        '@',
        "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      ],
      'icon?': [
        'GoogleAppsCardV1IconSchema',
        '@',
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
      ],
      'onClick?': [
        'GoogleAppsCardV1OnClickSchema',
        '@',
        'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      ],
      'text?': ['string', '@', 'The text displayed inside the button.'],
    },
    '@',
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
  GoogleAppsCardV1ButtonListSchema: [
    { 'buttons?': ['GoogleAppsCardV1ButtonSchema[]', '@', 'An array of buttons.'] },
    '@',
    'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ],
}).export().GoogleAppsCardV1GridSchema

export type GoogleAppsCardV1Grid = typeof GoogleAppsCardV1GridSchema.infer

export const DialogSchema = type({
  'body?': GoogleAppsCardV1CardSchema.describe(
    "Input only. Body of the dialog, which is rendered in a modal. Google Chat apps don't support the following card entities: `DateTimePicker`, `OnChangeAction`.",
  ),
}).describe('Wrapper around the card body of the dialog.')

export type Dialog = typeof DialogSchema.infer

export const DialogActionSchema = type({
  'actionStatus?': ActionStatusSchema.describe(
    'Input only. Status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs). Displays a status and message to users, if necessary. For example, in case of an error or success.',
  ),
  'dialog?': DialogSchema.describe(
    'Input only. [Dialog](https://developers.google.com/chat/how-tos/dialogs) for the request.',
  ),
}).describe(
  'Contains a [dialog](https://developers.google.com/chat/how-tos/dialogs) and request status code.',
)

export type DialogAction = typeof DialogActionSchema.infer

export const SelectionItemsSchema = type({
  'items?': type(GoogleAppsCardV1SelectionItemSchema)
    .array()
    .describe('An array of the SelectionItem objects.'),
}).describe('List of widget autocomplete results.')

export type SelectionItems = typeof SelectionItemsSchema.infer

export const UpdatedWidgetSchema = type({
  'suggestions?': SelectionItemsSchema.describe('List of widget autocomplete results'),
  'widget?': type('string').describe(
    'The ID of the updated widget. The ID must match the one for the widget that triggered the update request.',
  ),
}).describe(
  'The response of the updated widget. Used to provide autocomplete options for a widget.',
)

export type UpdatedWidget = typeof UpdatedWidgetSchema.infer

export const ActionResponseSchema = type({
  'dialogAction?': DialogActionSchema.describe(
    'Input only. A response to an interaction event related to a [dialog](https://developers.google.com/chat/how-tos/dialogs). Must be accompanied by `ResponseType.Dialog`.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'NEW_MESSAGE' | 'UPDATE_MESSAGE' | 'UPDATE_USER_MESSAGE_CARDS' | 'REQUEST_CONFIG' | 'DIALOG' | 'UPDATE_WIDGET'",
  ).describe('Input only. The type of Chat app response.'),
  'updatedWidget?': UpdatedWidgetSchema.describe('Input only. The response of the updated widget.'),
  'url?': type('string').describe(
    'Input only. URL for users to authenticate or configure. (Only for `REQUEST_CONFIG` response types.)',
  ),
}).describe('Parameters that a Chat app can use to configure how its response is posted.')

export type ActionResponse = typeof ActionResponseSchema.infer

export const UserSchema = type({
  'displayName?': type('string').describe("Output only. The user's display name."),
  'domainId?': type('string').describe("Unique identifier of the user's Google Workspace domain."),
  'isAnonymous?': type('boolean').describe(
    'Output only. When `true`, the user is deleted or their profile is not visible.',
  ),
  'name?': type('string').describe(
    "Resource name for a Google Chat user. Format: `users/{user}`. `users/app` can be used as an alias for the calling app bot user. For human users, `{user}` is the same user identifier as: - the `id` for the [Person](https://developers.google.com/people/api/rest/v1/people) in the People API. For example, `users/123456789` in Chat API represents the same person as the `123456789` Person profile ID in People API. - the `id` for a [user](https://developers.google.com/admin-sdk/directory/reference/rest/v1/users) in the Admin SDK Directory API. - the user's email address can be used as an alias for `{user}` in API requests. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can use `users/user@example.com` as an alias to reference `users/123456789`. Only the canonical resource name (for example `users/123456789`) will be returned from the API.",
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'HUMAN' | 'BOT'").describe('User type.'),
}).describe(
  "A user in Google Chat. When returned as an output from a request, if your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output for a `User` resource only populates the user's `name` and `type`.",
)

export type User = typeof UserSchema.infer

export const SlashCommandMetadataSchema = type({
  'bot?': UserSchema.describe('The Chat app whose command was invoked.'),
  'commandId?': type('string').describe('The command ID of the invoked slash command.'),
  'commandName?': type('string').describe('The name of the invoked slash command.'),
  'triggersDialog?': type('boolean').describe(
    'Indicates whether the slash command is for a dialog.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'ADD' | 'INVOKE'").describe('The type of slash command.'),
}).describe('Annotation metadata for slash commands (/).')

export type SlashCommandMetadata = typeof SlashCommandMetadataSchema.infer

export const UserMentionMetadataSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'ADD' | 'MENTION'").describe('The type of user mention.'),
  'user?': UserSchema.describe('The user mentioned.'),
}).describe('Annotation metadata for user mentions (@).')

export type UserMentionMetadata = typeof UserMentionMetadataSchema.infer

export const AnnotationSchema = type({
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Length of the substring in the plain-text message body this annotation corresponds to.',
  ),
  'slashCommand?': SlashCommandMetadataSchema.describe('The metadata for a slash command.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start index (0-based, inclusive) in the plain-text message body this annotation corresponds to.',
  ),
  'type?': type("'ANNOTATION_TYPE_UNSPECIFIED' | 'USER_MENTION' | 'SLASH_COMMAND'").describe(
    'The type of this annotation.',
  ),
  'userMention?': UserMentionMetadataSchema.describe('The metadata of user mention.'),
}).describe(
  'Output only. Annotations associated with the plain-text body of the message. To add basic formatting to a text message, see [Format text messages](https://developers.google.com/chat/format-messages). Example plain-text message body: ``` Hello @FooBot how are you!" ``` The corresponding annotations metadata: ``` "annotations":[{ "type":"USER_MENTION", "startIndex":6, "length":7, "userMention": { "user": { "name":"users/{user}", "displayName":"FooBot", "avatarUrl":"https://goo.gl/aeDtrS", "type":"BOT" }, "type":"MENTION" } }] ```',
)

export type Annotation = typeof AnnotationSchema.infer

export const AttachedGifSchema = type({
  'uri?': type('string').describe('Output only. The URL that hosts the GIF image.'),
}).describe("A GIF image that's specified by a URL.")

export type AttachedGif = typeof AttachedGifSchema.infer

export const AttachmentDataRefSchema = type({
  'attachmentUploadToken?': type('string').describe(
    'Opaque token containing a reference to an uploaded attachment. Treated by clients as an opaque string and used to create or update Chat messages with attachments.',
  ),
  'resourceName?': type('string').describe(
    'The resource name of the attachment data. This field is used with the media API to download the attachment data.',
  ),
})

export type AttachmentDataRef = typeof AttachmentDataRefSchema.infer

export const DriveDataRefSchema = type({
  'driveFileId?': type('string').describe('The ID for the drive file. Use with the Drive API.'),
}).describe('A reference to the data of a drive attachment.')

export type DriveDataRef = typeof DriveDataRefSchema.infer

export const AttachmentSchema = type({
  'attachmentDataRef?': AttachmentDataRefSchema.describe(
    'A reference to the attachment data. This field is used with the media API to download the attachment data.',
  ),
  'contentName?': type('string').describe(
    'Output only. The original file name for the content, not the full path.',
  ),
  'contentType?': type('string').describe('Output only. The content type (MIME type) of the file.'),
  'downloadUri?': type('string').describe(
    "Output only. The download URL which should be used to allow a human user to download the attachment. Chat apps shouldn't use this URL to download attachment content.",
  ),
  'driveDataRef?': DriveDataRefSchema.describe(
    'Output only. A reference to the Google Drive attachment. This field is used with the Google Drive API.',
  ),
  'name?': type('string').describe(
    'Resource name of the attachment, in the form `spaces/*/messages/*/attachments/*`.',
  ),
  'source?': type("'SOURCE_UNSPECIFIED' | 'DRIVE_FILE' | 'UPLOADED_CONTENT'").describe(
    'Output only. The source of the attachment.',
  ),
  'thumbnailUri?': type('string').describe(
    "Output only. The thumbnail URL which should be used to preview the attachment to a human user. Chat apps shouldn't use this URL to download attachment content.",
  ),
}).describe('An attachment in Google Chat.')

export type Attachment = typeof AttachmentSchema.infer

export const FormActionSchema = type({
  'actionMethodName?': type('string').describe(
    'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. You can use the same method name for several elements that trigger a common behavior.',
  ),
  'parameters?': type(ActionParameterSchema).array().describe('List of action parameters.'),
}).describe(
  'A form action describes the behavior when the form is submitted. For example, you can invoke Apps Script to handle the form.',
)

export type FormAction = typeof FormActionSchema.infer

export const OpenLinkSchema = type({
  'url?': type('string').describe('The URL to open.'),
}).describe('A link that opens a new window.')

export type OpenLink = typeof OpenLinkSchema.infer

export const OnClickSchema = type({
  'action?': FormActionSchema.describe(
    'A form action is triggered by this `onclick` action if specified.',
  ),
  'openLink?': OpenLinkSchema.describe(
    'This `onclick` action triggers an open link action if specified.',
  ),
}).describe('An `onclick` action (for example, open a link).')

export type OnClick = typeof OnClickSchema.infer

export const ImageButtonSchema = type({
  'icon?': type
    .enumerated(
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
    )
    .describe('The icon specified by an `enum` that indices to an icon provided by Chat API.'),
  'iconUrl?': type('string').describe('The icon specified by a URL.'),
  'name?': type('string').describe(
    "The name of this `image_button` that's used for accessibility. Default value is provided if this name isn't specified.",
  ),
  'onClick?': OnClickSchema.describe('The `onclick` action.'),
}).describe('An image button with an `onclick` action.')

export type ImageButton = typeof ImageButtonSchema.infer

export const TextButtonSchema = type({
  'onClick?': OnClickSchema.describe('The `onclick` action of the button.'),
  'text?': type('string').describe('The text of the button.'),
}).describe('A button with text and `onclick` action.')

export type TextButton = typeof TextButtonSchema.infer

export const ButtonSchema = type({
  'imageButton?': ImageButtonSchema.describe('A button with image and `onclick` action.'),
  'textButton?': TextButtonSchema.describe('A button with text and `onclick` action.'),
}).describe('A button. Can be a text button or an image button.')

export type Button = typeof ButtonSchema.infer

export const CardActionSchema = type({
  'actionLabel?': type('string').describe(
    'The label used to be displayed in the action menu item.',
  ),
  'onClick?': OnClickSchema.describe('The onclick action for this action item.'),
}).describe(
  'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
)

export type CardAction = typeof CardActionSchema.infer

export const CardHeaderSchema = type({
  'imageStyle?': type("'IMAGE_STYLE_UNSPECIFIED' | 'IMAGE' | 'AVATAR'").describe(
    "The image's type (for example, square border or circular border).",
  ),
  'imageUrl?': type('string').describe('The URL of the image in the card header.'),
  'subtitle?': type('string').describe('The subtitle of the card header.'),
  'title?': type('string').describe(
    'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each takes up one line. If only the title is specified, it takes up both lines.',
  ),
})

export type CardHeader = typeof CardHeaderSchema.infer

export const ImageSchema = type({
  'aspectRatio?': type('number').describe(
    "The aspect ratio of this image (width and height). This field lets you reserve the right height for the image while waiting for it to load. It's not meant to override the built-in aspect ratio of the image. If unset, the server fills it by prefetching the image.",
  ),
  'imageUrl?': type('string').describe('The URL of the image.'),
  'onClick?': OnClickSchema.describe('The `onclick` action.'),
}).describe("An image that's specified by a URL and can have an `onclick` action.")

export type Image = typeof ImageSchema.infer

export const KeyValueSchema = type({
  'bottomLabel?': type('string').describe(
    'The text of the bottom label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  ),
  'button?': ButtonSchema.describe('A button that can be clicked to trigger an action.'),
  'content?': type('string').describe(
    'The text of the content. Formatted text supported and always required. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  ),
  'contentMultiline?': type('boolean').describe('If the content should be multiline.'),
  'icon?': type
    .enumerated(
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
    )
    .describe("An enum value that's replaced by the Chat API with the corresponding icon image."),
  'iconUrl?': type('string').describe('The icon specified by a URL.'),
  'onClick?': OnClickSchema.describe(
    'The `onclick` action. Only the top label, bottom label, and content region are clickable.',
  ),
  'topLabel?': type('string').describe(
    'The text of the top label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  ),
}).describe(
  'A UI element contains a key (label) and a value (content). This element can also contain some actions such as `onclick` button.',
)

export type KeyValue = typeof KeyValueSchema.infer

export const TextParagraphSchema = type({ 'text?': 'string' }).describe(
  'A paragraph of text. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
)

export type TextParagraph = typeof TextParagraphSchema.infer

export const WidgetMarkupSchema = type({
  'buttons?': type(ButtonSchema)
    .array()
    .describe(
      'A list of buttons. Buttons is also `oneof data` and only one of these fields should be set.',
    ),
  'image?': ImageSchema.describe('Display an image in this widget.'),
  'keyValue?': KeyValueSchema.describe('Display a key value item in this widget.'),
  'textParagraph?': TextParagraphSchema.describe('Display a text paragraph in this widget.'),
}).describe('A widget is a UI element that presents text and images.')

export type WidgetMarkup = typeof WidgetMarkupSchema.infer

export const SectionSchema = type({
  'header?': type('string').describe(
    'The header of the section. Formatted text is supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  ),
  'widgets?': type(WidgetMarkupSchema)
    .array()
    .describe('A section must contain at least one widget.'),
}).describe(
  "A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there's currently no need for layout properties (for example, float).",
)

export type Section = typeof SectionSchema.infer

export const CardSchema = type({
  'cardActions?': type(CardActionSchema).array().describe('The actions of this card.'),
  'header?': CardHeaderSchema.describe(
    'The header of the card. A header usually contains a title and an image.',
  ),
  'name?': type('string').describe('Name of the card.'),
  'sections?': type(SectionSchema).array().describe('Sections are separated by a line divider.'),
}).describe('A card is a UI element that can contain UI widgets such as text and images.')

export type Card = typeof CardSchema.infer

export const CardWithIdSchema = type({
  'card?': GoogleAppsCardV1CardSchema.describe('A card. Maximum size is 32 KB.'),
  'cardId?': type('string').describe(
    'Required if the message contains multiple cards. A unique identifier for a card in a message.',
  ),
}).describe(
  "A [card](https://developers.google.com/chat/api/reference/rest/v1/cards) in a Google Chat message. Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the message can't contain cards. [Card builder](https://addons.gsuite.google.com/uikit/builder)",
)

export type CardWithId = typeof CardWithIdSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const ChatAppLogEntrySchema = type({
  'deployment?': type('string').describe(
    'The deployment that caused the error. For Chat apps built in Apps Script, this is the deployment ID defined by Apps Script.',
  ),
  'deploymentFunction?': type('string').describe(
    'The unencrypted `callback_method` name that was running when the error was encountered.',
  ),
  'error?': StatusSchema.describe('The error code and message.'),
}).describe(
  'JSON payload of error messages. If the Cloud Logging API is enabled, these error messages are logged to [Google Cloud Logging](https://cloud.google.com/logging/docs).',
)

export type ChatAppLogEntry = typeof ChatAppLogEntrySchema.infer

export const DateInputSchema = type({
  'msSinceEpoch?': type('string').describe('Time since epoch time, in milliseconds.'),
}).describe('Date input values.')

export type DateInput = typeof DateInputSchema.infer

export const DateTimeInputSchema = type({
  'hasDate?': type('boolean').describe('Whether the `datetime` input includes a calendar date.'),
  'hasTime?': type('boolean').describe('Whether the `datetime` input includes a timestamp.'),
  'msSinceEpoch?': type('string').describe('Time since epoch time, in milliseconds.'),
}).describe('Date and time input values.')

export type DateTimeInput = typeof DateTimeInputSchema.infer

export const StringInputsSchema = type({
  'value?': type('string[]').describe('An list of strings entered by the user.'),
}).describe(
  'Input parameter for regular widgets. For single-valued widgets, it is a single value list. For multi-valued widgets, such as checkbox, all the values are presented.',
)

export type StringInputs = typeof StringInputsSchema.infer

export const TimeInputSchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour on a 24-hour clock.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of minutes past the hour. Valid values are 0 to 59.',
  ),
}).describe('Time input values.')

export type TimeInput = typeof TimeInputSchema.infer

export const InputsSchema = type({
  'dateInput?': DateInputSchema.describe(
    'Date input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that only accepts date values.',
  ),
  'dateTimeInput?': DateTimeInputSchema.describe(
    'Date and time input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that accepts both a date and time.',
  ),
  'stringInputs?': StringInputsSchema.describe(
    'A list of strings that represent the values that the user inputs in a widget. If the widget only accepts one value, such as a [`TextInput`](https://developers.google.com/chat/api/reference/rest/v1/cards#TextInput) widget, the list contains one string object. If the widget accepts multiple values, such as a [`SelectionInput`](https://developers.google.com/chat/api/reference/rest/v1/cards#selectioninput) widget of checkboxes, the list contains a string object for each value that the user inputs or selects.',
  ),
  'timeInput?': TimeInputSchema.describe(
    'Time input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that only accepts time values.',
  ),
}).describe(
  'Types of data that users can [input on cards or dialogs](https://developers.google.com/chat/ui/read-form-data). The input type depends on the type of values that the widget accepts.',
)

export type Inputs = typeof InputsSchema.infer

export const TimeZoneSchema = type({
  'id?': type('string').describe(
    'The [IANA TZ](https://www.iana.org/time-zones) time zone database code, such as "America/Toronto".',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user timezone offset, in milliseconds, from Coordinated Universal Time (UTC).',
  ),
}).describe(
  'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
)

export type TimeZone = typeof TimeZoneSchema.infer

export const CommonEventObjectSchema = type({
  'formInputs?': type({ '[string]': InputsSchema }).describe(
    'A map containing the values that a user inputs in a widget from a card or dialog. The map keys are the string IDs assigned to each widget, and the values represent inputs to the widget. For details, see [Process information inputted by users](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'hostApp?': type(
    "'UNSPECIFIED_HOST_APP' | 'GMAIL' | 'CALENDAR' | 'DRIVE' | 'DEMO' | 'DOCS' | 'MEET' | 'SHEETS' | 'SLIDES' | 'DRAWINGS' | 'CHAT' | 'CHAT_IN_GMAIL'",
  ).describe(
    'The hostApp enum which indicates the app the add-on is invoked from. Always `CHAT` for Chat apps.',
  ),
  'invokedFunction?': type('string').describe(
    'Name of the invoked function associated with the widget. Only set for Chat apps.',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'Custom [parameters](/chat/api/reference/rest/v1/cards#ActionParameter) passed to the invoked function. Both keys and values must be strings.',
  ),
  'platform?': type("'UNKNOWN_PLATFORM' | 'WEB' | 'IOS' | 'ANDROID'").describe(
    'The platform enum which indicates the platform where the event originates (`WEB`, `IOS`, or `ANDROID`). Not supported by Chat apps.',
  ),
  'timeZone?': TimeZoneSchema.describe(
    'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
  ),
  'userLocale?': type('string').describe(
    'The full `locale.displayName` in the format of [ISO 639 language code]-[ISO 3166 country/region code] such as "en-US".',
  ),
}).describe(
  "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes data submitted by users interacting with cards, like data entered in [dialogs](https://developers.google.com/chat/how-tos/dialogs).",
)

export type CommonEventObject = typeof CommonEventObjectSchema.infer

export const CompleteImportSpaceRequestSchema = type({}).describe(
  'Request message for completing the import process for a space.',
)

export type CompleteImportSpaceRequest = typeof CompleteImportSpaceRequestSchema.infer

export const SpaceDetailsSchema = type({
  'description?': type('string').describe(
    "Optional. A description of the space. For example, describe the space's discussion topic, functional purpose, or participants. Supports up to 150 characters.",
  ),
  'guidelines?': type('string').describe(
    "Optional. The space's rules, expectations, and etiquette. Supports up to 5,000 characters.",
  ),
}).describe('Details about the space including description and rules.')

export type SpaceDetails = typeof SpaceDetailsSchema.infer

export const SpaceSchema = type({
  'adminInstalled?': type('boolean').describe(
    'Output only. Whether the Chat app was installed by a Google Workspace administrator. Administrators can install a Chat app for their domain, organizational unit, or a group of users. Administrators can only install Chat apps for direct messaging between users and the app. To support admin install, your app must feature direct messaging.',
  ),
  'createTime?': type('string').describe(
    'Optional. Immutable. For spaces created in Chat, the time the space was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the space was created in the source in order to preserve the original creation time. Only populated in the output when `spaceType` is `GROUP_CHAT` or `SPACE`.',
  ),
  'displayName?': type('string').describe(
    "The space's display name. Required when [creating a space](https://developers.google.com/chat/api/reference/rest/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space or updating the `displayName`, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. For direct messages, this field might be empty. Supports up to 128 characters.",
  ),
  'externalUserAllowed?': type('boolean').describe(
    'Immutable. Whether this space permits any Google Chat user as a member. Input when creating a space in a Google Workspace organization. Omit this field when creating spaces in the following conditions: * The authenticated user uses a Google Account. By default, the space permits any Google Chat user. * The space is used to [import data to Google Chat] (https://developers.google.com/chat/api/guides/import-data-overview). Import mode spaces must only permit members from the same Google Workspace organization. For existing spaces, this field is output only.',
  ),
  'importMode?': type('boolean').describe(
    "Optional. Whether this space is created in `Import Mode` as part of a data migration into Google Workspace. While spaces are being imported, they aren't visible to users until the import is complete.",
  ),
  'name?': type('string').describe('Resource name of the space. Format: `spaces/{space}`'),
  'singleUserBotDm?': type('boolean').describe(
    'Optional. Whether the space is a DM between a Chat app and a single human.',
  ),
  'spaceDetails?': SpaceDetailsSchema.describe(
    'Details about the space including description and rules.',
  ),
  'spaceHistoryState?': type("'HISTORY_STATE_UNSPECIFIED' | 'HISTORY_OFF' | 'HISTORY_ON'").describe(
    'The message history state for messages and threads in this space.',
  ),
  'spaceThreadingState?': type(
    "'SPACE_THREADING_STATE_UNSPECIFIED' | 'THREADED_MESSAGES' | 'GROUPED_MESSAGES' | 'UNTHREADED_MESSAGES'",
  ).describe('Output only. The threading state in the Chat space.'),
  'spaceType?': type(
    "'SPACE_TYPE_UNSPECIFIED' | 'SPACE' | 'GROUP_CHAT' | 'DIRECT_MESSAGE'",
  ).describe(
    'The type of space. Required when creating a space or updating the space type of a space. Output only for other usage.',
  ),
  'threaded?': type('boolean').describe(
    'Output only. Deprecated: Use `spaceThreadingState` instead. Whether messages are threaded in this space.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'ROOM' | 'DM'").describe(
    'Output only. Deprecated: Use `space_type` instead. The type of a space.',
  ),
}).describe(
  'A space in Google Chat. Spaces are conversations between two or more users or 1:1 messages between a user and a Chat app.',
)

export type Space = typeof SpaceSchema.infer

export const CompleteImportSpaceResponseSchema = type({
  'space?': SpaceSchema.describe('The import mode space.'),
})

export type CompleteImportSpaceResponse = typeof CompleteImportSpaceResponseSchema.infer

export const CustomEmojiSchema = type({
  'uid?': type('string').describe('Unique key for the custom emoji resource.'),
}).describe('Represents a custom emoji.')

export type CustomEmoji = typeof CustomEmojiSchema.infer

export const DeletionMetadataSchema = type({
  'deletionType?': type(
    "'DELETION_TYPE_UNSPECIFIED' | 'CREATOR' | 'SPACE_OWNER' | 'ADMIN' | 'APP_MESSAGE_EXPIRY' | 'CREATOR_VIA_APP' | 'SPACE_OWNER_VIA_APP'",
  ).describe('Indicates who deleted the message.'),
}).describe('Information about a deleted message. A message is deleted when `delete_time` is set.')

export type DeletionMetadata = typeof DeletionMetadataSchema.infer

export const EmojiSchema = type({
  'customEmoji?': CustomEmojiSchema.describe('Output only. A custom emoji.'),
  'unicode?': type('string').describe('A basic emoji represented by a unicode string.'),
}).describe('An emoji that is used as a reaction to a message.')

export type Emoji = typeof EmojiSchema.infer

export const EmojiReactionSummarySchema = type({
  'emoji?': EmojiSchema.describe('Emoji associated with the reactions.'),
  'reactionCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of reactions using the associated emoji.',
  ),
}).describe('The number of people who reacted to a message with a specific emoji.')

export type EmojiReactionSummary = typeof EmojiReactionSummarySchema.infer

export const MatchedUrlSchema = type({
  'url?': type('string').describe('Output only. The URL that was matched.'),
}).describe(
  'A matched URL in a Chat message. Chat apps can preview matched URLs. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
)

export type MatchedUrl = typeof MatchedUrlSchema.infer

export const QuotedMessageMetadataSchema = type({
  'lastUpdateTime?': type('string').describe(
    'Output only. The timestamp when the quoted message was created or when the quoted message was last updated.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of the quoted message. Format: `spaces/{space}/messages/{message}`',
  ),
}).describe('Information about a quoted message.')

export type QuotedMessageMetadata = typeof QuotedMessageMetadataSchema.infer

export const SlashCommandSchema = type({
  'commandId?': type('string').describe('The ID of the slash command invoked.'),
}).describe(
  'A [slash command](https://developers.google.com/chat/how-tos/slash-commands) in Google Chat.',
)

export type SlashCommand = typeof SlashCommandSchema.infer

export const ThreadSchema = type({
  'name?': type('string').describe(
    'Output only. Resource name of the thread. Example: `spaces/{space}/threads/{thread}`',
  ),
  'threadKey?': type('string').describe(
    'Optional. Input for creating or updating a thread. Otherwise, output only. ID for the thread. Supports up to 4000 characters. This ID is unique to the Chat app that sets it. For example, if multiple Chat apps create a message using the same thread key, the messages are posted in different threads. To reply in a thread created by a person or another Chat app, specify the thread `name` field instead.',
  ),
}).describe(
  'A thread in a Google Chat space. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread). If you specify a thread when creating a message, you can set the [`messageReplyOption`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#messagereplyoption) field to determine what happens if no matching thread is found.',
)

export type Thread = typeof ThreadSchema.infer

export const MessageSchema = type({
  'actionResponse?': ActionResponseSchema.describe(
    'Input only. Parameters that a Chat app can use to configure how its response is posted.',
  ),
  'annotations?': type(AnnotationSchema)
    .array()
    .describe('Output only. Annotations associated with the `text` in this message.'),
  'argumentText?': type('string').describe(
    'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
  ),
  'attachedGifs?': type(AttachedGifSchema)
    .array()
    .describe('Output only. GIF images that are attached to the message.'),
  'attachment?': type(AttachmentSchema).array().describe('User-uploaded attachment.'),
  'cards?': type(CardSchema)
    .array()
    .describe(
      'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
    ),
  'cardsV2?': type(CardWithIdSchema)
    .array()
    .describe(
      "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
    ),
  'clientAssignedMessageId?': type('string').describe(
    'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
  ),
  'createTime?': type('string').describe(
    'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
  ),
  'deleteTime?': type('string').describe(
    'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
  ),
  'deletionMetadata?': DeletionMetadataSchema.describe(
    'Output only. Information about a deleted message. A message is deleted when `delete_time` is set.',
  ),
  'emojiReactionSummaries?': type(EmojiReactionSummarySchema)
    .array()
    .describe('Output only. The list of emoji reaction summaries on the message.'),
  'fallbackText?': type('string').describe(
    "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
  ),
  'formattedText?': type('string').describe(
    "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
  ),
  'lastUpdateTime?': type('string').describe(
    'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
  ),
  'matchedUrl?': MatchedUrlSchema.describe(
    'Output only. A URL in `spaces.messages.text` that matches a link preview pattern. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
  ),
  'name?': type('string').describe(
    'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
  ),
  'privateMessageViewer?': UserSchema.describe(
    "Immutable. Input for creating a message, otherwise output only. The user that can view the message. When set, the message is private and only visible to the specified user and the Chat app. Link previews and attachments aren't supported for private messages. Only Chat apps can send private messages. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users) to send a message, the message can't be private and must omit this field. For details, see [Send private messages to Google Chat users](https://developers.google.com/chat/api/guides/v1/messages/private).",
  ),
  'quotedMessageMetadata?': QuotedMessageMetadataSchema.describe(
    "Output only. Information about a message that's quoted by a Google Chat user in a space. Google Chat users can quote a message to reply to it.",
  ),
  'sender?': UserSchema.describe(
    'Output only. The user who created the message. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
  ),
  'slashCommand?': SlashCommandSchema.describe(
    'Output only. Slash command information, if applicable.',
  ),
  'space?': SpaceSchema.describe(
    'If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [space](https://developers.google.com/chat/api/reference/rest/v1/spaces) `name`.',
  ),
  'text?': type('string').describe(
    'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
  ),
  'thread?': ThreadSchema.describe(
    'The thread the message belongs to. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread).',
  ),
  'threadReply?': type('boolean').describe(
    "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
  ),
}).describe('A message in a Google Chat space.')

export type Message = typeof MessageSchema.infer

export const DeprecatedEventSchema = type({
  'action?': FormActionSchema.describe(
    'For `CARD_CLICKED` interaction events, the form action data associated when a user clicks a card or dialog. To learn more, see [Read form data input by users on cards](https://developers.google.com/chat/ui/read-form-data).',
  ),
  'common?': CommonEventObjectSchema.describe(
    "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes information submitted by users interacting with [dialogs](https://developers.google.com/chat/how-tos/dialogs), like data entered on a card.",
  ),
  'configCompleteRedirectUrl?': type('string').describe(
    'The URL the Chat app should redirect the user to after they have completed an authorization or configuration flow outside of Google Chat. For more information, see [Connect a Chat app with other services & tools](https://developers.google.com/chat/how-tos/connect-web-services-tools).',
  ),
  'dialogEventType?': type(
    "'TYPE_UNSPECIFIED' | 'REQUEST_DIALOG' | 'SUBMIT_DIALOG' | 'CANCEL_DIALOG'",
  ).describe(
    'The type of [dialog](https://developers.google.com/chat/how-tos/dialogs) interaction event received.',
  ),
  'eventTime?': type('string').describe(
    'The timestamp indicating when the interaction event occurred.',
  ),
  'isDialogEvent?': type('boolean').describe(
    'For `CARD_CLICKED` interaction events, whether the user interacted with a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
  ),
  'message?': MessageSchema.describe(
    'The message that triggered the interaction event, if applicable.',
  ),
  'space?': SpaceSchema.describe('The space in which the interaction event occurred.'),
  'threadKey?': type('string').describe(
    'The Chat app-defined key for the thread related to the interaction event. See [`spaces.messages.thread.threadKey`](/chat/api/reference/rest/v1/spaces.messages#Thread.FIELDS.thread_key) for more information.',
  ),
  'token?': type('string').describe(
    "A secret value that legacy Chat apps can use to verify if a request is from Google. Google randomly generates the token, and its value remains static. You can obtain, revoke, or regenerate the token from the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat) in the Google Cloud Console. Modern Chat apps don't use this field. It is absent from API responses and the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat).",
  ),
  'type?': type(
    "'UNSPECIFIED' | 'MESSAGE' | 'ADDED_TO_SPACE' | 'REMOVED_FROM_SPACE' | 'CARD_CLICKED' | 'WIDGET_UPDATED'",
  ).describe(
    'The type of interaction event. For details, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
  ),
  'user?': UserSchema.describe('The user that triggered the interaction event.'),
}).describe(
  'A Google Chat app interaction event. To learn about interaction events, see [Receive and respond to interactions with your Google Chat app](https://developers.google.com/chat/api/guides/message-formats). To learn about event types and for example event payloads, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
)

export type DeprecatedEvent = typeof DeprecatedEventSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GroupSchema = type({
  'name?': type('string').describe(
    'Resource name for a Google Group. Represents a [group](https://cloud.google.com/identity/docs/reference/rest/v1/groups) in Cloud Identity Groups API. Format: groups/{group}',
  ),
}).describe('A Google Group in Google Chat.')

export type Group = typeof GroupSchema.infer

export const MembershipSchema = type({
  'createTime?': type('string').describe(
    'Optional. Immutable. The creation time of the membership, such as when a member joined or was invited to join a space. This field is output only, except when used to import historical memberships in import mode spaces.',
  ),
  'deleteTime?': type('string').describe(
    'Optional. Immutable. The deletion time of the membership, such as when a member left or was removed from a space. This field is output only, except when used to import historical memberships in import mode spaces.',
  ),
  'groupMember?': GroupSchema.describe(
    "The Google Group the membership corresponds to. Only supports read operations. Other operations, like creating or updating a membership, aren't currently supported.",
  ),
  'member?': UserSchema.describe(
    'The Google Chat user or app the membership corresponds to. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
  ),
  'name?': type('string').describe(
    'Resource name of the membership, assigned by the server. Format: `spaces/{space}/members/{member}`',
  ),
  'role?': type("'MEMBERSHIP_ROLE_UNSPECIFIED' | 'ROLE_MEMBER' | 'ROLE_MANAGER'").describe(
    "Optional. User's role within a Chat space, which determines their permitted actions in the space. [Developer Preview](https://developers.google.com/workspace/preview): This field can only be used as input in `UpdateMembership`.",
  ),
  'state?': type("'MEMBERSHIP_STATE_UNSPECIFIED' | 'JOINED' | 'INVITED' | 'NOT_A_MEMBER'").describe(
    'Output only. State of the membership.',
  ),
}).describe(
  'Represents a membership relation in Google Chat, such as whether a user or Chat app is invited to, part of, or absent from a space.',
)

export type Membership = typeof MembershipSchema.infer

export const ListMembershipsResponseSchema = type({
  'memberships?': type(MembershipSchema)
    .array()
    .describe('Unordered list. List of memberships in the requested (or first) page.'),
  'nextPageToken?': type('string').describe(
    'A token that you can send as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
  ),
})

export type ListMembershipsResponse = typeof ListMembershipsResponseSchema.infer

export const ListMessagesResponseSchema = type({
  'messages?': type(MessageSchema).array().describe('List of messages.'),
  'nextPageToken?': type('string').describe(
    'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
  ),
})

export type ListMessagesResponse = typeof ListMessagesResponseSchema.infer

export const ReactionSchema = type({
  'emoji?': EmojiSchema.describe('The emoji used in the reaction.'),
  'name?': type('string').describe(
    'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
  ),
  'user?': UserSchema.describe('Output only. The user who created the reaction.'),
}).describe('A reaction to a message.')

export type Reaction = typeof ReactionSchema.infer

export const ListReactionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    "Continuation token to retrieve the next page of results. It's empty for the last page of results.",
  ),
  'reactions?': type(ReactionSchema)
    .array()
    .describe('List of reactions in the requested (or first) page.'),
})

export type ListReactionsResponse = typeof ListReactionsResponseSchema.infer

export const ListSpacesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
  ),
  'spaces?': type(SpaceSchema).array().describe('List of spaces in the requested (or first) page.'),
})

export type ListSpacesResponse = typeof ListSpacesResponseSchema.infer

export const MediaSchema = type({
  'resourceName?': type('string').describe('Name of the media resource.'),
}).describe('Media resource.')

export type Media = typeof MediaSchema.infer

export const SetUpSpaceRequestSchema = type({
  'memberships?': type(MembershipSchema)
    .array()
    .describe(
      "Optional. The Google Chat users to invite to join the space. Omit the calling user, as they are added automatically. The set currently allows up to 20 memberships (in addition to the caller). The `Membership.member` field must contain a `user` with `name` populated (format: `users/{user}`) and `type` set to `User.Type.HUMAN`. You can only add human users when setting up a space (adding Chat apps is only supported for direct message setup with the calling app). You can also add members using the user's email as an alias for {user}. For example, the `user.name` can be `users/example@gmail.com`.\" To invite Gmail users or users from external Google Workspace domains, user's email must be used for `{user}`. Optional when setting `Space.spaceType` to `SPACE`. Required when setting `Space.spaceType` to `GROUP_CHAT`, along with at least two memberships. Required when setting `Space.spaceType` to `DIRECT_MESSAGE` with a human user, along with exactly one membership. Must be empty when creating a 1:1 conversation between a human and the calling Chat app (when setting `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`).",
    ),
  'requestId?': type('string').describe(
    'Optional. A unique identifier for this request. A random UUID is recommended. Specifying an existing request ID returns the space created with that ID instead of creating a new space. Specifying an existing request ID from the same Chat app with a different authenticated user returns an error.',
  ),
  'space?': SpaceSchema.describe(
    "Required. The `Space.spaceType` field is required. To create a space, set `Space.spaceType` to `SPACE` and set `Space.displayName`. If you receive the error message `ALREADY_EXISTS` when setting up a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. To create a group chat, set `Space.spaceType` to `GROUP_CHAT`. Don't set `Space.displayName`. To create a 1:1 conversation between humans, set `Space.spaceType` to `DIRECT_MESSAGE` and set `Space.singleUserBotDm` to `false`. Don't set `Space.displayName` or `Space.spaceDetails`. To create an 1:1 conversation between a human and the calling Chat app, set `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`. Don't set `Space.displayName` or `Space.spaceDetails`. If a `DIRECT_MESSAGE` space already exists, that space is returned instead of creating a new space.",
  ),
})

export type SetUpSpaceRequest = typeof SetUpSpaceRequestSchema.infer

export const UploadAttachmentRequestSchema = type({
  'filename?': type('string').describe(
    'Required. The filename of the attachment, including the file extension.',
  ),
})

export type UploadAttachmentRequest = typeof UploadAttachmentRequestSchema.infer

export const UploadAttachmentResponseSchema = type({
  'attachmentDataRef?': AttachmentDataRefSchema.describe('Reference to the uploaded attachment.'),
})

export type UploadAttachmentResponse = typeof UploadAttachmentResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1MediaResourceNameHandler = defineHandler({
  param: { '~standard': type({ resourceName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MediaSchema['~standard'] },
})

export const getV1SpacesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSpacesResponseSchema['~standard'] },
})

export const postV1SpacesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SpaceSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const getV1SpacesFindDirectMessageHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const postV1SpacesSetupHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetUpSpaceRequestSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const putV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': MessageSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': MessageSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postV1NameCompleteImportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CompleteImportSpaceRequestSchema['~standard'] },
  response: { '~standard': CompleteImportSpaceResponseSchema['~standard'] },
})

export const postV1ParentAttachmentsUploadHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UploadAttachmentResponseSchema['~standard'] },
})

export const getV1ParentMembersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showInvited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListMembershipsResponseSchema['~standard'] },
})

export const postV1ParentMembersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MembershipSchema['~standard'] },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const getV1ParentMessagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListMessagesResponseSchema['~standard'] },
})

export const postV1ParentMessagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'messageId?': 'string',
      'messageReplyOption?':
        "'MESSAGE_REPLY_OPTION_UNSPECIFIED' | 'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD' | 'REPLY_MESSAGE_OR_FAIL'",
      'requestId?': 'string',
      'threadKey?': 'string',
    })['~standard'],
  },
  json: { '~standard': MessageSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1ParentReactionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReactionsResponseSchema['~standard'] },
})

export const postV1ParentReactionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReactionSchema['~standard'] },
  response: { '~standard': ReactionSchema['~standard'] },
})
