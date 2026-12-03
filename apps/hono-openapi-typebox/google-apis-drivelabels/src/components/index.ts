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

export const GoogleTypeColorSchema = Type.Object(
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
    ref: 'GoogleTypeColor',
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export type GoogleTypeColor = Static<typeof GoogleTypeColorSchema>

export const GoogleAppsDriveLabelsV2betaBadgeColorsSchema = Type.Object(
  {
    backgroundColor: Type.Optional(GoogleTypeColorSchema),
    foregroundColor: Type.Optional(GoogleTypeColorSchema),
    soloColor: Type.Optional(GoogleTypeColorSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaBadgeColors',
    description:
      'The color derived from BadgeConfig and changed to the closest recommended supported color.',
  },
)

export type GoogleAppsDriveLabelsV2betaBadgeColors = Static<
  typeof GoogleAppsDriveLabelsV2betaBadgeColorsSchema
>

export const GoogleAppsDriveLabelsV2betaBadgeConfigSchema = Type.Object(
  {
    color: Type.Optional(GoogleTypeColorSchema),
    priorityOverride: Type.Optional(
      Type.String({
        description:
          'Override the default global priority of this badge. When set to 0, the default priority heuristic is used.',
      }),
    ),
  },
  { ref: 'GoogleAppsDriveLabelsV2betaBadgeConfig', description: 'Badge status of the label.' },
)

export type GoogleAppsDriveLabelsV2betaBadgeConfig = Static<
  typeof GoogleAppsDriveLabelsV2betaBadgeConfigSchema
>

export const GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. Label Permission resource name.' })),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest',
    description:
      'Deletes a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  },
)

export type GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema, {
        description: 'Required. The request message specifying the resources to update.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest',
    description: 'Deletes one of more Label Permissions.',
  },
)

export type GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaLabelPermissionSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description:
          'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
      }),
    ),
    group: Type.Optional(Type.String({ description: 'Group resource name.' })),
    name: Type.Optional(Type.String({ description: 'Resource name of this permission.' })),
    person: Type.Optional(Type.String({ description: 'Person resource name.' })),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('LABEL_ROLE_UNSPECIFIED'),
          Type.Literal('READER'),
          Type.Literal('APPLIER'),
          Type.Literal('ORGANIZER'),
          Type.Literal('EDITOR'),
        ],
        { description: 'The role the principal should have.' },
      ),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelPermission',
    description: 'The permission that applies to a principal (user, group, audience) on a label.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabelPermission = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelPermissionSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema = Type.Object(
  {
    labelPermission: Type.Optional(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent Label resource name.' }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest',
    description:
      'Updates a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  },
)

export type GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema, {
        description: 'Required. The request message specifying the resources to update.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest',
    description: 'Updates one or more Label Permissions.',
  },
)

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema
>

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema, {
        description: 'Required. Permissions updated.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse',
    description: 'Response for updating one or more Label Permissions.',
  },
)

export type GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema
>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleAppsDriveLabelsV2betaDateLimitsSchema = Type.Object(
  { maxValue: Type.Optional(GoogleTypeDateSchema), minValue: Type.Optional(GoogleTypeDateSchema) },
  { ref: 'GoogleAppsDriveLabelsV2betaDateLimits', description: 'Limits for date Field type.' },
)

export type GoogleAppsDriveLabelsV2betaDateLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaDateLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema = Type.Object(
  {
    canRead: Type.Optional(
      Type.Boolean({ description: 'Whether the user can read related applied metadata on items.' }),
    ),
    canSearch: Type.Optional(
      Type.Boolean({
        description: 'Whether the user can search for Drive items referencing this field.',
      }),
    ),
    canWrite: Type.Optional(
      Type.Boolean({ description: 'Whether the user can set this field on Drive items.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities',
    description: 'The capabilities related to this field on applied metadata.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaUserInfoSchema = Type.Object(
  {
    person: Type.Optional(
      Type.String({
        description:
          'The identifier for this user that can be used with the People API to get more information. For example, people/12345678.',
      }),
    ),
  },
  { ref: 'GoogleAppsDriveLabelsV2betaUserInfo', description: 'Information about a user.' },
)

export type GoogleAppsDriveLabelsV2betaUserInfo = Static<
  typeof GoogleAppsDriveLabelsV2betaUserInfoSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema = Type.Object(
  {
    dateFormat: Type.Optional(
      Type.String({ description: 'Output only. ICU date format.', readOnly: true }),
    ),
    dateFormatType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATE_FORMAT_UNSPECIFIED'),
          Type.Literal('LONG_DATE'),
          Type.Literal('SHORT_DATE'),
        ],
        {
          description:
            'Localized date formatting option. Field values are rendered in this format according to their locale.',
        },
      ),
    ),
    maxValue: Type.Optional(GoogleTypeDateSchema),
    minValue: Type.Optional(GoogleTypeDateSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldDateOptions',
    description: 'Options for the date field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldDateOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the field should be shown in the UI as disabled.' }),
    ),
    hiddenInSearch: Type.Optional(
      Type.Boolean({
        description:
          'This field should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Whether the field should be shown as required in the UI.' }),
    ),
    shownInApply: Type.Optional(
      Type.Boolean({
        description:
          'This field should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldDisplayHints',
    description: 'UI display hints for rendering a field.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldDisplayHints = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema = Type.Object(
  {
    maxValue: Type.Optional(
      Type.String({
        description: 'Output only. The maximum valid value for the integer field.',
        readOnly: true,
      }),
    ),
    minValue: Type.Optional(
      Type.String({
        description: 'Output only. The minimum valid value for the integer field.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldIntegerOptions',
    description: 'Options for the Integer field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldIntegerOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema = Type.Object(
  {
    hideInSearch: Type.Optional(
      Type.Boolean({
        description:
          'Whether to hide this disabled object in the search menu for Drive items. * When `false`, the object is generally shown in the UI as disabled but it appears in the search results when searching for Drive items. * When `true`, the object is generally hidden in the UI when searching for Drive items.',
      }),
    ),
    showInApply: Type.Optional(
      Type.Boolean({
        description:
          'Whether to show this disabled object in the apply menu on Drive items. * When `true`, the object is generally shown in the UI as disabled and is unselectable. * When `false`, the object is generally hidden in the UI.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy',
    description:
      'The policy that governs how to treat a disabled label, field, or selection choice in different contexts.',
  },
)

export type GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy = Static<
  typeof GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLifecycleSchema = Type.Object(
  {
    disabledPolicy: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
    hasUnpublishedChanges: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the object associated with this lifecycle has unpublished changes.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('UNPUBLISHED_DRAFT'),
          Type.Literal('PUBLISHED'),
          Type.Literal('DISABLED'),
          Type.Literal('DELETED'),
        ],
        {
          description: 'Output only. The state of the object associated with this lifecycle.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLifecycle',
    description:
      'The lifecycle state of an object, such as label, field, or choice. The lifecycle enforces the following transitions: * `UNPUBLISHED_DRAFT` (starting state) * `UNPUBLISHED_DRAFT` -> `PUBLISHED` * `UNPUBLISHED_DRAFT` -> (Deleted) * `PUBLISHED` -> `DISABLED` * `DISABLED` -> `PUBLISHED` * `DISABLED` -> (Deleted) The published and disabled states have some distinct characteristics: * Published—Some kinds of changes might be made to an object in this state, in which case `has_unpublished_changes` will be true. Also, some kinds of changes are not permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the label are rejected. * Disabled—When disabled, the configured `DisabledPolicy` takes effect.',
  },
)

export type GoogleAppsDriveLabelsV2betaLifecycle = Static<
  typeof GoogleAppsDriveLabelsV2betaLifecycleSchema
>

export const GoogleAppsDriveLabelsV2betaLockStatusSchema = Type.Object(
  {
    locked: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether this label component is the (direct) target of a LabelLock. A label component can be implicitly locked even if it's not the direct target of a LabelLock, in which case this field is set to false.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLockStatus',
    description:
      'Contains information about whether a label component should be considered locked.',
  },
)

export type GoogleAppsDriveLabelsV2betaLockStatus = Static<
  typeof GoogleAppsDriveLabelsV2betaLockStatusSchema
>

export const GoogleAppsDriveLabelsV2betaFieldPropertiesSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display text to show in the UI identifying this field.',
      }),
    ),
    insertBeforeField: Type.Optional(
      Type.String({
        description:
          'Input only. Insert or move this field before the indicated field. If empty, the field is placed at the end of the list.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Whether the field should be marked as required.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldProperties',
    description: 'The basic properties of the field.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldProperties = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema = Type.Object(
  {
    canDelete: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can delete this field. The user must have permission and the field must be deprecated.',
      }),
    ),
    canDisable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can disable this field. The user must have permission and this field must not already be disabled.',
      }),
    ),
    canEnable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can enable this field. The user must have permission and this field must be disabled.',
      }),
    ),
    canUpdate: Type.Optional(
      Type.Boolean({ description: 'Whether the user can change this field.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities',
    description: 'The capabilities related to this field when editing the field.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema =
  Type.Object(
    {
      canRead: Type.Optional(
        Type.Boolean({
          description: 'Whether the user can read related applied metadata on items.',
        }),
      ),
      canSearch: Type.Optional(
        Type.Boolean({ description: 'Whether the user can use this choice in search queries.' }),
      ),
      canSelect: Type.Optional(
        Type.Boolean({ description: 'Whether the user can select this choice on an item.' }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities',
      description: 'The capabilities related to this choice on applied metadata.',
    },
  )

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema = Type.Object(
  {
    badgeColors: Type.Optional(GoogleAppsDriveLabelsV2betaBadgeColorsSchema),
    badgePriority: Type.Optional(
      Type.String({
        description:
          'The priority of this badge. Used to compare and sort between multiple badges. A lower number means the badge should be shown first. When a badging configuration is not present, this will be 0. Otherwise, this will be set to `BadgeConfig.priority_override` or the default heuristic which prefers creation date of the label, and field and option priority.',
      }),
    ),
    darkBadgeColors: Type.Optional(GoogleAppsDriveLabelsV2betaBadgeColorsSchema),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the option should be shown in the UI as disabled.' }),
    ),
    hiddenInSearch: Type.Optional(
      Type.Boolean({
        description:
          'This option should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    shownInApply: Type.Optional(
      Type.Boolean({
        description:
          'This option should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints',
    description: 'UI display hints for rendering an option.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema = Type.Object(
  {
    badgeConfig: Type.Optional(GoogleAppsDriveLabelsV2betaBadgeConfigSchema),
    description: Type.Optional(Type.String({ description: 'The description of this label.' })),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display text to show in the UI identifying this field.',
      }),
    ),
    insertBeforeChoice: Type.Optional(
      Type.String({
        description:
          'Input only. Insert or move this choice before the indicated choice. If empty, the choice is placed at the end of the list.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties',
    description: 'Basic properties of the choice.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema =
  Type.Object(
    {
      canDelete: Type.Optional(
        Type.Boolean({ description: 'Whether the user can delete this choice.' }),
      ),
      canDisable: Type.Optional(
        Type.Boolean({ description: 'Whether the user can disable this choice.' }),
      ),
      canEnable: Type.Optional(
        Type.Boolean({ description: 'Whether the user can enable this choice.' }),
      ),
      canUpdate: Type.Optional(
        Type.Boolean({ description: 'Whether the user can update this choice.' }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities',
      description: 'The capabilities related to this choice when editing the choice.',
    },
  )

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema = Type.Object(
  {
    appliedCapabilities: Type.Optional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema,
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this choice was created.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    disableTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this choice was disabled. This value has no meaning when the choice is not disabled.',
        readOnly: true,
      }),
    ),
    disabler: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    displayHints: Type.Optional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema,
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique value of the choice. This ID is autogenerated. Matches the regex: `([a-zA-Z0-9_])+`.',
      }),
    ),
    lifecycle: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
    lockStatus: Type.Optional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
    properties: Type.Optional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
    ),
    publishTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this choice was published. This value has no meaning when the choice is not published.',
        readOnly: true,
      }),
    ),
    publisher: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    schemaCapabilities: Type.Optional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema,
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this choice was updated last.',
        readOnly: true,
      }),
    ),
    updater: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice',
    description: 'Selection field choice.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema
>

export const GoogleAppsDriveLabelsV2betaFieldListOptionsSchema = Type.Object(
  {
    maxEntries: Type.Optional(
      Type.Integer({ description: 'Maximum number of entries permitted.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldListOptions',
    description: 'Options for a multi-valued variant of an associated field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldListOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldListOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema = Type.Object(
  {
    choices: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema, {
        description:
          'The options available for this selection field. The list order is consistent, and modified with `insert_before_choice`.',
      }),
    ),
    listOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldListOptionsSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldSelectionOptions',
    description: 'Options for the selection field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldSelectionOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema = Type.Object(
  {
    maxLength: Type.Optional(
      Type.Integer({
        description: 'Output only. The maximum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({
        description: 'Output only. The minimum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldTextOptions',
    description: 'Options for the Text field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldTextOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema = Type.Object(
  { listOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldListOptionsSchema) },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldUserOptions',
    description: 'Options for the user field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldUserOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldSchema = Type.Object(
  {
    appliedCapabilities: Type.Optional(GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this field was created.', readOnly: true }),
    ),
    creator: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    dateOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema),
    disableTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this field was disabled. This value has no meaning when the field is not disabled.',
        readOnly: true,
      }),
    ),
    disabler: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    displayHints: Type.Optional(GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. The key of a field, unique within a label or library. This value is autogenerated. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      }),
    ),
    integerOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema),
    lifecycle: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
    lockStatus: Type.Optional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
    properties: Type.Optional(GoogleAppsDriveLabelsV2betaFieldPropertiesSchema),
    publisher: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    queryKey: Type.Optional(
      Type.String({
        description:
          'Output only. The key to use when constructing Drive search queries to find files based on values defined for this field on files. For example, "`{query_key}` > 2001-01-01".',
        readOnly: true,
      }),
    ),
    schemaCapabilities: Type.Optional(GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema),
    selectionOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema),
    textOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time this field was updated.', readOnly: true }),
    ),
    updater: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    userOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaField',
    description:
      'Defines a field that has a display name, data type, and other configuration options. This field defines the kind of metadata that may be set on a Drive item.',
  },
)

export type GoogleAppsDriveLabelsV2betaField = Static<typeof GoogleAppsDriveLabelsV2betaFieldSchema>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema =
  Type.Object(
    { field: Type.Optional(GoogleAppsDriveLabelsV2betaFieldSchema) },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequest',
      description: 'Request to create a Field within a Label.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema =
  Type.Object(
    {
      choice: Type.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema),
      fieldId: Type.Optional(
        Type.String({
          description: 'Required. The Selection Field in which a Choice will be created.',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequest',
      description: 'Request to create a Selection Choice.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema =
  Type.Object(
    { id: Type.Optional(Type.String({ description: 'Required. ID of the Field to delete.' })) },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequest',
      description: 'Request to delete the Field.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema =
  Type.Object(
    {
      fieldId: Type.Optional(
        Type.String({
          description: 'Required. The Selection Field from which a Choice will be deleted.',
        }),
      ),
      id: Type.Optional(Type.String({ description: 'Required. Choice to delete.' })),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequest',
      description: 'Request to delete a Choice.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema =
  Type.Object(
    {
      disabledPolicy: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
      id: Type.Optional(Type.String({ description: 'Required. Key of the Field to disable.' })),
      updateMask: Type.Optional(
        Type.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequest',
      description: 'Request to disable the Field.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema =
  Type.Object(
    {
      disabledPolicy: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
      fieldId: Type.Optional(
        Type.String({
          description: 'Required. The Selection Field in which a Choice will be disabled.',
        }),
      ),
      id: Type.Optional(Type.String({ description: 'Required. Choice to disable.' })),
      updateMask: Type.Optional(
        Type.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequest',
      description: 'Request to disable a Choice.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequest =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema =
  Type.Object(
    { id: Type.Optional(Type.String({ description: 'Required. ID of the Field to enable.' })) },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequest',
      description: 'Request to enable the Field.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema =
  Type.Object(
    {
      fieldId: Type.Optional(
        Type.String({
          description: 'Required. The Selection Field in which a Choice will be enabled.',
        }),
      ),
      id: Type.Optional(Type.String({ description: 'Required. Choice to enable.' })),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequest',
      description: 'Request to enable a Choice.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema =
  Type.Object(
    {
      id: Type.Optional(Type.String({ description: 'Required. The Field to update.' })),
      properties: Type.Optional(GoogleAppsDriveLabelsV2betaFieldPropertiesSchema),
      updateMask: Type.Optional(
        Type.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequest',
      description: 'Request to update Field properties.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema
>

export const GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema = Type.Object(
  {
    maxLength: Type.Optional(
      Type.Integer({
        description: 'Output only. The maximum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({
        description: 'Output only. The minimum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldLongTextOptions',
    description: 'Options the Long Text field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldLongTextOptions = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema =
  Type.Object(
    {
      dateOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema),
      id: Type.Optional(Type.String({ description: 'Required. The Field to update.' })),
      integerOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema),
      longTextOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema),
      selectionOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema),
      textOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema),
      updateMask: Type.Optional(
        Type.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root of `type_options` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
      userOptions: Type.Optional(GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequest',
      description: 'Request to change the type of a Field.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema
>

export const GoogleAppsDriveLabelsV2betaLabelPropertiesSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the label.' })),
    title: Type.Optional(Type.String({ description: 'Required. Title of the label.' })),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelProperties',
    description: 'Basic properties of the label.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabelProperties = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelPropertiesSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema =
  Type.Object(
    {
      properties: Type.Optional(GoogleAppsDriveLabelsV2betaLabelPropertiesSchema),
      updateMask: Type.Optional(
        Type.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `label_properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequest',
      description: 'Updates basic properties of a Label.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema =
  Type.Object(
    {
      fieldId: Type.Optional(
        Type.String({ description: 'Required. The Selection Field to update.' }),
      ),
      id: Type.Optional(Type.String({ description: 'Required. The Choice to update.' })),
      properties: Type.Optional(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
      ),
      updateMask: Type.Optional(
        Type.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequest',
      description: 'Request to update a Choice properties.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequest =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema = Type.Object(
  {
    createField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema,
    ),
    createSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema,
    ),
    deleteField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema,
    ),
    deleteSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema,
    ),
    disableField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema,
    ),
    disableSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema,
    ),
    enableField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema,
    ),
    enableSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema,
    ),
    updateField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema,
    ),
    updateFieldType: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema,
    ),
    updateLabel: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema,
    ),
    updateSelectionChoiceProperties: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema,
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequest',
    description: 'A single kind of update to apply to a Label.',
  },
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema
>

export const GoogleAppsDriveLabelsV2betaWriteControlSchema = Type.Object(
  {
    requiredRevisionId: Type.Optional(
      Type.String({
        description:
          'The revision_id of the label that the write request will be applied to. If this is not the latest revision of the label, the request will not be processed and will return a 400 Bad Request error.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaWriteControl',
    description:
      'Provides control over how write requests are executed. When not specified, the last write wins.',
  },
)

export type GoogleAppsDriveLabelsV2betaWriteControl = Static<
  typeof GoogleAppsDriveLabelsV2betaWriteControlSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema, {
        description:
          'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    view: Type.Optional(
      Type.Union([Type.Literal('LABEL_VIEW_BASIC'), Type.Literal('LABEL_VIEW_FULL')], {
        description:
          'When specified, only certain fields belonging to the indicated view will be returned.',
      }),
    ),
    writeControl: Type.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequest',
    description:
      'The set of requests for updating aspects of a Label. If any request is not valid, no requests will be applied.',
  },
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema =
  Type.Object(
    {
      id: Type.Optional(
        Type.String({
          description:
            'The field of the created field. When left blank in a create request, a key will be autogenerated and can be identified here.',
        }),
      ),
      priority: Type.Optional(
        Type.Integer({
          description:
            'The priority of the created field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponse',
      description: 'Response following Field create.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema =
  Type.Object(
    {
      fieldId: Type.Optional(Type.String({ description: 'The server-generated id of the field.' })),
      id: Type.Optional(
        Type.String({
          description: 'The server-generated ID of the created choice within the Field',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponse',
      description: 'Response following Selection Choice create.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponse',
      description: 'Response following Field delete.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponse',
      description: 'Response following Choice delete.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponse',
      description: 'Response following Field disable.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponse',
      description: 'Response following Choice disable.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponse',
      description: 'Response following Field enable.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponse',
      description: 'Response following Choice enable.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema =
  Type.Object(
    {
      priority: Type.Optional(
        Type.Integer({
          description:
            'The priority of the updated field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponse',
      description: 'Response following update to Field properties.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponse',
      description: 'Response following update to Field type.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponse',
      description: 'Response following update to Label properties.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema =
  Type.Object(
    {
      priority: Type.Optional(
        Type.Integer({
          description:
            'The priority of the updated choice. The priority may change from what was specified to assure contiguous priorities between choices (1-n).',
        }),
      ),
    },
    {
      ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponse',
      description: 'Response following update to Selection Choice properties.',
    },
  )

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponse =
  Static<
    typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema
  >

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema = Type.Object(
  {
    createField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema,
    ),
    createSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema,
    ),
    deleteField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema,
    ),
    deleteSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema,
    ),
    disableField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema,
    ),
    disableSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema,
    ),
    enableField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema,
    ),
    enableSelectionChoice: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema,
    ),
    updateField: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema,
    ),
    updateFieldType: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema,
    ),
    updateLabel: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema,
    ),
    updateSelectionChoiceProperties: Type.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema,
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponse',
    description: 'A single response from an update.',
  },
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema = Type.Object(
  {
    canApply: Type.Optional(
      Type.Boolean({ description: 'Whether the user can apply this label to items.' }),
    ),
    canRead: Type.Optional(
      Type.Boolean({
        description: 'Whether the user can read applied metadata related to this label.',
      }),
    ),
    canRemove: Type.Optional(
      Type.Boolean({ description: 'Whether the user can remove this label from items.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities',
    description: "The capabilities a user has on this label's applied metadata.",
  },
)

export type GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema = Type.Object(
  {
    copyMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('COPY_MODE_UNSPECIFIED'),
          Type.Literal('DO_NOT_COPY'),
          Type.Literal('ALWAYS_COPY'),
          Type.Literal('COPY_APPLIABLE'),
        ],
        {
          description:
            'Indicates how the applied label and field values should be copied when a Drive item is copied.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy',
    description: "Behavior of this label when it's applied to Drive items.",
  },
)

export type GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema
>

export const GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the label should be shown in the UI as disabled.' }),
    ),
    hiddenInSearch: Type.Optional(
      Type.Boolean({
        description:
          'This label should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    priority: Type.Optional(Type.String({ description: 'Order to display label in a list.' })),
    shownInApply: Type.Optional(
      Type.Boolean({
        description:
          'This label should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelDisplayHints',
    description: 'UI display hints for rendering the label.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabelDisplayHints = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema = Type.Object(
  {
    canDelete: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can delete this label. The user must have permission and the label must be disabled.',
      }),
    ),
    canDisable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can disable this label. The user must have permission and this label must not already be disabled.',
      }),
    ),
    canEnable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can enable this label. The user must have permission and this label must be disabled.',
      }),
    ),
    canUpdate: Type.Optional(
      Type.Boolean({ description: 'Whether the user can change this label.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities',
    description: 'The capabilities related to this label when editing the label.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelSchema = Type.Object(
  {
    appliedCapabilities: Type.Optional(GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema),
    appliedLabelPolicy: Type.Optional(GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this label was created.', readOnly: true }),
    ),
    creator: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    customer: Type.Optional(
      Type.String({
        description:
          'Output only. The customer this label belongs to. For example: "customers/123abc789."',
        readOnly: true,
      }),
    ),
    disableTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
        readOnly: true,
      }),
    ),
    disabler: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    displayHints: Type.Optional(GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema),
    fields: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaFieldSchema, {
        description: 'List of fields in descending priority order.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      }),
    ),
    labelType: Type.Optional(
      Type.Union(
        [Type.Literal('LABEL_TYPE_UNSPECIFIED'), Type.Literal('SHARED'), Type.Literal('ADMIN')],
        { description: 'Required. The type of label.' },
      ),
    ),
    learnMoreUri: Type.Optional(
      Type.String({
        description:
          'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
      }),
    ),
    lifecycle: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
    lockStatus: Type.Optional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
        readOnly: true,
      }),
    ),
    properties: Type.Optional(GoogleAppsDriveLabelsV2betaLabelPropertiesSchema),
    publishTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this label was published. This value has no meaning when the label is not published.',
        readOnly: true,
      }),
    ),
    publisher: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    revisionCreateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this label revision was created.',
        readOnly: true,
      }),
    ),
    revisionCreator: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      }),
    ),
    schemaCapabilities: Type.Optional(GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabel',
    description:
      'A label defines a taxonomy that can be applied to Drive items in order to organize and search across items. Labels can be simple strings, or can contain fields that describe additional metadata that can be further used to organize and search Drive items.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabel = Static<typeof GoogleAppsDriveLabelsV2betaLabelSchema>

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although responses to some requests may be empty.',
      }),
    ),
    updatedLabel: Type.Optional(GoogleAppsDriveLabelsV2betaLabelSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponse',
    description: 'Response for Label update.',
  },
)

export type GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema
>

export const GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema = Type.Object(
  {
    disabledPolicy: Type.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    updateMask: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    writeControl: Type.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaDisableLabelRequest',
    description: 'Request to deprecate a published Label.',
  },
)

export type GoogleAppsDriveLabelsV2betaDisableLabelRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    writeControl: Type.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaEnableLabelRequest',
    description: 'Request to enable a label.',
  },
)

export type GoogleAppsDriveLabelsV2betaEnableLabelRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaIntegerLimitsSchema = Type.Object(
  {
    maxValue: Type.Optional(
      Type.String({ description: 'Maximum value for an integer Field type.' }),
    ),
    minValue: Type.Optional(
      Type.String({ description: 'Minimum value for an integer Field type.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaIntegerLimits',
    description: 'Limits for integer Field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaIntegerLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaIntegerLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLongTextLimitsSchema = Type.Object(
  {
    maxLength: Type.Optional(
      Type.Integer({ description: 'Maximum length allowed for a long text Field type.' }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'Minimum length allowed for a long text Field type.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLongTextLimits',
    description: 'Limits for long text Field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaLongTextLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaLongTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaListLimitsSchema = Type.Object(
  {
    maxEntries: Type.Optional(
      Type.Integer({ description: 'Maximum number of values allowed for the Field type.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaListLimits',
    description: 'Limits for list-variant of a Field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaListLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaListLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaSelectionLimitsSchema = Type.Object(
  {
    listLimits: Type.Optional(GoogleAppsDriveLabelsV2betaListLimitsSchema),
    maxChoices: Type.Optional(Type.Integer({ description: 'The max number of choices.' })),
    maxDeletedChoices: Type.Optional(
      Type.Integer({ description: 'Maximum number of deleted choices.' }),
    ),
    maxDisplayNameLength: Type.Optional(
      Type.Integer({ description: 'Maximum length for display name.' }),
    ),
    maxIdLength: Type.Optional(
      Type.Integer({ description: 'Maximum ID length for a selection options.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaSelectionLimits',
    description: 'Limits for selection Field type.',
  },
)

export type GoogleAppsDriveLabelsV2betaSelectionLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaSelectionLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaTextLimitsSchema = Type.Object(
  {
    maxLength: Type.Optional(
      Type.Integer({ description: 'Maximum length allowed for a text Field type.' }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'Minimum length allowed for a text Field type.' }),
    ),
  },
  { ref: 'GoogleAppsDriveLabelsV2betaTextLimits', description: 'Limits for text Field type.' },
)

export type GoogleAppsDriveLabelsV2betaTextLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaTextLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaUserLimitsSchema = Type.Object(
  { listLimits: Type.Optional(GoogleAppsDriveLabelsV2betaListLimitsSchema) },
  { ref: 'GoogleAppsDriveLabelsV2betaUserLimits', description: 'Limits for Field.Type.USER.' },
)

export type GoogleAppsDriveLabelsV2betaUserLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaUserLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaFieldLimitsSchema = Type.Object(
  {
    dateLimits: Type.Optional(GoogleAppsDriveLabelsV2betaDateLimitsSchema),
    integerLimits: Type.Optional(GoogleAppsDriveLabelsV2betaIntegerLimitsSchema),
    longTextLimits: Type.Optional(GoogleAppsDriveLabelsV2betaLongTextLimitsSchema),
    maxDescriptionLength: Type.Optional(
      Type.Integer({ description: 'Limits for Field description, also called help text.' }),
    ),
    maxDisplayNameLength: Type.Optional(Type.Integer({ description: 'Limits for Field title.' })),
    maxIdLength: Type.Optional(Type.Integer({ description: 'Max length for the id.' })),
    selectionLimits: Type.Optional(GoogleAppsDriveLabelsV2betaSelectionLimitsSchema),
    textLimits: Type.Optional(GoogleAppsDriveLabelsV2betaTextLimitsSchema),
    userLimits: Type.Optional(GoogleAppsDriveLabelsV2betaUserLimitsSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaFieldLimits',
    description:
      'Field constants governing the structure of a Field; such as, the maximum title length, minimum and maximum field values or length, etc.',
  },
)

export type GoogleAppsDriveLabelsV2betaFieldLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaFieldLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLimitsSchema = Type.Object(
  {
    fieldLimits: Type.Optional(GoogleAppsDriveLabelsV2betaFieldLimitsSchema),
    maxDeletedFields: Type.Optional(
      Type.Integer({ description: 'The maximum number of published Fields that can be deleted.' }),
    ),
    maxDescriptionLength: Type.Optional(
      Type.Integer({
        description: 'The maximum number of characters allowed for the description.',
      }),
    ),
    maxDraftRevisions: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of draft revisions that will be kept before deleting old drafts.',
      }),
    ),
    maxFields: Type.Optional(
      Type.Integer({ description: 'The maximum number of Fields allowed within the label.' }),
    ),
    maxTitleLength: Type.Optional(
      Type.Integer({ description: 'The maximum number of characters allowed for the title.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelLimits',
    description:
      'Label constraints governing the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabelLimits = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelLimitsSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema = Type.Object(
  {
    canViewPolicy: Type.Optional(
      Type.Boolean({ description: 'True if the user is authorized to view the policy.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelLockCapabilities',
    description: "A description of a user's capabilities on a LabelLock.",
  },
)

export type GoogleAppsDriveLabelsV2betaLabelLockCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema
>

export const GoogleAppsDriveLabelsV2betaLabelLockSchema = Type.Object(
  {
    capabilities: Type.Optional(GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema),
    choiceId: Type.Optional(
      Type.String({
        description:
          'The ID of the Selection Field Choice that should be locked. If present, `field_id` must also be present.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this LabelLock was created.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. A timestamp indicating when this LabelLock was scheduled for deletion. This will be present only if this LabelLock is in the DELETING state.',
        readOnly: true,
      }),
    ),
    fieldId: Type.Optional(
      Type.String({
        description:
          'The ID of the Field that should be locked. Empty if the whole Label should be locked.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Resource name of this LabelLock.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('DELETING')],
        { description: "Output only. This LabelLock's state.", readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaLabelLock',
    description: 'A Lock that can be applied to a Label, Field, or Choice.',
  },
)

export type GoogleAppsDriveLabelsV2betaLabelLock = Static<
  typeof GoogleAppsDriveLabelsV2betaLabelLockSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema = Type.Object(
  {
    labelLocks: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaLabelLockSchema, { description: 'LabelLocks.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token of the next page in the response.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaListLabelLocksResponse',
    description: 'The response to a ListLabelLocksRequest.',
  },
)

export type GoogleAppsDriveLabelsV2betaListLabelLocksResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema = Type.Object(
  {
    labelPermissions: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema, {
        description: 'Label permissions.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token of the next page in the response.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse',
    description: 'Response for listing the permissions on a Label.',
  },
)

export type GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaListLabelsResponseSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(GoogleAppsDriveLabelsV2betaLabelSchema, { description: 'Labels.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token of the next page in the response.' }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaListLabelsResponse',
    description: 'Response for listing Labels.',
  },
)

export type GoogleAppsDriveLabelsV2betaListLabelsResponse = Static<
  typeof GoogleAppsDriveLabelsV2betaListLabelsResponseSchema
>

export const GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    writeControl: Type.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaPublishLabelRequest',
    description: 'Request to publish a label.',
  },
)

export type GoogleAppsDriveLabelsV2betaPublishLabelRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema = Type.Object(
  {
    copyMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('COPY_MODE_UNSPECIFIED'),
          Type.Literal('DO_NOT_COPY'),
          Type.Literal('ALWAYS_COPY'),
          Type.Literal('COPY_APPLIABLE'),
        ],
        {
          description:
            'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
        },
      ),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    useAdminAccess: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    view: Type.Optional(
      Type.Union([Type.Literal('LABEL_VIEW_BASIC'), Type.Literal('LABEL_VIEW_FULL')], {
        description:
          'When specified, only certain fields belonging to the indicated view will be returned.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequest',
    description:
      'Request to update the `CopyMode` of the given Label. Changes to this policy are not revisioned, do not require publishing, and take effect immediately. \\',
  },
)

export type GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequest = Static<
  typeof GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema
>

export const GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema = Type.Object(
  {
    canAccessLabelManager: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the user is allowed access to the label manager.',
        readOnly: true,
      }),
    ),
    canAdministrateLabels: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the user is an administrator for the shared labels feature.',
        readOnly: true,
      }),
    ),
    canCreateAdminLabels: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the user is allowed to create new admin labels.',
        readOnly: true,
      }),
    ),
    canCreateSharedLabels: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the user is allowed to create new shared labels.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. Resource name for the user capabilities.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAppsDriveLabelsV2betaUserCapabilities',
    description: 'The capabilities of a user.',
  },
)

export type GoogleAppsDriveLabelsV2betaUserCapabilities = Static<
  typeof GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
