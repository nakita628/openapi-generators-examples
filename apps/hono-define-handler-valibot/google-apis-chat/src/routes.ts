import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The name of the parameter for the action script.')),
      value: v.pipe(v.string(), v.description('The value of the parameter.')),
    }),
  ),
  v.description(
    'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters.',
  ),
)

export type ActionParameter = v.InferOutput<typeof ActionParameterSchema>

export const ActionStatusSchema = v.pipe(
  v.partial(
    v.object({
      statusCode: v.pipe(
        v.picklist([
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
        ]),
        v.description('The status code.'),
      ),
      userFacingMessage: v.pipe(
        v.string(),
        v.description(
          'The message to send users about the status of their request. If unset, a generic message based on the `status_code` is sent.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
  ),
)

export type ActionStatus = v.InferOutput<typeof ActionStatusSchema>

export const GoogleAppsCardV1ActionParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The name of the parameter for the action script.')),
      value: v.pipe(v.string(), v.description('The value of the parameter.')),
    }),
  ),
  v.description(
    'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, or snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters. To learn more, see [`CommonEventObject`](https://developers.google.com/chat/api/reference/rest/v1/Event#commoneventobject). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1ActionParameter = v.InferOutput<
  typeof GoogleAppsCardV1ActionParameterSchema
>

export const GoogleAppsCardV1ActionSchema = v.pipe(
  v.partial(
    v.object({
      function: v.pipe(
        v.string(),
        v.description(
          'A custom function to invoke when the containing element is clicked or othrwise activated. For example usage, see [Create interactive cards](https://developers.google.com/chat/how-tos/cards-onclick).',
        ),
      ),
      interaction: v.pipe(
        v.picklist(['INTERACTION_UNSPECIFIED', 'OPEN_DIALOG']),
        v.description(
          "Optional. Required when opening a [dialog](https://developers.google.com/chat/how-tos/dialogs). What to do in response to an interaction with a user, such as a user clicking a button in a card message. If unspecified, the app responds by executing an `action`—like opening a link or running a function—as normal. By specifying an `interaction`, the app can respond in special interactive ways. For example, by setting `interaction` to `OPEN_DIALOG`, the app can open a [dialog](https://developers.google.com/chat/how-tos/dialogs). When specified, a loading indicator isn't shown. If specified for an add-on, the entire card is stripped and nothing is shown in the client. [Google Chat apps](https://developers.google.com/chat):",
        ),
      ),
      loadIndicator: v.pipe(
        v.picklist(['SPINNER', 'NONE']),
        v.description(
          'Specifies the loading indicator that the action displays while making the call to the action.',
        ),
      ),
      parameters: v.pipe(
        v.array(GoogleAppsCardV1ActionParameterSchema),
        v.description('List of action parameters.'),
      ),
      persistValues: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. To let the user make changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `NONE`. For [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create) in Chat apps, you must also set the action's [`ResponseType`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#responsetype) to `UPDATE_MESSAGE` and use the same [`card_id`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#CardWithId) from the card that contained the action. If `false`, the form values are cleared when the action is triggered. To prevent the user from making changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `SPINNER`.",
        ),
      ),
    }),
  ),
  v.description(
    'An action that describes the behavior when the form is submitted. For example, you can invoke an Apps Script script to handle the form. If the action is triggered, the form values are sent to the server. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1Action = v.InferOutput<typeof GoogleAppsCardV1ActionSchema>

export const GoogleAppsCardV1OpenLinkSchema = v.pipe(
  v.partial(
    v.object({
      onClose: v.pipe(
        v.picklist(['NOTHING', 'RELOAD']),
        v.description(
          'Whether the client forgets about a link after opening it, or observes it until the window closes. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      openAs: v.pipe(
        v.picklist(['FULL_SIZE', 'OVERLAY']),
        v.description(
          'How to open a link. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      url: v.pipe(v.string(), v.description('The URL to open.')),
    }),
  ),
  v.description(
    'Represents an `onClick` event that opens a hyperlink. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1OpenLink = v.InferOutput<typeof GoogleAppsCardV1OpenLinkSchema>

export const ColorSchema = v.pipe(
  v.partial(
    v.object({
      alpha: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
        ),
      ),
      blue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The amount of blue in the color as a value in the interval [0, 1].'),
      ),
      green: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The amount of green in the color as a value in the interval [0, 1].'),
      ),
      red: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The amount of red in the color as a value in the interval [0, 1].'),
      ),
    }),
  ),
  v.description(
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  ),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const GoogleAppsCardV1IconSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description(
          "Optional. A description of the icon used for accessibility. If unspecified, the default value `Button` is provided. As a best practice, you should set a helpful description for what the icon displays, and if applicable, what it does. For example, `A user's account portrait`, or `Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat`. If the icon is set in a `Button`, the `altText` appears as helper text when the user hovers over the button. However, if the button also sets `text`, the icon's `altText` is ignored.",
        ),
      ),
      iconUrl: v.pipe(
        v.string(),
        v.description(
          'Display a custom icon hosted at an HTTPS URL. For example: ``` "iconUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png" ``` Supported file types include `.png` and `.jpg`.',
        ),
      ),
      imageType: v.pipe(
        v.picklist(['SQUARE', 'CIRCLE']),
        v.description(
          'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a built-in icon.',
        ),
      ),
      knownIcon: v.pipe(
        v.string(),
        v.description(
          'Display one of the built-in icons provided by Google Workspace. For example, to display an airplane icon, specify `AIRPLANE`. For a bus, specify `BUS`. For a full list of supported icons, see [built-in icons](https://developers.google.com/chat/format-messages#builtinicons).',
        ),
      ),
    }),
  ),
  v.description(
    'An icon displayed in a widget on a card. For an example in Google Chat apps, see [Icon](https://developers.google.com/chat/ui/widgets/icon). Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1Icon = v.InferOutput<typeof GoogleAppsCardV1IconSchema>

export const GoogleAppsCardV1CardHeaderSchema = v.pipe(
  v.partial(
    v.object({
      imageAltText: v.pipe(
        v.string(),
        v.description("The alternative text of this image that's used for accessibility."),
      ),
      imageType: v.pipe(
        v.picklist(['SQUARE', 'CIRCLE']),
        v.description(
          'The shape used to crop the image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
        ),
      ),
      imageUrl: v.pipe(v.string(), v.description('The HTTPS URL of the image in the card header.')),
      subtitle: v.pipe(
        v.string(),
        v.description(
          'The subtitle of the card header. If specified, appears on its own line below the `title`.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Required. The title of the card header. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a card header. For an example in Google Chat apps, see [Card header](https://developers.google.com/chat/ui/widgets/card-header). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1CardHeader = v.InferOutput<typeof GoogleAppsCardV1CardHeaderSchema>

export const GoogleAppsCardV1DateTimePickerSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        v.string(),
        v.description(
          'The text that prompts users to input a date, a time, or a date and time. For example, if users are scheduling an appointment, use a label such as `Appointment date` or `Appointment date and time`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name by which the `DateTimePicker` is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      onChangeAction: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description(
          'Triggered when the user clicks **Save** or **Clear** from the `DateTimePicker` interface.',
        ),
      ),
      timezoneOffsetDate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If unset, the value defaults to the user's time zone setting.",
        ),
      ),
      type: v.pipe(
        v.picklist(['DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY']),
        v.description(
          'Whether the widget supports inputting a date, a time, or the date and time.',
        ),
      ),
      valueMsEpoch: v.pipe(
        v.string(),
        v.description(
          'The default value displayed in the widget, in milliseconds since [Unix epoch time](https://en.wikipedia.org/wiki/Unix_time). Specify the value based on the type of picker (`DateTimePickerType`): * `DATE_AND_TIME`: a calendar date and time in UTC. For example, to represent January 1, 2023 at 12:00 PM UTC, use `1672574400000`. * `DATE_ONLY`: a calendar date at 00:00:00 UTC. For example, to represent January 1, 2023, use `1672531200000`. * `TIME_ONLY`: a time in UTC. For example, to represent 12:00 PM, use `43200000` (or `12 * 60 * 60 * 1000`).',
        ),
      ),
    }),
  ),
  v.description(
    'Lets users input a date, a time, or both a date and a time. For an example in Google Chat apps, see [Date time picker](https://developers.google.com/chat/ui/widgets/date-time-picker). Users can input text or use the picker to select dates and times. If users input an invalid date or time, the picker shows an error that prompts users to input the information correctly. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1DateTimePicker = v.InferOutput<
  typeof GoogleAppsCardV1DateTimePickerSchema
>

export const GoogleAppsCardV1SwitchControlSchema = v.pipe(
  v.partial(
    v.object({
      controlType: v.pipe(
        v.picklist(['SWITCH', 'CHECKBOX', 'CHECK_BOX']),
        v.description(
          'How the switch appears in the user interface. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name by which the switch widget is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      onChangeAction: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description(
          'The action to perform when the switch state is changed, such as what function to run.',
        ),
      ),
      selected: v.pipe(v.boolean(), v.description('When `true`, the switch is selected.')),
      value: v.pipe(
        v.string(),
        v.description(
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
    }),
  ),
  v.description(
    'Either a toggle-style switch or a checkbox inside a `decoratedText` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Only supported in the `decoratedText` widget.',
  ),
)

export type GoogleAppsCardV1SwitchControl = v.InferOutput<
  typeof GoogleAppsCardV1SwitchControlSchema
>

export const GoogleAppsCardV1SelectionItemSchema = v.pipe(
  v.partial(
    v.object({
      bottomText: v.pipe(
        v.string(),
        v.description(
          "For multiselect menus, a text description or label that's displayed below the item's `text` field.",
        ),
      ),
      selected: v.pipe(
        v.boolean(),
        v.description(
          'Whether the item is selected by default. If the selection input only accepts one value (such as for radio buttons or a dropdown menu), only set this field for one item.',
        ),
      ),
      startIconUri: v.pipe(
        v.string(),
        v.description(
          "For multiselect menus, the URL for the icon displayed next to the item's `text` field. Supports PNG and JPEG files. Must be an `HTTPS` URL. For example, `https://developers.google.com/chat/images/quickstart-app-avatar.png`.",
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description('The text that identifies or describes the item to users.'),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value associated with this item. The client should use this as a form input value. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
    }),
  ),
  v.description(
    'An item that users can select in a selection input, such as a checkbox or switch. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1SelectionItem = v.InferOutput<
  typeof GoogleAppsCardV1SelectionItemSchema
>

export const SpaceDataSourceSchema = v.pipe(
  v.partial(
    v.object({
      defaultToCurrentSpace: v.pipe(
        v.boolean(),
        v.description(
          'If set to `true`, the multiselect menu selects the current Google Chat space as an item by default.',
        ),
      ),
    }),
  ),
  v.description(
    'A data source that populates Google Chat spaces as selection items for a multiselect menu. Only populates spaces that the user is a member of. [Google Chat apps](https://developers.google.com/chat):',
  ),
)

export type SpaceDataSource = v.InferOutput<typeof SpaceDataSourceSchema>

export const ChatClientDataSourceMarkupSchema = v.pipe(
  v.partial(
    v.object({
      spaceDataSource: v.pipe(
        SpaceDataSourceSchema,
        v.description('Google Chat spaces that the user is a member of.'),
      ),
    }),
  ),
  v.description(
    "For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Chat. The data source populates selection items for the multiselect menu. For example, a user can select Google Chat spaces that they're a member of. [Google Chat apps](https://developers.google.com/chat):",
  ),
)

export type ChatClientDataSourceMarkup = v.InferOutput<typeof ChatClientDataSourceMarkupSchema>

export const HostAppDataSourceMarkupSchema = v.pipe(
  v.partial(
    v.object({
      chatDataSource: v.pipe(
        ChatClientDataSourceMarkupSchema,
        v.description('A data source from Google Chat.'),
      ),
    }),
  ),
  v.description(
    'For a `SelectionInput` widget that uses a multiselect menu, a data source from a Google Workspace application. The data source populates selection items for the multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  ),
)

export type HostAppDataSourceMarkup = v.InferOutput<typeof HostAppDataSourceMarkupSchema>

export const GoogleAppsCardV1PlatformDataSourceSchema = v.pipe(
  v.partial(
    v.object({
      commonDataSource: v.pipe(
        v.picklist(['UNKNOWN', 'USER']),
        v.description(
          'A data source shared by all Google Workspace applications, such as users in a Google Workspace organization.',
        ),
      ),
      hostAppDataSource: v.pipe(
        HostAppDataSourceMarkupSchema,
        v.description(
          "A data source that's unique to a Google Workspace host application, such spaces in Google Chat.",
        ),
      ),
    }),
  ),
  v.description(
    'For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Workspace. Used to populate items in a multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  ),
)

export type GoogleAppsCardV1PlatformDataSource = v.InferOutput<
  typeof GoogleAppsCardV1PlatformDataSourceSchema
>

export const GoogleAppsCardV1SelectionInputSchema = v.pipe(
  v.partial(
    v.object({
      externalDataSource: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description('An external data source, such as a relational data base.'),
      ),
      items: v.pipe(
        v.array(GoogleAppsCardV1SelectionItemSchema),
        v.description(
          'An array of selectable items. For example, an array of radio buttons or checkboxes. Supports up to 100 items.',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'The text that appears above the selection input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if users are selecting the urgency of a work ticket from a drop-down menu, the label might be "Urgency" or "Select urgency".',
        ),
      ),
      multiSelectMaxSelectedItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For multiselect menus, the maximum number of items that a user can select. Minimum value is 1 item. If unspecified, defaults to 3 items.',
        ),
      ),
      multiSelectMinQueryLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For multiselect menus, the number of text characters that a user inputs before the Chat app queries autocomplete and displays suggested items in the menu. If unspecified, defaults to 0 characters for static data sources and 3 characters for external data sources.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name that identifies the selection input in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      onChangeAction: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description(
          'If specified, the form is submitted when the selection changes. If not specified, you must specify a separate button that submits the form. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      platformDataSource: v.pipe(
        GoogleAppsCardV1PlatformDataSourceSchema,
        v.description('A data source from Google Workspace.'),
      ),
      type: v.pipe(
        v.picklist(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN', 'MULTI_SELECT']),
        v.description(
          'The type of items that are displayed to users in a `SelectionInput` widget. Selection types support different types of interactions. For example, users can select one or more checkboxes, but they can only select one value from a dropdown menu.',
        ),
      ),
    }),
  ),
  v.description(
    'A widget that creates one or more UI items that users can select. For example, a dropdown menu or checkboxes. You can use this widget to collect data that can be predicted or enumerated. For an example in Google Chat apps, see [Selection input](https://developers.google.com/chat/ui/widgets/selection-input). Chat apps can process the value of items that users select or input. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). To collect undefined or abstract data from users, use the TextInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1SelectionInput = v.InferOutput<
  typeof GoogleAppsCardV1SelectionInputSchema
>

export const GoogleAppsCardV1SuggestionItemSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(
        v.string(),
        v.description(
          'The value of a suggested input to a text input field. This is equivalent to what users enter themselves.',
        ),
      ),
    }),
  ),
  v.description(
    'One suggested value that users can enter in a text input field. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1SuggestionItem = v.InferOutput<
  typeof GoogleAppsCardV1SuggestionItemSchema
>

export const GoogleAppsCardV1SuggestionsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(GoogleAppsCardV1SuggestionItemSchema),
        v.description(
          'A list of suggestions used for autocomplete recommendations in text input fields.',
        ),
      ),
    }),
  ),
  v.description(
    "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ),
)

export type GoogleAppsCardV1Suggestions = v.InferOutput<typeof GoogleAppsCardV1SuggestionsSchema>

export const GoogleAppsCardV1TextInputSchema = v.pipe(
  v.partial(
    v.object({
      autoCompleteAction: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description(
          'Optional. Specify what action to take when the text input field provides suggestions to users who interact with it. If unspecified, the suggestions are set by `initialSuggestions` and are processed by the client. If specified, the app takes the action specified here, such as running a custom function. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      hintText: v.pipe(
        v.string(),
        v.description(
          'Text that appears below the text input field meant to assist users by prompting them to enter a certain value. This text is always visible. Required if `label` is unspecified. Otherwise, optional.',
        ),
      ),
      initialSuggestions: v.pipe(
        GoogleAppsCardV1SuggestionsSchema,
        v.description(
          "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show just `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          "The text that appears above the text input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if you are asking someone's name, but specifically need their surname, write `surname` instead of `name`. Required if `hintText` is unspecified. Otherwise, optional.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name by which the text input is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      onChangeAction: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description(
          'What to do when a change occurs in the text input field. For example, a user adding to the field or deleting text. Examples of actions to take include running a custom function or opening a [dialog](https://developers.google.com/chat/how-tos/dialogs) in Google Chat.',
        ),
      ),
      placeholderText: v.pipe(
        v.string(),
        v.description(
          'Text that appears in the text input field when the field is empty. Use this text to prompt users to enter a value. For example, `Enter a number from 0 to 100`. [Google Chat apps](https://developers.google.com/chat):',
        ),
      ),
      type: v.pipe(
        v.picklist(['SINGLE_LINE', 'MULTIPLE_LINE']),
        v.description(
          'How a text input field appears in the user interface. For example, whether the field is single or multi-line.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
    }),
  ),
  v.description(
    'A field in which users can enter text. Supports suggestions and on-change actions. For an example in Google Chat apps, see [Text input](https://developers.google.com/chat/ui/widgets/text-input). Chat apps receive and can process the value of entered text during form input events. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). When you need to collect undefined or abstract data from users, use a text input. To collect defined or enumerated data from users, use the SelectionInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1TextInput = v.InferOutput<typeof GoogleAppsCardV1TextInputSchema>

export const GoogleAppsCardV1TextParagraphSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description("The text that's shown in the widget.")) }),
  ),
  v.description(
    'A paragraph of text that supports formatting. For an example in Google Chat apps, see [Text paragraph](https://developers.google.com/chat/ui/widgets/text-paragraph). For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1TextParagraph = v.InferOutput<
  typeof GoogleAppsCardV1TextParagraphSchema
>

export const GoogleAppsCardV1DividerSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Displays a divider between widgets as a horizontal line. For an example in Google Chat apps, see [Divider](https://developers.google.com/chat/ui/widgets/divider). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a divider: ``` "divider": {} ```',
  ),
)

export type GoogleAppsCardV1Divider = v.InferOutput<typeof GoogleAppsCardV1DividerSchema>

export const GoogleAppsCardV1BorderStyleSchema = v.pipe(
  v.partial(
    v.object({
      cornerRadius: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The corner radius for the border.'),
      ),
      strokeColor: v.pipe(
        ColorSchema,
        v.description('The colors to use when the type is `BORDER_TYPE_STROKE`.'),
      ),
      type: v.pipe(
        v.picklist(['BORDER_TYPE_UNSPECIFIED', 'NO_BORDER', 'STROKE']),
        v.description('The border type.'),
      ),
    }),
  ),
  v.description(
    'The style options for the border of a card or widget, including the border type and color. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1BorderStyle = v.InferOutput<typeof GoogleAppsCardV1BorderStyleSchema>

export const GoogleAppsCardV1ImageCropStyleSchema = v.pipe(
  v.partial(
    v.object({
      aspectRatio: v.pipe(
        v.number(),
        v.description(
          'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`. For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'IMAGE_CROP_TYPE_UNSPECIFIED',
          'SQUARE',
          'CIRCLE',
          'RECTANGLE_CUSTOM',
          'RECTANGLE_4_3',
        ]),
        v.description('The crop type.'),
      ),
    }),
  ),
  v.description(
    'Represents the crop style applied to an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
  ),
)

export type GoogleAppsCardV1ImageCropStyle = v.InferOutput<
  typeof GoogleAppsCardV1ImageCropStyleSchema
>

export const GoogleAppsCardV1ImageComponentSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(v.string(), v.description('The accessibility label for the image.')),
      borderStyle: v.pipe(
        GoogleAppsCardV1BorderStyleSchema,
        v.description('The border style to apply to the image.'),
      ),
      cropStyle: v.pipe(
        GoogleAppsCardV1ImageCropStyleSchema,
        v.description('The crop style to apply to the image.'),
      ),
      imageUri: v.pipe(v.string(), v.description('The image URL.')),
    }),
  ),
  v.description(
    'Represents an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1ImageComponent = v.InferOutput<
  typeof GoogleAppsCardV1ImageComponentSchema
>

export const GoogleAppsCardV1GridItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          "A user-specified identifier for this grid item. This identifier is returned in the parent grid's `onClick` callback parameters.",
        ),
      ),
      image: v.pipe(
        GoogleAppsCardV1ImageComponentSchema,
        v.description('The image that displays in the grid item.'),
      ),
      layout: v.pipe(
        v.picklist(['GRID_ITEM_LAYOUT_UNSPECIFIED', 'TEXT_BELOW', 'TEXT_ABOVE']),
        v.description('The layout to use for the grid item.'),
      ),
      subtitle: v.pipe(v.string(), v.description("The grid item's subtitle.")),
      title: v.pipe(v.string(), v.description("The grid item's title.")),
    }),
  ),
  v.description(
    'Represents an item in a grid layout. Items can contain text, an image, or both text and an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1GridItem = v.InferOutput<typeof GoogleAppsCardV1GridItemSchema>

type GoogleAppsCardV1CardType = {
  cardActions?: v.InferOutput<typeof GoogleAppsCardV1CardActionSchema>[] | undefined
  displayStyle?: 'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE' | undefined
  fixedFooter?: v.InferOutput<typeof GoogleAppsCardV1CardFixedFooterSchema> | undefined
  header?: v.InferOutput<typeof GoogleAppsCardV1CardHeaderSchema> | undefined
  name?: string | undefined
  peekCardHeader?: v.InferOutput<typeof GoogleAppsCardV1CardHeaderSchema> | undefined
  sectionDividerStyle?: 'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER' | undefined
  sections?: v.InferOutput<typeof GoogleAppsCardV1SectionSchema>[] | undefined
}

export const GoogleAppsCardV1CardSchema: v.GenericSchema<GoogleAppsCardV1CardType> = v.pipe(
  v.partial(
    v.object({
      cardActions: v.pipe(
        v.array(v.lazy(() => GoogleAppsCardV1CardActionSchema)),
        v.description(
          'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
        ),
      ),
      displayStyle: v.pipe(
        v.picklist(['DISPLAY_STYLE_UNSPECIFIED', 'PEEK', 'REPLACE']),
        v.description(
          'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      fixedFooter: v.pipe(
        v.lazy(() => GoogleAppsCardV1CardFixedFooterSchema),
        v.description(
          'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
        ),
      ),
      header: v.pipe(
        GoogleAppsCardV1CardHeaderSchema,
        v.description(
          'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      peekCardHeader: v.pipe(
        GoogleAppsCardV1CardHeaderSchema,
        v.description(
          'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      sectionDividerStyle: v.pipe(
        v.picklist(['DIVIDER_STYLE_UNSPECIFIED', 'SOLID_DIVIDER', 'NO_DIVIDER']),
        v.description('The divider style between sections.'),
      ),
      sections: v.pipe(
        v.array(v.lazy(() => GoogleAppsCardV1SectionSchema)),
        v.description(
          'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
        ),
      ),
    }),
  ),
  v.description(
    'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  ),
)

export type GoogleAppsCardV1Card = v.InferOutput<typeof GoogleAppsCardV1CardSchema>

type GoogleAppsCardV1CardActionType = {
  actionLabel?: string | undefined
  onClick?: v.InferOutput<typeof GoogleAppsCardV1OnClickSchema> | undefined
}

export const GoogleAppsCardV1CardActionSchema: v.GenericSchema<GoogleAppsCardV1CardActionType> =
  v.pipe(
    v.partial(
      v.object({
        actionLabel: v.pipe(
          v.string(),
          v.description('The label that displays as the action menu item.'),
        ),
        onClick: v.pipe(
          v.lazy(() => GoogleAppsCardV1OnClickSchema),
          v.description('The `onClick` action for this action item.'),
        ),
      }),
    ),
    v.description(
      'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
    ),
  )

export type GoogleAppsCardV1CardAction = v.InferOutput<typeof GoogleAppsCardV1CardActionSchema>

type GoogleAppsCardV1OnClickType = {
  action?: v.InferOutput<typeof GoogleAppsCardV1ActionSchema> | undefined
  card?: v.InferOutput<typeof GoogleAppsCardV1CardSchema> | undefined
  openDynamicLinkAction?: v.InferOutput<typeof GoogleAppsCardV1ActionSchema> | undefined
  openLink?: v.InferOutput<typeof GoogleAppsCardV1OpenLinkSchema> | undefined
}

export const GoogleAppsCardV1OnClickSchema: v.GenericSchema<GoogleAppsCardV1OnClickType> = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description('If specified, an action is triggered by this `onClick`.'),
      ),
      card: v.pipe(
        v.lazy(() => GoogleAppsCardV1CardSchema),
        v.description(
          'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      openDynamicLinkAction: v.pipe(
        GoogleAppsCardV1ActionSchema,
        v.description(
          'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
        ),
      ),
      openLink: v.pipe(
        GoogleAppsCardV1OpenLinkSchema,
        v.description('If specified, this `onClick` triggers an open link action.'),
      ),
    }),
  ),
  v.description(
    'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1OnClick = v.InferOutput<typeof GoogleAppsCardV1OnClickSchema>

type GoogleAppsCardV1CardFixedFooterType = {
  primaryButton?: v.InferOutput<typeof GoogleAppsCardV1ButtonSchema> | undefined
  secondaryButton?: v.InferOutput<typeof GoogleAppsCardV1ButtonSchema> | undefined
}

export const GoogleAppsCardV1CardFixedFooterSchema: v.GenericSchema<GoogleAppsCardV1CardFixedFooterType> =
  v.pipe(
    v.partial(
      v.object({
        primaryButton: v.pipe(
          v.lazy(() => GoogleAppsCardV1ButtonSchema),
          v.description(
            'The primary button of the fixed footer. The button must be a text button with text and color set.',
          ),
        ),
        secondaryButton: v.pipe(
          v.lazy(() => GoogleAppsCardV1ButtonSchema),
          v.description(
            'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
          ),
        ),
      }),
    ),
    v.description(
      'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    ),
  )

export type GoogleAppsCardV1CardFixedFooter = v.InferOutput<
  typeof GoogleAppsCardV1CardFixedFooterSchema
>

type GoogleAppsCardV1ButtonType = {
  altText?: string | undefined
  color?: v.InferOutput<typeof ColorSchema> | undefined
  disabled?: boolean | undefined
  icon?: v.InferOutput<typeof GoogleAppsCardV1IconSchema> | undefined
  onClick?: v.InferOutput<typeof GoogleAppsCardV1OnClickSchema> | undefined
  text?: string | undefined
}

export const GoogleAppsCardV1ButtonSchema: v.GenericSchema<GoogleAppsCardV1ButtonType> = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description(
          'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
        ),
      ),
      color: v.pipe(
        ColorSchema,
        v.description(
          'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
        ),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
        ),
      ),
      icon: v.pipe(
        GoogleAppsCardV1IconSchema,
        v.description(
          'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
        ),
      ),
      onClick: v.pipe(
        v.lazy(() => GoogleAppsCardV1OnClickSchema),
        v.description(
          'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
        ),
      ),
      text: v.pipe(v.string(), v.description('The text displayed inside the button.')),
    }),
  ),
  v.description(
    'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1Button = v.InferOutput<typeof GoogleAppsCardV1ButtonSchema>

type GoogleAppsCardV1SectionType = {
  collapsible?: boolean | undefined
  header?: string | undefined
  uncollapsibleWidgetsCount?: number | undefined
  widgets?: v.InferOutput<typeof GoogleAppsCardV1WidgetSchema>[] | undefined
}

export const GoogleAppsCardV1SectionSchema: v.GenericSchema<GoogleAppsCardV1SectionType> = v.pipe(
  v.partial(
    v.object({
      collapsible: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
        ),
      ),
      header: v.pipe(
        v.string(),
        v.description(
          'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        ),
      ),
      uncollapsibleWidgetsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
        ),
      ),
      widgets: v.pipe(
        v.array(v.lazy(() => GoogleAppsCardV1WidgetSchema)),
        v.description('All the widgets in the section. Must contain at least one widget.'),
      ),
    }),
  ),
  v.description(
    "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  ),
)

export type GoogleAppsCardV1Section = v.InferOutput<typeof GoogleAppsCardV1SectionSchema>

type GoogleAppsCardV1WidgetType = {
  buttonList?: v.InferOutput<typeof GoogleAppsCardV1ButtonListSchema> | undefined
  columns?: v.InferOutput<typeof GoogleAppsCardV1ColumnsSchema> | undefined
  dateTimePicker?: v.InferOutput<typeof GoogleAppsCardV1DateTimePickerSchema> | undefined
  decoratedText?: v.InferOutput<typeof GoogleAppsCardV1DecoratedTextSchema> | undefined
  divider?: v.InferOutput<typeof GoogleAppsCardV1DividerSchema> | undefined
  grid?: v.InferOutput<typeof GoogleAppsCardV1GridSchema> | undefined
  horizontalAlignment?: 'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END' | undefined
  image?: v.InferOutput<typeof GoogleAppsCardV1ImageSchema> | undefined
  selectionInput?: v.InferOutput<typeof GoogleAppsCardV1SelectionInputSchema> | undefined
  textInput?: v.InferOutput<typeof GoogleAppsCardV1TextInputSchema> | undefined
  textParagraph?: v.InferOutput<typeof GoogleAppsCardV1TextParagraphSchema> | undefined
}

export const GoogleAppsCardV1WidgetSchema: v.GenericSchema<GoogleAppsCardV1WidgetType> = v.pipe(
  v.partial(
    v.object({
      buttonList: v.pipe(
        v.lazy(() => GoogleAppsCardV1ButtonListSchema),
        v.description(
          'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
        ),
      ),
      columns: v.pipe(
        v.lazy(() => GoogleAppsCardV1ColumnsSchema),
        v.description(
          'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
        ),
      ),
      dateTimePicker: v.pipe(
        GoogleAppsCardV1DateTimePickerSchema,
        v.description(
          'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
        ),
      ),
      decoratedText: v.pipe(
        v.lazy(() => GoogleAppsCardV1DecoratedTextSchema),
        v.description(
          'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
        ),
      ),
      divider: v.pipe(
        GoogleAppsCardV1DividerSchema,
        v.description(
          'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
        ),
      ),
      grid: v.pipe(
        v.lazy(() => GoogleAppsCardV1GridSchema),
        v.description(
          'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
        ),
      ),
      horizontalAlignment: v.pipe(
        v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
        v.description('Specifies whether widgets align to the left, right, or center of a column.'),
      ),
      image: v.pipe(
        v.lazy(() => GoogleAppsCardV1ImageSchema),
        v.description(
          'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
        ),
      ),
      selectionInput: v.pipe(
        GoogleAppsCardV1SelectionInputSchema,
        v.description(
          'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
        ),
      ),
      textInput: v.pipe(
        GoogleAppsCardV1TextInputSchema,
        v.description(
          'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
        ),
      ),
      textParagraph: v.pipe(
        GoogleAppsCardV1TextParagraphSchema,
        v.description(
          'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
        ),
      ),
    }),
  ),
  v.description(
    'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  ),
)

export type GoogleAppsCardV1Widget = v.InferOutput<typeof GoogleAppsCardV1WidgetSchema>

type GoogleAppsCardV1ButtonListType = {
  buttons?: v.InferOutput<typeof GoogleAppsCardV1ButtonSchema>[] | undefined
}

export const GoogleAppsCardV1ButtonListSchema: v.GenericSchema<GoogleAppsCardV1ButtonListType> =
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(v.lazy(() => GoogleAppsCardV1ButtonSchema)),
          v.description('An array of buttons.'),
        ),
      }),
    ),
    v.description(
      'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    ),
  )

export type GoogleAppsCardV1ButtonList = v.InferOutput<typeof GoogleAppsCardV1ButtonListSchema>

type GoogleAppsCardV1ColumnsType = {
  columnItems?: v.InferOutput<typeof GoogleAppsCardV1ColumnSchema>[] | undefined
}

export const GoogleAppsCardV1ColumnsSchema: v.GenericSchema<GoogleAppsCardV1ColumnsType> = v.pipe(
  v.partial(
    v.object({
      columnItems: v.pipe(
        v.array(v.lazy(() => GoogleAppsCardV1ColumnSchema)),
        v.description('An array of columns. You can include up to 2 columns in a card or dialog.'),
      ),
    }),
  ),
  v.description(
    "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  ),
)

export type GoogleAppsCardV1Columns = v.InferOutput<typeof GoogleAppsCardV1ColumnsSchema>

type GoogleAppsCardV1ColumnType = {
  horizontalAlignment?: 'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END' | undefined
  horizontalSizeStyle?:
    | 'HORIZONTAL_SIZE_STYLE_UNSPECIFIED'
    | 'FILL_AVAILABLE_SPACE'
    | 'FILL_MINIMUM_SPACE'
    | undefined
  verticalAlignment?: 'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM' | undefined
  widgets?: v.InferOutput<typeof GoogleAppsCardV1WidgetsSchema>[] | undefined
}

export const GoogleAppsCardV1ColumnSchema: v.GenericSchema<GoogleAppsCardV1ColumnType> = v.pipe(
  v.partial(
    v.object({
      horizontalAlignment: v.pipe(
        v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
        v.description('Specifies whether widgets align to the left, right, or center of a column.'),
      ),
      horizontalSizeStyle: v.pipe(
        v.picklist([
          'HORIZONTAL_SIZE_STYLE_UNSPECIFIED',
          'FILL_AVAILABLE_SPACE',
          'FILL_MINIMUM_SPACE',
        ]),
        v.description(
          'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
        ),
      ),
      verticalAlignment: v.pipe(
        v.picklist(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'CENTER', 'TOP', 'BOTTOM']),
        v.description(
          'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
        ),
      ),
      widgets: v.pipe(
        v.array(v.lazy(() => GoogleAppsCardV1WidgetsSchema)),
        v.description(
          'An array of widgets included in a column. Widgets appear in the order that they are specified.',
        ),
      ),
    }),
  ),
  v.description('A column. [Google Chat apps](https://developers.google.com/chat):'),
)

export type GoogleAppsCardV1Column = v.InferOutput<typeof GoogleAppsCardV1ColumnSchema>

type GoogleAppsCardV1WidgetsType = {
  buttonList?: v.InferOutput<typeof GoogleAppsCardV1ButtonListSchema> | undefined
  dateTimePicker?: v.InferOutput<typeof GoogleAppsCardV1DateTimePickerSchema> | undefined
  decoratedText?: v.InferOutput<typeof GoogleAppsCardV1DecoratedTextSchema> | undefined
  image?: v.InferOutput<typeof GoogleAppsCardV1ImageSchema> | undefined
  selectionInput?: v.InferOutput<typeof GoogleAppsCardV1SelectionInputSchema> | undefined
  textInput?: v.InferOutput<typeof GoogleAppsCardV1TextInputSchema> | undefined
  textParagraph?: v.InferOutput<typeof GoogleAppsCardV1TextParagraphSchema> | undefined
}

export const GoogleAppsCardV1WidgetsSchema: v.GenericSchema<GoogleAppsCardV1WidgetsType> = v.pipe(
  v.partial(
    v.object({
      buttonList: v.pipe(
        v.lazy(() => GoogleAppsCardV1ButtonListSchema),
        v.description('ButtonList widget.'),
      ),
      dateTimePicker: v.pipe(
        GoogleAppsCardV1DateTimePickerSchema,
        v.description('DateTimePicker widget.'),
      ),
      decoratedText: v.pipe(
        v.lazy(() => GoogleAppsCardV1DecoratedTextSchema),
        v.description('DecoratedText widget.'),
      ),
      image: v.pipe(
        v.lazy(() => GoogleAppsCardV1ImageSchema),
        v.description('Image widget.'),
      ),
      selectionInput: v.pipe(
        GoogleAppsCardV1SelectionInputSchema,
        v.description('SelectionInput widget.'),
      ),
      textInput: v.pipe(GoogleAppsCardV1TextInputSchema, v.description('TextInput widget.')),
      textParagraph: v.pipe(
        GoogleAppsCardV1TextParagraphSchema,
        v.description('TextParagraph widget.'),
      ),
    }),
  ),
  v.description(
    'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  ),
)

export type GoogleAppsCardV1Widgets = v.InferOutput<typeof GoogleAppsCardV1WidgetsSchema>

type GoogleAppsCardV1DecoratedTextType = {
  bottomLabel?: string | undefined
  button?: v.InferOutput<typeof GoogleAppsCardV1ButtonSchema> | undefined
  endIcon?: v.InferOutput<typeof GoogleAppsCardV1IconSchema> | undefined
  icon?: v.InferOutput<typeof GoogleAppsCardV1IconSchema> | undefined
  onClick?: v.InferOutput<typeof GoogleAppsCardV1OnClickSchema> | undefined
  startIcon?: v.InferOutput<typeof GoogleAppsCardV1IconSchema> | undefined
  switchControl?: v.InferOutput<typeof GoogleAppsCardV1SwitchControlSchema> | undefined
  text?: string | undefined
  topLabel?: string | undefined
  wrapText?: boolean | undefined
}

export const GoogleAppsCardV1DecoratedTextSchema: v.GenericSchema<GoogleAppsCardV1DecoratedTextType> =
  v.pipe(
    v.partial(
      v.object({
        bottomLabel: v.pipe(
          v.string(),
          v.description('The text that appears below `text`. Always wraps.'),
        ),
        button: v.pipe(
          v.lazy(() => GoogleAppsCardV1ButtonSchema),
          v.description('A button that a user can click to trigger an action.'),
        ),
        endIcon: v.pipe(
          GoogleAppsCardV1IconSchema,
          v.description(
            'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
          ),
        ),
        icon: v.pipe(
          GoogleAppsCardV1IconSchema,
          v.description('Deprecated in favor of `startIcon`.'),
          v.metadata({ deprecated: true }),
        ),
        onClick: v.pipe(
          v.lazy(() => GoogleAppsCardV1OnClickSchema),
          v.description('This action is triggered when users click `topLabel` or `bottomLabel`.'),
        ),
        startIcon: v.pipe(
          GoogleAppsCardV1IconSchema,
          v.description('The icon displayed in front of the text.'),
        ),
        switchControl: v.pipe(
          GoogleAppsCardV1SwitchControlSchema,
          v.description(
            'A switch widget that a user can click to change its state and trigger an action.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
          ),
        ),
        topLabel: v.pipe(
          v.string(),
          v.description('The text that appears above `text`. Always truncates.'),
        ),
        wrapText: v.pipe(
          v.boolean(),
          v.description(
            'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
          ),
        ),
      }),
    ),
    v.description(
      'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    ),
  )

export type GoogleAppsCardV1DecoratedText = v.InferOutput<
  typeof GoogleAppsCardV1DecoratedTextSchema
>

type GoogleAppsCardV1ImageType = {
  altText?: string | undefined
  imageUrl?: string | undefined
  onClick?: v.InferOutput<typeof GoogleAppsCardV1OnClickSchema> | undefined
}

export const GoogleAppsCardV1ImageSchema: v.GenericSchema<GoogleAppsCardV1ImageType> = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description("The alternative text of this image that's used for accessibility."),
      ),
      imageUrl: v.pipe(
        v.string(),
        v.description(
          'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
        ),
      ),
      onClick: v.pipe(
        v.lazy(() => GoogleAppsCardV1OnClickSchema),
        v.description('When a user clicks the image, the click triggers this action.'),
      ),
    }),
  ),
  v.description(
    'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  ),
)

export type GoogleAppsCardV1Image = v.InferOutput<typeof GoogleAppsCardV1ImageSchema>

type GoogleAppsCardV1GridType = {
  borderStyle?: v.InferOutput<typeof GoogleAppsCardV1BorderStyleSchema> | undefined
  columnCount?: number | undefined
  items?: v.InferOutput<typeof GoogleAppsCardV1GridItemSchema>[] | undefined
  onClick?: v.InferOutput<typeof GoogleAppsCardV1OnClickSchema> | undefined
  title?: string | undefined
}

export const GoogleAppsCardV1GridSchema: v.GenericSchema<GoogleAppsCardV1GridType> = v.pipe(
  v.partial(
    v.object({
      borderStyle: v.pipe(
        GoogleAppsCardV1BorderStyleSchema,
        v.description('The border style to apply to each grid item.'),
      ),
      columnCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
        ),
      ),
      items: v.pipe(
        v.array(GoogleAppsCardV1GridItemSchema),
        v.description('The items to display in the grid.'),
      ),
      onClick: v.pipe(
        v.lazy(() => GoogleAppsCardV1OnClickSchema),
        v.description(
          "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
        ),
      ),
      title: v.pipe(v.string(), v.description('The text that displays in the grid header.')),
    }),
  ),
  v.description(
    'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  ),
)

export type GoogleAppsCardV1Grid = v.InferOutput<typeof GoogleAppsCardV1GridSchema>

export const DialogSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        GoogleAppsCardV1CardSchema,
        v.description(
          "Input only. Body of the dialog, which is rendered in a modal. Google Chat apps don't support the following card entities: `DateTimePicker`, `OnChangeAction`.",
        ),
      ),
    }),
  ),
  v.description('Wrapper around the card body of the dialog.'),
)

export type Dialog = v.InferOutput<typeof DialogSchema>

export const DialogActionSchema = v.pipe(
  v.partial(
    v.object({
      actionStatus: v.pipe(
        ActionStatusSchema,
        v.description(
          'Input only. Status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs). Displays a status and message to users, if necessary. For example, in case of an error or success.',
        ),
      ),
      dialog: v.pipe(
        DialogSchema,
        v.description(
          'Input only. [Dialog](https://developers.google.com/chat/how-tos/dialogs) for the request.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains a [dialog](https://developers.google.com/chat/how-tos/dialogs) and request status code.',
  ),
)

export type DialogAction = v.InferOutput<typeof DialogActionSchema>

export const SelectionItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(GoogleAppsCardV1SelectionItemSchema),
        v.description('An array of the SelectionItem objects.'),
      ),
    }),
  ),
  v.description('List of widget autocomplete results.'),
)

export type SelectionItems = v.InferOutput<typeof SelectionItemsSchema>

export const UpdatedWidgetSchema = v.pipe(
  v.partial(
    v.object({
      suggestions: v.pipe(
        SelectionItemsSchema,
        v.description('List of widget autocomplete results'),
      ),
      widget: v.pipe(
        v.string(),
        v.description(
          'The ID of the updated widget. The ID must match the one for the widget that triggered the update request.',
        ),
      ),
    }),
  ),
  v.description(
    'The response of the updated widget. Used to provide autocomplete options for a widget.',
  ),
)

export type UpdatedWidget = v.InferOutput<typeof UpdatedWidgetSchema>

export const ActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      dialogAction: v.pipe(
        DialogActionSchema,
        v.description(
          'Input only. A response to an interaction event related to a [dialog](https://developers.google.com/chat/how-tos/dialogs). Must be accompanied by `ResponseType.Dialog`.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'NEW_MESSAGE',
          'UPDATE_MESSAGE',
          'UPDATE_USER_MESSAGE_CARDS',
          'REQUEST_CONFIG',
          'DIALOG',
          'UPDATE_WIDGET',
        ]),
        v.description('Input only. The type of Chat app response.'),
      ),
      updatedWidget: v.pipe(
        UpdatedWidgetSchema,
        v.description('Input only. The response of the updated widget.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Input only. URL for users to authenticate or configure. (Only for `REQUEST_CONFIG` response types.)',
        ),
      ),
    }),
  ),
  v.description('Parameters that a Chat app can use to configure how its response is posted.'),
)

export type ActionResponse = v.InferOutput<typeof ActionResponseSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description("Output only. The user's display name."),
        v.metadata({ readOnly: true }),
      ),
      domainId: v.pipe(
        v.string(),
        v.description("Unique identifier of the user's Google Workspace domain."),
      ),
      isAnonymous: v.pipe(
        v.boolean(),
        v.description(
          'Output only. When `true`, the user is deleted or their profile is not visible.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Resource name for a Google Chat user. Format: `users/{user}`. `users/app` can be used as an alias for the calling app bot user. For human users, `{user}` is the same user identifier as: - the `id` for the [Person](https://developers.google.com/people/api/rest/v1/people) in the People API. For example, `users/123456789` in Chat API represents the same person as the `123456789` Person profile ID in People API. - the `id` for a [user](https://developers.google.com/admin-sdk/directory/reference/rest/v1/users) in the Admin SDK Directory API. - the user's email address can be used as an alias for `{user}` in API requests. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can use `users/user@example.com` as an alias to reference `users/123456789`. Only the canonical resource name (for example `users/123456789`) will be returned from the API.",
        ),
      ),
      type: v.pipe(v.picklist(['TYPE_UNSPECIFIED', 'HUMAN', 'BOT']), v.description('User type.')),
    }),
  ),
  v.description(
    "A user in Google Chat. When returned as an output from a request, if your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output for a `User` resource only populates the user's `name` and `type`.",
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const SlashCommandMetadataSchema = v.pipe(
  v.partial(
    v.object({
      bot: v.pipe(UserSchema, v.description('The Chat app whose command was invoked.')),
      commandId: v.pipe(v.string(), v.description('The command ID of the invoked slash command.')),
      commandName: v.pipe(v.string(), v.description('The name of the invoked slash command.')),
      triggersDialog: v.pipe(
        v.boolean(),
        v.description('Indicates whether the slash command is for a dialog.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'ADD', 'INVOKE']),
        v.description('The type of slash command.'),
      ),
    }),
  ),
  v.description('Annotation metadata for slash commands (/).'),
)

export type SlashCommandMetadata = v.InferOutput<typeof SlashCommandMetadataSchema>

export const UserMentionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'ADD', 'MENTION']),
        v.description('The type of user mention.'),
      ),
      user: v.pipe(UserSchema, v.description('The user mentioned.')),
    }),
  ),
  v.description('Annotation metadata for user mentions (@).'),
)

export type UserMentionMetadata = v.InferOutput<typeof UserMentionMetadataSchema>

export const AnnotationSchema = v.pipe(
  v.partial(
    v.object({
      length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Length of the substring in the plain-text message body this annotation corresponds to.',
        ),
      ),
      slashCommand: v.pipe(
        SlashCommandMetadataSchema,
        v.description('The metadata for a slash command.'),
      ),
      startIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Start index (0-based, inclusive) in the plain-text message body this annotation corresponds to.',
        ),
      ),
      type: v.pipe(
        v.picklist(['ANNOTATION_TYPE_UNSPECIFIED', 'USER_MENTION', 'SLASH_COMMAND']),
        v.description('The type of this annotation.'),
      ),
      userMention: v.pipe(
        UserMentionMetadataSchema,
        v.description('The metadata of user mention.'),
      ),
    }),
  ),
  v.description(
    'Output only. Annotations associated with the plain-text body of the message. To add basic formatting to a text message, see [Format text messages](https://developers.google.com/chat/format-messages). Example plain-text message body: ``` Hello @FooBot how are you!" ``` The corresponding annotations metadata: ``` "annotations":[{ "type":"USER_MENTION", "startIndex":6, "length":7, "userMention": { "user": { "name":"users/{user}", "displayName":"FooBot", "avatarUrl":"https://goo.gl/aeDtrS", "type":"BOT" }, "type":"MENTION" } }] ```',
  ),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const AttachedGifSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description('Output only. The URL that hosts the GIF image.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("A GIF image that's specified by a URL."),
)

export type AttachedGif = v.InferOutput<typeof AttachedGifSchema>

export const AttachmentDataRefSchema = v.partial(
  v.object({
    attachmentUploadToken: v.pipe(
      v.string(),
      v.description(
        'Opaque token containing a reference to an uploaded attachment. Treated by clients as an opaque string and used to create or update Chat messages with attachments.',
      ),
    ),
    resourceName: v.pipe(
      v.string(),
      v.description(
        'The resource name of the attachment data. This field is used with the media API to download the attachment data.',
      ),
    ),
  }),
)

export type AttachmentDataRef = v.InferOutput<typeof AttachmentDataRefSchema>

export const DriveDataRefSchema = v.pipe(
  v.partial(
    v.object({
      driveFileId: v.pipe(
        v.string(),
        v.description('The ID for the drive file. Use with the Drive API.'),
      ),
    }),
  ),
  v.description('A reference to the data of a drive attachment.'),
)

export type DriveDataRef = v.InferOutput<typeof DriveDataRefSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      attachmentDataRef: v.pipe(
        AttachmentDataRefSchema,
        v.description(
          'A reference to the attachment data. This field is used with the media API to download the attachment data.',
        ),
      ),
      contentName: v.pipe(
        v.string(),
        v.description('Output only. The original file name for the content, not the full path.'),
        v.metadata({ readOnly: true }),
      ),
      contentType: v.pipe(
        v.string(),
        v.description('Output only. The content type (MIME type) of the file.'),
        v.metadata({ readOnly: true }),
      ),
      downloadUri: v.pipe(
        v.string(),
        v.description(
          "Output only. The download URL which should be used to allow a human user to download the attachment. Chat apps shouldn't use this URL to download attachment content.",
        ),
        v.metadata({ readOnly: true }),
      ),
      driveDataRef: v.pipe(
        DriveDataRefSchema,
        v.description(
          'Output only. A reference to the Google Drive attachment. This field is used with the Google Drive API.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the attachment, in the form `spaces/*/messages/*/attachments/*`.',
        ),
      ),
      source: v.pipe(
        v.picklist(['SOURCE_UNSPECIFIED', 'DRIVE_FILE', 'UPLOADED_CONTENT']),
        v.description('Output only. The source of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnailUri: v.pipe(
        v.string(),
        v.description(
          "Output only. The thumbnail URL which should be used to preview the attachment to a human user. Chat apps shouldn't use this URL to download attachment content.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An attachment in Google Chat.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const FormActionSchema = v.pipe(
  v.partial(
    v.object({
      actionMethodName: v.pipe(
        v.string(),
        v.description(
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. You can use the same method name for several elements that trigger a common behavior.',
        ),
      ),
      parameters: v.pipe(
        v.array(ActionParameterSchema),
        v.description('List of action parameters.'),
      ),
    }),
  ),
  v.description(
    'A form action describes the behavior when the form is submitted. For example, you can invoke Apps Script to handle the form.',
  ),
)

export type FormAction = v.InferOutput<typeof FormActionSchema>

export const OpenLinkSchema = v.pipe(
  v.partial(v.object({ url: v.pipe(v.string(), v.description('The URL to open.')) })),
  v.description('A link that opens a new window.'),
)

export type OpenLink = v.InferOutput<typeof OpenLinkSchema>

export const OnClickSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        FormActionSchema,
        v.description('A form action is triggered by this `onclick` action if specified.'),
      ),
      openLink: v.pipe(
        OpenLinkSchema,
        v.description('This `onclick` action triggers an open link action if specified.'),
      ),
    }),
  ),
  v.description('An `onclick` action (for example, open a link).'),
)

export type OnClick = v.InferOutput<typeof OnClickSchema>

export const ImageButtonSchema = v.pipe(
  v.partial(
    v.object({
      icon: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The icon specified by an `enum` that indices to an icon provided by Chat API.',
        ),
      ),
      iconUrl: v.pipe(v.string(), v.description('The icon specified by a URL.')),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of this `image_button` that's used for accessibility. Default value is provided if this name isn't specified.",
        ),
      ),
      onClick: v.pipe(OnClickSchema, v.description('The `onclick` action.')),
    }),
  ),
  v.description('An image button with an `onclick` action.'),
)

export type ImageButton = v.InferOutput<typeof ImageButtonSchema>

export const TextButtonSchema = v.pipe(
  v.partial(
    v.object({
      onClick: v.pipe(OnClickSchema, v.description('The `onclick` action of the button.')),
      text: v.pipe(v.string(), v.description('The text of the button.')),
    }),
  ),
  v.description('A button with text and `onclick` action.'),
)

export type TextButton = v.InferOutput<typeof TextButtonSchema>

export const ButtonSchema = v.pipe(
  v.partial(
    v.object({
      imageButton: v.pipe(
        ImageButtonSchema,
        v.description('A button with image and `onclick` action.'),
      ),
      textButton: v.pipe(
        TextButtonSchema,
        v.description('A button with text and `onclick` action.'),
      ),
    }),
  ),
  v.description('A button. Can be a text button or an image button.'),
)

export type Button = v.InferOutput<typeof ButtonSchema>

export const CardActionSchema = v.pipe(
  v.partial(
    v.object({
      actionLabel: v.pipe(
        v.string(),
        v.description('The label used to be displayed in the action menu item.'),
      ),
      onClick: v.pipe(OnClickSchema, v.description('The onclick action for this action item.')),
    }),
  ),
  v.description(
    'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  ),
)

export type CardAction = v.InferOutput<typeof CardActionSchema>

export const CardHeaderSchema = v.partial(
  v.object({
    imageStyle: v.pipe(
      v.picklist(['IMAGE_STYLE_UNSPECIFIED', 'IMAGE', 'AVATAR']),
      v.description("The image's type (for example, square border or circular border)."),
    ),
    imageUrl: v.pipe(v.string(), v.description('The URL of the image in the card header.')),
    subtitle: v.pipe(v.string(), v.description('The subtitle of the card header.')),
    title: v.pipe(
      v.string(),
      v.description(
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each takes up one line. If only the title is specified, it takes up both lines.',
      ),
    ),
  }),
)

export type CardHeader = v.InferOutput<typeof CardHeaderSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      aspectRatio: v.pipe(
        v.number(),
        v.description(
          "The aspect ratio of this image (width and height). This field lets you reserve the right height for the image while waiting for it to load. It's not meant to override the built-in aspect ratio of the image. If unset, the server fills it by prefetching the image.",
        ),
      ),
      imageUrl: v.pipe(v.string(), v.description('The URL of the image.')),
      onClick: v.pipe(OnClickSchema, v.description('The `onclick` action.')),
    }),
  ),
  v.description("An image that's specified by a URL and can have an `onclick` action."),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const KeyValueSchema = v.pipe(
  v.partial(
    v.object({
      bottomLabel: v.pipe(
        v.string(),
        v.description(
          'The text of the bottom label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        ),
      ),
      button: v.pipe(
        ButtonSchema,
        v.description('A button that can be clicked to trigger an action.'),
      ),
      content: v.pipe(
        v.string(),
        v.description(
          'The text of the content. Formatted text supported and always required. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        ),
      ),
      contentMultiline: v.pipe(v.boolean(), v.description('If the content should be multiline.')),
      icon: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "An enum value that's replaced by the Chat API with the corresponding icon image.",
        ),
      ),
      iconUrl: v.pipe(v.string(), v.description('The icon specified by a URL.')),
      onClick: v.pipe(
        OnClickSchema,
        v.description(
          'The `onclick` action. Only the top label, bottom label, and content region are clickable.',
        ),
      ),
      topLabel: v.pipe(
        v.string(),
        v.description(
          'The text of the top label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        ),
      ),
    }),
  ),
  v.description(
    'A UI element contains a key (label) and a value (content). This element can also contain some actions such as `onclick` button.',
  ),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const TextParagraphSchema = v.pipe(
  v.partial(v.object({ text: v.string() })),
  v.description(
    'A paragraph of text. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  ),
)

export type TextParagraph = v.InferOutput<typeof TextParagraphSchema>

export const WidgetMarkupSchema = v.pipe(
  v.partial(
    v.object({
      buttons: v.pipe(
        v.array(ButtonSchema),
        v.description(
          'A list of buttons. Buttons is also `oneof data` and only one of these fields should be set.',
        ),
      ),
      image: v.pipe(ImageSchema, v.description('Display an image in this widget.')),
      keyValue: v.pipe(KeyValueSchema, v.description('Display a key value item in this widget.')),
      textParagraph: v.pipe(
        TextParagraphSchema,
        v.description('Display a text paragraph in this widget.'),
      ),
    }),
  ),
  v.description('A widget is a UI element that presents text and images.'),
)

export type WidgetMarkup = v.InferOutput<typeof WidgetMarkupSchema>

export const SectionSchema = v.pipe(
  v.partial(
    v.object({
      header: v.pipe(
        v.string(),
        v.description(
          'The header of the section. Formatted text is supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
        ),
      ),
      widgets: v.pipe(
        v.array(WidgetMarkupSchema),
        v.description('A section must contain at least one widget.'),
      ),
    }),
  ),
  v.description(
    "A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there's currently no need for layout properties (for example, float).",
  ),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const CardSchema = v.pipe(
  v.partial(
    v.object({
      cardActions: v.pipe(v.array(CardActionSchema), v.description('The actions of this card.')),
      header: v.pipe(
        CardHeaderSchema,
        v.description('The header of the card. A header usually contains a title and an image.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the card.')),
      sections: v.pipe(
        v.array(SectionSchema),
        v.description('Sections are separated by a line divider.'),
      ),
    }),
  ),
  v.description('A card is a UI element that can contain UI widgets such as text and images.'),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardWithIdSchema = v.pipe(
  v.partial(
    v.object({
      card: v.pipe(GoogleAppsCardV1CardSchema, v.description('A card. Maximum size is 32 KB.')),
      cardId: v.pipe(
        v.string(),
        v.description(
          'Required if the message contains multiple cards. A unique identifier for a card in a message.',
        ),
      ),
    }),
  ),
  v.description(
    "A [card](https://developers.google.com/chat/api/reference/rest/v1/cards) in a Google Chat message. Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the message can't contain cards. [Card builder](https://addons.gsuite.google.com/uikit/builder)",
  ),
)

export type CardWithId = v.InferOutput<typeof CardWithIdSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const ChatAppLogEntrySchema = v.pipe(
  v.partial(
    v.object({
      deployment: v.pipe(
        v.string(),
        v.description(
          'The deployment that caused the error. For Chat apps built in Apps Script, this is the deployment ID defined by Apps Script.',
        ),
      ),
      deploymentFunction: v.pipe(
        v.string(),
        v.description(
          'The unencrypted `callback_method` name that was running when the error was encountered.',
        ),
      ),
      error: v.pipe(StatusSchema, v.description('The error code and message.')),
    }),
  ),
  v.description(
    'JSON payload of error messages. If the Cloud Logging API is enabled, these error messages are logged to [Google Cloud Logging](https://cloud.google.com/logging/docs).',
  ),
)

export type ChatAppLogEntry = v.InferOutput<typeof ChatAppLogEntrySchema>

export const DateInputSchema = v.pipe(
  v.partial(
    v.object({
      msSinceEpoch: v.pipe(v.string(), v.description('Time since epoch time, in milliseconds.')),
    }),
  ),
  v.description('Date input values.'),
)

export type DateInput = v.InferOutput<typeof DateInputSchema>

export const DateTimeInputSchema = v.pipe(
  v.partial(
    v.object({
      hasDate: v.pipe(
        v.boolean(),
        v.description('Whether the `datetime` input includes a calendar date.'),
      ),
      hasTime: v.pipe(
        v.boolean(),
        v.description('Whether the `datetime` input includes a timestamp.'),
      ),
      msSinceEpoch: v.pipe(v.string(), v.description('Time since epoch time, in milliseconds.')),
    }),
  ),
  v.description('Date and time input values.'),
)

export type DateTimeInput = v.InferOutput<typeof DateTimeInputSchema>

export const StringInputsSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.array(v.string()), v.description('An list of strings entered by the user.')),
    }),
  ),
  v.description(
    'Input parameter for regular widgets. For single-valued widgets, it is a single value list. For multi-valued widgets, such as checkbox, all the values are presented.',
  ),
)

export type StringInputs = v.InferOutput<typeof StringInputsSchema>

export const TimeInputSchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The hour on a 24-hour clock.'),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of minutes past the hour. Valid values are 0 to 59.'),
      ),
    }),
  ),
  v.description('Time input values.'),
)

export type TimeInput = v.InferOutput<typeof TimeInputSchema>

export const InputsSchema = v.pipe(
  v.partial(
    v.object({
      dateInput: v.pipe(
        DateInputSchema,
        v.description(
          'Date input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that only accepts date values.',
        ),
      ),
      dateTimeInput: v.pipe(
        DateTimeInputSchema,
        v.description(
          'Date and time input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that accepts both a date and time.',
        ),
      ),
      stringInputs: v.pipe(
        StringInputsSchema,
        v.description(
          'A list of strings that represent the values that the user inputs in a widget. If the widget only accepts one value, such as a [`TextInput`](https://developers.google.com/chat/api/reference/rest/v1/cards#TextInput) widget, the list contains one string object. If the widget accepts multiple values, such as a [`SelectionInput`](https://developers.google.com/chat/api/reference/rest/v1/cards#selectioninput) widget of checkboxes, the list contains a string object for each value that the user inputs or selects.',
        ),
      ),
      timeInput: v.pipe(
        TimeInputSchema,
        v.description(
          'Time input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that only accepts time values.',
        ),
      ),
    }),
  ),
  v.description(
    'Types of data that users can [input on cards or dialogs](https://developers.google.com/chat/ui/read-form-data). The input type depends on the type of values that the widget accepts.',
  ),
)

export type Inputs = v.InferOutput<typeof InputsSchema>

export const TimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The [IANA TZ](https://www.iana.org/time-zones) time zone database code, such as "America/Toronto".',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The user timezone offset, in milliseconds, from Coordinated Universal Time (UTC).',
        ),
      ),
    }),
  ),
  v.description(
    'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
  ),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const CommonEventObjectSchema = v.pipe(
  v.partial(
    v.object({
      formInputs: v.pipe(
        v.record(v.string(), InputsSchema),
        v.description(
          'A map containing the values that a user inputs in a widget from a card or dialog. The map keys are the string IDs assigned to each widget, and the values represent inputs to the widget. For details, see [Process information inputted by users](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      hostApp: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The hostApp enum which indicates the app the add-on is invoked from. Always `CHAT` for Chat apps.',
        ),
      ),
      invokedFunction: v.pipe(
        v.string(),
        v.description(
          'Name of the invoked function associated with the widget. Only set for Chat apps.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Custom [parameters](/chat/api/reference/rest/v1/cards#ActionParameter) passed to the invoked function. Both keys and values must be strings.',
        ),
      ),
      platform: v.pipe(
        v.picklist(['UNKNOWN_PLATFORM', 'WEB', 'IOS', 'ANDROID']),
        v.description(
          'The platform enum which indicates the platform where the event originates (`WEB`, `IOS`, or `ANDROID`). Not supported by Chat apps.',
        ),
      ),
      timeZone: v.pipe(
        TimeZoneSchema,
        v.description(
          'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
        ),
      ),
      userLocale: v.pipe(
        v.string(),
        v.description(
          'The full `locale.displayName` in the format of [ISO 639 language code]-[ISO 3166 country/region code] such as "en-US".',
        ),
      ),
    }),
  ),
  v.description(
    "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes data submitted by users interacting with cards, like data entered in [dialogs](https://developers.google.com/chat/how-tos/dialogs).",
  ),
)

export type CommonEventObject = v.InferOutput<typeof CommonEventObjectSchema>

export const CompleteImportSpaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for completing the import process for a space.'),
)

export type CompleteImportSpaceRequest = v.InferOutput<typeof CompleteImportSpaceRequestSchema>

export const SpaceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          "Optional. A description of the space. For example, describe the space's discussion topic, functional purpose, or participants. Supports up to 150 characters.",
        ),
      ),
      guidelines: v.pipe(
        v.string(),
        v.description(
          "Optional. The space's rules, expectations, and etiquette. Supports up to 5,000 characters.",
        ),
      ),
    }),
  ),
  v.description('Details about the space including description and rules.'),
)

export type SpaceDetails = v.InferOutput<typeof SpaceDetailsSchema>

export const SpaceSchema = v.pipe(
  v.partial(
    v.object({
      adminInstalled: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the Chat app was installed by a Google Workspace administrator. Administrators can install a Chat app for their domain, organizational unit, or a group of users. Administrators can only install Chat apps for direct messaging between users and the app. To support admin install, your app must feature direct messaging.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Immutable. For spaces created in Chat, the time the space was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the space was created in the source in order to preserve the original creation time. Only populated in the output when `spaceType` is `GROUP_CHAT` or `SPACE`.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          "The space's display name. Required when [creating a space](https://developers.google.com/chat/api/reference/rest/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space or updating the `displayName`, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. For direct messages, this field might be empty. Supports up to 128 characters.",
        ),
      ),
      externalUserAllowed: v.pipe(
        v.boolean(),
        v.description(
          'Immutable. Whether this space permits any Google Chat user as a member. Input when creating a space in a Google Workspace organization. Omit this field when creating spaces in the following conditions: * The authenticated user uses a Google Account. By default, the space permits any Google Chat user. * The space is used to [import data to Google Chat] (https://developers.google.com/chat/api/guides/import-data-overview). Import mode spaces must only permit members from the same Google Workspace organization. For existing spaces, this field is output only.',
        ),
      ),
      importMode: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Whether this space is created in `Import Mode` as part of a data migration into Google Workspace. While spaces are being imported, they aren't visible to users until the import is complete.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Resource name of the space. Format: `spaces/{space}`'),
      ),
      singleUserBotDm: v.pipe(
        v.boolean(),
        v.description('Optional. Whether the space is a DM between a Chat app and a single human.'),
      ),
      spaceDetails: v.pipe(
        SpaceDetailsSchema,
        v.description('Details about the space including description and rules.'),
      ),
      spaceHistoryState: v.pipe(
        v.picklist(['HISTORY_STATE_UNSPECIFIED', 'HISTORY_OFF', 'HISTORY_ON']),
        v.description('The message history state for messages and threads in this space.'),
      ),
      spaceThreadingState: v.pipe(
        v.picklist([
          'SPACE_THREADING_STATE_UNSPECIFIED',
          'THREADED_MESSAGES',
          'GROUPED_MESSAGES',
          'UNTHREADED_MESSAGES',
        ]),
        v.description('Output only. The threading state in the Chat space.'),
        v.metadata({ readOnly: true }),
      ),
      spaceType: v.pipe(
        v.picklist(['SPACE_TYPE_UNSPECIFIED', 'SPACE', 'GROUP_CHAT', 'DIRECT_MESSAGE']),
        v.description(
          'The type of space. Required when creating a space or updating the space type of a space. Output only for other usage.',
        ),
      ),
      threaded: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Deprecated: Use `spaceThreadingState` instead. Whether messages are threaded in this space.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'ROOM', 'DM']),
        v.description('Output only. Deprecated: Use `space_type` instead. The type of a space.'),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A space in Google Chat. Spaces are conversations between two or more users or 1:1 messages between a user and a Chat app.',
  ),
)

export type Space = v.InferOutput<typeof SpaceSchema>

export const CompleteImportSpaceResponseSchema = v.partial(
  v.object({ space: v.pipe(SpaceSchema, v.description('The import mode space.')) }),
)

export type CompleteImportSpaceResponse = v.InferOutput<typeof CompleteImportSpaceResponseSchema>

export const CustomEmojiSchema = v.pipe(
  v.partial(
    v.object({
      uid: v.pipe(v.string(), v.description('Unique key for the custom emoji resource.')),
    }),
  ),
  v.description('Represents a custom emoji.'),
)

export type CustomEmoji = v.InferOutput<typeof CustomEmojiSchema>

export const DeletionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      deletionType: v.pipe(
        v.picklist([
          'DELETION_TYPE_UNSPECIFIED',
          'CREATOR',
          'SPACE_OWNER',
          'ADMIN',
          'APP_MESSAGE_EXPIRY',
          'CREATOR_VIA_APP',
          'SPACE_OWNER_VIA_APP',
        ]),
        v.description('Indicates who deleted the message.'),
      ),
    }),
  ),
  v.description(
    'Information about a deleted message. A message is deleted when `delete_time` is set.',
  ),
)

export type DeletionMetadata = v.InferOutput<typeof DeletionMetadataSchema>

export const EmojiSchema = v.pipe(
  v.partial(
    v.object({
      customEmoji: v.pipe(
        CustomEmojiSchema,
        v.description('Output only. A custom emoji.'),
        v.metadata({ readOnly: true }),
      ),
      unicode: v.pipe(v.string(), v.description('A basic emoji represented by a unicode string.')),
    }),
  ),
  v.description('An emoji that is used as a reaction to a message.'),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const EmojiReactionSummarySchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.pipe(EmojiSchema, v.description('Emoji associated with the reactions.')),
      reactionCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of reactions using the associated emoji.'),
      ),
    }),
  ),
  v.description('The number of people who reacted to a message with a specific emoji.'),
)

export type EmojiReactionSummary = v.InferOutput<typeof EmojiReactionSummarySchema>

export const MatchedUrlSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('Output only. The URL that was matched.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A matched URL in a Chat message. Chat apps can preview matched URLs. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
  ),
)

export type MatchedUrl = v.InferOutput<typeof MatchedUrlSchema>

export const QuotedMessageMetadataSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the quoted message was created or when the quoted message was last updated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the quoted message. Format: `spaces/{space}/messages/{message}`',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a quoted message.'),
)

export type QuotedMessageMetadata = v.InferOutput<typeof QuotedMessageMetadataSchema>

export const SlashCommandSchema = v.pipe(
  v.partial(
    v.object({
      commandId: v.pipe(v.string(), v.description('The ID of the slash command invoked.')),
    }),
  ),
  v.description(
    'A [slash command](https://developers.google.com/chat/how-tos/slash-commands) in Google Chat.',
  ),
)

export type SlashCommand = v.InferOutput<typeof SlashCommandSchema>

export const ThreadSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the thread. Example: `spaces/{space}/threads/{thread}`',
        ),
      ),
      threadKey: v.pipe(
        v.string(),
        v.description(
          'Optional. Input for creating or updating a thread. Otherwise, output only. ID for the thread. Supports up to 4000 characters. This ID is unique to the Chat app that sets it. For example, if multiple Chat apps create a message using the same thread key, the messages are posted in different threads. To reply in a thread created by a person or another Chat app, specify the thread `name` field instead.',
        ),
      ),
    }),
  ),
  v.description(
    'A thread in a Google Chat space. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread). If you specify a thread when creating a message, you can set the [`messageReplyOption`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#messagereplyoption) field to determine what happens if no matching thread is found.',
  ),
)

export type Thread = v.InferOutput<typeof ThreadSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      actionResponse: v.pipe(
        ActionResponseSchema,
        v.description(
          'Input only. Parameters that a Chat app can use to configure how its response is posted.',
        ),
      ),
      annotations: v.pipe(
        v.array(AnnotationSchema),
        v.description('Output only. Annotations associated with the `text` in this message.'),
        v.metadata({ readOnly: true }),
      ),
      argumentText: v.pipe(
        v.string(),
        v.description(
          'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
        ),
        v.metadata({ readOnly: true }),
      ),
      attachedGifs: v.pipe(
        v.array(AttachedGifSchema),
        v.description('Output only. GIF images that are attached to the message.'),
        v.metadata({ readOnly: true }),
      ),
      attachment: v.pipe(v.array(AttachmentSchema), v.description('User-uploaded attachment.')),
      cards: v.pipe(
        v.array(CardSchema),
        v.description(
          'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
        ),
        v.metadata({ deprecated: true }),
      ),
      cardsV2: v.pipe(
        v.array(CardWithIdSchema),
        v.description(
          "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
        ),
      ),
      clientAssignedMessageId: v.pipe(
        v.string(),
        v.description(
          'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
        ),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deletionMetadata: v.pipe(
        DeletionMetadataSchema,
        v.description(
          'Output only. Information about a deleted message. A message is deleted when `delete_time` is set.',
        ),
        v.metadata({ readOnly: true }),
      ),
      emojiReactionSummaries: v.pipe(
        v.array(EmojiReactionSummarySchema),
        v.description('Output only. The list of emoji reaction summaries on the message.'),
        v.metadata({ readOnly: true }),
      ),
      fallbackText: v.pipe(
        v.string(),
        v.description(
          "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
        ),
      ),
      formattedText: v.pipe(
        v.string(),
        v.description(
          "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      matchedUrl: v.pipe(
        MatchedUrlSchema,
        v.description(
          'Output only. A URL in `spaces.messages.text` that matches a link preview pattern. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
        ),
      ),
      privateMessageViewer: v.pipe(
        UserSchema,
        v.description(
          "Immutable. Input for creating a message, otherwise output only. The user that can view the message. When set, the message is private and only visible to the specified user and the Chat app. Link previews and attachments aren't supported for private messages. Only Chat apps can send private messages. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users) to send a message, the message can't be private and must omit this field. For details, see [Send private messages to Google Chat users](https://developers.google.com/chat/api/guides/v1/messages/private).",
        ),
      ),
      quotedMessageMetadata: v.pipe(
        QuotedMessageMetadataSchema,
        v.description(
          "Output only. Information about a message that's quoted by a Google Chat user in a space. Google Chat users can quote a message to reply to it.",
        ),
        v.metadata({ readOnly: true }),
      ),
      sender: v.pipe(
        UserSchema,
        v.description(
          'Output only. The user who created the message. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      slashCommand: v.pipe(
        SlashCommandSchema,
        v.description('Output only. Slash command information, if applicable.'),
        v.metadata({ readOnly: true }),
      ),
      space: v.pipe(
        SpaceSchema,
        v.description(
          'If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [space](https://developers.google.com/chat/api/reference/rest/v1/spaces) `name`.',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
        ),
      ),
      thread: v.pipe(
        ThreadSchema,
        v.description(
          'The thread the message belongs to. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread).',
        ),
      ),
      threadReply: v.pipe(
        v.boolean(),
        v.description(
          "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A message in a Google Chat space.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const DeprecatedEventSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        FormActionSchema,
        v.description(
          'For `CARD_CLICKED` interaction events, the form action data associated when a user clicks a card or dialog. To learn more, see [Read form data input by users on cards](https://developers.google.com/chat/ui/read-form-data).',
        ),
      ),
      common: v.pipe(
        CommonEventObjectSchema,
        v.description(
          "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes information submitted by users interacting with [dialogs](https://developers.google.com/chat/how-tos/dialogs), like data entered on a card.",
        ),
      ),
      configCompleteRedirectUrl: v.pipe(
        v.string(),
        v.description(
          'The URL the Chat app should redirect the user to after they have completed an authorization or configuration flow outside of Google Chat. For more information, see [Connect a Chat app with other services & tools](https://developers.google.com/chat/how-tos/connect-web-services-tools).',
        ),
      ),
      dialogEventType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'REQUEST_DIALOG', 'SUBMIT_DIALOG', 'CANCEL_DIALOG']),
        v.description(
          'The type of [dialog](https://developers.google.com/chat/how-tos/dialogs) interaction event received.',
        ),
      ),
      eventTime: v.pipe(
        v.string(),
        v.description('The timestamp indicating when the interaction event occurred.'),
      ),
      isDialogEvent: v.pipe(
        v.boolean(),
        v.description(
          'For `CARD_CLICKED` interaction events, whether the user interacted with a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
        ),
      ),
      message: v.pipe(
        MessageSchema,
        v.description('The message that triggered the interaction event, if applicable.'),
      ),
      space: v.pipe(
        SpaceSchema,
        v.description('The space in which the interaction event occurred.'),
      ),
      threadKey: v.pipe(
        v.string(),
        v.description(
          'The Chat app-defined key for the thread related to the interaction event. See [`spaces.messages.thread.threadKey`](/chat/api/reference/rest/v1/spaces.messages#Thread.FIELDS.thread_key) for more information.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          "A secret value that legacy Chat apps can use to verify if a request is from Google. Google randomly generates the token, and its value remains static. You can obtain, revoke, or regenerate the token from the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat) in the Google Cloud Console. Modern Chat apps don't use this field. It is absent from API responses and the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat).",
        ),
      ),
      type: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'MESSAGE',
          'ADDED_TO_SPACE',
          'REMOVED_FROM_SPACE',
          'CARD_CLICKED',
          'WIDGET_UPDATED',
        ]),
        v.description(
          'The type of interaction event. For details, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
        ),
      ),
      user: v.pipe(UserSchema, v.description('The user that triggered the interaction event.')),
    }),
  ),
  v.description(
    'A Google Chat app interaction event. To learn about interaction events, see [Receive and respond to interactions with your Google Chat app](https://developers.google.com/chat/api/guides/message-formats). To learn about event types and for example event payloads, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
  ),
)

export type DeprecatedEvent = v.InferOutput<typeof DeprecatedEventSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for a Google Group. Represents a [group](https://cloud.google.com/identity/docs/reference/rest/v1/groups) in Cloud Identity Groups API. Format: groups/{group}',
        ),
      ),
    }),
  ),
  v.description('A Google Group in Google Chat.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const MembershipSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Immutable. The creation time of the membership, such as when a member joined or was invited to join a space. This field is output only, except when used to import historical memberships in import mode spaces.',
        ),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Immutable. The deletion time of the membership, such as when a member left or was removed from a space. This field is output only, except when used to import historical memberships in import mode spaces.',
        ),
      ),
      groupMember: v.pipe(
        GroupSchema,
        v.description(
          "The Google Group the membership corresponds to. Only supports read operations. Other operations, like creating or updating a membership, aren't currently supported.",
        ),
      ),
      member: v.pipe(
        UserSchema,
        v.description(
          'The Google Chat user or app the membership corresponds to. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the membership, assigned by the server. Format: `spaces/{space}/members/{member}`',
        ),
      ),
      role: v.pipe(
        v.picklist(['MEMBERSHIP_ROLE_UNSPECIFIED', 'ROLE_MEMBER', 'ROLE_MANAGER']),
        v.description(
          "Optional. User's role within a Chat space, which determines their permitted actions in the space. [Developer Preview](https://developers.google.com/workspace/preview): This field can only be used as input in `UpdateMembership`.",
        ),
      ),
      state: v.pipe(
        v.picklist(['MEMBERSHIP_STATE_UNSPECIFIED', 'JOINED', 'INVITED', 'NOT_A_MEMBER']),
        v.description('Output only. State of the membership.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a membership relation in Google Chat, such as whether a user or Chat app is invited to, part of, or absent from a space.',
  ),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const ListMembershipsResponseSchema = v.partial(
  v.object({
    memberships: v.pipe(
      v.array(MembershipSchema),
      v.description('Unordered list. List of memberships in the requested (or first) page.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token that you can send as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
      ),
    ),
  }),
)

export type ListMembershipsResponse = v.InferOutput<typeof ListMembershipsResponseSchema>

export const ListMessagesResponseSchema = v.partial(
  v.object({
    messages: v.pipe(v.array(MessageSchema), v.description('List of messages.')),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
      ),
    ),
  }),
)

export type ListMessagesResponse = v.InferOutput<typeof ListMessagesResponseSchema>

export const ReactionSchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.pipe(EmojiSchema, v.description('The emoji used in the reaction.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
        ),
      ),
      user: v.pipe(
        UserSchema,
        v.description('Output only. The user who created the reaction.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A reaction to a message.'),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const ListReactionsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        "Continuation token to retrieve the next page of results. It's empty for the last page of results.",
      ),
    ),
    reactions: v.pipe(
      v.array(ReactionSchema),
      v.description('List of reactions in the requested (or first) page.'),
    ),
  }),
)

export type ListReactionsResponse = v.InferOutput<typeof ListReactionsResponseSchema>

export const ListSpacesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
      ),
    ),
    spaces: v.pipe(
      v.array(SpaceSchema),
      v.description('List of spaces in the requested (or first) page.'),
    ),
  }),
)

export type ListSpacesResponse = v.InferOutput<typeof ListSpacesResponseSchema>

export const MediaSchema = v.pipe(
  v.partial(
    v.object({ resourceName: v.pipe(v.string(), v.description('Name of the media resource.')) }),
  ),
  v.description('Media resource.'),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const SetUpSpaceRequestSchema = v.partial(
  v.object({
    memberships: v.pipe(
      v.array(MembershipSchema),
      v.description(
        "Optional. The Google Chat users to invite to join the space. Omit the calling user, as they are added automatically. The set currently allows up to 20 memberships (in addition to the caller). The `Membership.member` field must contain a `user` with `name` populated (format: `users/{user}`) and `type` set to `User.Type.HUMAN`. You can only add human users when setting up a space (adding Chat apps is only supported for direct message setup with the calling app). You can also add members using the user's email as an alias for {user}. For example, the `user.name` can be `users/example@gmail.com`.\" To invite Gmail users or users from external Google Workspace domains, user's email must be used for `{user}`. Optional when setting `Space.spaceType` to `SPACE`. Required when setting `Space.spaceType` to `GROUP_CHAT`, along with at least two memberships. Required when setting `Space.spaceType` to `DIRECT_MESSAGE` with a human user, along with exactly one membership. Must be empty when creating a 1:1 conversation between a human and the calling Chat app (when setting `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`).",
      ),
    ),
    requestId: v.pipe(
      v.string(),
      v.description(
        'Optional. A unique identifier for this request. A random UUID is recommended. Specifying an existing request ID returns the space created with that ID instead of creating a new space. Specifying an existing request ID from the same Chat app with a different authenticated user returns an error.',
      ),
    ),
    space: v.pipe(
      SpaceSchema,
      v.description(
        "Required. The `Space.spaceType` field is required. To create a space, set `Space.spaceType` to `SPACE` and set `Space.displayName`. If you receive the error message `ALREADY_EXISTS` when setting up a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. To create a group chat, set `Space.spaceType` to `GROUP_CHAT`. Don't set `Space.displayName`. To create a 1:1 conversation between humans, set `Space.spaceType` to `DIRECT_MESSAGE` and set `Space.singleUserBotDm` to `false`. Don't set `Space.displayName` or `Space.spaceDetails`. To create an 1:1 conversation between a human and the calling Chat app, set `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`. Don't set `Space.displayName` or `Space.spaceDetails`. If a `DIRECT_MESSAGE` space already exists, that space is returned instead of creating a new space.",
      ),
    ),
  }),
)

export type SetUpSpaceRequest = v.InferOutput<typeof SetUpSpaceRequestSchema>

export const UploadAttachmentRequestSchema = v.partial(
  v.object({
    filename: v.pipe(
      v.string(),
      v.description('Required. The filename of the attachment, including the file extension.'),
    ),
  }),
)

export type UploadAttachmentRequest = v.InferOutput<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = v.partial(
  v.object({
    attachmentDataRef: v.pipe(
      AttachmentDataRefSchema,
      v.description('Reference to the uploaded attachment.'),
    ),
  }),
)

export type UploadAttachmentResponse = v.InferOutput<typeof UploadAttachmentResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ resourceName: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MediaSchema,
})

export const getV1SpacesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSpacesResponseSchema,
})

export const postV1SpacesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
    }),
  ),
  json: SpaceSchema,
  response: SpaceSchema,
})

export const getV1SpacesFindDirectMessageHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: SpaceSchema,
})

export const postV1SpacesSetupHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetUpSpaceRequestSchema,
  response: SpaceSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AttachmentSchema,
})

export const putV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      updateMask: v.string(),
    }),
  ),
  json: MessageSchema,
  response: MessageSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      updateMask: v.string(),
    }),
  ),
  json: MessageSchema,
  response: MessageSchema,
})

export const postV1NameCompleteImportHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CompleteImportSpaceRequestSchema,
  response: CompleteImportSpaceResponseSchema,
})

export const postV1ParentAttachmentsUploadHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UploadAttachmentResponseSchema,
})

export const getV1ParentMembersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showGroups: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showInvited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListMembershipsResponseSchema,
})

export const postV1ParentMembersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MembershipSchema,
  response: MembershipSchema,
})

export const getV1ParentMessagesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListMessagesResponseSchema,
})

export const postV1ParentMessagesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      messageId: v.string(),
      messageReplyOption: v.picklist([
        'MESSAGE_REPLY_OPTION_UNSPECIFIED',
        'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD',
        'REPLY_MESSAGE_OR_FAIL',
      ]),
      requestId: v.string(),
      threadKey: v.string(),
    }),
  ),
  json: MessageSchema,
  response: MessageSchema,
})

export const getV1ParentReactionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReactionsResponseSchema,
})

export const postV1ParentReactionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReactionSchema,
  response: ReactionSchema,
})
