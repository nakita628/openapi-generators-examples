import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleTypeColorSchema = v.pipe(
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
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  ),
)

export type GoogleTypeColor = v.InferOutput<typeof GoogleTypeColorSchema>

export const GoogleAppsDriveLabelsV2betaBadgeColorsSchema = v.pipe(
  v.partial(
    v.object({
      backgroundColor: v.pipe(
        GoogleTypeColorSchema,
        v.description('Output only. Badge background that pairs with the foreground.'),
        v.metadata({ readOnly: true }),
      ),
      foregroundColor: v.pipe(
        GoogleTypeColorSchema,
        v.description('Output only. Badge foreground that pairs with the background.'),
        v.metadata({ readOnly: true }),
      ),
      soloColor: v.pipe(
        GoogleTypeColorSchema,
        v.description('Output only. Color that can be used for text without a background.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The color derived from BadgeConfig and changed to the closest recommended supported color.',
  ),
)

export type GoogleAppsDriveLabelsV2betaBadgeColors = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaBadgeColorsSchema
>

export const GoogleAppsDriveLabelsV2betaBadgeConfigSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(
        GoogleTypeColorSchema,
        v.description(
          'The color of the badge. When not specified, no badge is rendered. The background, foreground, and solo (light and dark mode) colors set here are changed in the Drive UI into the closest recommended supported color.',
        ),
      ),
      priorityOverride: v.pipe(
        v.string(),
        v.description(
          'Override the default global priority of this badge. When set to 0, the default priority heuristic is used.',
        ),
      ),
    }),
  ),
  v.description('Badge status of the label.'),
)

export type GoogleAppsDriveLabelsV2betaBadgeConfig = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaBadgeConfigSchema
>

export const GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. Label Permission resource name.')),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
    }),
  ),
  v.description(
    'Deletes a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  ),
)

export type GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema),
        v.description('Required. The request message specifying the resources to update.'),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
        ),
      ),
    }),
  ),
  v.description('Deletes one of more Label Permissions.'),
)

export type GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaLabelPermissionSchema = v.pipe(
  v.partial(
    v.object({
      audience: v.pipe(
        v.string(),
        v.description(
          'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
        ),
      ),
      group: v.pipe(v.string(), v.description('Group resource name.')),
      name: v.pipe(v.string(), v.description('Resource name of this permission.')),
      person: v.pipe(v.string(), v.description('Person resource name.')),
      role: v.pipe(
        v.picklist(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']),
        v.description('The role the principal should have.'),
      ),
    }),
  ),
  v.description('The permission that applies to a principal (user, group, audience) on a label.'),
)

export type GoogleAppsDriveLabelsV2betaLabelPermission = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelPermissionSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema = v.pipe(
  v.partial(
    v.object({
      labelPermission: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
        v.description('Required. The permission to create or update on the Label.'),
      ),
      parent: v.pipe(v.string(), v.description('Required. The parent Label resource name.')),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
    }),
  ),
  v.description(
    'Updates a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  ),
)

export type GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema),
        v.description('Required. The request message specifying the resources to update.'),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
        ),
      ),
    }),
  ),
  v.description('Updates one or more Label Permissions.'),
)

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
        v.description('Required. Permissions updated.'),
      ),
    }),
  ),
  v.description('Response for updating one or more Label Permissions.'),
)

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleAppsDriveLabelsV2betaDateLimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxValue: v.pipe(
        GoogleTypeDateSchema,
        v.description('Maximum value for the date Field type.'),
      ),
      minValue: v.pipe(
        GoogleTypeDateSchema,
        v.description('Minimum value for the date Field type.'),
      ),
    }),
  ),
  v.description('Limits for date Field type.'),
)

export type GoogleAppsDriveLabelsV2betaDateLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDateLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canRead: v.pipe(
        v.boolean(),
        v.description('Whether the user can read related applied metadata on items.'),
      ),
      canSearch: v.pipe(
        v.boolean(),
        v.description('Whether the user can search for Drive items referencing this field.'),
      ),
      canWrite: v.pipe(
        v.boolean(),
        v.description('Whether the user can set this field on Drive items.'),
      ),
    }),
  ),
  v.description('The capabilities related to this field on applied metadata.'),
)

export type GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      person: v.pipe(
        v.string(),
        v.description(
          'The identifier for this user that can be used with the People API to get more information. For example, people/12345678.',
        ),
      ),
    }),
  ),
  v.description('Information about a user.'),
)

export type GoogleAppsDriveLabelsV2betaUserInfo = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaUserInfoSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema = v.pipe(
  v.partial(
    v.object({
      dateFormat: v.pipe(
        v.string(),
        v.description('Output only. ICU date format.'),
        v.metadata({ readOnly: true }),
      ),
      dateFormatType: v.pipe(
        v.picklist(['DATE_FORMAT_UNSPECIFIED', 'LONG_DATE', 'SHORT_DATE']),
        v.description(
          'Localized date formatting option. Field values are rendered in this format according to their locale.',
        ),
      ),
      maxValue: v.pipe(
        GoogleTypeDateSchema,
        v.description('Output only. Maximum valid value (year, month, day).'),
        v.metadata({ readOnly: true }),
      ),
      minValue: v.pipe(
        GoogleTypeDateSchema,
        v.description('Output only. Minimum valid value (year, month, day).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Options for the date field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldDateOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether the field should be shown in the UI as disabled.'),
      ),
      hiddenInSearch: v.pipe(
        v.boolean(),
        v.description(
          'This field should be hidden in the search menu when searching for Drive items.',
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Whether the field should be shown as required in the UI.'),
      ),
      shownInApply: v.pipe(
        v.boolean(),
        v.description(
          'This field should be shown in the apply menu when applying values to a Drive item.',
        ),
      ),
    }),
  ),
  v.description('UI display hints for rendering a field.'),
)

export type GoogleAppsDriveLabelsV2betaFieldDisplayHints = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema = v.pipe(
  v.partial(
    v.object({
      maxValue: v.pipe(
        v.string(),
        v.description('Output only. The maximum valid value for the integer field.'),
        v.metadata({ readOnly: true }),
      ),
      minValue: v.pipe(
        v.string(),
        v.description('Output only. The minimum valid value for the integer field.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Options for the Integer field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldIntegerOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema = v.pipe(
  v.partial(
    v.object({
      hideInSearch: v.pipe(
        v.boolean(),
        v.description(
          'Whether to hide this disabled object in the search menu for Drive items. * When `false`, the object is generally shown in the UI as disabled but it appears in the search results when searching for Drive items. * When `true`, the object is generally hidden in the UI when searching for Drive items.',
        ),
      ),
      showInApply: v.pipe(
        v.boolean(),
        v.description(
          'Whether to show this disabled object in the apply menu on Drive items. * When `true`, the object is generally shown in the UI as disabled and is unselectable. * When `false`, the object is generally hidden in the UI.',
        ),
      ),
    }),
  ),
  v.description(
    'The policy that governs how to treat a disabled label, field, or selection choice in different contexts.',
  ),
)

export type GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleSchema = v.pipe(
  v.partial(
    v.object({
      disabledPolicy: v.pipe(
        GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
        v.description(
          'The policy that governs how to show a disabled label, field, or selection choice.',
        ),
      ),
      hasUnpublishedChanges: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the object associated with this lifecycle has unpublished changes.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'UNPUBLISHED_DRAFT', 'PUBLISHED', 'DISABLED', 'DELETED']),
        v.description('Output only. The state of the object associated with this lifecycle.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The lifecycle state of an object, such as label, field, or choice. The lifecycle enforces the following transitions: * `UNPUBLISHED_DRAFT` (starting state) * `UNPUBLISHED_DRAFT` -> `PUBLISHED` * `UNPUBLISHED_DRAFT` -> (Deleted) * `PUBLISHED` -> `DISABLED` * `DISABLED` -> `PUBLISHED` * `DISABLED` -> (Deleted) The published and disabled states have some distinct characteristics: * Published—Some kinds of changes might be made to an object in this state, in which case `has_unpublished_changes` will be true. Also, some kinds of changes are not permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the label are rejected. * Disabled—When disabled, the configured `DisabledPolicy` takes effect.',
  ),
)

export type GoogleAppsDriveLabelsV2betaLifecycle = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLifecycleSchema
>

export const GoogleAppsDriveLabelsV2betaLockStatusSchema = v.pipe(
  v.partial(
    v.object({
      locked: v.pipe(
        v.boolean(),
        v.description(
          "Output only. Indicates whether this label component is the (direct) target of a LabelLock. A label component can be implicitly locked even if it's not the direct target of a LabelLock, in which case this field is set to false.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Contains information about whether a label component should be considered locked.',
  ),
)

export type GoogleAppsDriveLabelsV2betaLockStatus = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLockStatusSchema
>

export const GoogleAppsDriveLabelsV2betaFieldPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Required. The display text to show in the UI identifying this field.'),
      ),
      insertBeforeField: v.pipe(
        v.string(),
        v.description(
          'Input only. Insert or move this field before the indicated field. If empty, the field is placed at the end of the list.',
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Whether the field should be marked as required.'),
      ),
    }),
  ),
  v.description('The basic properties of the field.'),
)

export type GoogleAppsDriveLabelsV2betaFieldProperties = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canDelete: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can delete this field. The user must have permission and the field must be deprecated.',
        ),
      ),
      canDisable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can disable this field. The user must have permission and this field must not already be disabled.',
        ),
      ),
      canEnable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can enable this field. The user must have permission and this field must be disabled.',
        ),
      ),
      canUpdate: v.pipe(v.boolean(), v.description('Whether the user can change this field.')),
    }),
  ),
  v.description('The capabilities related to this field when editing the field.'),
)

export type GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema =
  v.pipe(
    v.partial(
      v.object({
        canRead: v.pipe(
          v.boolean(),
          v.description('Whether the user can read related applied metadata on items.'),
        ),
        canSearch: v.pipe(
          v.boolean(),
          v.description('Whether the user can use this choice in search queries.'),
        ),
        canSelect: v.pipe(
          v.boolean(),
          v.description('Whether the user can select this choice on an item.'),
        ),
      }),
    ),
    v.description('The capabilities related to this choice on applied metadata.'),
  )

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema = v.pipe(
  v.partial(
    v.object({
      badgeColors: v.pipe(
        GoogleAppsDriveLabelsV2betaBadgeColorsSchema,
        v.description(
          'The colors to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
        ),
      ),
      badgePriority: v.pipe(
        v.string(),
        v.description(
          'The priority of this badge. Used to compare and sort between multiple badges. A lower number means the badge should be shown first. When a badging configuration is not present, this will be 0. Otherwise, this will be set to `BadgeConfig.priority_override` or the default heuristic which prefers creation date of the label, and field and option priority.',
        ),
      ),
      darkBadgeColors: v.pipe(
        GoogleAppsDriveLabelsV2betaBadgeColorsSchema,
        v.description(
          'The dark-mode color to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
        ),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether the option should be shown in the UI as disabled.'),
      ),
      hiddenInSearch: v.pipe(
        v.boolean(),
        v.description(
          'This option should be hidden in the search menu when searching for Drive items.',
        ),
      ),
      shownInApply: v.pipe(
        v.boolean(),
        v.description(
          'This option should be shown in the apply menu when applying values to a Drive item.',
        ),
      ),
    }),
  ),
  v.description('UI display hints for rendering an option.'),
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      badgeConfig: v.pipe(
        GoogleAppsDriveLabelsV2betaBadgeConfigSchema,
        v.description(
          'The badge configuration for this choice. When set, the label that owns this choice is considered a "badged label".',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of this label.')),
      displayName: v.pipe(
        v.string(),
        v.description('Required. The display text to show in the UI identifying this field.'),
      ),
      insertBeforeChoice: v.pipe(
        v.string(),
        v.description(
          'Input only. Insert or move this choice before the indicated choice. If empty, the choice is placed at the end of the list.',
        ),
      ),
    }),
  ),
  v.description('Basic properties of the choice.'),
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema =
  v.pipe(
    v.partial(
      v.object({
        canDelete: v.pipe(v.boolean(), v.description('Whether the user can delete this choice.')),
        canDisable: v.pipe(v.boolean(), v.description('Whether the user can disable this choice.')),
        canEnable: v.pipe(v.boolean(), v.description('Whether the user can enable this choice.')),
        canUpdate: v.pipe(v.boolean(), v.description('Whether the user can update this choice.')),
      }),
    ),
    v.description('The capabilities related to this choice when editing the choice.'),
  )

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema = v.pipe(
  v.partial(
    v.object({
      appliedCapabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema,
        v.description('Output only. The capabilities related to this choice on applied metadata.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this choice was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description('Output only. The user who created this choice.'),
        v.metadata({ readOnly: true }),
      ),
      disableTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this choice was disabled. This value has no meaning when the choice is not disabled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      disabler: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user who disabled this choice. This value has no meaning when the option is not disabled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayHints: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema,
        v.description('Output only. UI display hints for rendering a choice.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The unique value of the choice. This ID is autogenerated. Matches the regex: `([a-zA-Z0-9_])+`.',
        ),
      ),
      lifecycle: v.pipe(
        GoogleAppsDriveLabelsV2betaLifecycleSchema,
        v.description('Output only. Lifecycle of the choice.'),
        v.metadata({ readOnly: true }),
      ),
      lockStatus: v.pipe(
        GoogleAppsDriveLabelsV2betaLockStatusSchema,
        v.description('Output only. The LockStatus of this choice.'),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
        v.description('Basic properties of the choice.'),
      ),
      publishTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this choice was published. This value has no meaning when the choice is not published.',
        ),
        v.metadata({ readOnly: true }),
      ),
      publisher: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user who published this choice. This value has no meaning when the choice is not published.',
        ),
        v.metadata({ readOnly: true }),
      ),
      schemaCapabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema,
        v.description(
          'Output only. The capabilities related to this option when editing the option.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time this choice was updated last.'),
        v.metadata({ readOnly: true }),
      ),
      updater: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description('Output only. The user who updated this choice last.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Selection field choice.'),
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema
>

export const GoogleAppsDriveLabelsV2betaFieldListOptionsSchema = v.pipe(
  v.partial(
    v.object({
      maxEntries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of entries permitted.'),
      ),
    }),
  ),
  v.description('Options for a multi-valued variant of an associated field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldListOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldListOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      choices: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema),
        v.description(
          'The options available for this selection field. The list order is consistent, and modified with `insert_before_choice`.',
        ),
      ),
      listOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldListOptionsSchema,
        v.description(
          'When specified, indicates this field supports a list of values. Once the field is published, this cannot be changed.',
        ),
      ),
    }),
  ),
  v.description('Options for the selection field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema = v.pipe(
  v.partial(
    v.object({
      maxLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The maximum valid length of values for the text field.'),
        v.metadata({ readOnly: true }),
      ),
      minLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The minimum valid length of values for the text field.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Options for the Text field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldTextOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema = v.pipe(
  v.partial(
    v.object({
      listOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldListOptionsSchema,
        v.description(
          'When specified, indicates that this field supports a list of values. Once the field is published, this cannot be changed.',
        ),
      ),
    }),
  ),
  v.description('Options for the user field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldUserOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchema = v.pipe(
  v.partial(
    v.object({
      appliedCapabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema,
        v.description(
          'Output only. The capabilities this user has on this field and its value when the label is applied on Drive items.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this field was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description('Output only. The user who created this field.'),
        v.metadata({ readOnly: true }),
      ),
      dateOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema,
        v.description('Date field options.'),
      ),
      disableTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this field was disabled. This value has no meaning when the field is not disabled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      disabler: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user who disabled this field. This value has no meaning when the field is not disabled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayHints: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema,
        v.description('Output only. UI display hints for rendering a field.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. The key of a field, unique within a label or library. This value is autogenerated. Matches the regex: `([a-zA-Z0-9])+`',
        ),
        v.metadata({ readOnly: true }),
      ),
      integerOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema,
        v.description('Integer field options.'),
      ),
      lifecycle: v.pipe(
        GoogleAppsDriveLabelsV2betaLifecycleSchema,
        v.description('Output only. The lifecycle of this field.'),
        v.metadata({ readOnly: true }),
      ),
      lockStatus: v.pipe(
        GoogleAppsDriveLabelsV2betaLockStatusSchema,
        v.description('Output only. The LockStatus of this field.'),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldPropertiesSchema,
        v.description('The basic properties of the field.'),
      ),
      publisher: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user who published this field. This value has no meaning when the field is not published.',
        ),
        v.metadata({ readOnly: true }),
      ),
      queryKey: v.pipe(
        v.string(),
        v.description(
          'Output only. The key to use when constructing Drive search queries to find files based on values defined for this field on files. For example, "`{query_key}` > 2001-01-01".',
        ),
        v.metadata({ readOnly: true }),
      ),
      schemaCapabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema,
        v.description('Output only. The capabilities this user has when editing this field.'),
        v.metadata({ readOnly: true }),
      ),
      selectionOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema,
        v.description('Selection field options.'),
      ),
      textOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema,
        v.description('Text field options.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time this field was updated.'),
        v.metadata({ readOnly: true }),
      ),
      updater: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description('Output only. The user who modified this field.'),
        v.metadata({ readOnly: true }),
      ),
      userOptions: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema,
        v.description('User field options.'),
      ),
    }),
  ),
  v.description(
    'Defines a field that has a display name, data type, and other configuration options. This field defines the kind of metadata that may be set on a Drive item.',
  ),
)

export type GoogleAppsDriveLabelsV2betaField = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldSchema,
        v.description('Required. Field to create.'),
      ),
    }),
  ),
  v.description('Request to create a Field within a Label.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        choice: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema,
          v.description('Required. The Choice to create.'),
        ),
        fieldId: v.pipe(
          v.string(),
          v.description('Required. The Selection Field in which a Choice will be created.'),
        ),
      }),
    ),
    v.description('Request to create a Selection Choice.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.description('Required. ID of the Field to delete.')) }),
  ),
  v.description('Request to delete the Field.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        fieldId: v.pipe(
          v.string(),
          v.description('Required. The Selection Field from which a Choice will be deleted.'),
        ),
        id: v.pipe(v.string(), v.description('Required. Choice to delete.')),
      }),
    ),
    v.description('Request to delete a Choice.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema = v.pipe(
  v.partial(
    v.object({
      disabledPolicy: v.pipe(
        GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
        v.description('Required. Field Disabled Policy.'),
      ),
      id: v.pipe(v.string(), v.description('Required. Key of the Field to disable.')),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        ),
      ),
    }),
  ),
  v.description('Request to disable the Field.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        disabledPolicy: v.pipe(
          GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
          v.description('Required. The disabled policy to update.'),
        ),
        fieldId: v.pipe(
          v.string(),
          v.description('Required. The Selection Field in which a Choice will be disabled.'),
        ),
        id: v.pipe(v.string(), v.description('Required. Choice to disable.')),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
          ),
        ),
      }),
    ),
    v.description('Request to disable a Choice.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.description('Required. ID of the Field to enable.')) }),
  ),
  v.description('Request to enable the Field.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        fieldId: v.pipe(
          v.string(),
          v.description('Required. The Selection Field in which a Choice will be enabled.'),
        ),
        id: v.pipe(v.string(), v.description('Required. Choice to enable.')),
      }),
    ),
    v.description('Request to enable a Choice.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Required. The Field to update.')),
        properties: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldPropertiesSchema,
          v.description('Required. Basic Field properties.'),
        ),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
          ),
        ),
      }),
    ),
    v.description('Request to update Field properties.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema = v.pipe(
  v.partial(
    v.object({
      maxLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The maximum valid length of values for the text field.'),
        v.metadata({ readOnly: true }),
      ),
      minLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The minimum valid length of values for the text field.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Options the Long Text field type.'),
)

export type GoogleAppsDriveLabelsV2betaFieldLongTextOptions = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        dateOptions: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema,
          v.description('Update field to Date.'),
        ),
        id: v.pipe(v.string(), v.description('Required. The Field to update.')),
        integerOptions: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema,
          v.description('Update field to Integer.'),
        ),
        longTextOptions: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema,
          v.description('Update field to Long Text.'),
        ),
        selectionOptions: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema,
          v.description('Update field to Selection.'),
        ),
        textOptions: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema,
          v.description('Update field to Text.'),
        ),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root of `type_options` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
          ),
        ),
        userOptions: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema,
          v.description('Update field to User.'),
        ),
      }),
    ),
    v.description('Request to change the type of a Field.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaLabelPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the label.')),
      title: v.pipe(v.string(), v.description('Required. Title of the label.')),
    }),
  ),
  v.description('Basic properties of the label.'),
)

export type GoogleAppsDriveLabelsV2betaLabelProperties = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
          v.description('Required. Label properties to update.'),
        ),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `label_properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
          ),
        ),
      }),
    ),
    v.description('Updates basic properties of a Label.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        fieldId: v.pipe(v.string(), v.description('Required. The Selection Field to update.')),
        id: v.pipe(v.string(), v.description('Required. The Choice to update.')),
        properties: v.pipe(
          GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
          v.description('Required. The Choice properties to update.'),
        ),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
          ),
        ),
      }),
    ),
    v.description('Request to update a Choice properties.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequest =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema = v.pipe(
  v.partial(
    v.object({
      createField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema,
        v.description('Creates a new Field.'),
      ),
      createSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema,
        v.description('Creates Choice within a Selection field.'),
      ),
      deleteField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema,
        v.description('Deletes a Field from the label.'),
      ),
      deleteSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema,
        v.description('Delete a Choice within a Selection Field.'),
      ),
      disableField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema,
        v.description('Disables the Field.'),
      ),
      disableSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema,
        v.description('Disable a Choice within a Selection Field.'),
      ),
      enableField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema,
        v.description('Enables the Field.'),
      ),
      enableSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema,
        v.description('Enable a Choice within a Selection Field.'),
      ),
      updateField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema,
        v.description('Updates basic properties of a Field.'),
      ),
      updateFieldType: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema,
        v.description('Update Field type and/or type options.'),
      ),
      updateLabel: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema,
        v.description('Updates the Label properties.'),
      ),
      updateSelectionChoiceProperties: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema,
        v.description('Update a Choice properties within a Selection Field.'),
      ),
    }),
  ),
  v.description('A single kind of update to apply to a Label.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema
>

export const GoogleAppsDriveLabelsV2betaWriteControlSchema = v.pipe(
  v.partial(
    v.object({
      requiredRevisionId: v.pipe(
        v.string(),
        v.description(
          'The revision_id of the label that the write request will be applied to. If this is not the latest revision of the label, the request will not be processed and will return a 400 Bad Request error.',
        ),
      ),
    }),
  ),
  v.description(
    'Provides control over how write requests are executed. When not specified, the last write wins.',
  ),
)

export type GoogleAppsDriveLabelsV2betaWriteControl = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaWriteControlSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
        ),
      ),
      requests: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema),
        v.description(
          'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
        ),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
      view: v.pipe(
        v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
        v.description(
          'When specified, only certain fields belonging to the indicated view will be returned.',
        ),
      ),
      writeControl: v.pipe(
        GoogleAppsDriveLabelsV2betaWriteControlSchema,
        v.description('Provides control over how write requests are executed.'),
      ),
    }),
  ),
  v.description(
    'The set of requests for updating aspects of a Label. If any request is not valid, no requests will be applied.',
  ),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The field of the created field. When left blank in a create request, a key will be autogenerated and can be identified here.',
        ),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The priority of the created field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
        ),
      ),
    }),
  ),
  v.description('Response following Field create.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        fieldId: v.pipe(v.string(), v.description('The server-generated id of the field.')),
        id: v.pipe(
          v.string(),
          v.description('The server-generated ID of the created choice within the Field'),
        ),
      }),
    ),
    v.description('Response following Selection Choice create.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response following Field delete.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema =
  v.pipe(v.partial(v.object({})), v.description('Response following Choice delete.'))

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response following Field disable.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema =
  v.pipe(v.partial(v.object({})), v.description('Response following Choice disable.'))

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response following Field enable.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema =
  v.pipe(v.partial(v.object({})), v.description('Response following Choice enable.'))

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The priority of the updated field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
          ),
        ),
      }),
    ),
    v.description('Response following update to Field properties.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema =
  v.pipe(v.partial(v.object({})), v.description('Response following update to Field type.'))

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema =
  v.pipe(v.partial(v.object({})), v.description('Response following update to Label properties.'))

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The priority of the updated choice. The priority may change from what was specified to assure contiguous priorities between choices (1-n).',
          ),
        ),
      }),
    ),
    v.description('Response following update to Selection Choice properties.'),
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponse =
  v.InferOutput<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema = v.pipe(
  v.partial(
    v.object({
      createField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema,
        v.description('Creates a new Field.'),
      ),
      createSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema,
        v.description('Creates a new selection list option to add to a Selection Field.'),
      ),
      deleteField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema,
        v.description('Deletes a Field from the label.'),
      ),
      deleteSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema,
        v.description('Deletes a Choice from a Selection Field.'),
      ),
      disableField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema,
        v.description('Disables Field.'),
      ),
      disableSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema,
        v.description('Disables a Choice within a Selection Field.'),
      ),
      enableField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema,
        v.description('Enables Field.'),
      ),
      enableSelectionChoice: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema,
        v.description('Enables a Choice within a Selection Field.'),
      ),
      updateField: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema,
        v.description('Updates basic properties of a Field.'),
      ),
      updateFieldType: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema,
        v.description('Update Field type and/or type options.'),
      ),
      updateLabel: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema,
        v.description('Updated basic properties of a Label.'),
      ),
      updateSelectionChoiceProperties: v.pipe(
        GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema,
        v.description('Updates a Choice within a Selection Field.'),
      ),
    }),
  ),
  v.description('A single response from an update.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canApply: v.pipe(
        v.boolean(),
        v.description('Whether the user can apply this label to items.'),
      ),
      canRead: v.pipe(
        v.boolean(),
        v.description('Whether the user can read applied metadata related to this label.'),
      ),
      canRemove: v.pipe(
        v.boolean(),
        v.description('Whether the user can remove this label from items.'),
      ),
    }),
  ),
  v.description("The capabilities a user has on this label's applied metadata."),
)

export type GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema = v.pipe(
  v.partial(
    v.object({
      copyMode: v.pipe(
        v.picklist(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE']),
        v.description(
          'Indicates how the applied label and field values should be copied when a Drive item is copied.',
        ),
      ),
    }),
  ),
  v.description("Behavior of this label when it's applied to Drive items."),
)

export type GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether the label should be shown in the UI as disabled.'),
      ),
      hiddenInSearch: v.pipe(
        v.boolean(),
        v.description(
          'This label should be hidden in the search menu when searching for Drive items.',
        ),
      ),
      priority: v.pipe(v.string(), v.description('Order to display label in a list.')),
      shownInApply: v.pipe(
        v.boolean(),
        v.description(
          'This label should be shown in the apply menu when applying values to a Drive item.',
        ),
      ),
    }),
  ),
  v.description('UI display hints for rendering the label.'),
)

export type GoogleAppsDriveLabelsV2betaLabelDisplayHints = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canDelete: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can delete this label. The user must have permission and the label must be disabled.',
        ),
      ),
      canDisable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can disable this label. The user must have permission and this label must not already be disabled.',
        ),
      ),
      canEnable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can enable this label. The user must have permission and this label must be disabled.',
        ),
      ),
      canUpdate: v.pipe(v.boolean(), v.description('Whether the user can change this label.')),
    }),
  ),
  v.description('The capabilities related to this label when editing the label.'),
)

export type GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchema = v.pipe(
  v.partial(
    v.object({
      appliedCapabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
        v.description('Output only. The capabilities related to this label on applied metadata.'),
        v.metadata({ readOnly: true }),
      ),
      appliedLabelPolicy: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
        v.description("Output only. Behavior of this label when it's applied to Drive items."),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this label was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description('Output only. The user who created this label.'),
        v.metadata({ readOnly: true }),
      ),
      customer: v.pipe(
        v.string(),
        v.description(
          'Output only. The customer this label belongs to. For example: "customers/123abc789."',
        ),
        v.metadata({ readOnly: true }),
      ),
      disableTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      disabler: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayHints: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
        v.description('Output only. UI display hints for rendering the label.'),
        v.metadata({ readOnly: true }),
      ),
      fields: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaFieldSchema),
        v.description('List of fields in descending priority order.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
        ),
        v.metadata({ readOnly: true }),
      ),
      labelType: v.pipe(
        v.picklist(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN']),
        v.description('Required. The type of label.'),
      ),
      learnMoreUri: v.pipe(
        v.string(),
        v.description(
          'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
        ),
      ),
      lifecycle: v.pipe(
        GoogleAppsDriveLabelsV2betaLifecycleSchema,
        v.description(
          "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
        ),
        v.metadata({ readOnly: true }),
      ),
      lockStatus: v.pipe(
        GoogleAppsDriveLabelsV2betaLockStatusSchema,
        v.description('Output only. The LockStatus of this label.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
        ),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
        v.description('Required. The basic properties of the label.'),
      ),
      publishTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this label was published. This value has no meaning when the label is not published.',
        ),
        v.metadata({ readOnly: true }),
      ),
      publisher: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user who published this label. This value has no meaning when the label is not published.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revisionCreateTime: v.pipe(
        v.string(),
        v.description('Output only. The time this label revision was created.'),
        v.metadata({ readOnly: true }),
      ),
      revisionCreator: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description('Output only. The user who created this label revision.'),
        v.metadata({ readOnly: true }),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
        ),
        v.metadata({ readOnly: true }),
      ),
      schemaCapabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
        v.description('Output only. The capabilities the user has on this label.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A label defines a taxonomy that can be applied to Drive items in order to organize and search across items. Labels can be simple strings, or can contain fields that describe additional metadata that can be further used to organize and search Drive items.',
  ),
)

export type GoogleAppsDriveLabelsV2betaLabel = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema = v.pipe(
  v.partial(
    v.object({
      responses: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema),
        v.description(
          'The reply of the updates. This maps 1:1 with the updates, although responses to some requests may be empty.',
        ),
      ),
      updatedLabel: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelSchema,
        v.description(
          'The label after updates were applied. This is only set if [BatchUpdateLabelResponse2.include_label_in_response] is `true` and there were no errors.',
        ),
      ),
    }),
  ),
  v.description('Response for Label update.'),
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema = v.pipe(
  v.partial(
    v.object({
      disabledPolicy: v.pipe(
        GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
        v.description('Disabled policy to use.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        ),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
      writeControl: v.pipe(
        GoogleAppsDriveLabelsV2betaWriteControlSchema,
        v.description(
          'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        ),
      ),
    }),
  ),
  v.description('Request to deprecate a published Label.'),
)

export type GoogleAppsDriveLabelsV2betaDisableLabelRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
      writeControl: v.pipe(
        GoogleAppsDriveLabelsV2betaWriteControlSchema,
        v.description(
          'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        ),
      ),
    }),
  ),
  v.description('Request to enable a label.'),
)

export type GoogleAppsDriveLabelsV2betaEnableLabelRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaIntegerLimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxValue: v.pipe(v.string(), v.description('Maximum value for an integer Field type.')),
      minValue: v.pipe(v.string(), v.description('Minimum value for an integer Field type.')),
    }),
  ),
  v.description('Limits for integer Field type.'),
)

export type GoogleAppsDriveLabelsV2betaIntegerLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaIntegerLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLongTextLimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum length allowed for a long text Field type.'),
      ),
      minLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum length allowed for a long text Field type.'),
      ),
    }),
  ),
  v.description('Limits for long text Field type.'),
)

export type GoogleAppsDriveLabelsV2betaLongTextLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLongTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaListLimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxEntries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of values allowed for the Field type.'),
      ),
    }),
  ),
  v.description('Limits for list-variant of a Field type.'),
)

export type GoogleAppsDriveLabelsV2betaListLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaListLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaSelectionLimitsSchema = v.pipe(
  v.partial(
    v.object({
      listLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaListLimitsSchema,
        v.description('Limits for list-variant of a Field type.'),
      ),
      maxChoices: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The max number of choices.'),
      ),
      maxDeletedChoices: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of deleted choices.'),
      ),
      maxDisplayNameLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum length for display name.'),
      ),
      maxIdLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum ID length for a selection options.'),
      ),
    }),
  ),
  v.description('Limits for selection Field type.'),
)

export type GoogleAppsDriveLabelsV2betaSelectionLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaSelectionLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaTextLimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum length allowed for a text Field type.'),
      ),
      minLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum length allowed for a text Field type.'),
      ),
    }),
  ),
  v.description('Limits for text Field type.'),
)

export type GoogleAppsDriveLabelsV2betaTextLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaUserLimitsSchema = v.pipe(
  v.partial(
    v.object({
      listLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaListLimitsSchema,
        v.description('Limits for list-variant of a Field type.'),
      ),
    }),
  ),
  v.description('Limits for Field.Type.USER.'),
)

export type GoogleAppsDriveLabelsV2betaUserLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaUserLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldLimitsSchema = v.pipe(
  v.partial(
    v.object({
      dateLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaDateLimitsSchema,
        v.description('Date Field limits.'),
      ),
      integerLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaIntegerLimitsSchema,
        v.description('Integer Field limits.'),
      ),
      longTextLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaLongTextLimitsSchema,
        v.description('Long text Field limits.'),
      ),
      maxDescriptionLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Limits for Field description, also called help text.'),
      ),
      maxDisplayNameLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Limits for Field title.'),
      ),
      maxIdLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max length for the id.'),
      ),
      selectionLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaSelectionLimitsSchema,
        v.description('Selection Field limits.'),
      ),
      textLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaTextLimitsSchema,
        v.description('The relevant limits for the specified Field.Type. Text Field limits.'),
      ),
      userLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaUserLimitsSchema,
        v.description('User Field limits.'),
      ),
    }),
  ),
  v.description(
    'Field constants governing the structure of a Field; such as, the maximum title length, minimum and maximum field values or length, etc.',
  ),
)

export type GoogleAppsDriveLabelsV2betaFieldLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaFieldLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLimitsSchema = v.pipe(
  v.partial(
    v.object({
      fieldLimits: v.pipe(
        GoogleAppsDriveLabelsV2betaFieldLimitsSchema,
        v.description('The limits for Fields.'),
      ),
      maxDeletedFields: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of published Fields that can be deleted.'),
      ),
      maxDescriptionLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of characters allowed for the description.'),
      ),
      maxDraftRevisions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of draft revisions that will be kept before deleting old drafts.',
        ),
      ),
      maxFields: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of Fields allowed within the label.'),
      ),
      maxTitleLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of characters allowed for the title.'),
      ),
      name: v.pipe(v.string(), v.description('Resource name.')),
    }),
  ),
  v.description(
    'Label constraints governing the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
  ),
)

export type GoogleAppsDriveLabelsV2betaLabelLimits = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canViewPolicy: v.pipe(
        v.boolean(),
        v.description('True if the user is authorized to view the policy.'),
      ),
    }),
  ),
  v.description("A description of a user's capabilities on a LabelLock."),
)

export type GoogleAppsDriveLabelsV2betaLabelLockCapabilities = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockSchema = v.pipe(
  v.partial(
    v.object({
      capabilities: v.pipe(
        GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema,
        v.description("Output only. The user's capabilities on this LabelLock."),
        v.metadata({ readOnly: true }),
      ),
      choiceId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Selection Field Choice that should be locked. If present, `field_id` must also be present.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this LabelLock was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        GoogleAppsDriveLabelsV2betaUserInfoSchema,
        v.description(
          'Output only. The user whose credentials were used to create the LabelLock. This will not be present if no user was responsible for creating the LabelLock.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description(
          'Output only. A timestamp indicating when this LabelLock was scheduled for deletion. This will be present only if this LabelLock is in the DELETING state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      fieldId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Field that should be locked. Empty if the whole Label should be locked.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Resource name of this LabelLock.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETING']),
        v.description("Output only. This LabelLock's state."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A Lock that can be applied to a Label, Field, or Choice.'),
)

export type GoogleAppsDriveLabelsV2betaLabelLock = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaLabelLockSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema = v.pipe(
  v.partial(
    v.object({
      labelLocks: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaLabelLockSchema),
        v.description('LabelLocks.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token of the next page in the response.'),
      ),
    }),
  ),
  v.description('The response to a ListLabelLocksRequest.'),
)

export type GoogleAppsDriveLabelsV2betaListLabelLocksResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      labelPermissions: v.pipe(
        v.array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
        v.description('Label permissions.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token of the next page in the response.'),
      ),
    }),
  ),
  v.description('Response for listing the permissions on a Label.'),
)

export type GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(v.array(GoogleAppsDriveLabelsV2betaLabelSchema), v.description('Labels.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token of the next page in the response.'),
      ),
    }),
  ),
  v.description('Response for listing Labels.'),
)

export type GoogleAppsDriveLabelsV2betaListLabelsResponse = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaListLabelsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
      writeControl: v.pipe(
        GoogleAppsDriveLabelsV2betaWriteControlSchema,
        v.description(
          'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        ),
      ),
    }),
  ),
  v.description('Request to publish a label.'),
)

export type GoogleAppsDriveLabelsV2betaPublishLabelRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema = v.pipe(
  v.partial(
    v.object({
      copyMode: v.pipe(
        v.picklist(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE']),
        v.description(
          'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
      ),
      useAdminAccess: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
      ),
      view: v.pipe(
        v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
        v.description(
          'When specified, only certain fields belonging to the indicated view will be returned.',
        ),
      ),
    }),
  ),
  v.description(
    'Request to update the `CopyMode` of the given Label. Changes to this policy are not revisioned, do not require publishing, and take effect immediately. \\',
  ),
)

export type GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequest = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canAccessLabelManager: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the user is allowed access to the label manager.'),
        v.metadata({ readOnly: true }),
      ),
      canAdministrateLabels: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the user is an administrator for the shared labels feature.',
        ),
        v.metadata({ readOnly: true }),
      ),
      canCreateAdminLabels: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the user is allowed to create new admin labels.'),
        v.metadata({ readOnly: true }),
      ),
      canCreateSharedLabels: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the user is allowed to create new shared labels.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Resource name for the user capabilities.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The capabilities of a user.'),
)

export type GoogleAppsDriveLabelsV2betaUserCapabilities = v.InferOutput<
  typeof GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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

export const getV2betaLabelsHandler = defineHandler({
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
      customer: v.string(),
      languageCode: v.string(),
      minimumRole: v.picklist([
        'LABEL_ROLE_UNSPECIFIED',
        'READER',
        'APPLIER',
        'ORGANIZER',
        'EDITOR',
      ]),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      publishedOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      view: v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
    }),
  ),
  response: GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
})

export const postV2betaLabelsHandler = defineHandler({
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
      languageCode: v.string(),
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleAppsDriveLabelsV2betaLabelSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const getV2betaLimitsLabelHandler = defineHandler({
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
  response: GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
})

export const getV2betaNameHandler = defineHandler({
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
      customer: v.string(),
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      view: v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
    }),
  ),
  response: GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
})

export const deleteV2betaNameHandler = defineHandler({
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
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'writeControl.requiredRevisionId': v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const postV2betaNameDeltaHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema,
})

export const postV2betaNameDisableHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const postV2betaNameEnableHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const postV2betaNamePublishHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const postV2betaNameUpdateLabelCopyModeHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const getV2betaParentLocksHandler = defineHandler({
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
  response: GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
})

export const getV2betaParentPermissionsHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
})

export const postV2betaParentPermissionsHandler = defineHandler({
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
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  response: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
})

export const patchV2betaParentPermissionsHandler = defineHandler({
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
      useAdminAccess: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  response: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
})

export const postV2betaParentPermissionsBatchDeleteHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV2betaParentPermissionsBatchUpdateHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema,
  response: GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
})
