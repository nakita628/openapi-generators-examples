import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleTypeColorSchema = z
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

export type GoogleTypeColor = z.infer<typeof GoogleTypeColorSchema>

export const GoogleAppsDriveLabelsV2betaBadgeColorsSchema = z
  .object({
    backgroundColor: GoogleTypeColorSchema.meta({
      description: 'Output only. Badge background that pairs with the foreground.',
      readOnly: true,
    }).exactOptional(),
    foregroundColor: GoogleTypeColorSchema.meta({
      description: 'Output only. Badge foreground that pairs with the background.',
      readOnly: true,
    }).exactOptional(),
    soloColor: GoogleTypeColorSchema.meta({
      description: 'Output only. Color that can be used for text without a background.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'The color derived from BadgeConfig and changed to the closest recommended supported color.',
  })

export type GoogleAppsDriveLabelsV2betaBadgeColors = z.infer<
  typeof GoogleAppsDriveLabelsV2betaBadgeColorsSchema
>

export const GoogleAppsDriveLabelsV2betaBadgeConfigSchema = z
  .object({
    color: GoogleTypeColorSchema.meta({
      description:
        'The color of the badge. When not specified, no badge is rendered. The background, foreground, and solo (light and dark mode) colors set here are changed in the Drive UI into the closest recommended supported color.',
    }).exactOptional(),
    priorityOverride: z
      .string()
      .meta({
        description:
          'Override the default global priority of this badge. When set to 0, the default priority heuristic is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Badge status of the label.' })

export type GoogleAppsDriveLabelsV2betaBadgeConfig = z.infer<
  typeof GoogleAppsDriveLabelsV2betaBadgeConfigSchema
>

export const GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. Label Permission resource name.' })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deletes a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  })

export type GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema = z
  .object({
    requests: z
      .array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema)
      .meta({ description: 'Required. The request message specifying the resources to update.' })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Deletes one of more Label Permissions.' })

export type GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaLabelPermissionSchema = z
  .object({
    audience: z
      .string()
      .meta({
        description:
          'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
      })
      .exactOptional(),
    group: z.string().meta({ description: 'Group resource name.' }).exactOptional(),
    name: z.string().meta({ description: 'Resource name of this permission.' }).exactOptional(),
    person: z.string().meta({ description: 'Person resource name.' }).exactOptional(),
    role: z
      .enum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'])
      .meta({ description: 'The role the principal should have.' })
      .exactOptional(),
  })
  .meta({
    description: 'The permission that applies to a principal (user, group, audience) on a label.',
  })

export type GoogleAppsDriveLabelsV2betaLabelPermission = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelPermissionSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema = z
  .object({
    labelPermission: GoogleAppsDriveLabelsV2betaLabelPermissionSchema.meta({
      description: 'Required. The permission to create or update on the Label.',
    }).exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent Label resource name.' })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Updates a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  })

export type GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema = z
  .object({
    requests: z
      .array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema)
      .meta({ description: 'Required. The request message specifying the resources to update.' })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Updates one or more Label Permissions.' })

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
      .meta({ description: 'Required. Permissions updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for updating one or more Label Permissions.' })

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema
>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleAppsDriveLabelsV2betaDateLimitsSchema = z
  .object({
    maxValue: GoogleTypeDateSchema.meta({
      description: 'Maximum value for the date Field type.',
    }).exactOptional(),
    minValue: GoogleTypeDateSchema.meta({
      description: 'Minimum value for the date Field type.',
    }).exactOptional(),
  })
  .meta({ description: 'Limits for date Field type.' })

export type GoogleAppsDriveLabelsV2betaDateLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDateLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema = z
  .object({
    canRead: z
      .boolean()
      .meta({ description: 'Whether the user can read related applied metadata on items.' })
      .exactOptional(),
    canSearch: z
      .boolean()
      .meta({ description: 'Whether the user can search for Drive items referencing this field.' })
      .exactOptional(),
    canWrite: z
      .boolean()
      .meta({ description: 'Whether the user can set this field on Drive items.' })
      .exactOptional(),
  })
  .meta({ description: 'The capabilities related to this field on applied metadata.' })

export type GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaUserInfoSchema = z
  .object({
    person: z
      .string()
      .meta({
        description:
          'The identifier for this user that can be used with the People API to get more information. For example, people/12345678.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a user.' })

export type GoogleAppsDriveLabelsV2betaUserInfo = z.infer<
  typeof GoogleAppsDriveLabelsV2betaUserInfoSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema = z
  .object({
    dateFormat: z
      .string()
      .meta({ description: 'Output only. ICU date format.', readOnly: true })
      .exactOptional(),
    dateFormatType: z
      .enum(['DATE_FORMAT_UNSPECIFIED', 'LONG_DATE', 'SHORT_DATE'])
      .meta({
        description:
          'Localized date formatting option. Field values are rendered in this format according to their locale.',
      })
      .exactOptional(),
    maxValue: GoogleTypeDateSchema.meta({
      description: 'Output only. Maximum valid value (year, month, day).',
      readOnly: true,
    }).exactOptional(),
    minValue: GoogleTypeDateSchema.meta({
      description: 'Output only. Minimum valid value (year, month, day).',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Options for the date field type.' })

export type GoogleAppsDriveLabelsV2betaFieldDateOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Whether the field should be shown in the UI as disabled.' })
      .exactOptional(),
    hiddenInSearch: z
      .boolean()
      .meta({
        description:
          'This field should be hidden in the search menu when searching for Drive items.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Whether the field should be shown as required in the UI.' })
      .exactOptional(),
    shownInApply: z
      .boolean()
      .meta({
        description:
          'This field should be shown in the apply menu when applying values to a Drive item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'UI display hints for rendering a field.' })

export type GoogleAppsDriveLabelsV2betaFieldDisplayHints = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema = z
  .object({
    maxValue: z
      .string()
      .meta({
        description: 'Output only. The maximum valid value for the integer field.',
        readOnly: true,
      })
      .exactOptional(),
    minValue: z
      .string()
      .meta({
        description: 'Output only. The minimum valid value for the integer field.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for the Integer field type.' })

export type GoogleAppsDriveLabelsV2betaFieldIntegerOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema = z
  .object({
    hideInSearch: z
      .boolean()
      .meta({
        description:
          'Whether to hide this disabled object in the search menu for Drive items. * When `false`, the object is generally shown in the UI as disabled but it appears in the search results when searching for Drive items. * When `true`, the object is generally hidden in the UI when searching for Drive items.',
      })
      .exactOptional(),
    showInApply: z
      .boolean()
      .meta({
        description:
          'Whether to show this disabled object in the apply menu on Drive items. * When `true`, the object is generally shown in the UI as disabled and is unselectable. * When `false`, the object is generally hidden in the UI.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The policy that governs how to treat a disabled label, field, or selection choice in different contexts.',
  })

export type GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleSchema = z
  .object({
    disabledPolicy: GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.meta({
      description:
        'The policy that governs how to show a disabled label, field, or selection choice.',
    }).exactOptional(),
    hasUnpublishedChanges: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the object associated with this lifecycle has unpublished changes.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'UNPUBLISHED_DRAFT', 'PUBLISHED', 'DISABLED', 'DELETED'])
      .meta({
        description: 'Output only. The state of the object associated with this lifecycle.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The lifecycle state of an object, such as label, field, or choice. The lifecycle enforces the following transitions: * `UNPUBLISHED_DRAFT` (starting state) * `UNPUBLISHED_DRAFT` -> `PUBLISHED` * `UNPUBLISHED_DRAFT` -> (Deleted) * `PUBLISHED` -> `DISABLED` * `DISABLED` -> `PUBLISHED` * `DISABLED` -> (Deleted) The published and disabled states have some distinct characteristics: * Published—Some kinds of changes might be made to an object in this state, in which case `has_unpublished_changes` will be true. Also, some kinds of changes are not permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the label are rejected. * Disabled—When disabled, the configured `DisabledPolicy` takes effect.',
  })

export type GoogleAppsDriveLabelsV2betaLifecycle = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLifecycleSchema
>

export const GoogleAppsDriveLabelsV2betaLockStatusSchema = z
  .object({
    locked: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates whether this label component is the (direct) target of a LabelLock. A label component can be implicitly locked even if it's not the direct target of a LabelLock, in which case this field is set to false.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about whether a label component should be considered locked.',
  })

export type GoogleAppsDriveLabelsV2betaLockStatus = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLockStatusSchema
>

export const GoogleAppsDriveLabelsV2betaFieldPropertiesSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Required. The display text to show in the UI identifying this field.' })
      .exactOptional(),
    insertBeforeField: z
      .string()
      .meta({
        description:
          'Input only. Insert or move this field before the indicated field. If empty, the field is placed at the end of the list.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Whether the field should be marked as required.' })
      .exactOptional(),
  })
  .meta({ description: 'The basic properties of the field.' })

export type GoogleAppsDriveLabelsV2betaFieldProperties = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema = z
  .object({
    canDelete: z
      .boolean()
      .meta({
        description:
          'Whether the user can delete this field. The user must have permission and the field must be deprecated.',
      })
      .exactOptional(),
    canDisable: z
      .boolean()
      .meta({
        description:
          'Whether the user can disable this field. The user must have permission and this field must not already be disabled.',
      })
      .exactOptional(),
    canEnable: z
      .boolean()
      .meta({
        description:
          'Whether the user can enable this field. The user must have permission and this field must be disabled.',
      })
      .exactOptional(),
    canUpdate: z
      .boolean()
      .meta({ description: 'Whether the user can change this field.' })
      .exactOptional(),
  })
  .meta({ description: 'The capabilities related to this field when editing the field.' })

export type GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema = z
  .object({
    canRead: z
      .boolean()
      .meta({ description: 'Whether the user can read related applied metadata on items.' })
      .exactOptional(),
    canSearch: z
      .boolean()
      .meta({ description: 'Whether the user can use this choice in search queries.' })
      .exactOptional(),
    canSelect: z
      .boolean()
      .meta({ description: 'Whether the user can select this choice on an item.' })
      .exactOptional(),
  })
  .meta({ description: 'The capabilities related to this choice on applied metadata.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema = z
  .object({
    badgeColors: GoogleAppsDriveLabelsV2betaBadgeColorsSchema.meta({
      description:
        'The colors to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
    }).exactOptional(),
    badgePriority: z
      .string()
      .meta({
        description:
          'The priority of this badge. Used to compare and sort between multiple badges. A lower number means the badge should be shown first. When a badging configuration is not present, this will be 0. Otherwise, this will be set to `BadgeConfig.priority_override` or the default heuristic which prefers creation date of the label, and field and option priority.',
      })
      .exactOptional(),
    darkBadgeColors: GoogleAppsDriveLabelsV2betaBadgeColorsSchema.meta({
      description:
        'The dark-mode color to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
    }).exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether the option should be shown in the UI as disabled.' })
      .exactOptional(),
    hiddenInSearch: z
      .boolean()
      .meta({
        description:
          'This option should be hidden in the search menu when searching for Drive items.',
      })
      .exactOptional(),
    shownInApply: z
      .boolean()
      .meta({
        description:
          'This option should be shown in the apply menu when applying values to a Drive item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'UI display hints for rendering an option.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema = z
  .object({
    badgeConfig: GoogleAppsDriveLabelsV2betaBadgeConfigSchema.meta({
      description:
        'The badge configuration for this choice. When set, the label that owns this choice is considered a "badged label".',
    }).exactOptional(),
    description: z.string().meta({ description: 'The description of this label.' }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The display text to show in the UI identifying this field.' })
      .exactOptional(),
    insertBeforeChoice: z
      .string()
      .meta({
        description:
          'Input only. Insert or move this choice before the indicated choice. If empty, the choice is placed at the end of the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic properties of the choice.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema = z
  .object({
    canDelete: z
      .boolean()
      .meta({ description: 'Whether the user can delete this choice.' })
      .exactOptional(),
    canDisable: z
      .boolean()
      .meta({ description: 'Whether the user can disable this choice.' })
      .exactOptional(),
    canEnable: z
      .boolean()
      .meta({ description: 'Whether the user can enable this choice.' })
      .exactOptional(),
    canUpdate: z
      .boolean()
      .meta({ description: 'Whether the user can update this choice.' })
      .exactOptional(),
  })
  .meta({ description: 'The capabilities related to this choice when editing the choice.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema = z
  .object({
    appliedCapabilities:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema.meta({
        description: 'Output only. The capabilities related to this choice on applied metadata.',
        readOnly: true,
      }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this choice was created.', readOnly: true })
      .exactOptional(),
    creator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description: 'Output only. The user who created this choice.',
      readOnly: true,
    }).exactOptional(),
    disableTime: z
      .string()
      .meta({
        description:
          'Output only. The time this choice was disabled. This value has no meaning when the choice is not disabled.',
        readOnly: true,
      })
      .exactOptional(),
    disabler: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user who disabled this choice. This value has no meaning when the option is not disabled.',
      readOnly: true,
    }).exactOptional(),
    displayHints: GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema.meta({
      description: 'Output only. UI display hints for rendering a choice.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique value of the choice. This ID is autogenerated. Matches the regex: `([a-zA-Z0-9_])+`.',
      })
      .exactOptional(),
    lifecycle: GoogleAppsDriveLabelsV2betaLifecycleSchema.meta({
      description: 'Output only. Lifecycle of the choice.',
      readOnly: true,
    }).exactOptional(),
    lockStatus: GoogleAppsDriveLabelsV2betaLockStatusSchema.meta({
      description: 'Output only. The LockStatus of this choice.',
      readOnly: true,
    }).exactOptional(),
    properties: GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.meta({
      description: 'Basic properties of the choice.',
    }).exactOptional(),
    publishTime: z
      .string()
      .meta({
        description:
          'Output only. The time this choice was published. This value has no meaning when the choice is not published.',
        readOnly: true,
      })
      .exactOptional(),
    publisher: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user who published this choice. This value has no meaning when the choice is not published.',
      readOnly: true,
    }).exactOptional(),
    schemaCapabilities:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema.meta({
        description:
          'Output only. The capabilities related to this option when editing the option.',
        readOnly: true,
      }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time this choice was updated last.', readOnly: true })
      .exactOptional(),
    updater: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description: 'Output only. The user who updated this choice last.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Selection field choice.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema
>

export const GoogleAppsDriveLabelsV2betaFieldListOptionsSchema = z
  .object({
    maxEntries: z
      .int32()
      .meta({ description: 'Maximum number of entries permitted.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for a multi-valued variant of an associated field type.' })

export type GoogleAppsDriveLabelsV2betaFieldListOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldListOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema = z
  .object({
    choices: z
      .array(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema)
      .meta({
        description:
          'The options available for this selection field. The list order is consistent, and modified with `insert_before_choice`.',
      })
      .exactOptional(),
    listOptions: GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.meta({
      description:
        'When specified, indicates this field supports a list of values. Once the field is published, this cannot be changed.',
    }).exactOptional(),
  })
  .meta({ description: 'Options for the selection field type.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema = z
  .object({
    maxLength: z
      .int32()
      .meta({
        description: 'Output only. The maximum valid length of values for the text field.',
        readOnly: true,
      })
      .exactOptional(),
    minLength: z
      .int32()
      .meta({
        description: 'Output only. The minimum valid length of values for the text field.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for the Text field type.' })

export type GoogleAppsDriveLabelsV2betaFieldTextOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema = z
  .object({
    listOptions: GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.meta({
      description:
        'When specified, indicates that this field supports a list of values. Once the field is published, this cannot be changed.',
    }).exactOptional(),
  })
  .meta({ description: 'Options for the user field type.' })

export type GoogleAppsDriveLabelsV2betaFieldUserOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchema = z
  .object({
    appliedCapabilities: GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema.meta({
      description:
        'Output only. The capabilities this user has on this field and its value when the label is applied on Drive items.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this field was created.', readOnly: true })
      .exactOptional(),
    creator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description: 'Output only. The user who created this field.',
      readOnly: true,
    }).exactOptional(),
    dateOptions: GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.meta({
      description: 'Date field options.',
    }).exactOptional(),
    disableTime: z
      .string()
      .meta({
        description:
          'Output only. The time this field was disabled. This value has no meaning when the field is not disabled.',
        readOnly: true,
      })
      .exactOptional(),
    disabler: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user who disabled this field. This value has no meaning when the field is not disabled.',
      readOnly: true,
    }).exactOptional(),
    displayHints: GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema.meta({
      description: 'Output only. UI display hints for rendering a field.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Output only. The key of a field, unique within a label or library. This value is autogenerated. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      })
      .exactOptional(),
    integerOptions: GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.meta({
      description: 'Integer field options.',
    }).exactOptional(),
    lifecycle: GoogleAppsDriveLabelsV2betaLifecycleSchema.meta({
      description: 'Output only. The lifecycle of this field.',
      readOnly: true,
    }).exactOptional(),
    lockStatus: GoogleAppsDriveLabelsV2betaLockStatusSchema.meta({
      description: 'Output only. The LockStatus of this field.',
      readOnly: true,
    }).exactOptional(),
    properties: GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.meta({
      description: 'The basic properties of the field.',
    }).exactOptional(),
    publisher: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user who published this field. This value has no meaning when the field is not published.',
      readOnly: true,
    }).exactOptional(),
    queryKey: z
      .string()
      .meta({
        description:
          'Output only. The key to use when constructing Drive search queries to find files based on values defined for this field on files. For example, "`{query_key}` > 2001-01-01".',
        readOnly: true,
      })
      .exactOptional(),
    schemaCapabilities: GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema.meta({
      description: 'Output only. The capabilities this user has when editing this field.',
      readOnly: true,
    }).exactOptional(),
    selectionOptions: GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.meta({
      description: 'Selection field options.',
    }).exactOptional(),
    textOptions: GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.meta({
      description: 'Text field options.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time this field was updated.', readOnly: true })
      .exactOptional(),
    updater: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description: 'Output only. The user who modified this field.',
      readOnly: true,
    }).exactOptional(),
    userOptions: GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.meta({
      description: 'User field options.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Defines a field that has a display name, data type, and other configuration options. This field defines the kind of metadata that may be set on a Drive item.',
  })

export type GoogleAppsDriveLabelsV2betaField = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema = z
  .object({
    field: GoogleAppsDriveLabelsV2betaFieldSchema.meta({
      description: 'Required. Field to create.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to create a Field within a Label.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema =
  z
    .object({
      choice: GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema.meta({
        description: 'Required. The Choice to create.',
      }).exactOptional(),
      fieldId: z
        .string()
        .meta({ description: 'Required. The Selection Field in which a Choice will be created.' })
        .exactOptional(),
    })
    .meta({ description: 'Request to create a Selection Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema = z
  .object({
    id: z.string().meta({ description: 'Required. ID of the Field to delete.' }).exactOptional(),
  })
  .meta({ description: 'Request to delete the Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema =
  z
    .object({
      fieldId: z
        .string()
        .meta({ description: 'Required. The Selection Field from which a Choice will be deleted.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Required. Choice to delete.' }).exactOptional(),
    })
    .meta({ description: 'Request to delete a Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema = z
  .object({
    disabledPolicy: GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.meta({
      description: 'Required. Field Disabled Policy.',
    }).exactOptional(),
    id: z.string().meta({ description: 'Required. Key of the Field to disable.' }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to disable the Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema =
  z
    .object({
      disabledPolicy: GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.meta({
        description: 'Required. The disabled policy to update.',
      }).exactOptional(),
      fieldId: z
        .string()
        .meta({ description: 'Required. The Selection Field in which a Choice will be disabled.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Required. Choice to disable.' }).exactOptional(),
      updateMask: z
        .string()
        .meta({
          description:
            'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Request to disable a Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema = z
  .object({
    id: z.string().meta({ description: 'Required. ID of the Field to enable.' }).exactOptional(),
  })
  .meta({ description: 'Request to enable the Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema =
  z
    .object({
      fieldId: z
        .string()
        .meta({ description: 'Required. The Selection Field in which a Choice will be enabled.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Required. Choice to enable.' }).exactOptional(),
    })
    .meta({ description: 'Request to enable a Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema =
  z
    .object({
      id: z.string().meta({ description: 'Required. The Field to update.' }).exactOptional(),
      properties: GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.meta({
        description: 'Required. Basic Field properties.',
      }).exactOptional(),
      updateMask: z
        .string()
        .meta({
          description:
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Request to update Field properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema = z
  .object({
    maxLength: z
      .int32()
      .meta({
        description: 'Output only. The maximum valid length of values for the text field.',
        readOnly: true,
      })
      .exactOptional(),
    minLength: z
      .int32()
      .meta({
        description: 'Output only. The minimum valid length of values for the text field.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Options the Long Text field type.' })

export type GoogleAppsDriveLabelsV2betaFieldLongTextOptions = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema = z
  .object({
    dateOptions: GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.meta({
      description: 'Update field to Date.',
    }).exactOptional(),
    id: z.string().meta({ description: 'Required. The Field to update.' }).exactOptional(),
    integerOptions: GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.meta({
      description: 'Update field to Integer.',
    }).exactOptional(),
    longTextOptions: GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema.meta({
      description: 'Update field to Long Text.',
    }).exactOptional(),
    selectionOptions: GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.meta({
      description: 'Update field to Selection.',
    }).exactOptional(),
    textOptions: GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.meta({
      description: 'Update field to Text.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root of `type_options` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      })
      .exactOptional(),
    userOptions: GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.meta({
      description: 'Update field to User.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to change the type of a Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema
>

export const GoogleAppsDriveLabelsV2betaLabelPropertiesSchema = z
  .object({
    description: z.string().meta({ description: 'The description of the label.' }).exactOptional(),
    title: z.string().meta({ description: 'Required. Title of the label.' }).exactOptional(),
  })
  .meta({ description: 'Basic properties of the label.' })

export type GoogleAppsDriveLabelsV2betaLabelProperties = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema =
  z
    .object({
      properties: GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.meta({
        description: 'Required. Label properties to update.',
      }).exactOptional(),
      updateMask: z
        .string()
        .meta({
          description:
            'The fields that should be updated. At least one field must be specified. The root `label_properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Updates basic properties of a Label.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema =
  z
    .object({
      fieldId: z
        .string()
        .meta({ description: 'Required. The Selection Field to update.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Required. The Choice to update.' }).exactOptional(),
      properties: GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.meta({
        description: 'Required. The Choice properties to update.',
      }).exactOptional(),
      updateMask: z
        .string()
        .meta({
          description:
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Request to update a Choice properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequest =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema = z
  .object({
    createField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema.meta({
      description: 'Creates a new Field.',
    }).exactOptional(),
    createSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema.meta({
        description: 'Creates Choice within a Selection field.',
      }).exactOptional(),
    deleteField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema.meta({
      description: 'Deletes a Field from the label.',
    }).exactOptional(),
    deleteSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema.meta({
        description: 'Delete a Choice within a Selection Field.',
      }).exactOptional(),
    disableField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema.meta({
      description: 'Disables the Field.',
    }).exactOptional(),
    disableSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema.meta({
        description: 'Disable a Choice within a Selection Field.',
      }).exactOptional(),
    enableField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema.meta({
      description: 'Enables the Field.',
    }).exactOptional(),
    enableSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema.meta({
        description: 'Enable a Choice within a Selection Field.',
      }).exactOptional(),
    updateField:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema.meta({
        description: 'Updates basic properties of a Field.',
      }).exactOptional(),
    updateFieldType:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema.meta({
        description: 'Update Field type and/or type options.',
      }).exactOptional(),
    updateLabel:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema.meta({
        description: 'Updates the Label properties.',
      }).exactOptional(),
    updateSelectionChoiceProperties:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema.meta(
        { description: 'Update a Choice properties within a Selection Field.' },
      ).exactOptional(),
  })
  .meta({ description: 'A single kind of update to apply to a Label.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema
>

export const GoogleAppsDriveLabelsV2betaWriteControlSchema = z
  .object({
    requiredRevisionId: z
      .string()
      .meta({
        description:
          'The revision_id of the label that the write request will be applied to. If this is not the latest revision of the label, the request will not be processed and will return a 400 Bad Request error.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides control over how write requests are executed. When not specified, the last write wins.',
  })

export type GoogleAppsDriveLabelsV2betaWriteControl = z.infer<
  typeof GoogleAppsDriveLabelsV2betaWriteControlSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
      })
      .exactOptional(),
    requests: z
      .array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema)
      .meta({
        description:
          'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
      })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
    view: z
      .enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])
      .meta({
        description:
          'When specified, only certain fields belonging to the indicated view will be returned.',
      })
      .exactOptional(),
    writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
      description: 'Provides control over how write requests are executed.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The set of requests for updating aspects of a Label. If any request is not valid, no requests will be applied.',
  })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The field of the created field. When left blank in a create request, a key will be autogenerated and can be identified here.',
      })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'The priority of the created field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response following Field create.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema =
  z
    .object({
      fieldId: z
        .string()
        .meta({ description: 'The server-generated id of the field.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The server-generated ID of the created choice within the Field' })
        .exactOptional(),
    })
    .meta({ description: 'Response following Selection Choice create.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema = z
  .object({})
  .meta({ description: 'Response following Field delete.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema =
  z.object({}).meta({ description: 'Response following Choice delete.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema = z
  .object({})
  .meta({ description: 'Response following Field disable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema =
  z.object({}).meta({ description: 'Response following Choice disable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema = z
  .object({})
  .meta({ description: 'Response following Field enable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema =
  z.object({}).meta({ description: 'Response following Choice enable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema =
  z
    .object({
      priority: z
        .int32()
        .meta({
          description:
            'The priority of the updated field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
        })
        .exactOptional(),
    })
    .meta({ description: 'Response following update to Field properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema = z
  .object({})
  .meta({ description: 'Response following update to Field type.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema =
  z.object({}).meta({ description: 'Response following update to Label properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema =
  z
    .object({
      priority: z
        .int32()
        .meta({
          description:
            'The priority of the updated choice. The priority may change from what was specified to assure contiguous priorities between choices (1-n).',
        })
        .exactOptional(),
    })
    .meta({ description: 'Response following update to Selection Choice properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponse =
  z.infer<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema = z
  .object({
    createField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema.meta({
      description: 'Creates a new Field.',
    }).exactOptional(),
    createSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema.meta({
        description: 'Creates a new selection list option to add to a Selection Field.',
      }).exactOptional(),
    deleteField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema.meta({
      description: 'Deletes a Field from the label.',
    }).exactOptional(),
    deleteSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema.meta({
        description: 'Deletes a Choice from a Selection Field.',
      }).exactOptional(),
    disableField:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema.meta({
        description: 'Disables Field.',
      }).exactOptional(),
    disableSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema.meta({
        description: 'Disables a Choice within a Selection Field.',
      }).exactOptional(),
    enableField: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema.meta({
      description: 'Enables Field.',
    }).exactOptional(),
    enableSelectionChoice:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema.meta({
        description: 'Enables a Choice within a Selection Field.',
      }).exactOptional(),
    updateField:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema.meta({
        description: 'Updates basic properties of a Field.',
      }).exactOptional(),
    updateFieldType:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema.meta({
        description: 'Update Field type and/or type options.',
      }).exactOptional(),
    updateLabel:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema.meta({
        description: 'Updated basic properties of a Label.',
      }).exactOptional(),
    updateSelectionChoiceProperties:
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema.meta(
        { description: 'Updates a Choice within a Selection Field.' },
      ).exactOptional(),
  })
  .meta({ description: 'A single response from an update.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema = z
  .object({
    canApply: z
      .boolean()
      .meta({ description: 'Whether the user can apply this label to items.' })
      .exactOptional(),
    canRead: z
      .boolean()
      .meta({ description: 'Whether the user can read applied metadata related to this label.' })
      .exactOptional(),
    canRemove: z
      .boolean()
      .meta({ description: 'Whether the user can remove this label from items.' })
      .exactOptional(),
  })
  .meta({ description: "The capabilities a user has on this label's applied metadata." })

export type GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema = z
  .object({
    copyMode: z
      .enum(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE'])
      .meta({
        description:
          'Indicates how the applied label and field values should be copied when a Drive item is copied.',
      })
      .exactOptional(),
  })
  .meta({ description: "Behavior of this label when it's applied to Drive items." })

export type GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Whether the label should be shown in the UI as disabled.' })
      .exactOptional(),
    hiddenInSearch: z
      .boolean()
      .meta({
        description:
          'This label should be hidden in the search menu when searching for Drive items.',
      })
      .exactOptional(),
    priority: z.string().meta({ description: 'Order to display label in a list.' }).exactOptional(),
    shownInApply: z
      .boolean()
      .meta({
        description:
          'This label should be shown in the apply menu when applying values to a Drive item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'UI display hints for rendering the label.' })

export type GoogleAppsDriveLabelsV2betaLabelDisplayHints = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema = z
  .object({
    canDelete: z
      .boolean()
      .meta({
        description:
          'Whether the user can delete this label. The user must have permission and the label must be disabled.',
      })
      .exactOptional(),
    canDisable: z
      .boolean()
      .meta({
        description:
          'Whether the user can disable this label. The user must have permission and this label must not already be disabled.',
      })
      .exactOptional(),
    canEnable: z
      .boolean()
      .meta({
        description:
          'Whether the user can enable this label. The user must have permission and this label must be disabled.',
      })
      .exactOptional(),
    canUpdate: z
      .boolean()
      .meta({ description: 'Whether the user can change this label.' })
      .exactOptional(),
  })
  .meta({ description: 'The capabilities related to this label when editing the label.' })

export type GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchema = z
  .object({
    appliedCapabilities: GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.meta({
      description: 'Output only. The capabilities related to this label on applied metadata.',
      readOnly: true,
    }).exactOptional(),
    appliedLabelPolicy: GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.meta({
      description: "Output only. Behavior of this label when it's applied to Drive items.",
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this label was created.', readOnly: true })
      .exactOptional(),
    creator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description: 'Output only. The user who created this label.',
      readOnly: true,
    }).exactOptional(),
    customer: z
      .string()
      .meta({
        description:
          'Output only. The customer this label belongs to. For example: "customers/123abc789."',
        readOnly: true,
      })
      .exactOptional(),
    disableTime: z
      .string()
      .meta({
        description:
          'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
        readOnly: true,
      })
      .exactOptional(),
    disabler: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
      readOnly: true,
    }).exactOptional(),
    displayHints: GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.meta({
      description: 'Output only. UI display hints for rendering the label.',
      readOnly: true,
    }).exactOptional(),
    fields: z
      .array(GoogleAppsDriveLabelsV2betaFieldSchema)
      .meta({ description: 'List of fields in descending priority order.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      })
      .exactOptional(),
    labelType: z
      .enum(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN'])
      .meta({ description: 'Required. The type of label.' })
      .exactOptional(),
    learnMoreUri: z
      .string()
      .meta({
        description:
          'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
      })
      .exactOptional(),
    lifecycle: GoogleAppsDriveLabelsV2betaLifecycleSchema.meta({
      description:
        "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
      readOnly: true,
    }).exactOptional(),
    lockStatus: GoogleAppsDriveLabelsV2betaLockStatusSchema.meta({
      description: 'Output only. The LockStatus of this label.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
        readOnly: true,
      })
      .exactOptional(),
    properties: GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.meta({
      description: 'Required. The basic properties of the label.',
    }).exactOptional(),
    publishTime: z
      .string()
      .meta({
        description:
          'Output only. The time this label was published. This value has no meaning when the label is not published.',
        readOnly: true,
      })
      .exactOptional(),
    publisher: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user who published this label. This value has no meaning when the label is not published.',
      readOnly: true,
    }).exactOptional(),
    revisionCreateTime: z
      .string()
      .meta({
        description: 'Output only. The time this label revision was created.',
        readOnly: true,
      })
      .exactOptional(),
    revisionCreator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description: 'Output only. The user who created this label revision.',
      readOnly: true,
    }).exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      })
      .exactOptional(),
    schemaCapabilities: GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.meta({
      description: 'Output only. The capabilities the user has on this label.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A label defines a taxonomy that can be applied to Drive items in order to organize and search across items. Labels can be simple strings, or can contain fields that describe additional metadata that can be further used to organize and search Drive items.',
  })

export type GoogleAppsDriveLabelsV2betaLabel = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema = z
  .object({
    responses: z
      .array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema)
      .meta({
        description:
          'The reply of the updates. This maps 1:1 with the updates, although responses to some requests may be empty.',
      })
      .exactOptional(),
    updatedLabel: GoogleAppsDriveLabelsV2betaLabelSchema.meta({
      description:
        'The label after updates were applied. This is only set if [BatchUpdateLabelResponse2.include_label_in_response] is `true` and there were no errors.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for Label update.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema = z
  .object({
    disabledPolicy: GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.meta({
      description: 'Disabled policy to use.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      })
      .exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
    writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
      description:
        'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to deprecate a published Label.' })

export type GoogleAppsDriveLabelsV2betaDisableLabelRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
    writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
      description:
        'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to enable a label.' })

export type GoogleAppsDriveLabelsV2betaEnableLabelRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaIntegerLimitsSchema = z
  .object({
    maxValue: z
      .string()
      .meta({ description: 'Maximum value for an integer Field type.' })
      .exactOptional(),
    minValue: z
      .string()
      .meta({ description: 'Minimum value for an integer Field type.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits for integer Field type.' })

export type GoogleAppsDriveLabelsV2betaIntegerLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaIntegerLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLongTextLimitsSchema = z
  .object({
    maxLength: z
      .int32()
      .meta({ description: 'Maximum length allowed for a long text Field type.' })
      .exactOptional(),
    minLength: z
      .int32()
      .meta({ description: 'Minimum length allowed for a long text Field type.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits for long text Field type.' })

export type GoogleAppsDriveLabelsV2betaLongTextLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLongTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaListLimitsSchema = z
  .object({
    maxEntries: z
      .int32()
      .meta({ description: 'Maximum number of values allowed for the Field type.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits for list-variant of a Field type.' })

export type GoogleAppsDriveLabelsV2betaListLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaListLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaSelectionLimitsSchema = z
  .object({
    listLimits: GoogleAppsDriveLabelsV2betaListLimitsSchema.meta({
      description: 'Limits for list-variant of a Field type.',
    }).exactOptional(),
    maxChoices: z.int32().meta({ description: 'The max number of choices.' }).exactOptional(),
    maxDeletedChoices: z
      .int32()
      .meta({ description: 'Maximum number of deleted choices.' })
      .exactOptional(),
    maxDisplayNameLength: z
      .int32()
      .meta({ description: 'Maximum length for display name.' })
      .exactOptional(),
    maxIdLength: z
      .int32()
      .meta({ description: 'Maximum ID length for a selection options.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits for selection Field type.' })

export type GoogleAppsDriveLabelsV2betaSelectionLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaSelectionLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaTextLimitsSchema = z
  .object({
    maxLength: z
      .int32()
      .meta({ description: 'Maximum length allowed for a text Field type.' })
      .exactOptional(),
    minLength: z
      .int32()
      .meta({ description: 'Minimum length allowed for a text Field type.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits for text Field type.' })

export type GoogleAppsDriveLabelsV2betaTextLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaUserLimitsSchema = z
  .object({
    listLimits: GoogleAppsDriveLabelsV2betaListLimitsSchema.meta({
      description: 'Limits for list-variant of a Field type.',
    }).exactOptional(),
  })
  .meta({ description: 'Limits for Field.Type.USER.' })

export type GoogleAppsDriveLabelsV2betaUserLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaUserLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldLimitsSchema = z
  .object({
    dateLimits: GoogleAppsDriveLabelsV2betaDateLimitsSchema.meta({
      description: 'Date Field limits.',
    }).exactOptional(),
    integerLimits: GoogleAppsDriveLabelsV2betaIntegerLimitsSchema.meta({
      description: 'Integer Field limits.',
    }).exactOptional(),
    longTextLimits: GoogleAppsDriveLabelsV2betaLongTextLimitsSchema.meta({
      description: 'Long text Field limits.',
    }).exactOptional(),
    maxDescriptionLength: z
      .int32()
      .meta({ description: 'Limits for Field description, also called help text.' })
      .exactOptional(),
    maxDisplayNameLength: z
      .int32()
      .meta({ description: 'Limits for Field title.' })
      .exactOptional(),
    maxIdLength: z.int32().meta({ description: 'Max length for the id.' }).exactOptional(),
    selectionLimits: GoogleAppsDriveLabelsV2betaSelectionLimitsSchema.meta({
      description: 'Selection Field limits.',
    }).exactOptional(),
    textLimits: GoogleAppsDriveLabelsV2betaTextLimitsSchema.meta({
      description: 'The relevant limits for the specified Field.Type. Text Field limits.',
    }).exactOptional(),
    userLimits: GoogleAppsDriveLabelsV2betaUserLimitsSchema.meta({
      description: 'User Field limits.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Field constants governing the structure of a Field; such as, the maximum title length, minimum and maximum field values or length, etc.',
  })

export type GoogleAppsDriveLabelsV2betaFieldLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaFieldLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLimitsSchema = z
  .object({
    fieldLimits: GoogleAppsDriveLabelsV2betaFieldLimitsSchema.meta({
      description: 'The limits for Fields.',
    }).exactOptional(),
    maxDeletedFields: z
      .int32()
      .meta({ description: 'The maximum number of published Fields that can be deleted.' })
      .exactOptional(),
    maxDescriptionLength: z
      .int32()
      .meta({ description: 'The maximum number of characters allowed for the description.' })
      .exactOptional(),
    maxDraftRevisions: z
      .int32()
      .meta({
        description:
          'The maximum number of draft revisions that will be kept before deleting old drafts.',
      })
      .exactOptional(),
    maxFields: z
      .int32()
      .meta({ description: 'The maximum number of Fields allowed within the label.' })
      .exactOptional(),
    maxTitleLength: z
      .int32()
      .meta({ description: 'The maximum number of characters allowed for the title.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
  })
  .meta({
    description:
      'Label constraints governing the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
  })

export type GoogleAppsDriveLabelsV2betaLabelLimits = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema = z
  .object({
    canViewPolicy: z
      .boolean()
      .meta({ description: 'True if the user is authorized to view the policy.' })
      .exactOptional(),
  })
  .meta({ description: "A description of a user's capabilities on a LabelLock." })

export type GoogleAppsDriveLabelsV2betaLabelLockCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockSchema = z
  .object({
    capabilities: GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema.meta({
      description: "Output only. The user's capabilities on this LabelLock.",
      readOnly: true,
    }).exactOptional(),
    choiceId: z
      .string()
      .meta({
        description:
          'The ID of the Selection Field Choice that should be locked. If present, `field_id` must also be present.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this LabelLock was created.', readOnly: true })
      .exactOptional(),
    creator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
      description:
        'Output only. The user whose credentials were used to create the LabelLock. This will not be present if no user was responsible for creating the LabelLock.',
      readOnly: true,
    }).exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. A timestamp indicating when this LabelLock was scheduled for deletion. This will be present only if this LabelLock is in the DELETING state.',
        readOnly: true,
      })
      .exactOptional(),
    fieldId: z
      .string()
      .meta({
        description:
          'The ID of the Field that should be locked. Empty if the whole Label should be locked.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Resource name of this LabelLock.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETING'])
      .meta({ description: "Output only. This LabelLock's state.", readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A Lock that can be applied to a Label, Field, or Choice.' })

export type GoogleAppsDriveLabelsV2betaLabelLock = z.infer<
  typeof GoogleAppsDriveLabelsV2betaLabelLockSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema = z
  .object({
    labelLocks: z
      .array(GoogleAppsDriveLabelsV2betaLabelLockSchema)
      .meta({ description: 'LabelLocks.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token of the next page in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'The response to a ListLabelLocksRequest.' })

export type GoogleAppsDriveLabelsV2betaListLabelLocksResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema = z
  .object({
    labelPermissions: z
      .array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
      .meta({ description: 'Label permissions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token of the next page in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing the permissions on a Label.' })

export type GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelsResponseSchema = z
  .object({
    labels: z
      .array(GoogleAppsDriveLabelsV2betaLabelSchema)
      .meta({ description: 'Labels.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token of the next page in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing Labels.' })

export type GoogleAppsDriveLabelsV2betaListLabelsResponse = z.infer<
  typeof GoogleAppsDriveLabelsV2betaListLabelsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
    writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
      description:
        'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to publish a label.' })

export type GoogleAppsDriveLabelsV2betaPublishLabelRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema = z
  .object({
    copyMode: z
      .enum(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE'])
      .meta({
        description:
          'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      })
      .exactOptional(),
    useAdminAccess: z
      .boolean()
      .meta({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      })
      .exactOptional(),
    view: z
      .enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])
      .meta({
        description:
          'When specified, only certain fields belonging to the indicated view will be returned.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to update the `CopyMode` of the given Label. Changes to this policy are not revisioned, do not require publishing, and take effect immediately. \\',
  })

export type GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequest = z.infer<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema = z
  .object({
    canAccessLabelManager: z
      .boolean()
      .meta({
        description: 'Output only. Whether the user is allowed access to the label manager.',
        readOnly: true,
      })
      .exactOptional(),
    canAdministrateLabels: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the user is an administrator for the shared labels feature.',
        readOnly: true,
      })
      .exactOptional(),
    canCreateAdminLabels: z
      .boolean()
      .meta({
        description: 'Output only. Whether the user is allowed to create new admin labels.',
        readOnly: true,
      })
      .exactOptional(),
    canCreateSharedLabels: z
      .boolean()
      .meta({
        description: 'Output only. Whether the user is allowed to create new shared labels.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. Resource name for the user capabilities.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The capabilities of a user.' })

export type GoogleAppsDriveLabelsV2betaUserCapabilities = z.infer<
  typeof GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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

export const getV2betaLabelsHandler = defineHandler({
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
    customer: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    minimumRole: z
      .enum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    publishedOnly: z.stringbool().exactOptional(),
    useAdminAccess: z.stringbool().exactOptional(),
    view: z.enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).exactOptional(),
  }),
  response: GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
})

export const postV2betaLabelsHandler = defineHandler({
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
    languageCode: z.string().exactOptional(),
    useAdminAccess: z.stringbool().exactOptional(),
  }),
  json: GoogleAppsDriveLabelsV2betaLabelSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const getV2betaLimitsLabelHandler = defineHandler({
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
  response: GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
})

export const getV2betaNameHandler = defineHandler({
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
    customer: z.string().exactOptional(),
    useAdminAccess: z.stringbool().exactOptional(),
    view: z.enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).exactOptional(),
  }),
  response: GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
})

export const deleteV2betaNameHandler = defineHandler({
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
    useAdminAccess: z.stringbool().exactOptional(),
    'writeControl.requiredRevisionId': z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const postV2betaNameDeltaHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema,
})

export const postV2betaNameDisableHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const postV2betaNameEnableHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const postV2betaNamePublishHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const postV2betaNameUpdateLabelCopyModeHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema,
  response: GoogleAppsDriveLabelsV2betaLabelSchema,
})

export const getV2betaParentLocksHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
})

export const getV2betaParentPermissionsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    useAdminAccess: z.stringbool().exactOptional(),
  }),
  response: GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
})

export const postV2betaParentPermissionsHandler = defineHandler({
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
    useAdminAccess: z.stringbool().exactOptional(),
  }),
  json: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  response: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
})

export const patchV2betaParentPermissionsHandler = defineHandler({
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
    useAdminAccess: z.stringbool().exactOptional(),
  }),
  json: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  response: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
})

export const postV2betaParentPermissionsBatchDeleteHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV2betaParentPermissionsBatchUpdateHandler = defineHandler({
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
  json: GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema,
  response: GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
})
