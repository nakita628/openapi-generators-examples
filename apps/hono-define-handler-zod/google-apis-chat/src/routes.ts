import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionParameterSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The name of the parameter for the action script.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the parameter.' }).exactOptional(),
  })
  .meta({
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters.',
  })

export type ActionParameter = z.infer<typeof ActionParameterSchema>

export const ActionStatusSchema = z
  .object({
    statusCode: z
      .enum([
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
      ])
      .meta({ description: 'The status code.' })
      .exactOptional(),
    userFacingMessage: z
      .string()
      .meta({
        description:
          'The message to send users about the status of their request. If unset, a generic message based on the `status_code` is sent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
  })

export type ActionStatus = z.infer<typeof ActionStatusSchema>

export const GoogleAppsCardV1ActionParameterSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The name of the parameter for the action script.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the parameter.' }).exactOptional(),
  })
  .meta({
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze one day, or snooze next week. You might use `action method = snooze()`, passing the snooze type and snooze time in the list of string parameters. To learn more, see [`CommonEventObject`](https://developers.google.com/chat/api/reference/rest/v1/Event#commoneventobject). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1ActionParameter = z.infer<typeof GoogleAppsCardV1ActionParameterSchema>

export const GoogleAppsCardV1ActionSchema = z
  .object({
    function: z
      .string()
      .meta({
        description:
          'A custom function to invoke when the containing element is clicked or othrwise activated. For example usage, see [Create interactive cards](https://developers.google.com/chat/how-tos/cards-onclick).',
      })
      .exactOptional(),
    interaction: z
      .enum(['INTERACTION_UNSPECIFIED', 'OPEN_DIALOG'])
      .meta({
        description:
          "Optional. Required when opening a [dialog](https://developers.google.com/chat/how-tos/dialogs). What to do in response to an interaction with a user, such as a user clicking a button in a card message. If unspecified, the app responds by executing an `action`—like opening a link or running a function—as normal. By specifying an `interaction`, the app can respond in special interactive ways. For example, by setting `interaction` to `OPEN_DIALOG`, the app can open a [dialog](https://developers.google.com/chat/how-tos/dialogs). When specified, a loading indicator isn't shown. If specified for an add-on, the entire card is stripped and nothing is shown in the client. [Google Chat apps](https://developers.google.com/chat):",
      })
      .exactOptional(),
    loadIndicator: z
      .enum(['SPINNER', 'NONE'])
      .meta({
        description:
          'Specifies the loading indicator that the action displays while making the call to the action.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleAppsCardV1ActionParameterSchema)
      .meta({ description: 'List of action parameters.' })
      .exactOptional(),
    persistValues: z
      .boolean()
      .meta({
        description:
          "Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. To let the user make changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `NONE`. For [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create) in Chat apps, you must also set the action's [`ResponseType`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#responsetype) to `UPDATE_MESSAGE` and use the same [`card_id`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages#CardWithId) from the card that contained the action. If `false`, the form values are cleared when the action is triggered. To prevent the user from making changes while the action is being processed, set [`LoadIndicator`](https://developers.google.com/workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) to `SPINNER`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An action that describes the behavior when the form is submitted. For example, you can invoke an Apps Script script to handle the form. If the action is triggered, the form values are sent to the server. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1Action = z.infer<typeof GoogleAppsCardV1ActionSchema>

export const GoogleAppsCardV1OpenLinkSchema = z
  .object({
    onClose: z
      .enum(['NOTHING', 'RELOAD'])
      .meta({
        description:
          'Whether the client forgets about a link after opening it, or observes it until the window closes. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      })
      .exactOptional(),
    openAs: z
      .enum(['FULL_SIZE', 'OVERLAY'])
      .meta({
        description:
          'How to open a link. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL to open.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents an `onClick` event that opens a hyperlink. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1OpenLink = z.infer<typeof GoogleAppsCardV1OpenLinkSchema>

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
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  })

export type Color = z.infer<typeof ColorSchema>

export const GoogleAppsCardV1IconSchema = z
  .object({
    altText: z
      .string()
      .meta({
        description:
          "Optional. A description of the icon used for accessibility. If unspecified, the default value `Button` is provided. As a best practice, you should set a helpful description for what the icon displays, and if applicable, what it does. For example, `A user's account portrait`, or `Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat`. If the icon is set in a `Button`, the `altText` appears as helper text when the user hovers over the button. However, if the button also sets `text`, the icon's `altText` is ignored.",
      })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({
        description:
          'Display a custom icon hosted at an HTTPS URL. For example: ``` "iconUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png" ``` Supported file types include `.png` and `.jpg`.',
      })
      .exactOptional(),
    imageType: z
      .enum(['SQUARE', 'CIRCLE'])
      .meta({
        description:
          'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a built-in icon.',
      })
      .exactOptional(),
    knownIcon: z
      .string()
      .meta({
        description:
          'Display one of the built-in icons provided by Google Workspace. For example, to display an airplane icon, specify `AIRPLANE`. For a bus, specify `BUS`. For a full list of supported icons, see [built-in icons](https://developers.google.com/chat/format-messages#builtinicons).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An icon displayed in a widget on a card. For an example in Google Chat apps, see [Icon](https://developers.google.com/chat/ui/widgets/icon). Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1Icon = z.infer<typeof GoogleAppsCardV1IconSchema>

export const GoogleAppsCardV1CardHeaderSchema = z
  .object({
    imageAltText: z
      .string()
      .meta({ description: "The alternative text of this image that's used for accessibility." })
      .exactOptional(),
    imageType: z
      .enum(['SQUARE', 'CIRCLE'])
      .meta({
        description:
          'The shape used to crop the image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'The HTTPS URL of the image in the card header.' })
      .exactOptional(),
    subtitle: z
      .string()
      .meta({
        description:
          'The subtitle of the card header. If specified, appears on its own line below the `title`.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Required. The title of the card header. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a card header. For an example in Google Chat apps, see [Card header](https://developers.google.com/chat/ui/widgets/card-header). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1CardHeader = z.infer<typeof GoogleAppsCardV1CardHeaderSchema>

export const GoogleAppsCardV1DateTimePickerSchema = z
  .object({
    label: z
      .string()
      .meta({
        description:
          'The text that prompts users to input a date, a time, or a date and time. For example, if users are scheduling an appointment, use a label such as `Appointment date` or `Appointment date and time`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name by which the `DateTimePicker` is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
    onChangeAction: GoogleAppsCardV1ActionSchema.meta({
      description:
        'Triggered when the user clicks **Save** or **Clear** from the `DateTimePicker` interface.',
    }).exactOptional(),
    timezoneOffsetDate: z
      .int32()
      .meta({
        description:
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If unset, the value defaults to the user's time zone setting.",
      })
      .exactOptional(),
    type: z
      .enum(['DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY'])
      .meta({
        description: 'Whether the widget supports inputting a date, a time, or the date and time.',
      })
      .exactOptional(),
    valueMsEpoch: z
      .string()
      .meta({
        description:
          'The default value displayed in the widget, in milliseconds since [Unix epoch time](https://en.wikipedia.org/wiki/Unix_time). Specify the value based on the type of picker (`DateTimePickerType`): * `DATE_AND_TIME`: a calendar date and time in UTC. For example, to represent January 1, 2023 at 12:00 PM UTC, use `1672574400000`. * `DATE_ONLY`: a calendar date at 00:00:00 UTC. For example, to represent January 1, 2023, use `1672531200000`. * `TIME_ONLY`: a time in UTC. For example, to represent 12:00 PM, use `43200000` (or `12 * 60 * 60 * 1000`).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Lets users input a date, a time, or both a date and a time. For an example in Google Chat apps, see [Date time picker](https://developers.google.com/chat/ui/widgets/date-time-picker). Users can input text or use the picker to select dates and times. If users input an invalid date or time, the picker shows an error that prompts users to input the information correctly. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1DateTimePicker = z.infer<typeof GoogleAppsCardV1DateTimePickerSchema>

export const GoogleAppsCardV1SwitchControlSchema = z
  .object({
    controlType: z
      .enum(['SWITCH', 'CHECKBOX', 'CHECK_BOX'])
      .meta({
        description:
          'How the switch appears in the user interface. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name by which the switch widget is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
    onChangeAction: GoogleAppsCardV1ActionSchema.meta({
      description:
        'The action to perform when the switch state is changed, such as what function to run.',
    }).exactOptional(),
    selected: z
      .boolean()
      .meta({ description: 'When `true`, the switch is selected.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Either a toggle-style switch or a checkbox inside a `decoratedText` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Only supported in the `decoratedText` widget.',
  })

export type GoogleAppsCardV1SwitchControl = z.infer<typeof GoogleAppsCardV1SwitchControlSchema>

export const GoogleAppsCardV1SelectionItemSchema = z
  .object({
    bottomText: z
      .string()
      .meta({
        description:
          "For multiselect menus, a text description or label that's displayed below the item's `text` field.",
      })
      .exactOptional(),
    selected: z
      .boolean()
      .meta({
        description:
          'Whether the item is selected by default. If the selection input only accepts one value (such as for radio buttons or a dropdown menu), only set this field for one item.',
      })
      .exactOptional(),
    startIconUri: z
      .string()
      .meta({
        description:
          "For multiselect menus, the URL for the icon displayed next to the item's `text` field. Supports PNG and JPEG files. Must be an `HTTPS` URL. For example, `https://developers.google.com/chat/images/quickstart-app-avatar.png`.",
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text that identifies or describes the item to users.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value associated with this item. The client should use this as a form input value. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An item that users can select in a selection input, such as a checkbox or switch. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1SelectionItem = z.infer<typeof GoogleAppsCardV1SelectionItemSchema>

export const SpaceDataSourceSchema = z
  .object({
    defaultToCurrentSpace: z
      .boolean()
      .meta({
        description:
          'If set to `true`, the multiselect menu selects the current Google Chat space as an item by default.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A data source that populates Google Chat spaces as selection items for a multiselect menu. Only populates spaces that the user is a member of. [Google Chat apps](https://developers.google.com/chat):',
  })

export type SpaceDataSource = z.infer<typeof SpaceDataSourceSchema>

export const ChatClientDataSourceMarkupSchema = z
  .object({
    spaceDataSource: SpaceDataSourceSchema.meta({
      description: 'Google Chat spaces that the user is a member of.',
    }).exactOptional(),
  })
  .meta({
    description:
      "For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Chat. The data source populates selection items for the multiselect menu. For example, a user can select Google Chat spaces that they're a member of. [Google Chat apps](https://developers.google.com/chat):",
  })

export type ChatClientDataSourceMarkup = z.infer<typeof ChatClientDataSourceMarkupSchema>

export const HostAppDataSourceMarkupSchema = z
  .object({
    chatDataSource: ChatClientDataSourceMarkupSchema.meta({
      description: 'A data source from Google Chat.',
    }).exactOptional(),
  })
  .meta({
    description:
      'For a `SelectionInput` widget that uses a multiselect menu, a data source from a Google Workspace application. The data source populates selection items for the multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  })

export type HostAppDataSourceMarkup = z.infer<typeof HostAppDataSourceMarkupSchema>

export const GoogleAppsCardV1PlatformDataSourceSchema = z
  .object({
    commonDataSource: z
      .enum(['UNKNOWN', 'USER'])
      .meta({
        description:
          'A data source shared by all Google Workspace applications, such as users in a Google Workspace organization.',
      })
      .exactOptional(),
    hostAppDataSource: HostAppDataSourceMarkupSchema.meta({
      description:
        "A data source that's unique to a Google Workspace host application, such spaces in Google Chat.",
    }).exactOptional(),
  })
  .meta({
    description:
      'For a `SelectionInput` widget that uses a multiselect menu, a data source from Google Workspace. Used to populate items in a multiselect menu. [Google Chat apps](https://developers.google.com/chat):',
  })

export type GoogleAppsCardV1PlatformDataSource = z.infer<
  typeof GoogleAppsCardV1PlatformDataSourceSchema
>

export const GoogleAppsCardV1SelectionInputSchema = z
  .object({
    externalDataSource: GoogleAppsCardV1ActionSchema.meta({
      description: 'An external data source, such as a relational data base.',
    }).exactOptional(),
    items: z
      .array(GoogleAppsCardV1SelectionItemSchema)
      .meta({
        description:
          'An array of selectable items. For example, an array of radio buttons or checkboxes. Supports up to 100 items.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'The text that appears above the selection input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if users are selecting the urgency of a work ticket from a drop-down menu, the label might be "Urgency" or "Select urgency".',
      })
      .exactOptional(),
    multiSelectMaxSelectedItems: z
      .int32()
      .meta({
        description:
          'For multiselect menus, the maximum number of items that a user can select. Minimum value is 1 item. If unspecified, defaults to 3 items.',
      })
      .exactOptional(),
    multiSelectMinQueryLength: z
      .int32()
      .meta({
        description:
          'For multiselect menus, the number of text characters that a user inputs before the Chat app queries autocomplete and displays suggested items in the menu. If unspecified, defaults to 0 characters for static data sources and 3 characters for external data sources.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name that identifies the selection input in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
    onChangeAction: GoogleAppsCardV1ActionSchema.meta({
      description:
        'If specified, the form is submitted when the selection changes. If not specified, you must specify a separate button that submits the form. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
    }).exactOptional(),
    platformDataSource: GoogleAppsCardV1PlatformDataSourceSchema.meta({
      description: 'A data source from Google Workspace.',
    }).exactOptional(),
    type: z
      .enum(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN', 'MULTI_SELECT'])
      .meta({
        description:
          'The type of items that are displayed to users in a `SelectionInput` widget. Selection types support different types of interactions. For example, users can select one or more checkboxes, but they can only select one value from a dropdown menu.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A widget that creates one or more UI items that users can select. For example, a dropdown menu or checkboxes. You can use this widget to collect data that can be predicted or enumerated. For an example in Google Chat apps, see [Selection input](https://developers.google.com/chat/ui/widgets/selection-input). Chat apps can process the value of items that users select or input. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). To collect undefined or abstract data from users, use the TextInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1SelectionInput = z.infer<typeof GoogleAppsCardV1SelectionInputSchema>

export const GoogleAppsCardV1SuggestionItemSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          'The value of a suggested input to a text input field. This is equivalent to what users enter themselves.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'One suggested value that users can enter in a text input field. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1SuggestionItem = z.infer<typeof GoogleAppsCardV1SuggestionItemSchema>

export const GoogleAppsCardV1SuggestionsSchema = z
  .object({
    items: z
      .array(GoogleAppsCardV1SuggestionItemSchema)
      .meta({
        description:
          'A list of suggestions used for autocomplete recommendations in text input fields.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  })

export type GoogleAppsCardV1Suggestions = z.infer<typeof GoogleAppsCardV1SuggestionsSchema>

export const GoogleAppsCardV1TextInputSchema = z
  .object({
    autoCompleteAction: GoogleAppsCardV1ActionSchema.meta({
      description:
        'Optional. Specify what action to take when the text input field provides suggestions to users who interact with it. If unspecified, the suggestions are set by `initialSuggestions` and are processed by the client. If specified, the app takes the action specified here, such as running a custom function. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
    }).exactOptional(),
    hintText: z
      .string()
      .meta({
        description:
          'Text that appears below the text input field meant to assist users by prompting them to enter a certain value. This text is always visible. Required if `label` is unspecified. Otherwise, optional.',
      })
      .exactOptional(),
    initialSuggestions: GoogleAppsCardV1SuggestionsSchema.meta({
      description:
        "Suggested values that users can enter. These values appear when users click inside the text input field. As users type, the suggested values dynamically filter to match what the users have typed. For example, a text input field for programming language might suggest Java, JavaScript, Python, and C++. When users start typing `Jav`, the list of suggestions filters to show just `Java` and `JavaScript`. Suggested values help guide users to enter values that your app can make sense of. When referring to JavaScript, some users might enter `javascript` and others `java script`. Suggesting `JavaScript` can standardize how users interact with your app. When specified, `TextInput.type` is always `SINGLE_LINE`, even if it's set to `MULTIPLE_LINE`. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
    }).exactOptional(),
    label: z
      .string()
      .meta({
        description:
          "The text that appears above the text input field in the user interface. Specify text that helps the user enter the information your app needs. For example, if you are asking someone's name, but specifically need their surname, write `surname` instead of `name`. Required if `hintText` is unspecified. Otherwise, optional.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name by which the text input is identified in a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
    onChangeAction: GoogleAppsCardV1ActionSchema.meta({
      description:
        'What to do when a change occurs in the text input field. For example, a user adding to the field or deleting text. Examples of actions to take include running a custom function or opening a [dialog](https://developers.google.com/chat/how-tos/dialogs) in Google Chat.',
    }).exactOptional(),
    placeholderText: z
      .string()
      .meta({
        description:
          'Text that appears in the text input field when the field is empty. Use this text to prompt users to enter a value. For example, `Enter a number from 0 to 100`. [Google Chat apps](https://developers.google.com/chat):',
      })
      .exactOptional(),
    type: z
      .enum(['SINGLE_LINE', 'MULTIPLE_LINE'])
      .meta({
        description:
          'How a text input field appears in the user interface. For example, whether the field is single or multi-line.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value entered by a user, returned as part of a form input event. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A field in which users can enter text. Supports suggestions and on-change actions. For an example in Google Chat apps, see [Text input](https://developers.google.com/chat/ui/widgets/text-input). Chat apps receive and can process the value of entered text during form input events. For details about working with form inputs, see [Receive form data](https://developers.google.com/chat/ui/read-form-data). When you need to collect undefined or abstract data from users, use a text input. To collect defined or enumerated data from users, use the SelectionInput widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1TextInput = z.infer<typeof GoogleAppsCardV1TextInputSchema>

export const GoogleAppsCardV1TextParagraphSchema = z
  .object({
    text: z.string().meta({ description: "The text that's shown in the widget." }).exactOptional(),
  })
  .meta({
    description:
      'A paragraph of text that supports formatting. For an example in Google Chat apps, see [Text paragraph](https://developers.google.com/chat/ui/widgets/text-paragraph). For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1TextParagraph = z.infer<typeof GoogleAppsCardV1TextParagraphSchema>

export const GoogleAppsCardV1DividerSchema = z
  .object({})
  .meta({
    description:
      'Displays a divider between widgets as a horizontal line. For an example in Google Chat apps, see [Divider](https://developers.google.com/chat/ui/widgets/divider). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a divider: ``` "divider": {} ```',
  })

export type GoogleAppsCardV1Divider = z.infer<typeof GoogleAppsCardV1DividerSchema>

export const GoogleAppsCardV1BorderStyleSchema = z
  .object({
    cornerRadius: z
      .int32()
      .meta({ description: 'The corner radius for the border.' })
      .exactOptional(),
    strokeColor: ColorSchema.meta({
      description: 'The colors to use when the type is `BORDER_TYPE_STROKE`.',
    }).exactOptional(),
    type: z
      .enum(['BORDER_TYPE_UNSPECIFIED', 'NO_BORDER', 'STROKE'])
      .meta({ description: 'The border type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The style options for the border of a card or widget, including the border type and color. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1BorderStyle = z.infer<typeof GoogleAppsCardV1BorderStyleSchema>

export const GoogleAppsCardV1ImageCropStyleSchema = z
  .object({
    aspectRatio: z
      .number()
      .meta({
        description:
          'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`. For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
      })
      .exactOptional(),
    type: z
      .enum([
        'IMAGE_CROP_TYPE_UNSPECIFIED',
        'SQUARE',
        'CIRCLE',
        'RECTANGLE_CUSTOM',
        'RECTANGLE_4_3',
      ])
      .meta({ description: 'The crop type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the crop style applied to an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, here\'s how to apply a 16:9 aspect ratio: ``` cropStyle { "type": "RECTANGLE_CUSTOM", "aspectRatio": 16/9 } ```',
  })

export type GoogleAppsCardV1ImageCropStyle = z.infer<typeof GoogleAppsCardV1ImageCropStyleSchema>

export const GoogleAppsCardV1ImageComponentSchema = z
  .object({
    altText: z
      .string()
      .meta({ description: 'The accessibility label for the image.' })
      .exactOptional(),
    borderStyle: GoogleAppsCardV1BorderStyleSchema.meta({
      description: 'The border style to apply to the image.',
    }).exactOptional(),
    cropStyle: GoogleAppsCardV1ImageCropStyleSchema.meta({
      description: 'The crop style to apply to the image.',
    }).exactOptional(),
    imageUri: z.string().meta({ description: 'The image URL.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1ImageComponent = z.infer<typeof GoogleAppsCardV1ImageComponentSchema>

export const GoogleAppsCardV1GridItemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "A user-specified identifier for this grid item. This identifier is returned in the parent grid's `onClick` callback parameters.",
      })
      .exactOptional(),
    image: GoogleAppsCardV1ImageComponentSchema.meta({
      description: 'The image that displays in the grid item.',
    }).exactOptional(),
    layout: z
      .enum(['GRID_ITEM_LAYOUT_UNSPECIFIED', 'TEXT_BELOW', 'TEXT_ABOVE'])
      .meta({ description: 'The layout to use for the grid item.' })
      .exactOptional(),
    subtitle: z.string().meta({ description: "The grid item's subtitle." }).exactOptional(),
    title: z.string().meta({ description: "The grid item's title." }).exactOptional(),
  })
  .meta({
    description:
      'Represents an item in a grid layout. Items can contain text, an image, or both text and an image. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1GridItem = z.infer<typeof GoogleAppsCardV1GridItemSchema>

type GoogleAppsCardV1CardType = {
  cardActions?: z.infer<typeof GoogleAppsCardV1CardActionSchema>[]
  displayStyle?: 'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'
  fixedFooter?: z.infer<typeof GoogleAppsCardV1CardFixedFooterSchema>
  header?: z.infer<typeof GoogleAppsCardV1CardHeaderSchema>
  name?: string
  peekCardHeader?: z.infer<typeof GoogleAppsCardV1CardHeaderSchema>
  sectionDividerStyle?: 'DIVIDER_STYLE_UNSPECIFIED' | 'SOLID_DIVIDER' | 'NO_DIVIDER'
  sections?: z.infer<typeof GoogleAppsCardV1SectionSchema>[]
}

export const GoogleAppsCardV1CardSchema: z.ZodType<GoogleAppsCardV1CardType> = z
  .object({
    cardActions: z
      .array(z.lazy(() => GoogleAppsCardV1CardActionSchema))
      .meta({
        description:
          'The card\'s actions. Actions are added to the card\'s toolbar menu. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons): For example, the following JSON constructs a card action menu with `Settings` and `Send Feedback` options: ``` "card_actions": [ { "actionLabel": "Settings", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      })
      .exactOptional(),
    displayStyle: z
      .enum(['DISPLAY_STYLE_UNSPECIFIED', 'PEEK', 'REPLACE'])
      .meta({
        description:
          'In Google Workspace Add-ons, sets the display properties of the `peekCardHeader`. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      })
      .exactOptional(),
    fixedFooter: z
      .lazy(() => GoogleAppsCardV1CardFixedFooterSchema)
      .meta({
        description:
          'The fixed footer shown at the bottom of this card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
      })
      .exactOptional(),
    header: GoogleAppsCardV1CardHeaderSchema.meta({
      description:
        'The header of the card. A header usually contains a leading image and a title. Headers always appear at the top of a card.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the card. Used as a card identifier in card navigation. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      })
      .exactOptional(),
    peekCardHeader: GoogleAppsCardV1CardHeaderSchema.meta({
      description:
        'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
    }).exactOptional(),
    sectionDividerStyle: z
      .enum(['DIVIDER_STYLE_UNSPECIFIED', 'SOLID_DIVIDER', 'NO_DIVIDER'])
      .meta({ description: 'The divider style between sections.' })
      .exactOptional(),
    sections: z
      .array(z.lazy(() => GoogleAppsCardV1SectionSchema))
      .meta({
        description:
          'Contains a collection of widgets. Each section has its own, optional header. Sections are visually separated by a line divider. For an example in Google Chat apps, see [Card section](https://developers.google.com/chat/ui/widgets/card-section).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A card interface displayed in a Google Chat message or Google Workspace Add-on. Cards support a defined layout, interactive UI elements like buttons, and rich media like images. Use cards to present detailed information, gather information from users, and guide users to take a next step. [Card builder](https://addons.gsuite.google.com/uikit/builder) To learn how to build cards, see the following documentation: * For Google Chat apps, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). * For Google Workspace Add-ons, see [Card-based interfaces](https://developers.google.com/apps-script/add-ons/concepts/cards). **Example: Card message for a Google Chat app** ![Example contact card](https://developers.google.com/chat/images/card_api_reference.png) To create the sample card message in Google Chat, use the following JSON: ``` { "cardsV2": [ { "cardId": "unique-card-id", "card": { "header": { "title": "Sasha", "subtitle": "Software Engineer", "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "imageType": "CIRCLE", "imageAltText": "Avatar for Sasha", }, "sections": [ { "header": "Contact Info", "collapsible": true, "uncollapsibleWidgetsCount": 1, "widgets": [ { "decoratedText": { "startIcon": { "knownIcon": "EMAIL", }, "text": "sasha@example.com", } }, { "decoratedText": { "startIcon": { "knownIcon": "PERSON", }, "text": "Online", }, }, { "decoratedText": { "startIcon": { "knownIcon": "PHONE", }, "text": "+1 (555) 555-1234", } }, { "buttonList": { "buttons": [ { "text": "Share", "onClick": { "openLink": { "url": "https://example.com/share", } } }, { "text": "Edit", "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT", } ], } } }, ], } }, ], }, ], }, } ], } ```',
  })

export type GoogleAppsCardV1Card = z.infer<typeof GoogleAppsCardV1CardSchema>

type GoogleAppsCardV1CardActionType = {
  actionLabel?: string
  onClick?: z.infer<typeof GoogleAppsCardV1OnClickSchema>
}

export const GoogleAppsCardV1CardActionSchema: z.ZodType<GoogleAppsCardV1CardActionType> = z
  .object({
    actionLabel: z
      .string()
      .meta({ description: 'The label that displays as the action menu item.' })
      .exactOptional(),
    onClick: z
      .lazy(() => GoogleAppsCardV1OnClickSchema)
      .meta({ description: 'The `onClick` action for this action item.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
  })

export type GoogleAppsCardV1CardAction = z.infer<typeof GoogleAppsCardV1CardActionSchema>

type GoogleAppsCardV1OnClickType = {
  action?: z.infer<typeof GoogleAppsCardV1ActionSchema>
  card?: z.infer<typeof GoogleAppsCardV1CardSchema>
  openDynamicLinkAction?: z.infer<typeof GoogleAppsCardV1ActionSchema>
  openLink?: z.infer<typeof GoogleAppsCardV1OpenLinkSchema>
}

export const GoogleAppsCardV1OnClickSchema: z.ZodType<GoogleAppsCardV1OnClickType> = z
  .object({
    action: GoogleAppsCardV1ActionSchema.meta({
      description: 'If specified, an action is triggered by this `onClick`.',
    }).exactOptional(),
    card: z
      .lazy(() => GoogleAppsCardV1CardSchema)
      .meta({
        description:
          'A new card is pushed to the card stack after clicking if specified. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
      })
      .exactOptional(),
    openDynamicLinkAction: GoogleAppsCardV1ActionSchema.meta({
      description:
        'An add-on triggers this action when the action needs to open a link. This differs from the `open_link` above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back. [Google Workspace Add-ons](https://developers.google.com/workspace/add-ons):',
    }).exactOptional(),
    openLink: GoogleAppsCardV1OpenLinkSchema.meta({
      description: 'If specified, this `onClick` triggers an open link action.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents how to respond when users click an interactive element on a card, such as a button. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1OnClick = z.infer<typeof GoogleAppsCardV1OnClickSchema>

type GoogleAppsCardV1CardFixedFooterType = {
  primaryButton?: z.infer<typeof GoogleAppsCardV1ButtonSchema>
  secondaryButton?: z.infer<typeof GoogleAppsCardV1ButtonSchema>
}

export const GoogleAppsCardV1CardFixedFooterSchema: z.ZodType<GoogleAppsCardV1CardFixedFooterType> =
  z
    .object({
      primaryButton: z
        .lazy(() => GoogleAppsCardV1ButtonSchema)
        .meta({
          description:
            'The primary button of the fixed footer. The button must be a text button with text and color set.',
        })
        .exactOptional(),
      secondaryButton: z
        .lazy(() => GoogleAppsCardV1ButtonSchema)
        .meta({
          description:
            'The secondary button of the fixed footer. The button must be a text button with text and color set. If `secondaryButton` is set, you must also set `primaryButton`.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A persistent (sticky) footer that that appears at the bottom of the card. Setting `fixedFooter` without specifying a `primaryButton` or a `secondaryButton` causes an error. For Chat apps, you can use fixed footers in [dialogs](https://developers.google.com/chat/how-tos/dialogs), but not [card messages](https://developers.google.com/chat/api/guides/v1/messages/create#create). For an example in Google Chat apps, see [Card footer](https://developers.google.com/chat/ui/widgets/card-fixed-footer). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
    })

export type GoogleAppsCardV1CardFixedFooter = z.infer<typeof GoogleAppsCardV1CardFixedFooterSchema>

type GoogleAppsCardV1ButtonType = {
  altText?: string
  color?: z.infer<typeof ColorSchema>
  disabled?: boolean
  icon?: z.infer<typeof GoogleAppsCardV1IconSchema>
  onClick?: z.infer<typeof GoogleAppsCardV1OnClickSchema>
  text?: string
}

export const GoogleAppsCardV1ButtonSchema: z.ZodType<GoogleAppsCardV1ButtonType> = z
  .object({
    altText: z
      .string()
      .meta({
        description:
          'The alternative text that\'s used for accessibility. Set descriptive text that lets users know what the button does. For example, if a button opens a hyperlink, you might write: "Opens a new browser tab and navigates to the Google Chat developer documentation at https://developers.google.com/chat".',
      })
      .exactOptional(),
    color: ColorSchema.meta({
      description:
        'If set, the button is filled with a solid background color and the font color changes to maintain contrast with the background color. For example, setting a blue background likely results in white text. If unset, the image background is white and the font color is blue. For red, green, and blue, the value of each field is a `float` number that you can express in either of two ways: as a number between 0 and 255 divided by 255 (153/255), or as a value between 0 and 1 (0.6). 0 represents the absence of a color and 1 or 255/255 represent the full presence of that color on the RGB scale. Optionally set `alpha`, which sets a level of transparency using this equation: ``` pixel color = alpha * (this color) + (1.0 - alpha) * (background color) ``` For `alpha`, a value of `1` corresponds with a solid color, and a value of `0` corresponds with a completely transparent color. For example, the following color represents a half transparent red: ``` "color": { "red": 1, "green": 0, "blue": 0, "alpha": 0.5 } ```',
    }).exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          "If `true`, the button is displayed in an inactive state and doesn't respond to user actions.",
      })
      .exactOptional(),
    icon: GoogleAppsCardV1IconSchema.meta({
      description:
        'The icon image. If both `icon` and `text` are set, then the icon appears before the text.',
    }).exactOptional(),
    onClick: z
      .lazy(() => GoogleAppsCardV1OnClickSchema)
      .meta({
        description:
          'Required. The action to perform when a user clicks the button, such as opening a hyperlink or running a custom function.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The text displayed inside the button.' }).exactOptional(),
  })
  .meta({
    description:
      'A text, icon, or text and icon button that users can click. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). To make an image a clickable button, specify an `Image` (not an `ImageComponent`) and set an `onClick` action. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1Button = z.infer<typeof GoogleAppsCardV1ButtonSchema>

type GoogleAppsCardV1SectionType = {
  collapsible?: boolean
  header?: string
  uncollapsibleWidgetsCount?: number
  widgets?: z.infer<typeof GoogleAppsCardV1WidgetSchema>[]
}

export const GoogleAppsCardV1SectionSchema: z.ZodType<GoogleAppsCardV1SectionType> = z
  .object({
    collapsible: z
      .boolean()
      .meta({
        description:
          'Indicates whether this section is collapsible. Collapsible sections hide some or all widgets, but users can expand the section to reveal the hidden widgets by clicking **Show more**. Users can hide the widgets again by clicking **Show less**. To determine which widgets are hidden, specify `uncollapsibleWidgetsCount`.',
      })
      .exactOptional(),
    header: z
      .string()
      .meta({
        description:
          'Text that appears at the top of a section. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      })
      .exactOptional(),
    uncollapsibleWidgetsCount: z
      .int32()
      .meta({
        description:
          'The number of uncollapsible widgets which remain visible even when a section is collapsed. For example, when a section contains five widgets and the `uncollapsibleWidgetsCount` is set to `2`, the first two widgets are always shown and the last three are collapsed by default. The `uncollapsibleWidgetsCount` is taken into account only when `collapsible` is `true`.',
      })
      .exactOptional(),
    widgets: z
      .array(z.lazy(() => GoogleAppsCardV1WidgetSchema))
      .meta({ description: 'All the widgets in the section. Must contain at least one widget.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A section contains a collection of widgets that are rendered vertically in the order that they're specified. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):",
  })

export type GoogleAppsCardV1Section = z.infer<typeof GoogleAppsCardV1SectionSchema>

type GoogleAppsCardV1WidgetType = {
  buttonList?: z.infer<typeof GoogleAppsCardV1ButtonListSchema>
  columns?: z.infer<typeof GoogleAppsCardV1ColumnsSchema>
  dateTimePicker?: z.infer<typeof GoogleAppsCardV1DateTimePickerSchema>
  decoratedText?: z.infer<typeof GoogleAppsCardV1DecoratedTextSchema>
  divider?: z.infer<typeof GoogleAppsCardV1DividerSchema>
  grid?: z.infer<typeof GoogleAppsCardV1GridSchema>
  horizontalAlignment?: 'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'
  image?: z.infer<typeof GoogleAppsCardV1ImageSchema>
  selectionInput?: z.infer<typeof GoogleAppsCardV1SelectionInputSchema>
  textInput?: z.infer<typeof GoogleAppsCardV1TextInputSchema>
  textParagraph?: z.infer<typeof GoogleAppsCardV1TextParagraphSchema>
}

export const GoogleAppsCardV1WidgetSchema: z.ZodType<GoogleAppsCardV1WidgetType> = z
  .object({
    buttonList: z
      .lazy(() => GoogleAppsCardV1ButtonListSchema)
      .meta({
        description:
          'A list of buttons. For example, the following JSON creates two buttons. The first is a blue text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ { "text": "Edit", "color": { "red": 0, "green": 0, "blue": 1, "alpha": 1 }, "disabled": true, }, { "icon": { "knownIcon": "INVITE", "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } } ] } ```',
      })
      .exactOptional(),
    columns: z
      .lazy(() => GoogleAppsCardV1ColumnsSchema)
      .meta({
        description:
          'Displays up to 2 columns. To include more than 2 columns, or to use rows, use the `Grid` widget. For example, the following JSON creates 2 columns that each contain text paragraphs: ``` "columns": { "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph" } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment": "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph" } } ] } ] } ```',
      })
      .exactOptional(),
    dateTimePicker: GoogleAppsCardV1DateTimePickerSchema.meta({
      description:
        'Displays a widget that lets users input a date, time, or date and time. For example, the following JSON creates a date time picker to schedule an appointment: ``` "dateTimePicker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
    }).exactOptional(),
    decoratedText: z
      .lazy(() => GoogleAppsCardV1DecoratedTextSchema)
      .meta({
        description:
          'Displays a decorated text item. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "text": "sasha@example.com", "bottomLabel": "This is a new Email address!", "switchControl": { "name": "has_send_welcome_email_to_sasha", "selected": false, "controlType": "CHECKBOX" } } ```',
      })
      .exactOptional(),
    divider: GoogleAppsCardV1DividerSchema.meta({
      description:
        'Displays a horizontal line divider between widgets. For example, the following JSON creates a divider: ``` "divider": { } ```',
    }).exactOptional(),
    grid: z
      .lazy(() => GoogleAppsCardV1GridSchema)
      .meta({
        description:
          'Displays a grid with a collection of items. A grid supports any number of columns and items. The number of rows is determined by the upper bounds of the number items divided by the number of columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
      })
      .exactOptional(),
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({
        description: 'Specifies whether widgets align to the left, right, or center of a column.',
      })
      .exactOptional(),
    image: z
      .lazy(() => GoogleAppsCardV1ImageSchema)
      .meta({
        description:
          'Displays an image. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://developers.google.com/chat/images/quickstart-app-avatar.png", "altText": "Chat app avatar" } ```',
      })
      .exactOptional(),
    selectionInput: GoogleAppsCardV1SelectionInputSchema.meta({
      description:
        'Displays a selection control that lets users select items. Selection controls can be checkboxes, radio buttons, switches, or dropdown menus. For example, the following JSON creates a dropdown menu that lets users choose a size: ``` "selectionInput": { "name": "size", "label": "Size" "type": "DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
    }).exactOptional(),
    textInput: GoogleAppsCardV1TextInputSchema.meta({
      description:
        'Displays a text box that users can type into. For example, the following JSON creates a text input for an email address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for a programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
    }).exactOptional(),
    textParagraph: GoogleAppsCardV1TextParagraphSchema.meta({
      description:
        'Displays a text paragraph. Supports simple HTML formatted text. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting). For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
    }).exactOptional(),
  })
  .meta({
    description:
      'Each card is made up of widgets. A widget is a composite object that can represent one of text, images, buttons, and other object types.',
  })

export type GoogleAppsCardV1Widget = z.infer<typeof GoogleAppsCardV1WidgetSchema>

type GoogleAppsCardV1ButtonListType = { buttons?: z.infer<typeof GoogleAppsCardV1ButtonSchema>[] }

export const GoogleAppsCardV1ButtonListSchema: z.ZodType<GoogleAppsCardV1ButtonListType> = z
  .object({
    buttons: z
      .array(z.lazy(() => GoogleAppsCardV1ButtonSchema))
      .meta({ description: 'An array of buttons.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of buttons layed out horizontally. For an example in Google Chat apps, see [Button list](https://developers.google.com/chat/ui/widgets/button-list). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1ButtonList = z.infer<typeof GoogleAppsCardV1ButtonListSchema>

type GoogleAppsCardV1ColumnsType = { columnItems?: z.infer<typeof GoogleAppsCardV1ColumnSchema>[] }

export const GoogleAppsCardV1ColumnsSchema: z.ZodType<GoogleAppsCardV1ColumnsType> = z
  .object({
    columnItems: z
      .array(z.lazy(() => GoogleAppsCardV1ColumnSchema))
      .meta({
        description: 'An array of columns. You can include up to 2 columns in a card or dialog.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The `Columns` widget displays up to 2 columns in a card or dialog. You can add widgets to each column; the widgets appear in the order that they are specified. For an example in Google Chat apps, see [Columns](https://developers.google.com/chat/ui/widgets/columns). The height of each column is determined by the taller column. For example, if the first column is taller than the second column, both columns have the height of the first column. Because each column can contain a different number of widgets, you can't define rows or align widgets between the columns. Columns are displayed side-by-side. You can customize the width of each column using the `HorizontalSizeStyle` field. If the user's screen width is too narrow, the second column wraps below the first: * On web, the second column wraps if the screen width is less than or equal to 480 pixels. * On iOS devices, the second column wraps if the screen width is less than or equal to 300 pt. * On Android devices, the second column wraps if the screen width is less than or equal to 320 dp. To include more than 2 columns, or to use rows, use the `Grid` widget. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): Columns for Google Workspace Add-ons are in [Developer Preview](https://developers.google.com/workspace/preview).",
  })

export type GoogleAppsCardV1Columns = z.infer<typeof GoogleAppsCardV1ColumnsSchema>

type GoogleAppsCardV1ColumnType = {
  horizontalAlignment?: 'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'
  horizontalSizeStyle?:
    | 'HORIZONTAL_SIZE_STYLE_UNSPECIFIED'
    | 'FILL_AVAILABLE_SPACE'
    | 'FILL_MINIMUM_SPACE'
  verticalAlignment?: 'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'
  widgets?: z.infer<typeof GoogleAppsCardV1WidgetsSchema>[]
}

export const GoogleAppsCardV1ColumnSchema: z.ZodType<GoogleAppsCardV1ColumnType> = z
  .object({
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({
        description: 'Specifies whether widgets align to the left, right, or center of a column.',
      })
      .exactOptional(),
    horizontalSizeStyle: z
      .enum(['HORIZONTAL_SIZE_STYLE_UNSPECIFIED', 'FILL_AVAILABLE_SPACE', 'FILL_MINIMUM_SPACE'])
      .meta({
        description:
          'Specifies how a column fills the width of the card. [Google Chat apps](https://developers.google.com/chat):',
      })
      .exactOptional(),
    verticalAlignment: z
      .enum(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'CENTER', 'TOP', 'BOTTOM'])
      .meta({
        description:
          'Specifies whether widgets align to the top, bottom, or center of a column. [Google Chat apps](https://developers.google.com/chat):',
      })
      .exactOptional(),
    widgets: z
      .array(z.lazy(() => GoogleAppsCardV1WidgetsSchema))
      .meta({
        description:
          'An array of widgets included in a column. Widgets appear in the order that they are specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A column. [Google Chat apps](https://developers.google.com/chat):' })

export type GoogleAppsCardV1Column = z.infer<typeof GoogleAppsCardV1ColumnSchema>

type GoogleAppsCardV1WidgetsType = {
  buttonList?: z.infer<typeof GoogleAppsCardV1ButtonListSchema>
  dateTimePicker?: z.infer<typeof GoogleAppsCardV1DateTimePickerSchema>
  decoratedText?: z.infer<typeof GoogleAppsCardV1DecoratedTextSchema>
  image?: z.infer<typeof GoogleAppsCardV1ImageSchema>
  selectionInput?: z.infer<typeof GoogleAppsCardV1SelectionInputSchema>
  textInput?: z.infer<typeof GoogleAppsCardV1TextInputSchema>
  textParagraph?: z.infer<typeof GoogleAppsCardV1TextParagraphSchema>
}

export const GoogleAppsCardV1WidgetsSchema: z.ZodType<GoogleAppsCardV1WidgetsType> = z
  .object({
    buttonList: z
      .lazy(() => GoogleAppsCardV1ButtonListSchema)
      .meta({ description: 'ButtonList widget.' })
      .exactOptional(),
    dateTimePicker: GoogleAppsCardV1DateTimePickerSchema.meta({
      description: 'DateTimePicker widget.',
    }).exactOptional(),
    decoratedText: z
      .lazy(() => GoogleAppsCardV1DecoratedTextSchema)
      .meta({ description: 'DecoratedText widget.' })
      .exactOptional(),
    image: z
      .lazy(() => GoogleAppsCardV1ImageSchema)
      .meta({ description: 'Image widget.' })
      .exactOptional(),
    selectionInput: GoogleAppsCardV1SelectionInputSchema.meta({
      description: 'SelectionInput widget.',
    }).exactOptional(),
    textInput: GoogleAppsCardV1TextInputSchema.meta({
      description: 'TextInput widget.',
    }).exactOptional(),
    textParagraph: GoogleAppsCardV1TextParagraphSchema.meta({
      description: 'TextParagraph widget.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The supported widgets that you can include in a column. [Google Chat apps](https://developers.google.com/chat):',
  })

export type GoogleAppsCardV1Widgets = z.infer<typeof GoogleAppsCardV1WidgetsSchema>

type GoogleAppsCardV1DecoratedTextType = {
  bottomLabel?: string
  button?: z.infer<typeof GoogleAppsCardV1ButtonSchema>
  endIcon?: z.infer<typeof GoogleAppsCardV1IconSchema>
  icon?: z.infer<typeof GoogleAppsCardV1IconSchema>
  onClick?: z.infer<typeof GoogleAppsCardV1OnClickSchema>
  startIcon?: z.infer<typeof GoogleAppsCardV1IconSchema>
  switchControl?: z.infer<typeof GoogleAppsCardV1SwitchControlSchema>
  text?: string
  topLabel?: string
  wrapText?: boolean
}

export const GoogleAppsCardV1DecoratedTextSchema: z.ZodType<GoogleAppsCardV1DecoratedTextType> = z
  .object({
    bottomLabel: z
      .string()
      .meta({ description: 'The text that appears below `text`. Always wraps.' })
      .exactOptional(),
    button: z
      .lazy(() => GoogleAppsCardV1ButtonSchema)
      .meta({ description: 'A button that a user can click to trigger an action.' })
      .exactOptional(),
    endIcon: GoogleAppsCardV1IconSchema.meta({
      description:
        'An icon displayed after the text. Supports [built-in](https://developers.google.com/chat/format-messages#builtinicons) and [custom](https://developers.google.com/chat/format-messages#customicons) icons.',
    }).exactOptional(),
    icon: GoogleAppsCardV1IconSchema.meta({
      description: 'Deprecated in favor of `startIcon`.',
      deprecated: true,
    }).exactOptional(),
    onClick: z
      .lazy(() => GoogleAppsCardV1OnClickSchema)
      .meta({
        description: 'This action is triggered when users click `topLabel` or `bottomLabel`.',
      })
      .exactOptional(),
    startIcon: GoogleAppsCardV1IconSchema.meta({
      description: 'The icon displayed in front of the text.',
    }).exactOptional(),
    switchControl: GoogleAppsCardV1SwitchControlSchema.meta({
      description:
        'A switch widget that a user can click to change its state and trigger an action.',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Required. The primary text. Supports simple formatting. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      })
      .exactOptional(),
    topLabel: z
      .string()
      .meta({ description: 'The text that appears above `text`. Always truncates.' })
      .exactOptional(),
    wrapText: z
      .boolean()
      .meta({
        description:
          'The wrap text setting. If `true`, the text wraps and displays on multiple lines. Otherwise, the text is truncated. Only applies to `text`, not `topLabel` and `bottomLabel`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget, or a button after the text. For an example in Google Chat apps, see [Decorated text](https://developers.google.com/chat/ui/widgets/decorated-text). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1DecoratedText = z.infer<typeof GoogleAppsCardV1DecoratedTextSchema>

type GoogleAppsCardV1ImageType = {
  altText?: string
  imageUrl?: string
  onClick?: z.infer<typeof GoogleAppsCardV1OnClickSchema>
}

export const GoogleAppsCardV1ImageSchema: z.ZodType<GoogleAppsCardV1ImageType> = z
  .object({
    altText: z
      .string()
      .meta({ description: "The alternative text of this image that's used for accessibility." })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description:
          'The HTTPS URL that hosts the image. For example: ``` https://developers.google.com/chat/images/quickstart-app-avatar.png ```',
      })
      .exactOptional(),
    onClick: z
      .lazy(() => GoogleAppsCardV1OnClickSchema)
      .meta({ description: 'When a user clicks the image, the click triggers this action.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An image that is specified by a URL and can have an `onClick` action. For an example, see [Image](https://developers.google.com/chat/ui/widgets/image). [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend):',
  })

export type GoogleAppsCardV1Image = z.infer<typeof GoogleAppsCardV1ImageSchema>

type GoogleAppsCardV1GridType = {
  borderStyle?: z.infer<typeof GoogleAppsCardV1BorderStyleSchema>
  columnCount?: number
  items?: z.infer<typeof GoogleAppsCardV1GridItemSchema>[]
  onClick?: z.infer<typeof GoogleAppsCardV1OnClickSchema>
  title?: string
}

export const GoogleAppsCardV1GridSchema: z.ZodType<GoogleAppsCardV1GridType> = z
  .object({
    borderStyle: GoogleAppsCardV1BorderStyleSchema.meta({
      description: 'The border style to apply to each grid item.',
    }).exactOptional(),
    columnCount: z
      .int32()
      .meta({
        description:
          "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      })
      .exactOptional(),
    items: z
      .array(GoogleAppsCardV1GridItemSchema)
      .meta({ description: 'The items to display in the grid.' })
      .exactOptional(),
    onClick: z
      .lazy(() => GoogleAppsCardV1OnClickSchema)
      .meta({
        description:
          "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The text that displays in the grid header.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Displays a grid with a collection of items. Items can only include text or images. For responsive columns, or to include more than text or images, use `Columns`. For an example in Google Chat apps, see [Grid](https://developers.google.com/chat/ui/widgets/grid). A grid supports any number of columns and items. The number of rows is determined by items divided by columns. A grid with 10 items and 2 columns has 5 rows. A grid with 11 items and 2 columns has 6 rows. [Google Workspace Add-ons and Chat apps](https://developers.google.com/workspace/extend): For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "columnCount": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4 }, "items": [ { "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" } ], "onClick": { "openLink": { "url": "https://www.example.com" } } } ```',
  })

export type GoogleAppsCardV1Grid = z.infer<typeof GoogleAppsCardV1GridSchema>

export const DialogSchema = z
  .object({
    body: GoogleAppsCardV1CardSchema.meta({
      description:
        "Input only. Body of the dialog, which is rendered in a modal. Google Chat apps don't support the following card entities: `DateTimePicker`, `OnChangeAction`.",
    }).exactOptional(),
  })
  .meta({ description: 'Wrapper around the card body of the dialog.' })

export type Dialog = z.infer<typeof DialogSchema>

export const DialogActionSchema = z
  .object({
    actionStatus: ActionStatusSchema.meta({
      description:
        'Input only. Status for a request to either invoke or submit a [dialog](https://developers.google.com/chat/how-tos/dialogs). Displays a status and message to users, if necessary. For example, in case of an error or success.',
    }).exactOptional(),
    dialog: DialogSchema.meta({
      description:
        'Input only. [Dialog](https://developers.google.com/chat/how-tos/dialogs) for the request.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains a [dialog](https://developers.google.com/chat/how-tos/dialogs) and request status code.',
  })

export type DialogAction = z.infer<typeof DialogActionSchema>

export const SelectionItemsSchema = z
  .object({
    items: z
      .array(GoogleAppsCardV1SelectionItemSchema)
      .meta({ description: 'An array of the SelectionItem objects.' })
      .exactOptional(),
  })
  .meta({ description: 'List of widget autocomplete results.' })

export type SelectionItems = z.infer<typeof SelectionItemsSchema>

export const UpdatedWidgetSchema = z
  .object({
    suggestions: SelectionItemsSchema.meta({
      description: 'List of widget autocomplete results',
    }).exactOptional(),
    widget: z
      .string()
      .meta({
        description:
          'The ID of the updated widget. The ID must match the one for the widget that triggered the update request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The response of the updated widget. Used to provide autocomplete options for a widget.',
  })

export type UpdatedWidget = z.infer<typeof UpdatedWidgetSchema>

export const ActionResponseSchema = z
  .object({
    dialogAction: DialogActionSchema.meta({
      description:
        'Input only. A response to an interaction event related to a [dialog](https://developers.google.com/chat/how-tos/dialogs). Must be accompanied by `ResponseType.Dialog`.',
    }).exactOptional(),
    type: z
      .enum([
        'TYPE_UNSPECIFIED',
        'NEW_MESSAGE',
        'UPDATE_MESSAGE',
        'UPDATE_USER_MESSAGE_CARDS',
        'REQUEST_CONFIG',
        'DIALOG',
        'UPDATE_WIDGET',
      ])
      .meta({ description: 'Input only. The type of Chat app response.' })
      .exactOptional(),
    updatedWidget: UpdatedWidgetSchema.meta({
      description: 'Input only. The response of the updated widget.',
    }).exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Input only. URL for users to authenticate or configure. (Only for `REQUEST_CONFIG` response types.)',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Parameters that a Chat app can use to configure how its response is posted.',
  })

export type ActionResponse = z.infer<typeof ActionResponseSchema>

export const UserSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: "Output only. The user's display name.", readOnly: true })
      .exactOptional(),
    domainId: z
      .string()
      .meta({ description: "Unique identifier of the user's Google Workspace domain." })
      .exactOptional(),
    isAnonymous: z
      .boolean()
      .meta({
        description:
          'Output only. When `true`, the user is deleted or their profile is not visible.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Resource name for a Google Chat user. Format: `users/{user}`. `users/app` can be used as an alias for the calling app bot user. For human users, `{user}` is the same user identifier as: - the `id` for the [Person](https://developers.google.com/people/api/rest/v1/people) in the People API. For example, `users/123456789` in Chat API represents the same person as the `123456789` Person profile ID in People API. - the `id` for a [user](https://developers.google.com/admin-sdk/directory/reference/rest/v1/users) in the Admin SDK Directory API. - the user's email address can be used as an alias for `{user}` in API requests. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can use `users/user@example.com` as an alias to reference `users/123456789`. Only the canonical resource name (for example `users/123456789`) will be returned from the API.",
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'HUMAN', 'BOT'])
      .meta({ description: 'User type.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A user in Google Chat. When returned as an output from a request, if your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output for a `User` resource only populates the user's `name` and `type`.",
  })

export type User = z.infer<typeof UserSchema>

export const SlashCommandMetadataSchema = z
  .object({
    bot: UserSchema.meta({
      description: 'The Chat app whose command was invoked.',
    }).exactOptional(),
    commandId: z
      .string()
      .meta({ description: 'The command ID of the invoked slash command.' })
      .exactOptional(),
    commandName: z
      .string()
      .meta({ description: 'The name of the invoked slash command.' })
      .exactOptional(),
    triggersDialog: z
      .boolean()
      .meta({ description: 'Indicates whether the slash command is for a dialog.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'ADD', 'INVOKE'])
      .meta({ description: 'The type of slash command.' })
      .exactOptional(),
  })
  .meta({ description: 'Annotation metadata for slash commands (/).' })

export type SlashCommandMetadata = z.infer<typeof SlashCommandMetadataSchema>

export const UserMentionMetadataSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'ADD', 'MENTION'])
      .meta({ description: 'The type of user mention.' })
      .exactOptional(),
    user: UserSchema.meta({ description: 'The user mentioned.' }).exactOptional(),
  })
  .meta({ description: 'Annotation metadata for user mentions (@).' })

export type UserMentionMetadata = z.infer<typeof UserMentionMetadataSchema>

export const AnnotationSchema = z
  .object({
    length: z
      .int32()
      .meta({
        description:
          'Length of the substring in the plain-text message body this annotation corresponds to.',
      })
      .exactOptional(),
    slashCommand: SlashCommandMetadataSchema.meta({
      description: 'The metadata for a slash command.',
    }).exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'Start index (0-based, inclusive) in the plain-text message body this annotation corresponds to.',
      })
      .exactOptional(),
    type: z
      .enum(['ANNOTATION_TYPE_UNSPECIFIED', 'USER_MENTION', 'SLASH_COMMAND'])
      .meta({ description: 'The type of this annotation.' })
      .exactOptional(),
    userMention: UserMentionMetadataSchema.meta({
      description: 'The metadata of user mention.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Output only. Annotations associated with the plain-text body of the message. To add basic formatting to a text message, see [Format text messages](https://developers.google.com/chat/format-messages). Example plain-text message body: ``` Hello @FooBot how are you!" ``` The corresponding annotations metadata: ``` "annotations":[{ "type":"USER_MENTION", "startIndex":6, "length":7, "userMention": { "user": { "name":"users/{user}", "displayName":"FooBot", "avatarUrl":"https://goo.gl/aeDtrS", "type":"BOT" }, "type":"MENTION" } }] ```',
  })

export type Annotation = z.infer<typeof AnnotationSchema>

export const AttachedGifSchema = z
  .object({
    uri: z
      .string()
      .meta({ description: 'Output only. The URL that hosts the GIF image.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "A GIF image that's specified by a URL." })

export type AttachedGif = z.infer<typeof AttachedGifSchema>

export const AttachmentDataRefSchema = z.object({
  attachmentUploadToken: z
    .string()
    .meta({
      description:
        'Opaque token containing a reference to an uploaded attachment. Treated by clients as an opaque string and used to create or update Chat messages with attachments.',
    })
    .exactOptional(),
  resourceName: z
    .string()
    .meta({
      description:
        'The resource name of the attachment data. This field is used with the media API to download the attachment data.',
    })
    .exactOptional(),
})

export type AttachmentDataRef = z.infer<typeof AttachmentDataRefSchema>

export const DriveDataRefSchema = z
  .object({
    driveFileId: z
      .string()
      .meta({ description: 'The ID for the drive file. Use with the Drive API.' })
      .exactOptional(),
  })
  .meta({ description: 'A reference to the data of a drive attachment.' })

export type DriveDataRef = z.infer<typeof DriveDataRefSchema>

export const AttachmentSchema = z
  .object({
    attachmentDataRef: AttachmentDataRefSchema.meta({
      description:
        'A reference to the attachment data. This field is used with the media API to download the attachment data.',
    }).exactOptional(),
    contentName: z
      .string()
      .meta({
        description: 'Output only. The original file name for the content, not the full path.',
        readOnly: true,
      })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description: 'Output only. The content type (MIME type) of the file.',
        readOnly: true,
      })
      .exactOptional(),
    downloadUri: z
      .string()
      .meta({
        description:
          "Output only. The download URL which should be used to allow a human user to download the attachment. Chat apps shouldn't use this URL to download attachment content.",
        readOnly: true,
      })
      .exactOptional(),
    driveDataRef: DriveDataRefSchema.meta({
      description:
        'Output only. A reference to the Google Drive attachment. This field is used with the Google Drive API.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the attachment, in the form `spaces/*/messages/*/attachments/*`.',
      })
      .exactOptional(),
    source: z
      .enum(['SOURCE_UNSPECIFIED', 'DRIVE_FILE', 'UPLOADED_CONTENT'])
      .meta({ description: 'Output only. The source of the attachment.', readOnly: true })
      .exactOptional(),
    thumbnailUri: z
      .string()
      .meta({
        description:
          "Output only. The thumbnail URL which should be used to preview the attachment to a human user. Chat apps shouldn't use this URL to download attachment content.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An attachment in Google Chat.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const FormActionSchema = z
  .object({
    actionMethodName: z
      .string()
      .meta({
        description:
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. You can use the same method name for several elements that trigger a common behavior.',
      })
      .exactOptional(),
    parameters: z
      .array(ActionParameterSchema)
      .meta({ description: 'List of action parameters.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A form action describes the behavior when the form is submitted. For example, you can invoke Apps Script to handle the form.',
  })

export type FormAction = z.infer<typeof FormActionSchema>

export const OpenLinkSchema = z
  .object({ url: z.string().meta({ description: 'The URL to open.' }).exactOptional() })
  .meta({ description: 'A link that opens a new window.' })

export type OpenLink = z.infer<typeof OpenLinkSchema>

export const OnClickSchema = z
  .object({
    action: FormActionSchema.meta({
      description: 'A form action is triggered by this `onclick` action if specified.',
    }).exactOptional(),
    openLink: OpenLinkSchema.meta({
      description: 'This `onclick` action triggers an open link action if specified.',
    }).exactOptional(),
  })
  .meta({ description: 'An `onclick` action (for example, open a link).' })

export type OnClick = z.infer<typeof OnClickSchema>

export const ImageButtonSchema = z
  .object({
    icon: z
      .enum([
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
      ])
      .meta({
        description:
          'The icon specified by an `enum` that indices to an icon provided by Chat API.',
      })
      .exactOptional(),
    iconUrl: z.string().meta({ description: 'The icon specified by a URL.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of this `image_button` that's used for accessibility. Default value is provided if this name isn't specified.",
      })
      .exactOptional(),
    onClick: OnClickSchema.meta({ description: 'The `onclick` action.' }).exactOptional(),
  })
  .meta({ description: 'An image button with an `onclick` action.' })

export type ImageButton = z.infer<typeof ImageButtonSchema>

export const TextButtonSchema = z
  .object({
    onClick: OnClickSchema.meta({
      description: 'The `onclick` action of the button.',
    }).exactOptional(),
    text: z.string().meta({ description: 'The text of the button.' }).exactOptional(),
  })
  .meta({ description: 'A button with text and `onclick` action.' })

export type TextButton = z.infer<typeof TextButtonSchema>

export const ButtonSchema = z
  .object({
    imageButton: ImageButtonSchema.meta({
      description: 'A button with image and `onclick` action.',
    }).exactOptional(),
    textButton: TextButtonSchema.meta({
      description: 'A button with text and `onclick` action.',
    }).exactOptional(),
  })
  .meta({ description: 'A button. Can be a text button or an image button.' })

export type Button = z.infer<typeof ButtonSchema>

export const CardActionSchema = z
  .object({
    actionLabel: z
      .string()
      .meta({ description: 'The label used to be displayed in the action menu item.' })
      .exactOptional(),
    onClick: OnClickSchema.meta({
      description: 'The onclick action for this action item.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  })

export type CardAction = z.infer<typeof CardActionSchema>

export const CardHeaderSchema = z.object({
  imageStyle: z
    .enum(['IMAGE_STYLE_UNSPECIFIED', 'IMAGE', 'AVATAR'])
    .meta({ description: "The image's type (for example, square border or circular border)." })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({ description: 'The URL of the image in the card header.' })
    .exactOptional(),
  subtitle: z.string().meta({ description: 'The subtitle of the card header.' }).exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each takes up one line. If only the title is specified, it takes up both lines.',
    })
    .exactOptional(),
})

export type CardHeader = z.infer<typeof CardHeaderSchema>

export const ImageSchema = z
  .object({
    aspectRatio: z
      .number()
      .meta({
        description:
          "The aspect ratio of this image (width and height). This field lets you reserve the right height for the image while waiting for it to load. It's not meant to override the built-in aspect ratio of the image. If unset, the server fills it by prefetching the image.",
      })
      .exactOptional(),
    imageUrl: z.string().meta({ description: 'The URL of the image.' }).exactOptional(),
    onClick: OnClickSchema.meta({ description: 'The `onclick` action.' }).exactOptional(),
  })
  .meta({ description: "An image that's specified by a URL and can have an `onclick` action." })

export type Image = z.infer<typeof ImageSchema>

export const KeyValueSchema = z
  .object({
    bottomLabel: z
      .string()
      .meta({
        description:
          'The text of the bottom label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      })
      .exactOptional(),
    button: ButtonSchema.meta({
      description: 'A button that can be clicked to trigger an action.',
    }).exactOptional(),
    content: z
      .string()
      .meta({
        description:
          'The text of the content. Formatted text supported and always required. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      })
      .exactOptional(),
    contentMultiline: z
      .boolean()
      .meta({ description: 'If the content should be multiline.' })
      .exactOptional(),
    icon: z
      .enum([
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
      ])
      .meta({
        description:
          "An enum value that's replaced by the Chat API with the corresponding icon image.",
      })
      .exactOptional(),
    iconUrl: z.string().meta({ description: 'The icon specified by a URL.' }).exactOptional(),
    onClick: OnClickSchema.meta({
      description:
        'The `onclick` action. Only the top label, bottom label, and content region are clickable.',
    }).exactOptional(),
    topLabel: z
      .string()
      .meta({
        description:
          'The text of the top label. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A UI element contains a key (label) and a value (content). This element can also contain some actions such as `onclick` button.',
  })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const TextParagraphSchema = z
  .object({ text: z.string().exactOptional() })
  .meta({
    description:
      'A paragraph of text. Formatted text supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
  })

export type TextParagraph = z.infer<typeof TextParagraphSchema>

export const WidgetMarkupSchema = z
  .object({
    buttons: z
      .array(ButtonSchema)
      .meta({
        description:
          'A list of buttons. Buttons is also `oneof data` and only one of these fields should be set.',
      })
      .exactOptional(),
    image: ImageSchema.meta({ description: 'Display an image in this widget.' }).exactOptional(),
    keyValue: KeyValueSchema.meta({
      description: 'Display a key value item in this widget.',
    }).exactOptional(),
    textParagraph: TextParagraphSchema.meta({
      description: 'Display a text paragraph in this widget.',
    }).exactOptional(),
  })
  .meta({ description: 'A widget is a UI element that presents text and images.' })

export type WidgetMarkup = z.infer<typeof WidgetMarkupSchema>

export const SectionSchema = z
  .object({
    header: z
      .string()
      .meta({
        description:
          'The header of the section. Formatted text is supported. For more information about formatting text, see [Formatting text in Google Chat apps](https://developers.google.com/chat/format-messages#card-formatting) and [Formatting text in Google Workspace Add-ons](https://developers.google.com/apps-script/add-ons/concepts/widgets#text_formatting).',
      })
      .exactOptional(),
    widgets: z
      .array(WidgetMarkupSchema)
      .meta({ description: 'A section must contain at least one widget.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there's currently no need for layout properties (for example, float).",
  })

export type Section = z.infer<typeof SectionSchema>

export const CardSchema = z
  .object({
    cardActions: z
      .array(CardActionSchema)
      .meta({ description: 'The actions of this card.' })
      .exactOptional(),
    header: CardHeaderSchema.meta({
      description: 'The header of the card. A header usually contains a title and an image.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of the card.' }).exactOptional(),
    sections: z
      .array(SectionSchema)
      .meta({ description: 'Sections are separated by a line divider.' })
      .exactOptional(),
  })
  .meta({
    description: 'A card is a UI element that can contain UI widgets such as text and images.',
  })

export type Card = z.infer<typeof CardSchema>

export const CardWithIdSchema = z
  .object({
    card: GoogleAppsCardV1CardSchema.meta({
      description: 'A card. Maximum size is 32 KB.',
    }).exactOptional(),
    cardId: z
      .string()
      .meta({
        description:
          'Required if the message contains multiple cards. A unique identifier for a card in a message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A [card](https://developers.google.com/chat/api/reference/rest/v1/cards) in a Google Chat message. Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the message can't contain cards. [Card builder](https://addons.gsuite.google.com/uikit/builder)",
  })

export type CardWithId = z.infer<typeof CardWithIdSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const ChatAppLogEntrySchema = z
  .object({
    deployment: z
      .string()
      .meta({
        description:
          'The deployment that caused the error. For Chat apps built in Apps Script, this is the deployment ID defined by Apps Script.',
      })
      .exactOptional(),
    deploymentFunction: z
      .string()
      .meta({
        description:
          'The unencrypted `callback_method` name that was running when the error was encountered.',
      })
      .exactOptional(),
    error: StatusSchema.meta({ description: 'The error code and message.' }).exactOptional(),
  })
  .meta({
    description:
      'JSON payload of error messages. If the Cloud Logging API is enabled, these error messages are logged to [Google Cloud Logging](https://cloud.google.com/logging/docs).',
  })

export type ChatAppLogEntry = z.infer<typeof ChatAppLogEntrySchema>

export const DateInputSchema = z
  .object({
    msSinceEpoch: z
      .string()
      .meta({ description: 'Time since epoch time, in milliseconds.' })
      .exactOptional(),
  })
  .meta({ description: 'Date input values.' })

export type DateInput = z.infer<typeof DateInputSchema>

export const DateTimeInputSchema = z
  .object({
    hasDate: z
      .boolean()
      .meta({ description: 'Whether the `datetime` input includes a calendar date.' })
      .exactOptional(),
    hasTime: z
      .boolean()
      .meta({ description: 'Whether the `datetime` input includes a timestamp.' })
      .exactOptional(),
    msSinceEpoch: z
      .string()
      .meta({ description: 'Time since epoch time, in milliseconds.' })
      .exactOptional(),
  })
  .meta({ description: 'Date and time input values.' })

export type DateTimeInput = z.infer<typeof DateTimeInputSchema>

export const StringInputsSchema = z
  .object({
    value: z
      .array(z.string())
      .meta({ description: 'An list of strings entered by the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Input parameter for regular widgets. For single-valued widgets, it is a single value list. For multi-valued widgets, such as checkbox, all the values are presented.',
  })

export type StringInputs = z.infer<typeof StringInputsSchema>

export const TimeInputSchema = z
  .object({
    hours: z.int32().meta({ description: 'The hour on a 24-hour clock.' }).exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'The number of minutes past the hour. Valid values are 0 to 59.' })
      .exactOptional(),
  })
  .meta({ description: 'Time input values.' })

export type TimeInput = z.infer<typeof TimeInputSchema>

export const InputsSchema = z
  .object({
    dateInput: DateInputSchema.meta({
      description:
        'Date input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that only accepts date values.',
    }).exactOptional(),
    dateTimeInput: DateTimeInputSchema.meta({
      description:
        'Date and time input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that accepts both a date and time.',
    }).exactOptional(),
    stringInputs: StringInputsSchema.meta({
      description:
        'A list of strings that represent the values that the user inputs in a widget. If the widget only accepts one value, such as a [`TextInput`](https://developers.google.com/chat/api/reference/rest/v1/cards#TextInput) widget, the list contains one string object. If the widget accepts multiple values, such as a [`SelectionInput`](https://developers.google.com/chat/api/reference/rest/v1/cards#selectioninput) widget of checkboxes, the list contains a string object for each value that the user inputs or selects.',
    }).exactOptional(),
    timeInput: TimeInputSchema.meta({
      description:
        'Time input values from a [`DateTimePicker`](https://developers.google.com/chat/api/reference/rest/v1/cards#DateTimePicker) widget that only accepts time values.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Types of data that users can [input on cards or dialogs](https://developers.google.com/chat/ui/read-form-data). The input type depends on the type of values that the widget accepts.',
  })

export type Inputs = z.infer<typeof InputsSchema>

export const TimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The [IANA TZ](https://www.iana.org/time-zones) time zone database code, such as "America/Toronto".',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The user timezone offset, in milliseconds, from Coordinated Universal Time (UTC).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
  })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const CommonEventObjectSchema = z
  .object({
    formInputs: z
      .record(z.string(), InputsSchema)
      .meta({
        description:
          'A map containing the values that a user inputs in a widget from a card or dialog. The map keys are the string IDs assigned to each widget, and the values represent inputs to the widget. For details, see [Process information inputted by users](https://developers.google.com/chat/ui/read-form-data).',
      })
      .exactOptional(),
    hostApp: z
      .enum([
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
      ])
      .meta({
        description:
          'The hostApp enum which indicates the app the add-on is invoked from. Always `CHAT` for Chat apps.',
      })
      .exactOptional(),
    invokedFunction: z
      .string()
      .meta({
        description:
          'Name of the invoked function associated with the widget. Only set for Chat apps.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Custom [parameters](/chat/api/reference/rest/v1/cards#ActionParameter) passed to the invoked function. Both keys and values must be strings.',
      })
      .exactOptional(),
    platform: z
      .enum(['UNKNOWN_PLATFORM', 'WEB', 'IOS', 'ANDROID'])
      .meta({
        description:
          'The platform enum which indicates the platform where the event originates (`WEB`, `IOS`, or `ANDROID`). Not supported by Chat apps.',
      })
      .exactOptional(),
    timeZone: TimeZoneSchema.meta({
      description:
        'The timezone ID and offset from Coordinated Universal Time (UTC). Only supported for the event types [`CARD_CLICKED`](https://developers.google.com/chat/api/reference/rest/v1/EventType#ENUM_VALUES.CARD_CLICKED) and [`SUBMIT_DIALOG`](https://developers.google.com/chat/api/reference/rest/v1/DialogEventType#ENUM_VALUES.SUBMIT_DIALOG).',
    }).exactOptional(),
    userLocale: z
      .string()
      .meta({
        description:
          'The full `locale.displayName` in the format of [ISO 639 language code]-[ISO 3166 country/region code] such as "en-US".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes data submitted by users interacting with cards, like data entered in [dialogs](https://developers.google.com/chat/how-tos/dialogs).",
  })

export type CommonEventObject = z.infer<typeof CommonEventObjectSchema>

export const CompleteImportSpaceRequestSchema = z
  .object({})
  .meta({ description: 'Request message for completing the import process for a space.' })

export type CompleteImportSpaceRequest = z.infer<typeof CompleteImportSpaceRequestSchema>

export const SpaceDetailsSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          "Optional. A description of the space. For example, describe the space's discussion topic, functional purpose, or participants. Supports up to 150 characters.",
      })
      .exactOptional(),
    guidelines: z
      .string()
      .meta({
        description:
          "Optional. The space's rules, expectations, and etiquette. Supports up to 5,000 characters.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the space including description and rules.' })

export type SpaceDetails = z.infer<typeof SpaceDetailsSchema>

export const SpaceSchema = z
  .object({
    adminInstalled: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the Chat app was installed by a Google Workspace administrator. Administrators can install a Chat app for their domain, organizational unit, or a group of users. Administrators can only install Chat apps for direct messaging between users and the app. To support admin install, your app must feature direct messaging.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Optional. Immutable. For spaces created in Chat, the time the space was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the space was created in the source in order to preserve the original creation time. Only populated in the output when `spaceType` is `GROUP_CHAT` or `SPACE`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          "The space's display name. Required when [creating a space](https://developers.google.com/chat/api/reference/rest/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space or updating the `displayName`, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. For direct messages, this field might be empty. Supports up to 128 characters.",
      })
      .exactOptional(),
    externalUserAllowed: z
      .boolean()
      .meta({
        description:
          'Immutable. Whether this space permits any Google Chat user as a member. Input when creating a space in a Google Workspace organization. Omit this field when creating spaces in the following conditions: * The authenticated user uses a Google Account. By default, the space permits any Google Chat user. * The space is used to [import data to Google Chat] (https://developers.google.com/chat/api/guides/import-data-overview). Import mode spaces must only permit members from the same Google Workspace organization. For existing spaces, this field is output only.',
      })
      .exactOptional(),
    importMode: z
      .boolean()
      .meta({
        description:
          "Optional. Whether this space is created in `Import Mode` as part of a data migration into Google Workspace. While spaces are being imported, they aren't visible to users until the import is complete.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Resource name of the space. Format: `spaces/{space}`' })
      .exactOptional(),
    singleUserBotDm: z
      .boolean()
      .meta({
        description: 'Optional. Whether the space is a DM between a Chat app and a single human.',
      })
      .exactOptional(),
    spaceDetails: SpaceDetailsSchema.meta({
      description: 'Details about the space including description and rules.',
    }).exactOptional(),
    spaceHistoryState: z
      .enum(['HISTORY_STATE_UNSPECIFIED', 'HISTORY_OFF', 'HISTORY_ON'])
      .meta({ description: 'The message history state for messages and threads in this space.' })
      .exactOptional(),
    spaceThreadingState: z
      .enum([
        'SPACE_THREADING_STATE_UNSPECIFIED',
        'THREADED_MESSAGES',
        'GROUPED_MESSAGES',
        'UNTHREADED_MESSAGES',
      ])
      .meta({ description: 'Output only. The threading state in the Chat space.', readOnly: true })
      .exactOptional(),
    spaceType: z
      .enum(['SPACE_TYPE_UNSPECIFIED', 'SPACE', 'GROUP_CHAT', 'DIRECT_MESSAGE'])
      .meta({
        description:
          'The type of space. Required when creating a space or updating the space type of a space. Output only for other usage.',
      })
      .exactOptional(),
    threaded: z
      .boolean()
      .meta({
        description:
          'Output only. Deprecated: Use `spaceThreadingState` instead. Whether messages are threaded in this space.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'ROOM', 'DM'])
      .meta({
        description: 'Output only. Deprecated: Use `space_type` instead. The type of a space.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A space in Google Chat. Spaces are conversations between two or more users or 1:1 messages between a user and a Chat app.',
  })

export type Space = z.infer<typeof SpaceSchema>

export const CompleteImportSpaceResponseSchema = z.object({
  space: SpaceSchema.meta({ description: 'The import mode space.' }).exactOptional(),
})

export type CompleteImportSpaceResponse = z.infer<typeof CompleteImportSpaceResponseSchema>

export const CustomEmojiSchema = z
  .object({
    uid: z
      .string()
      .meta({ description: 'Unique key for the custom emoji resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a custom emoji.' })

export type CustomEmoji = z.infer<typeof CustomEmojiSchema>

export const DeletionMetadataSchema = z
  .object({
    deletionType: z
      .enum([
        'DELETION_TYPE_UNSPECIFIED',
        'CREATOR',
        'SPACE_OWNER',
        'ADMIN',
        'APP_MESSAGE_EXPIRY',
        'CREATOR_VIA_APP',
        'SPACE_OWNER_VIA_APP',
      ])
      .meta({ description: 'Indicates who deleted the message.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a deleted message. A message is deleted when `delete_time` is set.',
  })

export type DeletionMetadata = z.infer<typeof DeletionMetadataSchema>

export const EmojiSchema = z
  .object({
    customEmoji: CustomEmojiSchema.meta({
      description: 'Output only. A custom emoji.',
      readOnly: true,
    }).exactOptional(),
    unicode: z
      .string()
      .meta({ description: 'A basic emoji represented by a unicode string.' })
      .exactOptional(),
  })
  .meta({ description: 'An emoji that is used as a reaction to a message.' })

export type Emoji = z.infer<typeof EmojiSchema>

export const EmojiReactionSummarySchema = z
  .object({
    emoji: EmojiSchema.meta({
      description: 'Emoji associated with the reactions.',
    }).exactOptional(),
    reactionCount: z
      .int32()
      .meta({ description: 'The total number of reactions using the associated emoji.' })
      .exactOptional(),
  })
  .meta({ description: 'The number of people who reacted to a message with a specific emoji.' })

export type EmojiReactionSummary = z.infer<typeof EmojiReactionSummarySchema>

export const MatchedUrlSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'Output only. The URL that was matched.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A matched URL in a Chat message. Chat apps can preview matched URLs. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
  })

export type MatchedUrl = z.infer<typeof MatchedUrlSchema>

export const QuotedMessageMetadataSchema = z
  .object({
    lastUpdateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the quoted message was created or when the quoted message was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the quoted message. Format: `spaces/{space}/messages/{message}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a quoted message.' })

export type QuotedMessageMetadata = z.infer<typeof QuotedMessageMetadataSchema>

export const SlashCommandSchema = z
  .object({
    commandId: z
      .string()
      .meta({ description: 'The ID of the slash command invoked.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A [slash command](https://developers.google.com/chat/how-tos/slash-commands) in Google Chat.',
  })

export type SlashCommand = z.infer<typeof SlashCommandSchema>

export const ThreadSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the thread. Example: `spaces/{space}/threads/{thread}`',
      })
      .exactOptional(),
    threadKey: z
      .string()
      .meta({
        description:
          'Optional. Input for creating or updating a thread. Otherwise, output only. ID for the thread. Supports up to 4000 characters. This ID is unique to the Chat app that sets it. For example, if multiple Chat apps create a message using the same thread key, the messages are posted in different threads. To reply in a thread created by a person or another Chat app, specify the thread `name` field instead.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A thread in a Google Chat space. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread). If you specify a thread when creating a message, you can set the [`messageReplyOption`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#messagereplyoption) field to determine what happens if no matching thread is found.',
  })

export type Thread = z.infer<typeof ThreadSchema>

export const MessageSchema = z
  .object({
    actionResponse: ActionResponseSchema.meta({
      description:
        'Input only. Parameters that a Chat app can use to configure how its response is posted.',
    }).exactOptional(),
    annotations: z
      .array(AnnotationSchema)
      .meta({
        description: 'Output only. Annotations associated with the `text` in this message.',
        readOnly: true,
      })
      .exactOptional(),
    argumentText: z
      .string()
      .meta({
        description:
          'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
        readOnly: true,
      })
      .exactOptional(),
    attachedGifs: z
      .array(AttachedGifSchema)
      .meta({
        description: 'Output only. GIF images that are attached to the message.',
        readOnly: true,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentSchema)
      .meta({ description: 'User-uploaded attachment.' })
      .exactOptional(),
    cards: z
      .array(CardSchema)
      .meta({
        description:
          'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
        deprecated: true,
      })
      .exactOptional(),
    cardsV2: z
      .array(CardWithIdSchema)
      .meta({
        description:
          "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
      })
      .exactOptional(),
    clientAssignedMessageId: z
      .string()
      .meta({
        description:
          'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
        readOnly: true,
      })
      .exactOptional(),
    deletionMetadata: DeletionMetadataSchema.meta({
      description:
        'Output only. Information about a deleted message. A message is deleted when `delete_time` is set.',
      readOnly: true,
    }).exactOptional(),
    emojiReactionSummaries: z
      .array(EmojiReactionSummarySchema)
      .meta({
        description: 'Output only. The list of emoji reaction summaries on the message.',
        readOnly: true,
      })
      .exactOptional(),
    fallbackText: z
      .string()
      .meta({
        description:
          "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
      })
      .exactOptional(),
    formattedText: z
      .string()
      .meta({
        description:
          "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
        readOnly: true,
      })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
        readOnly: true,
      })
      .exactOptional(),
    matchedUrl: MatchedUrlSchema.meta({
      description:
        'Output only. A URL in `spaces.messages.text` that matches a link preview pattern. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
      })
      .exactOptional(),
    privateMessageViewer: UserSchema.meta({
      description:
        "Immutable. Input for creating a message, otherwise output only. The user that can view the message. When set, the message is private and only visible to the specified user and the Chat app. Link previews and attachments aren't supported for private messages. Only Chat apps can send private messages. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users) to send a message, the message can't be private and must omit this field. For details, see [Send private messages to Google Chat users](https://developers.google.com/chat/api/guides/v1/messages/private).",
    }).exactOptional(),
    quotedMessageMetadata: QuotedMessageMetadataSchema.meta({
      description:
        "Output only. Information about a message that's quoted by a Google Chat user in a space. Google Chat users can quote a message to reply to it.",
      readOnly: true,
    }).exactOptional(),
    sender: UserSchema.meta({
      description:
        'Output only. The user who created the message. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
      readOnly: true,
    }).exactOptional(),
    slashCommand: SlashCommandSchema.meta({
      description: 'Output only. Slash command information, if applicable.',
      readOnly: true,
    }).exactOptional(),
    space: SpaceSchema.meta({
      description:
        'If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [space](https://developers.google.com/chat/api/reference/rest/v1/spaces) `name`.',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
      })
      .exactOptional(),
    thread: ThreadSchema.meta({
      description:
        'The thread the message belongs to. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread).',
    }).exactOptional(),
    threadReply: z
      .boolean()
      .meta({
        description:
          "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A message in a Google Chat space.' })

export type Message = z.infer<typeof MessageSchema>

export const DeprecatedEventSchema = z
  .object({
    action: FormActionSchema.meta({
      description:
        'For `CARD_CLICKED` interaction events, the form action data associated when a user clicks a card or dialog. To learn more, see [Read form data input by users on cards](https://developers.google.com/chat/ui/read-form-data).',
    }).exactOptional(),
    common: CommonEventObjectSchema.meta({
      description:
        "Represents information about the user's client, such as locale, host app, and platform. For Chat apps, `CommonEventObject` includes information submitted by users interacting with [dialogs](https://developers.google.com/chat/how-tos/dialogs), like data entered on a card.",
    }).exactOptional(),
    configCompleteRedirectUrl: z
      .string()
      .meta({
        description:
          'The URL the Chat app should redirect the user to after they have completed an authorization or configuration flow outside of Google Chat. For more information, see [Connect a Chat app with other services & tools](https://developers.google.com/chat/how-tos/connect-web-services-tools).',
      })
      .exactOptional(),
    dialogEventType: z
      .enum(['TYPE_UNSPECIFIED', 'REQUEST_DIALOG', 'SUBMIT_DIALOG', 'CANCEL_DIALOG'])
      .meta({
        description:
          'The type of [dialog](https://developers.google.com/chat/how-tos/dialogs) interaction event received.',
      })
      .exactOptional(),
    eventTime: z
      .string()
      .meta({ description: 'The timestamp indicating when the interaction event occurred.' })
      .exactOptional(),
    isDialogEvent: z
      .boolean()
      .meta({
        description:
          'For `CARD_CLICKED` interaction events, whether the user interacted with a [dialog](https://developers.google.com/chat/how-tos/dialogs).',
      })
      .exactOptional(),
    message: MessageSchema.meta({
      description: 'The message that triggered the interaction event, if applicable.',
    }).exactOptional(),
    space: SpaceSchema.meta({
      description: 'The space in which the interaction event occurred.',
    }).exactOptional(),
    threadKey: z
      .string()
      .meta({
        description:
          'The Chat app-defined key for the thread related to the interaction event. See [`spaces.messages.thread.threadKey`](/chat/api/reference/rest/v1/spaces.messages#Thread.FIELDS.thread_key) for more information.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          "A secret value that legacy Chat apps can use to verify if a request is from Google. Google randomly generates the token, and its value remains static. You can obtain, revoke, or regenerate the token from the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat) in the Google Cloud Console. Modern Chat apps don't use this field. It is absent from API responses and the [Chat API configuration page](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat).",
      })
      .exactOptional(),
    type: z
      .enum([
        'UNSPECIFIED',
        'MESSAGE',
        'ADDED_TO_SPACE',
        'REMOVED_FROM_SPACE',
        'CARD_CLICKED',
        'WIDGET_UPDATED',
      ])
      .meta({
        description:
          'The type of interaction event. For details, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
      })
      .exactOptional(),
    user: UserSchema.meta({
      description: 'The user that triggered the interaction event.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Google Chat app interaction event. To learn about interaction events, see [Receive and respond to interactions with your Google Chat app](https://developers.google.com/chat/api/guides/message-formats). To learn about event types and for example event payloads, see [Types of Google Chat app interaction events](https://developers.google.com/chat/api/guides/message-formats/events).',
  })

export type DeprecatedEvent = z.infer<typeof DeprecatedEventSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GroupSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Resource name for a Google Group. Represents a [group](https://cloud.google.com/identity/docs/reference/rest/v1/groups) in Cloud Identity Groups API. Format: groups/{group}',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Google Group in Google Chat.' })

export type Group = z.infer<typeof GroupSchema>

export const MembershipSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Optional. Immutable. The creation time of the membership, such as when a member joined or was invited to join a space. This field is output only, except when used to import historical memberships in import mode spaces.',
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Optional. Immutable. The deletion time of the membership, such as when a member left or was removed from a space. This field is output only, except when used to import historical memberships in import mode spaces.',
      })
      .exactOptional(),
    groupMember: GroupSchema.meta({
      description:
        "The Google Group the membership corresponds to. Only supports read operations. Other operations, like creating or updating a membership, aren't currently supported.",
    }).exactOptional(),
    member: UserSchema.meta({
      description:
        'The Google Chat user or app the membership corresponds to. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the membership, assigned by the server. Format: `spaces/{space}/members/{member}`',
      })
      .exactOptional(),
    role: z
      .enum(['MEMBERSHIP_ROLE_UNSPECIFIED', 'ROLE_MEMBER', 'ROLE_MANAGER'])
      .meta({
        description:
          "Optional. User's role within a Chat space, which determines their permitted actions in the space. [Developer Preview](https://developers.google.com/workspace/preview): This field can only be used as input in `UpdateMembership`.",
      })
      .exactOptional(),
    state: z
      .enum(['MEMBERSHIP_STATE_UNSPECIFIED', 'JOINED', 'INVITED', 'NOT_A_MEMBER'])
      .meta({ description: 'Output only. State of the membership.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a membership relation in Google Chat, such as whether a user or Chat app is invited to, part of, or absent from a space.',
  })

export type Membership = z.infer<typeof MembershipSchema>

export const ListMembershipsResponseSchema = z.object({
  memberships: z
    .array(MembershipSchema)
    .meta({ description: 'Unordered list. List of memberships in the requested (or first) page.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token that you can send as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
    })
    .exactOptional(),
})

export type ListMembershipsResponse = z.infer<typeof ListMembershipsResponseSchema>

export const ListMessagesResponseSchema = z.object({
  messages: z.array(MessageSchema).meta({ description: 'List of messages.' }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
    })
    .exactOptional(),
})

export type ListMessagesResponse = z.infer<typeof ListMessagesResponseSchema>

export const ReactionSchema = z
  .object({
    emoji: EmojiSchema.meta({ description: 'The emoji used in the reaction.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
      })
      .exactOptional(),
    user: UserSchema.meta({
      description: 'Output only. The user who created the reaction.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A reaction to a message.' })

export type Reaction = z.infer<typeof ReactionSchema>

export const ListReactionsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        "Continuation token to retrieve the next page of results. It's empty for the last page of results.",
    })
    .exactOptional(),
  reactions: z
    .array(ReactionSchema)
    .meta({ description: 'List of reactions in the requested (or first) page.' })
    .exactOptional(),
})

export type ListReactionsResponse = z.infer<typeof ListReactionsResponseSchema>

export const ListSpacesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'You can send a token as `pageToken` to retrieve the next page of results. If empty, there are no subsequent pages.',
    })
    .exactOptional(),
  spaces: z
    .array(SpaceSchema)
    .meta({ description: 'List of spaces in the requested (or first) page.' })
    .exactOptional(),
})

export type ListSpacesResponse = z.infer<typeof ListSpacesResponseSchema>

export const MediaSchema = z
  .object({
    resourceName: z.string().meta({ description: 'Name of the media resource.' }).exactOptional(),
  })
  .meta({ description: 'Media resource.' })

export type Media = z.infer<typeof MediaSchema>

export const SetUpSpaceRequestSchema = z.object({
  memberships: z
    .array(MembershipSchema)
    .meta({
      description:
        "Optional. The Google Chat users to invite to join the space. Omit the calling user, as they are added automatically. The set currently allows up to 20 memberships (in addition to the caller). The `Membership.member` field must contain a `user` with `name` populated (format: `users/{user}`) and `type` set to `User.Type.HUMAN`. You can only add human users when setting up a space (adding Chat apps is only supported for direct message setup with the calling app). You can also add members using the user's email as an alias for {user}. For example, the `user.name` can be `users/example@gmail.com`.\" To invite Gmail users or users from external Google Workspace domains, user's email must be used for `{user}`. Optional when setting `Space.spaceType` to `SPACE`. Required when setting `Space.spaceType` to `GROUP_CHAT`, along with at least two memberships. Required when setting `Space.spaceType` to `DIRECT_MESSAGE` with a human user, along with exactly one membership. Must be empty when creating a 1:1 conversation between a human and the calling Chat app (when setting `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`).",
    })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        'Optional. A unique identifier for this request. A random UUID is recommended. Specifying an existing request ID returns the space created with that ID instead of creating a new space. Specifying an existing request ID from the same Chat app with a different authenticated user returns an error.',
    })
    .exactOptional(),
  space: SpaceSchema.meta({
    description:
      "Required. The `Space.spaceType` field is required. To create a space, set `Space.spaceType` to `SPACE` and set `Space.displayName`. If you receive the error message `ALREADY_EXISTS` when setting up a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. To create a group chat, set `Space.spaceType` to `GROUP_CHAT`. Don't set `Space.displayName`. To create a 1:1 conversation between humans, set `Space.spaceType` to `DIRECT_MESSAGE` and set `Space.singleUserBotDm` to `false`. Don't set `Space.displayName` or `Space.spaceDetails`. To create an 1:1 conversation between a human and the calling Chat app, set `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`. Don't set `Space.displayName` or `Space.spaceDetails`. If a `DIRECT_MESSAGE` space already exists, that space is returned instead of creating a new space.",
  }).exactOptional(),
})

export type SetUpSpaceRequest = z.infer<typeof SetUpSpaceRequestSchema>

export const UploadAttachmentRequestSchema = z.object({
  filename: z
    .string()
    .meta({
      description: 'Required. The filename of the attachment, including the file extension.',
    })
    .exactOptional(),
})

export type UploadAttachmentRequest = z.infer<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = z.object({
  attachmentDataRef: AttachmentDataRefSchema.meta({
    description: 'Reference to the uploaded attachment.',
  }).exactOptional(),
})

export type UploadAttachmentResponse = z.infer<typeof UploadAttachmentResponseSchema>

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
  param: z.object({ resourceName: z.string() }),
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
  response: MediaSchema,
})

export const getV1SpacesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSpacesResponseSchema,
})

export const postV1SpacesHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
  }),
  json: SpaceSchema,
  response: SpaceSchema,
})

export const getV1SpacesFindDirectMessageHandler = defineHandler({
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
    name: z.string().exactOptional(),
  }),
  response: SpaceSchema,
})

export const postV1SpacesSetupHandler = defineHandler({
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
  json: SetUpSpaceRequestSchema,
  response: SpaceSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: AttachmentSchema,
})

export const putV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    allowMissing: z.stringbool().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: MessageSchema,
  response: MessageSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    force: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    allowMissing: z.stringbool().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: MessageSchema,
  response: MessageSchema,
})

export const postV1NameCompleteImportHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: CompleteImportSpaceRequestSchema,
  response: CompleteImportSpaceResponseSchema,
})

export const postV1ParentAttachmentsUploadHandler = defineHandler({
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
  response: UploadAttachmentResponseSchema,
})

export const getV1ParentMembersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showGroups: z.stringbool().exactOptional(),
    showInvited: z.stringbool().exactOptional(),
  }),
  response: ListMembershipsResponseSchema,
})

export const postV1ParentMembersHandler = defineHandler({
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
  json: MembershipSchema,
  response: MembershipSchema,
})

export const getV1ParentMessagesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListMessagesResponseSchema,
})

export const postV1ParentMessagesHandler = defineHandler({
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
    messageId: z.string().exactOptional(),
    messageReplyOption: z
      .enum([
        'MESSAGE_REPLY_OPTION_UNSPECIFIED',
        'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD',
        'REPLY_MESSAGE_OR_FAIL',
      ])
      .exactOptional(),
    requestId: z.string().exactOptional(),
    threadKey: z.string().exactOptional(),
  }),
  json: MessageSchema,
  response: MessageSchema,
})

export const getV1ParentReactionsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReactionsResponseSchema,
})

export const postV1ParentReactionsHandler = defineHandler({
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
  json: ReactionSchema,
  response: ReactionSchema,
})
