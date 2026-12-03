import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleTypeColorSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    }),
  ),
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of blue in the color as a value in the interval [0, 1].',
    }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of green in the color as a value in the interval [0, 1].',
    }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of red in the color as a value in the interval [0, 1].',
    }),
  ),
}).annotate({
  description:
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
})

export type GoogleTypeColor = Schema.Schema.Type<typeof GoogleTypeColorSchema>

export const GoogleAppsDriveLabelsV2betaBadgeColorsSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({
      description: 'Output only. Badge background that pairs with the foreground.',
      readOnly: true,
    }),
  ),
  foregroundColor: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({
      description: 'Output only. Badge foreground that pairs with the background.',
      readOnly: true,
    }),
  ),
  soloColor: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({
      description: 'Output only. Color that can be used for text without a background.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The color derived from BadgeConfig and changed to the closest recommended supported color.',
})

export type GoogleAppsDriveLabelsV2betaBadgeColors = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaBadgeColorsSchema
>

export const GoogleAppsDriveLabelsV2betaBadgeConfigSchema = Schema.Struct({
  color: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({
      description:
        'The color of the badge. When not specified, no badge is rendered. The background, foreground, and solo (light and dark mode) colors set here are changed in the Drive UI into the closest recommended supported color.',
    }),
  ),
  priorityOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Override the default global priority of this badge. When set to 0, the default priority heuristic is used.',
    }),
  ),
}).annotate({ description: 'Badge status of the label.' })

export type GoogleAppsDriveLabelsV2betaBadgeConfig = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaBadgeConfigSchema
>

export const GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Label Permission resource name.' }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
}).annotate({
  description:
    'Deletes a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
})

export type GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema).annotate({
      description: 'Required. The request message specifying the resources to update.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
    }),
  ),
}).annotate({ description: 'Deletes one of more Label Permissions.' })

export type GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaLabelPermissionSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
    }),
  ),
  group: Schema.optionalKey(Schema.String.annotate({ description: 'Group resource name.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of this permission.' }),
  ),
  person: Schema.optionalKey(Schema.String.annotate({ description: 'Person resource name.' })),
  role: Schema.optionalKey(
    Schema.Literals([
      'LABEL_ROLE_UNSPECIFIED',
      'READER',
      'APPLIER',
      'ORGANIZER',
      'EDITOR',
    ]).annotate({ description: 'The role the principal should have.' }),
  ),
}).annotate({
  description: 'The permission that applies to a principal (user, group, audience) on a label.',
})

export type GoogleAppsDriveLabelsV2betaLabelPermission = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelPermissionSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema = Schema.Struct({
  labelPermission: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelPermissionSchema.annotate({
      description: 'Required. The permission to create or update on the Label.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The parent Label resource name.' }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
}).annotate({
  description:
    'Updates a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
})

export type GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema).annotate({
      description: 'Required. The request message specifying the resources to update.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
    }),
  ),
}).annotate({ description: 'Updates one or more Label Permissions.' })

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema).annotate({
      description: 'Required. Permissions updated.',
    }),
  ),
}).annotate({ description: 'Response for updating one or more Label Permissions.' })

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleAppsDriveLabelsV2betaDateLimitsSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({ description: 'Maximum value for the date Field type.' }),
  ),
  minValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({ description: 'Minimum value for the date Field type.' }),
  ),
}).annotate({ description: 'Limits for date Field type.' })

export type GoogleAppsDriveLabelsV2betaDateLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDateLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema = Schema.Struct({
  canRead: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can read related applied metadata on items.',
    }),
  ),
  canSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can search for Drive items referencing this field.',
    }),
  ),
  canWrite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can set this field on Drive items.' }),
  ),
}).annotate({ description: 'The capabilities related to this field on applied metadata.' })

export type GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaUserInfoSchema = Schema.Struct({
  person: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for this user that can be used with the People API to get more information. For example, people/12345678.',
    }),
  ),
}).annotate({ description: 'Information about a user.' })

export type GoogleAppsDriveLabelsV2betaUserInfo = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaUserInfoSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema = Schema.Struct({
  dateFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. ICU date format.', readOnly: true }),
  ),
  dateFormatType: Schema.optionalKey(
    Schema.Literals(['DATE_FORMAT_UNSPECIFIED', 'LONG_DATE', 'SHORT_DATE']).annotate({
      description:
        'Localized date formatting option. Field values are rendered in this format according to their locale.',
    }),
  ),
  maxValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: 'Output only. Maximum valid value (year, month, day).',
      readOnly: true,
    }),
  ),
  minValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: 'Output only. Minimum valid value (year, month, day).',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Options for the date field type.' })

export type GoogleAppsDriveLabelsV2betaFieldDateOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the field should be shown in the UI as disabled.',
    }),
  ),
  hiddenInSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This field should be hidden in the search menu when searching for Drive items.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the field should be shown as required in the UI.',
    }),
  ),
  shownInApply: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field should be shown in the apply menu when applying values to a Drive item.',
    }),
  ),
}).annotate({ description: 'UI display hints for rendering a field.' })

export type GoogleAppsDriveLabelsV2betaFieldDisplayHints = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The maximum valid value for the integer field.',
      readOnly: true,
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The minimum valid value for the integer field.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Options for the Integer field type.' })

export type GoogleAppsDriveLabelsV2betaFieldIntegerOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema = Schema.Struct({
  hideInSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to hide this disabled object in the search menu for Drive items. * When `false`, the object is generally shown in the UI as disabled but it appears in the search results when searching for Drive items. * When `true`, the object is generally hidden in the UI when searching for Drive items.',
    }),
  ),
  showInApply: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to show this disabled object in the apply menu on Drive items. * When `true`, the object is generally shown in the UI as disabled and is unselectable. * When `false`, the object is generally hidden in the UI.',
    }),
  ),
}).annotate({
  description:
    'The policy that governs how to treat a disabled label, field, or selection choice in different contexts.',
})

export type GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleSchema = Schema.Struct({
  disabledPolicy: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.annotate({
      description:
        'The policy that governs how to show a disabled label, field, or selection choice.',
    }),
  ),
  hasUnpublishedChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the object associated with this lifecycle has unpublished changes.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'UNPUBLISHED_DRAFT',
      'PUBLISHED',
      'DISABLED',
      'DELETED',
    ]).annotate({
      description: 'Output only. The state of the object associated with this lifecycle.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The lifecycle state of an object, such as label, field, or choice. The lifecycle enforces the following transitions: * `UNPUBLISHED_DRAFT` (starting state) * `UNPUBLISHED_DRAFT` -> `PUBLISHED` * `UNPUBLISHED_DRAFT` -> (Deleted) * `PUBLISHED` -> `DISABLED` * `DISABLED` -> `PUBLISHED` * `DISABLED` -> (Deleted) The published and disabled states have some distinct characteristics: * Published—Some kinds of changes might be made to an object in this state, in which case `has_unpublished_changes` will be true. Also, some kinds of changes are not permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the label are rejected. * Disabled—When disabled, the configured `DisabledPolicy` takes effect.',
})

export type GoogleAppsDriveLabelsV2betaLifecycle = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLifecycleSchema
>

export const GoogleAppsDriveLabelsV2betaLockStatusSchema = Schema.Struct({
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether this label component is the (direct) target of a LabelLock. A label component can be implicitly locked even if it's not the direct target of a LabelLock, in which case this field is set to false.",
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Contains information about whether a label component should be considered locked.',
})

export type GoogleAppsDriveLabelsV2betaLockStatus = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLockStatusSchema
>

export const GoogleAppsDriveLabelsV2betaFieldPropertiesSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display text to show in the UI identifying this field.',
    }),
  ),
  insertBeforeField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Insert or move this field before the indicated field. If empty, the field is placed at the end of the list.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the field should be marked as required.' }),
  ),
}).annotate({ description: 'The basic properties of the field.' })

export type GoogleAppsDriveLabelsV2betaFieldProperties = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema = Schema.Struct({
  canDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can delete this field. The user must have permission and the field must be deprecated.',
    }),
  ),
  canDisable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can disable this field. The user must have permission and this field must not already be disabled.',
    }),
  ),
  canEnable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can enable this field. The user must have permission and this field must be disabled.',
    }),
  ),
  canUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can change this field.' }),
  ),
}).annotate({ description: 'The capabilities related to this field when editing the field.' })

export type GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema =
  Schema.Struct({
    canRead: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can read related applied metadata on items.',
      }),
    ),
    canSearch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can use this choice in search queries.',
      }),
    ),
    canSelect: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can select this choice on an item.',
      }),
    ),
  }).annotate({ description: 'The capabilities related to this choice on applied metadata.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema =
  Schema.Struct({
    badgeColors: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaBadgeColorsSchema.annotate({
        description:
          'The colors to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
      }),
    ),
    badgePriority: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The priority of this badge. Used to compare and sort between multiple badges. A lower number means the badge should be shown first. When a badging configuration is not present, this will be 0. Otherwise, this will be set to `BadgeConfig.priority_override` or the default heuristic which prefers creation date of the label, and field and option priority.',
      }),
    ),
    darkBadgeColors: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaBadgeColorsSchema.annotate({
        description:
          'The dark-mode color to use for the badge. Changed to Google Material colors based on the chosen `properties.badge_config.color`.',
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the option should be shown in the UI as disabled.',
      }),
    ),
    hiddenInSearch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This option should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    shownInApply: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This option should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  }).annotate({ description: 'UI display hints for rendering an option.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema = Schema.Struct(
  {
    badgeConfig: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaBadgeConfigSchema.annotate({
        description:
          'The badge configuration for this choice. When set, the label that owns this choice is considered a "badged label".',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of this label.' }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The display text to show in the UI identifying this field.',
      }),
    ),
    insertBeforeChoice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Input only. Insert or move this choice before the indicated choice. If empty, the choice is placed at the end of the list.',
      }),
    ),
  },
).annotate({ description: 'Basic properties of the choice.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema =
  Schema.Struct({
    canDelete: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user can delete this choice.' }),
    ),
    canDisable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user can disable this choice.' }),
    ),
    canEnable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user can enable this choice.' }),
    ),
    canUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user can update this choice.' }),
    ),
  }).annotate({ description: 'The capabilities related to this choice when editing the choice.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema = Schema.Struct({
  appliedCapabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema.annotate({
      description: 'Output only. The capabilities related to this choice on applied metadata.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this choice was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description: 'Output only. The user who created this choice.',
      readOnly: true,
    }),
  ),
  disableTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this choice was disabled. This value has no meaning when the choice is not disabled.',
      readOnly: true,
    }),
  ),
  disabler: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user who disabled this choice. This value has no meaning when the option is not disabled.',
      readOnly: true,
    }),
  ),
  displayHints: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema.annotate({
      description: 'Output only. UI display hints for rendering a choice.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique value of the choice. This ID is autogenerated. Matches the regex: `([a-zA-Z0-9_])+`.',
    }),
  ),
  lifecycle: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLifecycleSchema.annotate({
      description: 'Output only. Lifecycle of the choice.',
      readOnly: true,
    }),
  ),
  lockStatus: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLockStatusSchema.annotate({
      description: 'Output only. The LockStatus of this choice.',
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.annotate({
      description: 'Basic properties of the choice.',
    }),
  ),
  publishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this choice was published. This value has no meaning when the choice is not published.',
      readOnly: true,
    }),
  ),
  publisher: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user who published this choice. This value has no meaning when the choice is not published.',
      readOnly: true,
    }),
  ),
  schemaCapabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema.annotate({
      description: 'Output only. The capabilities related to this option when editing the option.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this choice was updated last.',
      readOnly: true,
    }),
  ),
  updater: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description: 'Output only. The user who updated this choice last.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Selection field choice.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema
>

export const GoogleAppsDriveLabelsV2betaFieldListOptionsSchema = Schema.Struct({
  maxEntries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of entries permitted.',
    }),
  ),
}).annotate({ description: 'Options for a multi-valued variant of an associated field type.' })

export type GoogleAppsDriveLabelsV2betaFieldListOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldListOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema = Schema.Struct({
  choices: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema).annotate({
      description:
        'The options available for this selection field. The list order is consistent, and modified with `insert_before_choice`.',
    }),
  ),
  listOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.annotate({
      description:
        'When specified, indicates this field supports a list of values. Once the field is published, this cannot be changed.',
    }),
  ),
}).annotate({ description: 'Options for the selection field type.' })

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema = Schema.Struct({
  maxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The maximum valid length of values for the text field.',
      readOnly: true,
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The minimum valid length of values for the text field.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Options for the Text field type.' })

export type GoogleAppsDriveLabelsV2betaFieldTextOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema = Schema.Struct({
  listOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldListOptionsSchema.annotate({
      description:
        'When specified, indicates that this field supports a list of values. Once the field is published, this cannot be changed.',
    }),
  ),
}).annotate({ description: 'Options for the user field type.' })

export type GoogleAppsDriveLabelsV2betaFieldUserOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchema = Schema.Struct({
  appliedCapabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema.annotate({
      description:
        'Output only. The capabilities this user has on this field and its value when the label is applied on Drive items.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this field was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description: 'Output only. The user who created this field.',
      readOnly: true,
    }),
  ),
  dateOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.annotate({
      description: 'Date field options.',
    }),
  ),
  disableTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this field was disabled. This value has no meaning when the field is not disabled.',
      readOnly: true,
    }),
  ),
  disabler: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user who disabled this field. This value has no meaning when the field is not disabled.',
      readOnly: true,
    }),
  ),
  displayHints: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema.annotate({
      description: 'Output only. UI display hints for rendering a field.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The key of a field, unique within a label or library. This value is autogenerated. Matches the regex: `([a-zA-Z0-9])+`',
      readOnly: true,
    }),
  ),
  integerOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.annotate({
      description: 'Integer field options.',
    }),
  ),
  lifecycle: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLifecycleSchema.annotate({
      description: 'Output only. The lifecycle of this field.',
      readOnly: true,
    }),
  ),
  lockStatus: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLockStatusSchema.annotate({
      description: 'Output only. The LockStatus of this field.',
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.annotate({
      description: 'The basic properties of the field.',
    }),
  ),
  publisher: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user who published this field. This value has no meaning when the field is not published.',
      readOnly: true,
    }),
  ),
  queryKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The key to use when constructing Drive search queries to find files based on values defined for this field on files. For example, "`{query_key}` > 2001-01-01".',
      readOnly: true,
    }),
  ),
  schemaCapabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema.annotate({
      description: 'Output only. The capabilities this user has when editing this field.',
      readOnly: true,
    }),
  ),
  selectionOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.annotate({
      description: 'Selection field options.',
    }),
  ),
  textOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.annotate({
      description: 'Text field options.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this field was updated.',
      readOnly: true,
    }),
  ),
  updater: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description: 'Output only. The user who modified this field.',
      readOnly: true,
    }),
  ),
  userOptions: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.annotate({
      description: 'User field options.',
    }),
  ),
}).annotate({
  description:
    'Defines a field that has a display name, data type, and other configuration options. This field defines the kind of metadata that may be set on a Drive item.',
})

export type GoogleAppsDriveLabelsV2betaField = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema =
  Schema.Struct({
    field: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldSchema.annotate({
        description: 'Required. Field to create.',
      }),
    ),
  }).annotate({ description: 'Request to create a Field within a Label.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema =
  Schema.Struct({
    choice: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema.annotate({
        description: 'Required. The Choice to create.',
      }),
    ),
    fieldId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The Selection Field in which a Choice will be created.',
      }),
    ),
  }).annotate({ description: 'Request to create a Selection Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema =
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. ID of the Field to delete.' }),
    ),
  }).annotate({ description: 'Request to delete the Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema =
  Schema.Struct({
    fieldId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The Selection Field from which a Choice will be deleted.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Choice to delete.' })),
  }).annotate({ description: 'Request to delete a Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema =
  Schema.Struct({
    disabledPolicy: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.annotate({
        description: 'Required. Field Disabled Policy.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. Key of the Field to disable.' }),
    ),
    updateMask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
  }).annotate({ description: 'Request to disable the Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema =
  Schema.Struct({
    disabledPolicy: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.annotate({
        description: 'Required. The disabled policy to update.',
      }),
    ),
    fieldId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The Selection Field in which a Choice will be disabled.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Choice to disable.' })),
    updateMask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
  }).annotate({ description: 'Request to disable a Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema =
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. ID of the Field to enable.' }),
    ),
  }).annotate({ description: 'Request to enable the Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema =
  Schema.Struct({
    fieldId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The Selection Field in which a Choice will be enabled.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Choice to enable.' })),
  }).annotate({ description: 'Request to enable a Choice.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema =
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The Field to update.' }),
    ),
    properties: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldPropertiesSchema.annotate({
        description: 'Required. Basic Field properties.',
      }),
    ),
    updateMask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
  }).annotate({ description: 'Request to update Field properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema = Schema.Struct({
  maxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The maximum valid length of values for the text field.',
      readOnly: true,
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The minimum valid length of values for the text field.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Options the Long Text field type.' })

export type GoogleAppsDriveLabelsV2betaFieldLongTextOptions = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema =
  Schema.Struct({
    dateOptions: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema.annotate({
        description: 'Update field to Date.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The Field to update.' }),
    ),
    integerOptions: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema.annotate({
        description: 'Update field to Integer.',
      }),
    ),
    longTextOptions: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema.annotate({
        description: 'Update field to Long Text.',
      }),
    ),
    selectionOptions: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema.annotate({
        description: 'Update field to Selection.',
      }),
    ),
    textOptions: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema.annotate({
        description: 'Update field to Text.',
      }),
    ),
    updateMask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fields that should be updated. At least one field must be specified. The root of `type_options` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
    userOptions: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema.annotate({
        description: 'Update field to User.',
      }),
    ),
  }).annotate({ description: 'Request to change the type of a Field.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaLabelPropertiesSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the label.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Title of the label.' }),
  ),
}).annotate({ description: 'Basic properties of the label.' })

export type GoogleAppsDriveLabelsV2betaLabelProperties = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema =
  Schema.Struct({
    properties: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.annotate({
        description: 'Required. Label properties to update.',
      }),
    ),
    updateMask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fields that should be updated. At least one field must be specified. The root `label_properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
  }).annotate({ description: 'Updates basic properties of a Label.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema =
  Schema.Struct({
    fieldId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The Selection Field to update.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The Choice to update.' }),
    ),
    properties: Schema.optionalKey(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema.annotate({
        description: 'Required. The Choice properties to update.',
      }),
    ),
    updateMask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
  }).annotate({ description: 'Request to update a Choice properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequest =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema = Schema.Struct({
  createField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema.annotate({
      description: 'Creates a new Field.',
    }),
  ),
  createSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema.annotate({
      description: 'Creates Choice within a Selection field.',
    }),
  ),
  deleteField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema.annotate({
      description: 'Deletes a Field from the label.',
    }),
  ),
  deleteSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema.annotate({
      description: 'Delete a Choice within a Selection Field.',
    }),
  ),
  disableField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema.annotate({
      description: 'Disables the Field.',
    }),
  ),
  disableSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema.annotate({
      description: 'Disable a Choice within a Selection Field.',
    }),
  ),
  enableField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema.annotate({
      description: 'Enables the Field.',
    }),
  ),
  enableSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema.annotate({
      description: 'Enable a Choice within a Selection Field.',
    }),
  ),
  updateField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema.annotate({
      description: 'Updates basic properties of a Field.',
    }),
  ),
  updateFieldType: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema.annotate({
      description: 'Update Field type and/or type options.',
    }),
  ),
  updateLabel: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema.annotate({
      description: 'Updates the Label properties.',
    }),
  ),
  updateSelectionChoiceProperties: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema.annotate(
      { description: 'Update a Choice properties within a Selection Field.' },
    ),
  ),
}).annotate({ description: 'A single kind of update to apply to a Label.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema
>

export const GoogleAppsDriveLabelsV2betaWriteControlSchema = Schema.Struct({
  requiredRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The revision_id of the label that the write request will be applied to. If this is not the latest revision of the label, the request will not be processed and will return a 400 Bad Request error.',
    }),
  ),
}).annotate({
  description:
    'Provides control over how write requests are executed. When not specified, the last write wins.',
})

export type GoogleAppsDriveLabelsV2betaWriteControl = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaWriteControlSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema).annotate({
      description:
        'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
  view: Schema.optionalKey(
    Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).annotate({
      description:
        'When specified, only certain fields belonging to the indicated view will be returned.',
    }),
  ),
  writeControl: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
      description: 'Provides control over how write requests are executed.',
    }),
  ),
}).annotate({
  description:
    'The set of requests for updating aspects of a Label. If any request is not valid, no requests will be applied.',
})

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema =
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The field of the created field. When left blank in a create request, a key will be autogenerated and can be identified here.',
      }),
    ),
    priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The priority of the created field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
      }),
    ),
  }).annotate({ description: 'Response following Field create.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema =
  Schema.Struct({
    fieldId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The server-generated id of the field.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The server-generated ID of the created choice within the Field',
      }),
    ),
  }).annotate({ description: 'Response following Selection Choice create.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following Field delete.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following Choice delete.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following Field disable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following Choice disable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following Field enable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following Choice enable.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema =
  Schema.Struct({
    priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The priority of the updated field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
      }),
    ),
  }).annotate({ description: 'Response following update to Field properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following update to Field type.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response following update to Label properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema =
  Schema.Struct({
    priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The priority of the updated choice. The priority may change from what was specified to assure contiguous priorities between choices (1-n).',
      }),
    ),
  }).annotate({ description: 'Response following update to Selection Choice properties.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponse =
  Schema.Schema.Type<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema = Schema.Struct({
  createField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema.annotate({
      description: 'Creates a new Field.',
    }),
  ),
  createSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema.annotate(
      { description: 'Creates a new selection list option to add to a Selection Field.' },
    ),
  ),
  deleteField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema.annotate({
      description: 'Deletes a Field from the label.',
    }),
  ),
  deleteSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema.annotate(
      { description: 'Deletes a Choice from a Selection Field.' },
    ),
  ),
  disableField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema.annotate({
      description: 'Disables Field.',
    }),
  ),
  disableSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema.annotate(
      { description: 'Disables a Choice within a Selection Field.' },
    ),
  ),
  enableField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema.annotate({
      description: 'Enables Field.',
    }),
  ),
  enableSelectionChoice: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema.annotate(
      { description: 'Enables a Choice within a Selection Field.' },
    ),
  ),
  updateField: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema.annotate(
      { description: 'Updates basic properties of a Field.' },
    ),
  ),
  updateFieldType: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema.annotate({
      description: 'Update Field type and/or type options.',
    }),
  ),
  updateLabel: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema.annotate(
      { description: 'Updated basic properties of a Label.' },
    ),
  ),
  updateSelectionChoiceProperties: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema.annotate(
      { description: 'Updates a Choice within a Selection Field.' },
    ),
  ),
}).annotate({ description: 'A single response from an update.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponse = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema = Schema.Struct({
  canApply: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can apply this label to items.' }),
  ),
  canRead: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can read applied metadata related to this label.',
    }),
  ),
  canRemove: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can remove this label from items.' }),
  ),
}).annotate({ description: "The capabilities a user has on this label's applied metadata." })

export type GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema = Schema.Struct({
  copyMode: Schema.optionalKey(
    Schema.Literals([
      'COPY_MODE_UNSPECIFIED',
      'DO_NOT_COPY',
      'ALWAYS_COPY',
      'COPY_APPLIABLE',
    ]).annotate({
      description:
        'Indicates how the applied label and field values should be copied when a Drive item is copied.',
    }),
  ),
}).annotate({ description: "Behavior of this label when it's applied to Drive items." })

export type GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the label should be shown in the UI as disabled.',
    }),
  ),
  hiddenInSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This label should be hidden in the search menu when searching for Drive items.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order to display label in a list.' }),
  ),
  shownInApply: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This label should be shown in the apply menu when applying values to a Drive item.',
    }),
  ),
}).annotate({ description: 'UI display hints for rendering the label.' })

export type GoogleAppsDriveLabelsV2betaLabelDisplayHints = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema = Schema.Struct({
  canDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can delete this label. The user must have permission and the label must be disabled.',
    }),
  ),
  canDisable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can disable this label. The user must have permission and this label must not already be disabled.',
    }),
  ),
  canEnable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can enable this label. The user must have permission and this label must be disabled.',
    }),
  ),
  canUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can change this label.' }),
  ),
}).annotate({ description: 'The capabilities related to this label when editing the label.' })

export type GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchema = Schema.Struct({
  appliedCapabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.annotate({
      description: 'Output only. The capabilities related to this label on applied metadata.',
      readOnly: true,
    }),
  ),
  appliedLabelPolicy: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.annotate({
      description: "Output only. Behavior of this label when it's applied to Drive items.",
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this label was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description: 'Output only. The user who created this label.',
      readOnly: true,
    }),
  ),
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The customer this label belongs to. For example: "customers/123abc789."',
      readOnly: true,
    }),
  ),
  disableTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
      readOnly: true,
    }),
  ),
  disabler: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
      readOnly: true,
    }),
  ),
  displayHints: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.annotate({
      description: 'Output only. UI display hints for rendering the label.',
      readOnly: true,
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaFieldSchema).annotate({
      description: 'List of fields in descending priority order.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
      readOnly: true,
    }),
  ),
  labelType: Schema.optionalKey(
    Schema.Literals(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN']).annotate({
      description: 'Required. The type of label.',
    }),
  ),
  learnMoreUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
    }),
  ),
  lifecycle: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLifecycleSchema.annotate({
      description:
        "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
      readOnly: true,
    }),
  ),
  lockStatus: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLockStatusSchema.annotate({
      description: 'Output only. The LockStatus of this label.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.annotate({
      description: 'Required. The basic properties of the label.',
    }),
  ),
  publishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this label was published. This value has no meaning when the label is not published.',
      readOnly: true,
    }),
  ),
  publisher: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user who published this label. This value has no meaning when the label is not published.',
      readOnly: true,
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this label revision was created.',
      readOnly: true,
    }),
  ),
  revisionCreator: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description: 'Output only. The user who created this label revision.',
      readOnly: true,
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
      readOnly: true,
    }),
  ),
  schemaCapabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.annotate({
      description: 'Output only. The capabilities the user has on this label.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A label defines a taxonomy that can be applied to Drive items in order to organize and search across items. Labels can be simple strings, or can contain fields that describe additional metadata that can be further used to organize and search Drive items.',
})

export type GoogleAppsDriveLabelsV2betaLabel = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema).annotate({
      description:
        'The reply of the updates. This maps 1:1 with the updates, although responses to some requests may be empty.',
    }),
  ),
  updatedLabel: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelSchema.annotate({
      description:
        'The label after updates were applied. This is only set if [BatchUpdateLabelResponse2.include_label_in_response] is `true` and there were no errors.',
    }),
  ),
}).annotate({ description: 'Response for Label update.' })

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponse = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema = Schema.Struct({
  disabledPolicy: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.annotate({
      description: 'Disabled policy to use.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
  writeControl: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
      description:
        'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
    }),
  ),
}).annotate({ description: 'Request to deprecate a published Label.' })

export type GoogleAppsDriveLabelsV2betaDisableLabelRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
  writeControl: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
      description:
        'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
    }),
  ),
}).annotate({ description: 'Request to enable a label.' })

export type GoogleAppsDriveLabelsV2betaEnableLabelRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaIntegerLimitsSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximum value for an integer Field type.' }),
  ),
  minValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum value for an integer Field type.' }),
  ),
}).annotate({ description: 'Limits for integer Field type.' })

export type GoogleAppsDriveLabelsV2betaIntegerLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaIntegerLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLongTextLimitsSchema = Schema.Struct({
  maxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum length allowed for a long text Field type.',
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum length allowed for a long text Field type.',
    }),
  ),
}).annotate({ description: 'Limits for long text Field type.' })

export type GoogleAppsDriveLabelsV2betaLongTextLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLongTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaListLimitsSchema = Schema.Struct({
  maxEntries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of values allowed for the Field type.',
    }),
  ),
}).annotate({ description: 'Limits for list-variant of a Field type.' })

export type GoogleAppsDriveLabelsV2betaListLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaListLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaSelectionLimitsSchema = Schema.Struct({
  listLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaListLimitsSchema.annotate({
      description: 'Limits for list-variant of a Field type.',
    }),
  ),
  maxChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The max number of choices.' }),
  ),
  maxDeletedChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of deleted choices.',
    }),
  ),
  maxDisplayNameLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum length for display name.',
    }),
  ),
  maxIdLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum ID length for a selection options.',
    }),
  ),
}).annotate({ description: 'Limits for selection Field type.' })

export type GoogleAppsDriveLabelsV2betaSelectionLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaSelectionLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaTextLimitsSchema = Schema.Struct({
  maxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum length allowed for a text Field type.',
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum length allowed for a text Field type.',
    }),
  ),
}).annotate({ description: 'Limits for text Field type.' })

export type GoogleAppsDriveLabelsV2betaTextLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaUserLimitsSchema = Schema.Struct({
  listLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaListLimitsSchema.annotate({
      description: 'Limits for list-variant of a Field type.',
    }),
  ),
}).annotate({ description: 'Limits for Field.Type.USER.' })

export type GoogleAppsDriveLabelsV2betaUserLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaUserLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldLimitsSchema = Schema.Struct({
  dateLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaDateLimitsSchema.annotate({ description: 'Date Field limits.' }),
  ),
  integerLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaIntegerLimitsSchema.annotate({
      description: 'Integer Field limits.',
    }),
  ),
  longTextLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLongTextLimitsSchema.annotate({
      description: 'Long text Field limits.',
    }),
  ),
  maxDescriptionLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Limits for Field description, also called help text.',
    }),
  ),
  maxDisplayNameLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Limits for Field title.' }),
  ),
  maxIdLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max length for the id.' }),
  ),
  selectionLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaSelectionLimitsSchema.annotate({
      description: 'Selection Field limits.',
    }),
  ),
  textLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaTextLimitsSchema.annotate({
      description: 'The relevant limits for the specified Field.Type. Text Field limits.',
    }),
  ),
  userLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserLimitsSchema.annotate({ description: 'User Field limits.' }),
  ),
}).annotate({
  description:
    'Field constants governing the structure of a Field; such as, the maximum title length, minimum and maximum field values or length, etc.',
})

export type GoogleAppsDriveLabelsV2betaFieldLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaFieldLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLimitsSchema = Schema.Struct({
  fieldLimits: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaFieldLimitsSchema.annotate({
      description: 'The limits for Fields.',
    }),
  ),
  maxDeletedFields: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of published Fields that can be deleted.',
    }),
  ),
  maxDescriptionLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of characters allowed for the description.',
    }),
  ),
  maxDraftRevisions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of draft revisions that will be kept before deleting old drafts.',
    }),
  ),
  maxFields: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of Fields allowed within the label.',
    }),
  ),
  maxTitleLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of characters allowed for the title.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
}).annotate({
  description:
    'Label constraints governing the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
})

export type GoogleAppsDriveLabelsV2betaLabelLimits = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema = Schema.Struct({
  canViewPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the user is authorized to view the policy.' }),
  ),
}).annotate({ description: "A description of a user's capabilities on a LabelLock." })

export type GoogleAppsDriveLabelsV2betaLabelLockCapabilities = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockSchema = Schema.Struct({
  capabilities: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema.annotate({
      description: "Output only. The user's capabilities on this LabelLock.",
      readOnly: true,
    }),
  ),
  choiceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Selection Field Choice that should be locked. If present, `field_id` must also be present.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this LabelLock was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
      description:
        'Output only. The user whose credentials were used to create the LabelLock. This will not be present if no user was responsible for creating the LabelLock.',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A timestamp indicating when this LabelLock was scheduled for deletion. This will be present only if this LabelLock is in the DELETING state.',
      readOnly: true,
    }),
  ),
  fieldId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Field that should be locked. Empty if the whole Label should be locked.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Resource name of this LabelLock.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETING']).annotate({
      description: "Output only. This LabelLock's state.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Lock that can be applied to a Label, Field, or Choice.' })

export type GoogleAppsDriveLabelsV2betaLabelLock = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaLabelLockSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema = Schema.Struct({
  labelLocks: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaLabelLockSchema).annotate({
      description: 'LabelLocks.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token of the next page in the response.' }),
  ),
}).annotate({ description: 'The response to a ListLabelLocksRequest.' })

export type GoogleAppsDriveLabelsV2betaListLabelLocksResponse = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema = Schema.Struct({
  labelPermissions: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema).annotate({
      description: 'Label permissions.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token of the next page in the response.' }),
  ),
}).annotate({ description: 'Response for listing the permissions on a Label.' })

export type GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelsResponseSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(GoogleAppsDriveLabelsV2betaLabelSchema).annotate({ description: 'Labels.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token of the next page in the response.' }),
  ),
}).annotate({ description: 'Response for listing Labels.' })

export type GoogleAppsDriveLabelsV2betaListLabelsResponse = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaListLabelsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
  writeControl: Schema.optionalKey(
    GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
      description:
        'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
    }),
  ),
}).annotate({ description: 'Request to publish a label.' })

export type GoogleAppsDriveLabelsV2betaPublishLabelRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema = Schema.Struct({
  copyMode: Schema.optionalKey(
    Schema.Literals([
      'COPY_MODE_UNSPECIFIED',
      'DO_NOT_COPY',
      'ALWAYS_COPY',
      'COPY_APPLIABLE',
    ]).annotate({
      description:
        'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
    }),
  ),
  useAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
    }),
  ),
  view: Schema.optionalKey(
    Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).annotate({
      description:
        'When specified, only certain fields belonging to the indicated view will be returned.',
    }),
  ),
}).annotate({
  description:
    'Request to update the `CopyMode` of the given Label. Changes to this policy are not revisioned, do not require publishing, and take effect immediately. \\',
})

export type GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequest = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema = Schema.Struct({
  canAccessLabelManager: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the user is allowed access to the label manager.',
      readOnly: true,
    }),
  ),
  canAdministrateLabels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the user is an administrator for the shared labels feature.',
      readOnly: true,
    }),
  ),
  canCreateAdminLabels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the user is allowed to create new admin labels.',
      readOnly: true,
    }),
  ),
  canCreateSharedLabels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the user is allowed to create new shared labels.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Resource name for the user capabilities.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The capabilities of a user.' })

export type GoogleAppsDriveLabelsV2betaUserCapabilities = Schema.Schema.Type<
  typeof GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV2betaLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customer: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      minimumRole: Schema.optionalKey(
        Schema.Literals(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      publishedOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      view: Schema.optionalKey(Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema),
})

export const postV2betaLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema),
})

export const getV2betaLimitsLabelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelLimitsSchema),
})

export const getV2betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customer: Schema.optionalKey(Schema.String),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      view: Schema.optionalKey(Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema),
})

export const deleteV2betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'writeControl.requiredRevisionId': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV2betaNameDeltaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema),
})

export const postV2betaNameDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema),
})

export const postV2betaNameEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema),
})

export const postV2betaNamePublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema),
})

export const postV2betaNameUpdateLabelCopyModeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema),
})

export const getV2betaParentLocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema),
})

export const getV2betaParentPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
  ),
})

export const postV2betaParentPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
})

export const patchV2betaParentPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
  response: Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
})

export const postV2betaParentPermissionsBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV2betaParentPermissionsBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
  ),
})
