import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleTypeColorSchema = type({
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
  "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
)

export type GoogleTypeColor = typeof GoogleTypeColorSchema.infer

export const GoogleAppsDriveLabelsV2betaBadgeColorsSchema = type({
  'backgroundColor?': GoogleTypeColorSchema.describe(
    'Output only. Badge background that pairs with the foreground.',
  ),
  'foregroundColor?': GoogleTypeColorSchema.describe(
    'Output only. Badge foreground that pairs with the background.',
  ),
  'soloColor?': GoogleTypeColorSchema.describe(
    'Output only. Color that can be used for text without a background.',
  ),
}).describe(
  'The color derived from BadgeConfig and changed to the closest recommended supported color.',
)

export type GoogleAppsDriveLabelsV2betaBadgeColors =
  typeof GoogleAppsDriveLabelsV2betaBadgeColorsSchema.infer

export const GoogleAppsDriveLabelsV2betaBadgeConfigSchema = type({
  'color?': GoogleTypeColorSchema.describe(
    'The color of the badge. When not specified, no badge is rendered. The background, foreground, and solo (light and dark mode) colors set here are changed in the Drive UI into the closest recommended supported color.',
  ),
  'priorityOverride?': type('string').describe(
    'Override the default global priority of this badge. When set to 0, the default priority heuristic is used.',
  ),
}).describe('Badge status of the label.')

export type GoogleAppsDriveLabelsV2betaBadgeConfig =
  typeof GoogleAppsDriveLabelsV2betaBadgeConfigSchema.infer

export const GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema = type({
  'name?': type('string').describe('Required. Label Permission resource name.'),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
}).describe(
  'Deletes a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
)

export type GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest =
  typeof GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema = type({
  'requests?': type(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema)
    .array()
    .describe('Required. The request message specifying the resources to update.'),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
  ),
}).describe('Deletes one of more Label Permissions.')

export type GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest =
  typeof GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelPermissionSchema = type({
  'audience?': type('string').describe(
    'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
  ),
  'email?': type('string').describe(
    'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
  ),
  'group?': type('string').describe('Group resource name.'),
  'name?': type('string').describe('Resource name of this permission.'),
  'person?': type('string').describe('Person resource name.'),
  'role?': type(
    "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
  ).describe('The role the principal should have.'),
}).describe('The permission that applies to a principal (user, group, audience) on a label.')

export type GoogleAppsDriveLabelsV2betaLabelPermission =
  typeof GoogleAppsDriveLabelsV2betaLabelPermissionSchema.infer

export const GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema = type({
  'labelPermission?': GoogleAppsDriveLabelsV2betaLabelPermissionSchema.describe(
    'Required. The permission to create or update on the Label.',
  ),
  'parent?': type('string').describe('Required. The parent Label resource name.'),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
}).describe(
  'Updates a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
)

export type GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest =
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema = type({
  'requests?': type(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema)
    .array()
    .describe('Required. The request message specifying the resources to update.'),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
  ),
}).describe('Updates one or more Label Permissions.')

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest =
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema = type({
  'permissions?': type(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .array()
    .describe('Required. Permissions updated.'),
}).describe('Response for updating one or more Label Permissions.')

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse =
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema.infer

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const GoogleAppsDriveLabelsV2betaDateLimitsSchema = type({
  'maxValue?': GoogleTypeDateSchema.describe('Maximum value for the date Field type.'),
  'minValue?': GoogleTypeDateSchema.describe('Minimum value for the date Field type.'),
}).describe('Limits for date Field type.')

export type GoogleAppsDriveLabelsV2betaDateLimits =
  typeof GoogleAppsDriveLabelsV2betaDateLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema = type({
  'canRead?': type('boolean').describe(
    'Whether the user can read related applied metadata on items.',
  ),
  'canSearch?': type('boolean').describe(
    'Whether the user can search for Drive items referencing this field.',
  ),
  'canWrite?': type('boolean').describe('Whether the user can set this field on Drive items.'),
}).describe('The capabilities related to this field on applied metadata.')

export type GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities =
  typeof GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaUserInfoSchema = type({
  'person?': type('string').describe(
    'The identifier for this user that can be used with the People API to get more information. For example, people/12345678.',
  ),
}).describe('Information about a user.')

export type GoogleAppsDriveLabelsV2betaUserInfo =
  typeof GoogleAppsDriveLabelsV2betaUserInfoSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema = type({
  'dateFormat?': type('string').describe('Output only. ICU date format.'),
  'dateFormatType?': type("'DATE_FORMAT_UNSPECIFIED' | 'LONG_DATE' | 'SHORT_DATE'").describe(
    'Localized date formatting option. Field values are rendered in this format according to their locale.',
  ),
  'maxValue?': GoogleTypeDateSchema.describe(
    'Output only. Maximum valid value (year, month, day).',
  ),
  'minValue?': GoogleTypeDateSchema.describe(
    'Output only. Minimum valid value (year, month, day).',
  ),
}).describe('Options for the date field type.')

export type GoogleAppsDriveLabelsV2betaFieldDateOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema = type({
  'disabled?': type('boolean').describe('Whether the field should be shown in the UI as disabled.'),
  'hiddenInSearch?': type('boolean').describe(
    'This field should be hidden in the search menu when searching for Drive items.',
  ),
  'required?': type('boolean').describe('Whether the field should be shown as required in the UI.'),
  'shownInApply?': type('boolean').describe(
    'This field should be shown in the apply menu when applying values to a Drive item.',
  ),
}).describe('UI display hints for rendering a field.')

export type GoogleAppsDriveLabelsV2betaFieldDisplayHints =
  typeof GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema = type({
  'maxValue?': type('string').describe(
    'Output only. The maximum valid value for the integer field.',
  ),
  'minValue?': type('string').describe(
    'Output only. The minimum valid value for the integer field.',
  ),
}).describe('Options for the Integer field type.')

export type GoogleAppsDriveLabelsV2betaFieldIntegerOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema = type({
  'hideInSearch?': type('boolean').describe(
    'Whether to hide this disabled object in the search menu for Drive items. * When `false`, the object is generally shown in the UI as disabled but it appears in the search results when searching for Drive items. * When `true`, the object is generally hidden in the UI when searching for Drive items.',
  ),
  'showInApply?': type('boolean').describe(
    'Whether to show this disabled object in the apply menu on Drive items. * When `true`, the object is generally shown in the UI as disabled and is unselectable. * When `false`, the object is generally hidden in the UI.',
  ),
}).describe(
  'The policy that governs how to treat a disabled label, field, or selection choice in different contexts.',
)

export type GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy =
  typeof GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.infer

export const GoogleAppsDriveLabelsV2betaLifecycleSchema = type({
  'disabledPolicy?': GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.describe(
    'The policy that governs how to show a disabled label, field, or selection choice.',
  ),
  'hasUnpublishedChanges?': type('boolean').describe(
    'Output only. Whether the object associated with this lifecycle has unpublished changes.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'UNPUBLISHED_DRAFT' | 'PUBLISHED' | 'DISABLED' | 'DELETED'",
  ).describe('Output only. The state of the object associated with this lifecycle.'),
}).describe(
  'The lifecycle state of an object, such as label, field, or choice. The lifecycle enforces the following transitions: * `UNPUBLISHED_DRAFT` (starting state) * `UNPUBLISHED_DRAFT` -> `PUBLISHED` * `UNPUBLISHED_DRAFT` -> (Deleted) * `PUBLISHED` -> `DISABLED` * `DISABLED` -> `PUBLISHED` * `DISABLED` -> (Deleted) The published and disabled states have some distinct characteristics: * Published—Some kinds of changes might be made to an object in this state, in which case `has_unpublished_changes` will be true. Also, some kinds of changes are not permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the label are rejected. * Disabled—When disabled, the configured `DisabledPolicy` takes effect.',
)

export type GoogleAppsDriveLabelsV2betaLifecycle =
  typeof GoogleAppsDriveLabelsV2betaLifecycleSchema.infer

export const GoogleAppsDriveLabelsV2betaLockStatusSchema = type({
  'locked?': type('boolean').describe(
    "Output only. Indicates whether this label component is the (direct) target of a LabelLock. A label component can be implicitly locked even if it's not the direct target of a LabelLock, in which case this field is set to false.",
  ),
}).describe('Contains information about whether a label component should be considered locked.')

export type GoogleAppsDriveLabelsV2betaLockStatus =
  typeof GoogleAppsDriveLabelsV2betaLockStatusSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldPropertiesSchema = type({
  'displayName?': type('string').describe(
    'Required. The display text to show in the UI identifying this field.',
  ),
  'insertBeforeField?': type('string').describe(
    'Input only. Insert or move this field before the indicated field. If empty, the field is placed at the end of the list.',
  ),
  'required?': type('boolean').describe('Whether the field should be marked as required.'),
}).describe('The basic properties of the field.')

export type GoogleAppsDriveLabelsV2betaFieldProperties =
  typeof GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema = type({
  'canDelete?': type('boolean').describe(
    'Whether the user can delete this field. The user must have permission and the field must be deprecated.',
  ),
  'canDisable?': type('boolean').describe(
    'Whether the user can disable this field. The user must have permission and this field must not already be disabled.',
  ),
  'canEnable?': type('boolean').describe(
    'Whether the user can enable this field. The user must have permission and this field must be disabled.',
  ),
  'canUpdate?': type('boolean').describe('Whether the user can change this field.'),
}).describe('The capabilities related to this field when editing the field.')

export type GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities =
  typeof GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema = type(
  {
    'canRead?': type('boolean').describe(
      'Whether the user can read related applied metadata on items.',
    ),
    'canSearch?': type('boolean').describe(
      'Whether the user can use this choice in search queries.',
    ),
    'canSelect?': type('boolean').describe('Whether the user can select this choice on an item.'),
  },
).describe('The capabilities related to this choice on applied metadata.')

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities =
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema = type({
  'badgeColors?': GoogleAppsDriveLabelsV2betaBadgeColorsSchema.describe(
    'The colors to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
  ),
  'badgePriority?': type('string').describe(
    'The priority of this badge. Used to compare and sort between multiple badges. A lower number means the badge should be shown first. When a badging configuration is not present, this will be 0. Otherwise, this will be set to `BadgeConfig.priority_override` or the default heuristic which prefers creation date of the label, and field and option priority.',
  ),
  'darkBadgeColors?': GoogleAppsDriveLabelsV2betaBadgeColorsSchema.describe(
    'The dark-mode color to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
  ),
  'disabled?': type('boolean').describe(
    'Whether the option should be shown in the UI as disabled.',
  ),
  'hiddenInSearch?': type('boolean').describe(
    'This option should be hidden in the search menu when searching for Drive items.',
  ),
  'shownInApply?': type('boolean').describe(
    'This option should be shown in the apply menu when applying values to a Drive item.',
  ),
}).describe('UI display hints for rendering an option.')

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints =
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema = type({
  'badgeConfig?': GoogleAppsDriveLabelsV2betaBadgeConfigSchema.describe(
    'The badge configuration for this choice. When set, the label that owns this choice is considered a "badged label".',
  ),
  'description?': type('string').describe('The description of this label.'),
  'displayName?': type('string').describe(
    'Required. The display text to show in the UI identifying this field.',
  ),
  'insertBeforeChoice?': type('string').describe(
    'Input only. Insert or move this choice before the indicated choice. If empty, the choice is placed at the end of the list.',
  ),
}).describe('Basic properties of the choice.')

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties =
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema = type({
  'canDelete?': type('boolean').describe('Whether the user can delete this choice.'),
  'canDisable?': type('boolean').describe('Whether the user can disable this choice.'),
  'canEnable?': type('boolean').describe('Whether the user can enable this choice.'),
  'canUpdate?': type('boolean').describe('Whether the user can update this choice.'),
}).describe('The capabilities related to this choice when editing the choice.')

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities =
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema = type({
  'appliedCapabilities?':
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema.describe(
      'Output only. The capabilities related to this choice on applied metadata.',
    ),
  'createTime?': type('string').describe('Output only. The time this choice was created.'),
  'creator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who created this choice.',
  ),
  'disableTime?': type('string').describe(
    'Output only. The time this choice was disabled. This value has no meaning when the choice is not disabled.',
  ),
  'disabler?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who disabled this choice. This value has no meaning when the option is not disabled.',
  ),
  'displayHints?':
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema.describe(
      'Output only. UI display hints for rendering a choice.',
    ),
  'id?': type('string').describe(
    'The unique value of the choice. This ID is autogenerated. Matches the regex: `([a-zA-Z0-9_])+`.',
  ),
  'lifecycle?': GoogleAppsDriveLabelsV2betaLifecycleSchema.describe(
    'Output only. Lifecycle of the choice.',
  ),
  'lockStatus?': GoogleAppsDriveLabelsV2betaLockStatusSchema.describe(
    'Output only. The LockStatus of this choice.',
  ),
  'properties?': GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.describe(
    'Basic properties of the choice.',
  ),
  'publishTime?': type('string').describe(
    'Output only. The time this choice was published. This value has no meaning when the choice is not published.',
  ),
  'publisher?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who published this choice. This value has no meaning when the choice is not published.',
  ),
  'schemaCapabilities?':
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema.describe(
      'Output only. The capabilities related to this option when editing the option.',
    ),
  'updateTime?': type('string').describe('Output only. The time this choice was updated last.'),
  'updater?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who updated this choice last.',
  ),
}).describe('Selection field choice.')

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice =
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldListOptionsSchema = type({
  'maxEntries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of entries permitted.',
  ),
}).describe('Options for a multi-valued variant of an associated field type.')

export type GoogleAppsDriveLabelsV2betaFieldListOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema = type({
  'choices?': type(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema)
    .array()
    .describe(
      'The options available for this selection field. The list order is consistent, and modified with `insert_before_choice`.',
    ),
  'listOptions?': GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.describe(
    'When specified, indicates this field supports a list of values. Once the field is published, this cannot be changed.',
  ),
}).describe('Options for the selection field type.')

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema = type({
  'maxLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The maximum valid length of values for the text field.',
  ),
  'minLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The minimum valid length of values for the text field.',
  ),
}).describe('Options for the Text field type.')

export type GoogleAppsDriveLabelsV2betaFieldTextOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema = type({
  'listOptions?': GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.describe(
    'When specified, indicates that this field supports a list of values. Once the field is published, this cannot be changed.',
  ),
}).describe('Options for the user field type.')

export type GoogleAppsDriveLabelsV2betaFieldUserOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldSchema = type({
  'appliedCapabilities?': GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema.describe(
    'Output only. The capabilities this user has on this field and its value when the label is applied on Drive items.',
  ),
  'createTime?': type('string').describe('Output only. The time this field was created.'),
  'creator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who created this field.',
  ),
  'dateOptions?': GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.describe('Date field options.'),
  'disableTime?': type('string').describe(
    'Output only. The time this field was disabled. This value has no meaning when the field is not disabled.',
  ),
  'disabler?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who disabled this field. This value has no meaning when the field is not disabled.',
  ),
  'displayHints?': GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema.describe(
    'Output only. UI display hints for rendering a field.',
  ),
  'id?': type('string').describe(
    'Output only. The key of a field, unique within a label or library. This value is autogenerated. Matches the regex: `([a-zA-Z0-9])+`',
  ),
  'integerOptions?':
    GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.describe('Integer field options.'),
  'lifecycle?': GoogleAppsDriveLabelsV2betaLifecycleSchema.describe(
    'Output only. The lifecycle of this field.',
  ),
  'lockStatus?': GoogleAppsDriveLabelsV2betaLockStatusSchema.describe(
    'Output only. The LockStatus of this field.',
  ),
  'properties?': GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.describe(
    'The basic properties of the field.',
  ),
  'publisher?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who published this field. This value has no meaning when the field is not published.',
  ),
  'queryKey?': type('string').describe(
    'Output only. The key to use when constructing Drive search queries to find files based on values defined for this field on files. For example, "`{query_key}` > 2001-01-01".',
  ),
  'schemaCapabilities?': GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema.describe(
    'Output only. The capabilities this user has when editing this field.',
  ),
  'selectionOptions?': GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.describe(
    'Selection field options.',
  ),
  'textOptions?': GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.describe('Text field options.'),
  'updateTime?': type('string').describe('Output only. The time this field was updated.'),
  'updater?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who modified this field.',
  ),
  'userOptions?': GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.describe('User field options.'),
}).describe(
  'Defines a field that has a display name, data type, and other configuration options. This field defines the kind of metadata that may be set on a Drive item.',
)

export type GoogleAppsDriveLabelsV2betaField = typeof GoogleAppsDriveLabelsV2betaFieldSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema = type({
  'field?': GoogleAppsDriveLabelsV2betaFieldSchema.describe('Required. Field to create.'),
}).describe('Request to create a Field within a Label.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema =
  type({
    'choice?': GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema.describe(
      'Required. The Choice to create.',
    ),
    'fieldId?': type('string').describe(
      'Required. The Selection Field in which a Choice will be created.',
    ),
  }).describe('Request to create a Selection Choice.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema = type({
  'id?': type('string').describe('Required. ID of the Field to delete.'),
}).describe('Request to delete the Field.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema =
  type({
    'fieldId?': type('string').describe(
      'Required. The Selection Field from which a Choice will be deleted.',
    ),
    'id?': type('string').describe('Required. Choice to delete.'),
  }).describe('Request to delete a Choice.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema = type({
  'disabledPolicy?': GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.describe(
    'Required. Field Disabled Policy.',
  ),
  'id?': type('string').describe('Required. Key of the Field to disable.'),
  'updateMask?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
  ),
}).describe('Request to disable the Field.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema =
  type({
    'disabledPolicy?': GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.describe(
      'Required. The disabled policy to update.',
    ),
    'fieldId?': type('string').describe(
      'Required. The Selection Field in which a Choice will be disabled.',
    ),
    'id?': type('string').describe('Required. Choice to disable.'),
    'updateMask?': type('string').describe(
      'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
    ),
  }).describe('Request to disable a Choice.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema = type({
  'id?': type('string').describe('Required. ID of the Field to enable.'),
}).describe('Request to enable the Field.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema =
  type({
    'fieldId?': type('string').describe(
      'Required. The Selection Field in which a Choice will be enabled.',
    ),
    'id?': type('string').describe('Required. Choice to enable.'),
  }).describe('Request to enable a Choice.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema =
  type({
    'id?': type('string').describe('Required. The Field to update.'),
    'properties?': GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.describe(
      'Required. Basic Field properties.',
    ),
    'updateMask?': type('string').describe(
      'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
    ),
  }).describe('Request to update Field properties.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema = type({
  'maxLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The maximum valid length of values for the text field.',
  ),
  'minLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The minimum valid length of values for the text field.',
  ),
}).describe('Options the Long Text field type.')

export type GoogleAppsDriveLabelsV2betaFieldLongTextOptions =
  typeof GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema = type({
  'dateOptions?':
    GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.describe('Update field to Date.'),
  'id?': type('string').describe('Required. The Field to update.'),
  'integerOptions?': GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.describe(
    'Update field to Integer.',
  ),
  'longTextOptions?': GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema.describe(
    'Update field to Long Text.',
  ),
  'selectionOptions?': GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.describe(
    'Update field to Selection.',
  ),
  'textOptions?':
    GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.describe('Update field to Text.'),
  'updateMask?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root of `type_options` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
  ),
  'userOptions?':
    GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.describe('Update field to User.'),
}).describe('Request to change the type of a Field.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelPropertiesSchema = type({
  'description?': type('string').describe('The description of the label.'),
  'title?': type('string').describe('Required. Title of the label.'),
}).describe('Basic properties of the label.')

export type GoogleAppsDriveLabelsV2betaLabelProperties =
  typeof GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema =
  type({
    'properties?': GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.describe(
      'Required. Label properties to update.',
    ),
    'updateMask?': type('string').describe(
      'The fields that should be updated. At least one field must be specified. The root `label_properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
    ),
  }).describe('Updates basic properties of a Label.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema =
  type({
    'fieldId?': type('string').describe('Required. The Selection Field to update.'),
    'id?': type('string').describe('Required. The Choice to update.'),
    'properties?': GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.describe(
      'Required. The Choice properties to update.',
    ),
    'updateMask?': type('string').describe(
      'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
    ),
  }).describe('Request to update a Choice properties.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema = type({
  'createField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema.describe(
      'Creates a new Field.',
    ),
  'createSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema.describe(
      'Creates Choice within a Selection field.',
    ),
  'deleteField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema.describe(
      'Deletes a Field from the label.',
    ),
  'deleteSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema.describe(
      'Delete a Choice within a Selection Field.',
    ),
  'disableField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema.describe(
      'Disables the Field.',
    ),
  'disableSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema.describe(
      'Disable a Choice within a Selection Field.',
    ),
  'enableField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema.describe(
      'Enables the Field.',
    ),
  'enableSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema.describe(
      'Enable a Choice within a Selection Field.',
    ),
  'updateField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema.describe(
      'Updates basic properties of a Field.',
    ),
  'updateFieldType?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema.describe(
      'Update Field type and/or type options.',
    ),
  'updateLabel?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema.describe(
      'Updates the Label properties.',
    ),
  'updateSelectionChoiceProperties?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema.describe(
      'Update a Choice properties within a Selection Field.',
    ),
}).describe('A single kind of update to apply to a Label.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaWriteControlSchema = type({
  'requiredRevisionId?': type('string').describe(
    'The revision_id of the label that the write request will be applied to. If this is not the latest revision of the label, the request will not be processed and will return a 400 Bad Request error.',
  ),
}).describe(
  'Provides control over how write requests are executed. When not specified, the last write wins.',
)

export type GoogleAppsDriveLabelsV2betaWriteControl =
  typeof GoogleAppsDriveLabelsV2betaWriteControlSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
  ),
  'requests?': type(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema)
    .array()
    .describe(
      'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
    ),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
  'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'").describe(
    'When specified, only certain fields belonging to the indicated view will be returned.',
  ),
  'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
    'Provides control over how write requests are executed.',
  ),
}).describe(
  'The set of requests for updating aspects of a Label. If any request is not valid, no requests will be applied.',
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequest =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema = type({
  'id?': type('string').describe(
    'The field of the created field. When left blank in a create request, a key will be autogenerated and can be identified here.',
  ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The priority of the created field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
  ),
}).describe('Response following Field create.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema =
  type({
    'fieldId?': type('string').describe('The server-generated id of the field.'),
    'id?': type('string').describe(
      'The server-generated ID of the created choice within the Field',
    ),
  }).describe('Response following Selection Choice create.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema = type(
  {},
).describe('Response following Field delete.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema =
  type({}).describe('Response following Choice delete.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema = type(
  {},
).describe('Response following Field disable.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema =
  type({}).describe('Response following Choice disable.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema = type(
  {},
).describe('Response following Field enable.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema =
  type({}).describe('Response following Choice enable.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema =
  type({
    'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The priority of the updated field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
    ),
  }).describe('Response following update to Field properties.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema =
  type({}).describe('Response following update to Field type.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema =
  type({}).describe('Response following update to Label properties.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema =
  type({
    'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The priority of the updated choice. The priority may change from what was specified to assure contiguous priorities between choices (1-n).',
    ),
  }).describe('Response following update to Selection Choice properties.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema = type({
  'createField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema.describe(
      'Creates a new Field.',
    ),
  'createSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema.describe(
      'Creates a new selection list option to add to a Selection Field.',
    ),
  'deleteField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema.describe(
      'Deletes a Field from the label.',
    ),
  'deleteSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema.describe(
      'Deletes a Choice from a Selection Field.',
    ),
  'disableField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema.describe(
      'Disables Field.',
    ),
  'disableSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema.describe(
      'Disables a Choice within a Selection Field.',
    ),
  'enableField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema.describe(
      'Enables Field.',
    ),
  'enableSelectionChoice?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema.describe(
      'Enables a Choice within a Selection Field.',
    ),
  'updateField?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema.describe(
      'Updates basic properties of a Field.',
    ),
  'updateFieldType?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema.describe(
      'Update Field type and/or type options.',
    ),
  'updateLabel?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema.describe(
      'Updated basic properties of a Label.',
    ),
  'updateSelectionChoiceProperties?':
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema.describe(
      'Updates a Choice within a Selection Field.',
    ),
}).describe('A single response from an update.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema = type({
  'canApply?': type('boolean').describe('Whether the user can apply this label to items.'),
  'canRead?': type('boolean').describe(
    'Whether the user can read applied metadata related to this label.',
  ),
  'canRemove?': type('boolean').describe('Whether the user can remove this label from items.'),
}).describe("The capabilities a user has on this label's applied metadata.")

export type GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities =
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema = type({
  'copyMode?': type(
    "'COPY_MODE_UNSPECIFIED' | 'DO_NOT_COPY' | 'ALWAYS_COPY' | 'COPY_APPLIABLE'",
  ).describe(
    'Indicates how the applied label and field values should be copied when a Drive item is copied.',
  ),
}).describe("Behavior of this label when it's applied to Drive items.")

export type GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy =
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.infer

export const GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema = type({
  'disabled?': type('boolean').describe('Whether the label should be shown in the UI as disabled.'),
  'hiddenInSearch?': type('boolean').describe(
    'This label should be hidden in the search menu when searching for Drive items.',
  ),
  'priority?': type('string').describe('Order to display label in a list.'),
  'shownInApply?': type('boolean').describe(
    'This label should be shown in the apply menu when applying values to a Drive item.',
  ),
}).describe('UI display hints for rendering the label.')

export type GoogleAppsDriveLabelsV2betaLabelDisplayHints =
  typeof GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema = type({
  'canDelete?': type('boolean').describe(
    'Whether the user can delete this label. The user must have permission and the label must be disabled.',
  ),
  'canDisable?': type('boolean').describe(
    'Whether the user can disable this label. The user must have permission and this label must not already be disabled.',
  ),
  'canEnable?': type('boolean').describe(
    'Whether the user can enable this label. The user must have permission and this label must be disabled.',
  ),
  'canUpdate?': type('boolean').describe('Whether the user can change this label.'),
}).describe('The capabilities related to this label when editing the label.')

export type GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities =
  typeof GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelSchema = type({
  'appliedCapabilities?': GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.describe(
    'Output only. The capabilities related to this label on applied metadata.',
  ),
  'appliedLabelPolicy?': GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.describe(
    "Output only. Behavior of this label when it's applied to Drive items.",
  ),
  'createTime?': type('string').describe('Output only. The time this label was created.'),
  'creator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who created this label.',
  ),
  'customer?': type('string').describe(
    'Output only. The customer this label belongs to. For example: "customers/123abc789."',
  ),
  'disableTime?': type('string').describe(
    'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
  ),
  'disabler?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
  ),
  'displayHints?': GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.describe(
    'Output only. UI display hints for rendering the label.',
  ),
  'fields?': type(GoogleAppsDriveLabelsV2betaFieldSchema)
    .array()
    .describe('List of fields in descending priority order.'),
  'id?': type('string').describe(
    'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
  ),
  'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'SHARED' | 'ADMIN'").describe(
    'Required. The type of label.',
  ),
  'learnMoreUri?': type('string').describe(
    'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
  ),
  'lifecycle?': GoogleAppsDriveLabelsV2betaLifecycleSchema.describe(
    "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
  ),
  'lockStatus?': GoogleAppsDriveLabelsV2betaLockStatusSchema.describe(
    'Output only. The LockStatus of this label.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
  ),
  'properties?': GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.describe(
    'Required. The basic properties of the label.',
  ),
  'publishTime?': type('string').describe(
    'Output only. The time this label was published. This value has no meaning when the label is not published.',
  ),
  'publisher?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who published this label. This value has no meaning when the label is not published.',
  ),
  'revisionCreateTime?': type('string').describe(
    'Output only. The time this label revision was created.',
  ),
  'revisionCreator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user who created this label revision.',
  ),
  'revisionId?': type('string').describe(
    'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
  ),
  'schemaCapabilities?': GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.describe(
    'Output only. The capabilities the user has on this label.',
  ),
}).describe(
  'A label defines a taxonomy that can be applied to Drive items in order to organize and search across items. Labels can be simple strings, or can contain fields that describe additional metadata that can be further used to organize and search Drive items.',
)

export type GoogleAppsDriveLabelsV2betaLabel = typeof GoogleAppsDriveLabelsV2betaLabelSchema.infer

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema = type({
  'responses?': type(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema)
    .array()
    .describe(
      'The reply of the updates. This maps 1:1 with the updates, although responses to some requests may be empty.',
    ),
  'updatedLabel?': GoogleAppsDriveLabelsV2betaLabelSchema.describe(
    'The label after updates were applied. This is only set if [BatchUpdateLabelResponse2.include_label_in_response] is `true` and there were no errors.',
  ),
}).describe('Response for Label update.')

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponse =
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema = type({
  'disabledPolicy?':
    GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.describe('Disabled policy to use.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
  ),
  'updateMask?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
  ),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
  'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
    'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
  ),
}).describe('Request to deprecate a published Label.')

export type GoogleAppsDriveLabelsV2betaDisableLabelRequest =
  typeof GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
  ),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
  'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
    'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
  ),
}).describe('Request to enable a label.')

export type GoogleAppsDriveLabelsV2betaEnableLabelRequest =
  typeof GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaIntegerLimitsSchema = type({
  'maxValue?': type('string').describe('Maximum value for an integer Field type.'),
  'minValue?': type('string').describe('Minimum value for an integer Field type.'),
}).describe('Limits for integer Field type.')

export type GoogleAppsDriveLabelsV2betaIntegerLimits =
  typeof GoogleAppsDriveLabelsV2betaIntegerLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaLongTextLimitsSchema = type({
  'maxLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum length allowed for a long text Field type.',
  ),
  'minLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum length allowed for a long text Field type.',
  ),
}).describe('Limits for long text Field type.')

export type GoogleAppsDriveLabelsV2betaLongTextLimits =
  typeof GoogleAppsDriveLabelsV2betaLongTextLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaListLimitsSchema = type({
  'maxEntries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of values allowed for the Field type.',
  ),
}).describe('Limits for list-variant of a Field type.')

export type GoogleAppsDriveLabelsV2betaListLimits =
  typeof GoogleAppsDriveLabelsV2betaListLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaSelectionLimitsSchema = type({
  'listLimits?': GoogleAppsDriveLabelsV2betaListLimitsSchema.describe(
    'Limits for list-variant of a Field type.',
  ),
  'maxChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of choices.',
  ),
  'maxDeletedChoices?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum number of deleted choices.'),
  'maxDisplayNameLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum length for display name.'),
  'maxIdLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum ID length for a selection options.',
  ),
}).describe('Limits for selection Field type.')

export type GoogleAppsDriveLabelsV2betaSelectionLimits =
  typeof GoogleAppsDriveLabelsV2betaSelectionLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaTextLimitsSchema = type({
  'maxLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum length allowed for a text Field type.',
  ),
  'minLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum length allowed for a text Field type.',
  ),
}).describe('Limits for text Field type.')

export type GoogleAppsDriveLabelsV2betaTextLimits =
  typeof GoogleAppsDriveLabelsV2betaTextLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaUserLimitsSchema = type({
  'listLimits?': GoogleAppsDriveLabelsV2betaListLimitsSchema.describe(
    'Limits for list-variant of a Field type.',
  ),
}).describe('Limits for Field.Type.USER.')

export type GoogleAppsDriveLabelsV2betaUserLimits =
  typeof GoogleAppsDriveLabelsV2betaUserLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaFieldLimitsSchema = type({
  'dateLimits?': GoogleAppsDriveLabelsV2betaDateLimitsSchema.describe('Date Field limits.'),
  'integerLimits?':
    GoogleAppsDriveLabelsV2betaIntegerLimitsSchema.describe('Integer Field limits.'),
  'longTextLimits?':
    GoogleAppsDriveLabelsV2betaLongTextLimitsSchema.describe('Long text Field limits.'),
  'maxDescriptionLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Limits for Field description, also called help text.'),
  'maxDisplayNameLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Limits for Field title.'),
  'maxIdLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max length for the id.',
  ),
  'selectionLimits?':
    GoogleAppsDriveLabelsV2betaSelectionLimitsSchema.describe('Selection Field limits.'),
  'textLimits?': GoogleAppsDriveLabelsV2betaTextLimitsSchema.describe(
    'The relevant limits for the specified Field.Type. Text Field limits.',
  ),
  'userLimits?': GoogleAppsDriveLabelsV2betaUserLimitsSchema.describe('User Field limits.'),
}).describe(
  'Field constants governing the structure of a Field; such as, the maximum title length, minimum and maximum field values or length, etc.',
)

export type GoogleAppsDriveLabelsV2betaFieldLimits =
  typeof GoogleAppsDriveLabelsV2betaFieldLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelLimitsSchema = type({
  'fieldLimits?': GoogleAppsDriveLabelsV2betaFieldLimitsSchema.describe('The limits for Fields.'),
  'maxDeletedFields?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of published Fields that can be deleted.'),
  'maxDescriptionLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of characters allowed for the description.'),
  'maxDraftRevisions?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of draft revisions that will be kept before deleting old drafts.'),
  'maxFields?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of Fields allowed within the label.',
  ),
  'maxTitleLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of characters allowed for the title.',
  ),
  'name?': type('string').describe('Resource name.'),
}).describe(
  'Label constraints governing the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
)

export type GoogleAppsDriveLabelsV2betaLabelLimits =
  typeof GoogleAppsDriveLabelsV2betaLabelLimitsSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema = type({
  'canViewPolicy?': type('boolean').describe('True if the user is authorized to view the policy.'),
}).describe("A description of a user's capabilities on a LabelLock.")

export type GoogleAppsDriveLabelsV2betaLabelLockCapabilities =
  typeof GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema.infer

export const GoogleAppsDriveLabelsV2betaLabelLockSchema = type({
  'capabilities?': GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema.describe(
    "Output only. The user's capabilities on this LabelLock.",
  ),
  'choiceId?': type('string').describe(
    'The ID of the Selection Field Choice that should be locked. If present, `field_id` must also be present.',
  ),
  'createTime?': type('string').describe('Output only. The time this LabelLock was created.'),
  'creator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
    'Output only. The user whose credentials were used to create the LabelLock. This will not be present if no user was responsible for creating the LabelLock.',
  ),
  'deleteTime?': type('string').describe(
    'Output only. A timestamp indicating when this LabelLock was scheduled for deletion. This will be present only if this LabelLock is in the DELETING state.',
  ),
  'fieldId?': type('string').describe(
    'The ID of the Field that should be locked. Empty if the whole Label should be locked.',
  ),
  'name?': type('string').describe('Output only. Resource name of this LabelLock.'),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'DELETING'").describe(
    "Output only. This LabelLock's state.",
  ),
}).describe('A Lock that can be applied to a Label, Field, or Choice.')

export type GoogleAppsDriveLabelsV2betaLabelLock =
  typeof GoogleAppsDriveLabelsV2betaLabelLockSchema.infer

export const GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema = type({
  'labelLocks?': type(GoogleAppsDriveLabelsV2betaLabelLockSchema).array().describe('LabelLocks.'),
  'nextPageToken?': type('string').describe('The token of the next page in the response.'),
}).describe('The response to a ListLabelLocksRequest.')

export type GoogleAppsDriveLabelsV2betaListLabelLocksResponse =
  typeof GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema = type({
  'labelPermissions?': type(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .array()
    .describe('Label permissions.'),
  'nextPageToken?': type('string').describe('The token of the next page in the response.'),
}).describe('Response for listing the permissions on a Label.')

export type GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse =
  typeof GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaListLabelsResponseSchema = type({
  'labels?': type(GoogleAppsDriveLabelsV2betaLabelSchema).array().describe('Labels.'),
  'nextPageToken?': type('string').describe('The token of the next page in the response.'),
}).describe('Response for listing Labels.')

export type GoogleAppsDriveLabelsV2betaListLabelsResponse =
  typeof GoogleAppsDriveLabelsV2betaListLabelsResponseSchema.infer

export const GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
  ),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
  'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
    'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
  ),
}).describe('Request to publish a label.')

export type GoogleAppsDriveLabelsV2betaPublishLabelRequest =
  typeof GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema = type({
  'copyMode?': type(
    "'COPY_MODE_UNSPECIFIED' | 'DO_NOT_COPY' | 'ALWAYS_COPY' | 'COPY_APPLIABLE'",
  ).describe(
    'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
  ),
  'useAdminAccess?': type('boolean').describe(
    "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
  ),
  'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'").describe(
    'When specified, only certain fields belonging to the indicated view will be returned.',
  ),
}).describe(
  'Request to update the `CopyMode` of the given Label. Changes to this policy are not revisioned, do not require publishing, and take effect immediately. \\',
)

export type GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequest =
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema.infer

export const GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema = type({
  'canAccessLabelManager?': type('boolean').describe(
    'Output only. Whether the user is allowed access to the label manager.',
  ),
  'canAdministrateLabels?': type('boolean').describe(
    'Output only. Whether the user is an administrator for the shared labels feature.',
  ),
  'canCreateAdminLabels?': type('boolean').describe(
    'Output only. Whether the user is allowed to create new admin labels.',
  ),
  'canCreateSharedLabels?': type('boolean').describe(
    'Output only. Whether the user is allowed to create new shared labels.',
  ),
  'name?': type('string').describe('Output only. Resource name for the user capabilities.'),
}).describe('The capabilities of a user.')

export type GoogleAppsDriveLabelsV2betaUserCapabilities =
  typeof GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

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

export const getV2betaLabelsHandler = defineHandler({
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
      'customer?': 'string',
      'languageCode?': 'string',
      'minimumRole?': "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'publishedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': "'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'",
    })['~standard'],
  },
  response: { '~standard': GoogleAppsDriveLabelsV2betaListLabelsResponseSchema['~standard'] },
})

export const postV2betaLabelsHandler = defineHandler({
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
      'languageCode?': 'string',
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleAppsDriveLabelsV2betaLabelSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelSchema['~standard'] },
})

export const getV2betaLimitsLabelHandler = defineHandler({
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
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelLimitsSchema['~standard'] },
})

export const getV2betaNameHandler = defineHandler({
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
      'customer?': 'string',
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': "'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'",
    })['~standard'],
  },
  response: { '~standard': GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema['~standard'] },
})

export const deleteV2betaNameHandler = defineHandler({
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
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'writeControl.requiredRevisionId?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV2betaNameDeltaHandler = defineHandler({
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
  json: { '~standard': GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema['~standard'] },
})

export const postV2betaNameDisableHandler = defineHandler({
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
  json: { '~standard': GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelSchema['~standard'] },
})

export const postV2betaNameEnableHandler = defineHandler({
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
  json: { '~standard': GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelSchema['~standard'] },
})

export const postV2betaNamePublishHandler = defineHandler({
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
  json: { '~standard': GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelSchema['~standard'] },
})

export const postV2betaNameUpdateLabelCopyModeHandler = defineHandler({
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
  json: { '~standard': GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelSchema['~standard'] },
})

export const getV2betaParentLocksHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema['~standard'] },
})

export const getV2betaParentPermissionsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema['~standard'],
  },
})

export const postV2betaParentPermissionsHandler = defineHandler({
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
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleAppsDriveLabelsV2betaLabelPermissionSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelPermissionSchema['~standard'] },
})

export const patchV2betaParentPermissionsHandler = defineHandler({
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
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleAppsDriveLabelsV2betaLabelPermissionSchema['~standard'] },
  response: { '~standard': GoogleAppsDriveLabelsV2betaLabelPermissionSchema['~standard'] },
})

export const postV2betaParentPermissionsBatchDeleteHandler = defineHandler({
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
  json: {
    '~standard': GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV2betaParentPermissionsBatchUpdateHandler = defineHandler({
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
  json: {
    '~standard': GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema['~standard'],
  },
})
