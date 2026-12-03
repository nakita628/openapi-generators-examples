import { t } from 'elysia'

export const GoogleTypeColorSchema = t.Object(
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
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export const GoogleAppsDriveLabelsV2betaBadgeColorsSchema = t.Object(
  {
    backgroundColor: t.ReadonlyOptional(GoogleTypeColorSchema),
    foregroundColor: t.ReadonlyOptional(GoogleTypeColorSchema),
    soloColor: t.ReadonlyOptional(GoogleTypeColorSchema),
  },
  {
    description:
      'The color derived from BadgeConfig and changed to the closest recommended supported color.',
  },
)

export const GoogleAppsDriveLabelsV2betaBadgeConfigSchema = t.Object(
  {
    color: t.Optional(GoogleTypeColorSchema),
    priorityOverride: t.Optional(
      t.String({
        description:
          'Override the default global priority of this badge. When set to 0, the default priority heuristic is used.',
      }),
    ),
  },
  { description: 'Badge status of the label.' },
)

export const GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. Label Permission resource name.' })),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
  },
  {
    description:
      'Deletes a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  },
)

export const GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema, {
        description: 'Required. The request message specifying the resources to update.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
      }),
    ),
  },
  { description: 'Deletes one of more Label Permissions.' },
)

export const GoogleAppsDriveLabelsV2betaLabelPermissionSchema = t.Object(
  {
    audience: t.Optional(
      t.String({
        description:
          'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
      }),
    ),
    group: t.Optional(t.String({ description: 'Group resource name.' })),
    name: t.Optional(t.String({ description: 'Resource name of this permission.' })),
    person: t.Optional(t.String({ description: 'Person resource name.' })),
    role: t.Optional(
      t.UnionEnum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'], {
        description: 'The role the principal should have.',
        default: undefined,
      }),
    ),
  },
  { description: 'The permission that applies to a principal (user, group, audience) on a label.' },
)

export const GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema = t.Object(
  {
    labelPermission: t.Optional(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
    parent: t.Optional(t.String({ description: 'Required. The parent Label resource name.' })),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
  },
  {
    description:
      'Updates a Label Permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
  },
)

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema, {
        description: 'Required. The request message specifying the resources to update.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
      }),
    ),
  },
  { description: 'Updates one or more Label Permissions.' },
)

export const GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema, {
        description: 'Required. Permissions updated.',
      }),
    ),
  },
  { description: 'Response for updating one or more Label Permissions.' },
)

export const GoogleTypeDateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const GoogleAppsDriveLabelsV2betaDateLimitsSchema = t.Object(
  { maxValue: t.Optional(GoogleTypeDateSchema), minValue: t.Optional(GoogleTypeDateSchema) },
  { description: 'Limits for date Field type.' },
)

export const GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema = t.Object(
  {
    canRead: t.Optional(
      t.Boolean({ description: 'Whether the user can read related applied metadata on items.' }),
    ),
    canSearch: t.Optional(
      t.Boolean({
        description: 'Whether the user can search for Drive items referencing this field.',
      }),
    ),
    canWrite: t.Optional(
      t.Boolean({ description: 'Whether the user can set this field on Drive items.' }),
    ),
  },
  { description: 'The capabilities related to this field on applied metadata.' },
)

export const GoogleAppsDriveLabelsV2betaUserInfoSchema = t.Object(
  {
    person: t.Optional(
      t.String({
        description:
          'The identifier for this user that can be used with the People API to get more information. For example, people/12345678.',
      }),
    ),
  },
  { description: 'Information about a user.' },
)

export const GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema = t.Object(
  {
    dateFormat: t.ReadonlyOptional(
      t.String({ description: 'Output only. ICU date format.', readOnly: true }),
    ),
    dateFormatType: t.Optional(
      t.UnionEnum(['DATE_FORMAT_UNSPECIFIED', 'LONG_DATE', 'SHORT_DATE'], {
        description:
          'Localized date formatting option. Field values are rendered in this format according to their locale.',
        default: undefined,
      }),
    ),
    maxValue: t.ReadonlyOptional(GoogleTypeDateSchema),
    minValue: t.ReadonlyOptional(GoogleTypeDateSchema),
  },
  { description: 'Options for the date field type.' },
)

export const GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'Whether the field should be shown in the UI as disabled.' }),
    ),
    hiddenInSearch: t.Optional(
      t.Boolean({
        description:
          'This field should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'Whether the field should be shown as required in the UI.' }),
    ),
    shownInApply: t.Optional(
      t.Boolean({
        description:
          'This field should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  },
  { description: 'UI display hints for rendering a field.' },
)

export const GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema = t.Object(
  {
    maxValue: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The maximum valid value for the integer field.',
        readOnly: true,
      }),
    ),
    minValue: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The minimum valid value for the integer field.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Options for the Integer field type.' },
)

export const GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema = t.Object(
  {
    hideInSearch: t.Optional(
      t.Boolean({
        description:
          'Whether to hide this disabled object in the search menu for Drive items. * When `false`, the object is generally shown in the UI as disabled but it appears in the search results when searching for Drive items. * When `true`, the object is generally hidden in the UI when searching for Drive items.',
      }),
    ),
    showInApply: t.Optional(
      t.Boolean({
        description:
          'Whether to show this disabled object in the apply menu on Drive items. * When `true`, the object is generally shown in the UI as disabled and is unselectable. * When `false`, the object is generally hidden in the UI.',
      }),
    ),
  },
  {
    description:
      'The policy that governs how to treat a disabled label, field, or selection choice in different contexts.',
  },
)

export const GoogleAppsDriveLabelsV2betaLifecycleSchema = t.Object(
  {
    disabledPolicy: t.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
    hasUnpublishedChanges: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the object associated with this lifecycle has unpublished changes.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'UNPUBLISHED_DRAFT', 'PUBLISHED', 'DISABLED', 'DELETED'], {
        description: 'Output only. The state of the object associated with this lifecycle.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The lifecycle state of an object, such as label, field, or choice. The lifecycle enforces the following transitions: * `UNPUBLISHED_DRAFT` (starting state) * `UNPUBLISHED_DRAFT` -> `PUBLISHED` * `UNPUBLISHED_DRAFT` -> (Deleted) * `PUBLISHED` -> `DISABLED` * `DISABLED` -> `PUBLISHED` * `DISABLED` -> (Deleted) The published and disabled states have some distinct characteristics: * Published—Some kinds of changes might be made to an object in this state, in which case `has_unpublished_changes` will be true. Also, some kinds of changes are not permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the label are rejected. * Disabled—When disabled, the configured `DisabledPolicy` takes effect.',
  },
)

export const GoogleAppsDriveLabelsV2betaLockStatusSchema = t.Object(
  {
    locked: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates whether this label component is the (direct) target of a LabelLock. A label component can be implicitly locked even if it's not the direct target of a LabelLock, in which case this field is set to false.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Contains information about whether a label component should be considered locked.',
  },
)

export const GoogleAppsDriveLabelsV2betaFieldPropertiesSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'Required. The display text to show in the UI identifying this field.',
      }),
    ),
    insertBeforeField: t.Optional(
      t.String({
        description:
          'Input only. Insert or move this field before the indicated field. If empty, the field is placed at the end of the list.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'Whether the field should be marked as required.' }),
    ),
  },
  { description: 'The basic properties of the field.' },
)

export const GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema = t.Object(
  {
    canDelete: t.Optional(
      t.Boolean({
        description:
          'Whether the user can delete this field. The user must have permission and the field must be deprecated.',
      }),
    ),
    canDisable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can disable this field. The user must have permission and this field must not already be disabled.',
      }),
    ),
    canEnable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can enable this field. The user must have permission and this field must be disabled.',
      }),
    ),
    canUpdate: t.Optional(t.Boolean({ description: 'Whether the user can change this field.' })),
  },
  { description: 'The capabilities related to this field when editing the field.' },
)

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema =
  t.Object(
    {
      canRead: t.Optional(
        t.Boolean({ description: 'Whether the user can read related applied metadata on items.' }),
      ),
      canSearch: t.Optional(
        t.Boolean({ description: 'Whether the user can use this choice in search queries.' }),
      ),
      canSelect: t.Optional(
        t.Boolean({ description: 'Whether the user can select this choice on an item.' }),
      ),
    },
    { description: 'The capabilities related to this choice on applied metadata.' },
  )

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema = t.Object(
  {
    badgeColors: t.Optional(GoogleAppsDriveLabelsV2betaBadgeColorsSchema),
    badgePriority: t.Optional(
      t.String({
        description:
          'The priority of this badge. Used to compare and sort between multiple badges. A lower number means the badge should be shown first. When a badging configuration is not present, this will be 0. Otherwise, this will be set to `BadgeConfig.priority_override` or the default heuristic which prefers creation date of the label, and field and option priority.',
      }),
    ),
    darkBadgeColors: t.Optional(GoogleAppsDriveLabelsV2betaBadgeColorsSchema),
    disabled: t.Optional(
      t.Boolean({ description: 'Whether the option should be shown in the UI as disabled.' }),
    ),
    hiddenInSearch: t.Optional(
      t.Boolean({
        description:
          'This option should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    shownInApply: t.Optional(
      t.Boolean({
        description:
          'This option should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  },
  { description: 'UI display hints for rendering an option.' },
)

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema = t.Object(
  {
    badgeConfig: t.Optional(GoogleAppsDriveLabelsV2betaBadgeConfigSchema),
    description: t.Optional(t.String({ description: 'The description of this label.' })),
    displayName: t.Optional(
      t.String({
        description: 'Required. The display text to show in the UI identifying this field.',
      }),
    ),
    insertBeforeChoice: t.Optional(
      t.String({
        description:
          'Input only. Insert or move this choice before the indicated choice. If empty, the choice is placed at the end of the list.',
      }),
    ),
  },
  { description: 'Basic properties of the choice.' },
)

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema =
  t.Object(
    {
      canDelete: t.Optional(t.Boolean({ description: 'Whether the user can delete this choice.' })),
      canDisable: t.Optional(
        t.Boolean({ description: 'Whether the user can disable this choice.' }),
      ),
      canEnable: t.Optional(t.Boolean({ description: 'Whether the user can enable this choice.' })),
      canUpdate: t.Optional(t.Boolean({ description: 'Whether the user can update this choice.' })),
    },
    { description: 'The capabilities related to this choice when editing the choice.' },
  )

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema = t.Object(
  {
    appliedCapabilities: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time this choice was created.', readOnly: true }),
    ),
    creator: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    disableTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this choice was disabled. This value has no meaning when the choice is not disabled.',
        readOnly: true,
      }),
    ),
    disabler: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    displayHints: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema,
    ),
    id: t.Optional(
      t.String({
        description:
          'The unique value of the choice. This ID is autogenerated. Matches the regex: `([a-zA-Z0-9_])+`.',
      }),
    ),
    lifecycle: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
    lockStatus: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
    properties: t.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema),
    publishTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this choice was published. This value has no meaning when the choice is not published.',
        readOnly: true,
      }),
    ),
    publisher: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    schemaCapabilities: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema,
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time this choice was updated last.',
        readOnly: true,
      }),
    ),
    updater: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
  },
  { description: 'Selection field choice.' },
)

export const GoogleAppsDriveLabelsV2betaFieldListOptionsSchema = t.Object(
  {
    maxEntries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of entries permitted.',
      }),
    ),
  },
  { description: 'Options for a multi-valued variant of an associated field type.' },
)

export const GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema = t.Object(
  {
    choices: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema, {
        description:
          'The options available for this selection field. The list order is consistent, and modified with `insert_before_choice`.',
      }),
    ),
    listOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldListOptionsSchema),
  },
  { description: 'Options for the selection field type.' },
)

export const GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema = t.Object(
  {
    maxLength: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The maximum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
    minLength: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The minimum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Options for the Text field type.' },
)

export const GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema = t.Object(
  { listOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldListOptionsSchema) },
  { description: 'Options for the user field type.' },
)

export const GoogleAppsDriveLabelsV2betaFieldSchema = t.Object(
  {
    appliedCapabilities: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time this field was created.', readOnly: true }),
    ),
    creator: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    dateOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema),
    disableTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this field was disabled. This value has no meaning when the field is not disabled.',
        readOnly: true,
      }),
    ),
    disabler: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    displayHints: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The key of a field, unique within a label or library. This value is autogenerated. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      }),
    ),
    integerOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema),
    lifecycle: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
    lockStatus: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
    properties: t.Optional(GoogleAppsDriveLabelsV2betaFieldPropertiesSchema),
    publisher: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    queryKey: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The key to use when constructing Drive search queries to find files based on values defined for this field on files. For example, "`{query_key}` > 2001-01-01".',
        readOnly: true,
      }),
    ),
    schemaCapabilities: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema,
    ),
    selectionOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema),
    textOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time this field was updated.', readOnly: true }),
    ),
    updater: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    userOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema),
  },
  {
    description:
      'Defines a field that has a display name, data type, and other configuration options. This field defines the kind of metadata that may be set on a Drive item.',
  },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema = t.Object(
  { field: t.Optional(GoogleAppsDriveLabelsV2betaFieldSchema) },
  { description: 'Request to create a Field within a Label.' },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema =
  t.Object(
    {
      choice: t.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema),
      fieldId: t.Optional(
        t.String({
          description: 'Required. The Selection Field in which a Choice will be created.',
        }),
      ),
    },
    { description: 'Request to create a Selection Choice.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema = t.Object(
  { id: t.Optional(t.String({ description: 'Required. ID of the Field to delete.' })) },
  { description: 'Request to delete the Field.' },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema =
  t.Object(
    {
      fieldId: t.Optional(
        t.String({
          description: 'Required. The Selection Field from which a Choice will be deleted.',
        }),
      ),
      id: t.Optional(t.String({ description: 'Required. Choice to delete.' })),
    },
    { description: 'Request to delete a Choice.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema = t.Object(
  {
    disabledPolicy: t.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
    id: t.Optional(t.String({ description: 'Required. Key of the Field to disable.' })),
    updateMask: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
  },
  { description: 'Request to disable the Field.' },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema =
  t.Object(
    {
      disabledPolicy: t.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
      fieldId: t.Optional(
        t.String({
          description: 'Required. The Selection Field in which a Choice will be disabled.',
        }),
      ),
      id: t.Optional(t.String({ description: 'Required. Choice to disable.' })),
      updateMask: t.Optional(
        t.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    { description: 'Request to disable a Choice.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema = t.Object(
  { id: t.Optional(t.String({ description: 'Required. ID of the Field to enable.' })) },
  { description: 'Request to enable the Field.' },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema =
  t.Object(
    {
      fieldId: t.Optional(
        t.String({
          description: 'Required. The Selection Field in which a Choice will be enabled.',
        }),
      ),
      id: t.Optional(t.String({ description: 'Required. Choice to enable.' })),
    },
    { description: 'Request to enable a Choice.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema =
  t.Object(
    {
      id: t.Optional(t.String({ description: 'Required. The Field to update.' })),
      properties: t.Optional(GoogleAppsDriveLabelsV2betaFieldPropertiesSchema),
      updateMask: t.Optional(
        t.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    { description: 'Request to update Field properties.' },
  )

export const GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema = t.Object(
  {
    maxLength: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The maximum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
    minLength: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The minimum valid length of values for the text field.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Options the Long Text field type.' },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema =
  t.Object(
    {
      dateOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema),
      id: t.Optional(t.String({ description: 'Required. The Field to update.' })),
      integerOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema),
      longTextOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldLongTextOptionsSchema),
      selectionOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema),
      textOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema),
      updateMask: t.Optional(
        t.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root of `type_options` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
      userOptions: t.Optional(GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema),
    },
    { description: 'Request to change the type of a Field.' },
  )

export const GoogleAppsDriveLabelsV2betaLabelPropertiesSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the label.' })),
    title: t.Optional(t.String({ description: 'Required. Title of the label.' })),
  },
  { description: 'Basic properties of the label.' },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema =
  t.Object(
    {
      properties: t.Optional(GoogleAppsDriveLabelsV2betaLabelPropertiesSchema),
      updateMask: t.Optional(
        t.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `label_properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    { description: 'Updates basic properties of a Label.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema =
  t.Object(
    {
      fieldId: t.Optional(t.String({ description: 'Required. The Selection Field to update.' })),
      id: t.Optional(t.String({ description: 'Required. The Choice to update.' })),
      properties: t.Optional(
        GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
      ),
      updateMask: t.Optional(
        t.String({
          description:
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        }),
      ),
    },
    { description: 'Request to update a Choice properties.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema = t.Object(
  {
    createField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateFieldRequestSchema,
    ),
    createSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestCreateSelectionChoiceRequestSchema,
    ),
    deleteField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteFieldRequestSchema,
    ),
    deleteSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDeleteSelectionChoiceRequestSchema,
    ),
    disableField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableFieldRequestSchema,
    ),
    disableSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestDisableSelectionChoiceRequestSchema,
    ),
    enableField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableFieldRequestSchema,
    ),
    enableSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestEnableSelectionChoiceRequestSchema,
    ),
    updateField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldPropertiesRequestSchema,
    ),
    updateFieldType: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateFieldTypeRequestSchema,
    ),
    updateLabel: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateLabelPropertiesRequestSchema,
    ),
    updateSelectionChoiceProperties: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestUpdateSelectionChoicePropertiesRequestSchema,
    ),
  },
  { description: 'A single kind of update to apply to a Label.' },
)

export const GoogleAppsDriveLabelsV2betaWriteControlSchema = t.Object(
  {
    requiredRevisionId: t.Optional(
      t.String({
        description:
          'The revision_id of the label that the write request will be applied to. If this is not the latest revision of the label, the request will not be processed and will return a 400 Bad Request error.',
      }),
    ),
  },
  {
    description:
      'Provides control over how write requests are executed. When not specified, the last write wins.',
  },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
      }),
    ),
    requests: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema, {
        description:
          'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    view: t.Optional(
      t.UnionEnum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'], {
        description:
          'When specified, only certain fields belonging to the indicated view will be returned.',
        default: undefined,
      }),
    ),
    writeControl: t.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  {
    description:
      'The set of requests for updating aspects of a Label. If any request is not valid, no requests will be applied.',
  },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema =
  t.Object(
    {
      id: t.Optional(
        t.String({
          description:
            'The field of the created field. When left blank in a create request, a key will be autogenerated and can be identified here.',
        }),
      ),
      priority: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The priority of the created field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
        }),
      ),
    },
    { description: 'Response following Field create.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema =
  t.Object(
    {
      fieldId: t.Optional(t.String({ description: 'The server-generated id of the field.' })),
      id: t.Optional(
        t.String({ description: 'The server-generated ID of the created choice within the Field' }),
      ),
    },
    { description: 'Response following Selection Choice create.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema =
  t.Object({}, { description: 'Response following Field delete.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema =
  t.Object({}, { description: 'Response following Choice delete.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema =
  t.Object({}, { description: 'Response following Field disable.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema =
  t.Object({}, { description: 'Response following Choice disable.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema =
  t.Object({}, { description: 'Response following Field enable.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema =
  t.Object({}, { description: 'Response following Choice enable.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema =
  t.Object(
    {
      priority: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The priority of the updated field. The priority may change from what was specified to assure contiguous priorities between fields (1-n).',
        }),
      ),
    },
    { description: 'Response following update to Field properties.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema =
  t.Object({}, { description: 'Response following update to Field type.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema =
  t.Object({}, { description: 'Response following update to Label properties.' })

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema =
  t.Object(
    {
      priority: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The priority of the updated choice. The priority may change from what was specified to assure contiguous priorities between choices (1-n).',
        }),
      ),
    },
    { description: 'Response following update to Selection Choice properties.' },
  )

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema = t.Object(
  {
    createField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateFieldResponseSchema,
    ),
    createSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseCreateSelectionChoiceResponseSchema,
    ),
    deleteField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteFieldResponseSchema,
    ),
    deleteSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDeleteSelectionChoiceResponseSchema,
    ),
    disableField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableFieldResponseSchema,
    ),
    disableSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseDisableSelectionChoiceResponseSchema,
    ),
    enableField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableFieldResponseSchema,
    ),
    enableSelectionChoice: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseEnableSelectionChoiceResponseSchema,
    ),
    updateField: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldPropertiesResponseSchema,
    ),
    updateFieldType: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateFieldTypeResponseSchema,
    ),
    updateLabel: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateLabelPropertiesResponseSchema,
    ),
    updateSelectionChoiceProperties: t.Optional(
      GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseUpdateSelectionChoicePropertiesResponseSchema,
    ),
  },
  { description: 'A single response from an update.' },
)

export const GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema = t.Object(
  {
    canApply: t.Optional(
      t.Boolean({ description: 'Whether the user can apply this label to items.' }),
    ),
    canRead: t.Optional(
      t.Boolean({
        description: 'Whether the user can read applied metadata related to this label.',
      }),
    ),
    canRemove: t.Optional(
      t.Boolean({ description: 'Whether the user can remove this label from items.' }),
    ),
  },
  { description: "The capabilities a user has on this label's applied metadata." },
)

export const GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema = t.Object(
  {
    copyMode: t.Optional(
      t.UnionEnum(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE'], {
        description:
          'Indicates how the applied label and field values should be copied when a Drive item is copied.',
        default: undefined,
      }),
    ),
  },
  { description: "Behavior of this label when it's applied to Drive items." },
)

export const GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'Whether the label should be shown in the UI as disabled.' }),
    ),
    hiddenInSearch: t.Optional(
      t.Boolean({
        description:
          'This label should be hidden in the search menu when searching for Drive items.',
      }),
    ),
    priority: t.Optional(t.String({ description: 'Order to display label in a list.' })),
    shownInApply: t.Optional(
      t.Boolean({
        description:
          'This label should be shown in the apply menu when applying values to a Drive item.',
      }),
    ),
  },
  { description: 'UI display hints for rendering the label.' },
)

export const GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema = t.Object(
  {
    canDelete: t.Optional(
      t.Boolean({
        description:
          'Whether the user can delete this label. The user must have permission and the label must be disabled.',
      }),
    ),
    canDisable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can disable this label. The user must have permission and this label must not already be disabled.',
      }),
    ),
    canEnable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can enable this label. The user must have permission and this label must be disabled.',
      }),
    ),
    canUpdate: t.Optional(t.Boolean({ description: 'Whether the user can change this label.' })),
  },
  { description: 'The capabilities related to this label when editing the label.' },
)

export const GoogleAppsDriveLabelsV2betaLabelSchema = t.Object(
  {
    appliedCapabilities: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
    ),
    appliedLabelPolicy: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time this label was created.', readOnly: true }),
    ),
    creator: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    customer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The customer this label belongs to. For example: "customers/123abc789."',
        readOnly: true,
      }),
    ),
    disableTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
        readOnly: true,
      }),
    ),
    disabler: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    displayHints: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema),
    fields: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaFieldSchema, {
        description: 'List of fields in descending priority order.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      }),
    ),
    labelType: t.Optional(
      t.UnionEnum(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN'], {
        description: 'Required. The type of label.',
        default: undefined,
      }),
    ),
    learnMoreUri: t.Optional(
      t.String({
        description:
          'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
      }),
    ),
    lifecycle: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
    lockStatus: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
        readOnly: true,
      }),
    ),
    properties: t.Optional(GoogleAppsDriveLabelsV2betaLabelPropertiesSchema),
    publishTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this label was published. This value has no meaning when the label is not published.',
        readOnly: true,
      }),
    ),
    publisher: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    revisionCreateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time this label revision was created.',
        readOnly: true,
      }),
    ),
    revisionCreator: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
        readOnly: true,
      }),
    ),
    schemaCapabilities: t.ReadonlyOptional(
      GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
    ),
  },
  {
    description:
      'A label defines a taxonomy that can be applied to Drive items in order to organize and search across items. Labels can be simple strings, or can contain fields that describe additional metadata that can be further used to organize and search Drive items.',
  },
)

export const GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although responses to some requests may be empty.',
      }),
    ),
    updatedLabel: t.Optional(GoogleAppsDriveLabelsV2betaLabelSchema),
  },
  { description: 'Response for Label update.' },
)

export const GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema = t.Object(
  {
    disabledPolicy: t.Optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    updateMask: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    writeControl: t.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  { description: 'Request to deprecate a published Label.' },
)

export const GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    writeControl: t.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  { description: 'Request to enable a label.' },
)

export const GoogleAppsDriveLabelsV2betaIntegerLimitsSchema = t.Object(
  {
    maxValue: t.Optional(t.String({ description: 'Maximum value for an integer Field type.' })),
    minValue: t.Optional(t.String({ description: 'Minimum value for an integer Field type.' })),
  },
  { description: 'Limits for integer Field type.' },
)

export const GoogleAppsDriveLabelsV2betaLongTextLimitsSchema = t.Object(
  {
    maxLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum length allowed for a long text Field type.',
      }),
    ),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum length allowed for a long text Field type.',
      }),
    ),
  },
  { description: 'Limits for long text Field type.' },
)

export const GoogleAppsDriveLabelsV2betaListLimitsSchema = t.Object(
  {
    maxEntries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of values allowed for the Field type.',
      }),
    ),
  },
  { description: 'Limits for list-variant of a Field type.' },
)

export const GoogleAppsDriveLabelsV2betaSelectionLimitsSchema = t.Object(
  {
    listLimits: t.Optional(GoogleAppsDriveLabelsV2betaListLimitsSchema),
    maxChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The max number of choices.',
      }),
    ),
    maxDeletedChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of deleted choices.',
      }),
    ),
    maxDisplayNameLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum length for display name.',
      }),
    ),
    maxIdLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum ID length for a selection options.',
      }),
    ),
  },
  { description: 'Limits for selection Field type.' },
)

export const GoogleAppsDriveLabelsV2betaTextLimitsSchema = t.Object(
  {
    maxLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum length allowed for a text Field type.',
      }),
    ),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum length allowed for a text Field type.',
      }),
    ),
  },
  { description: 'Limits for text Field type.' },
)

export const GoogleAppsDriveLabelsV2betaUserLimitsSchema = t.Object(
  { listLimits: t.Optional(GoogleAppsDriveLabelsV2betaListLimitsSchema) },
  { description: 'Limits for Field.Type.USER.' },
)

export const GoogleAppsDriveLabelsV2betaFieldLimitsSchema = t.Object(
  {
    dateLimits: t.Optional(GoogleAppsDriveLabelsV2betaDateLimitsSchema),
    integerLimits: t.Optional(GoogleAppsDriveLabelsV2betaIntegerLimitsSchema),
    longTextLimits: t.Optional(GoogleAppsDriveLabelsV2betaLongTextLimitsSchema),
    maxDescriptionLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Limits for Field description, also called help text.',
      }),
    ),
    maxDisplayNameLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Limits for Field title.',
      }),
    ),
    maxIdLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max length for the id.',
      }),
    ),
    selectionLimits: t.Optional(GoogleAppsDriveLabelsV2betaSelectionLimitsSchema),
    textLimits: t.Optional(GoogleAppsDriveLabelsV2betaTextLimitsSchema),
    userLimits: t.Optional(GoogleAppsDriveLabelsV2betaUserLimitsSchema),
  },
  {
    description:
      'Field constants governing the structure of a Field; such as, the maximum title length, minimum and maximum field values or length, etc.',
  },
)

export const GoogleAppsDriveLabelsV2betaLabelLimitsSchema = t.Object(
  {
    fieldLimits: t.Optional(GoogleAppsDriveLabelsV2betaFieldLimitsSchema),
    maxDeletedFields: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of published Fields that can be deleted.',
      }),
    ),
    maxDescriptionLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of characters allowed for the description.',
      }),
    ),
    maxDraftRevisions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of draft revisions that will be kept before deleting old drafts.',
      }),
    ),
    maxFields: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of Fields allowed within the label.',
      }),
    ),
    maxTitleLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of characters allowed for the title.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Resource name.' })),
  },
  {
    description:
      'Label constraints governing the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
  },
)

export const GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema = t.Object(
  {
    canViewPolicy: t.Optional(
      t.Boolean({ description: 'True if the user is authorized to view the policy.' }),
    ),
  },
  { description: "A description of a user's capabilities on a LabelLock." },
)

export const GoogleAppsDriveLabelsV2betaLabelLockSchema = t.Object(
  {
    capabilities: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema),
    choiceId: t.Optional(
      t.String({
        description:
          'The ID of the Selection Field Choice that should be locked. If present, `field_id` must also be present.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time this LabelLock was created.',
        readOnly: true,
      }),
    ),
    creator: t.ReadonlyOptional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A timestamp indicating when this LabelLock was scheduled for deletion. This will be present only if this LabelLock is in the DELETING state.',
        readOnly: true,
      }),
    ),
    fieldId: t.Optional(
      t.String({
        description:
          'The ID of the Field that should be locked. Empty if the whole Label should be locked.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Resource name of this LabelLock.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETING'], {
        description: "Output only. This LabelLock's state.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A Lock that can be applied to a Label, Field, or Choice.' },
)

export const GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema = t.Object(
  {
    labelLocks: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaLabelLockSchema, { description: 'LabelLocks.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The token of the next page in the response.' }),
    ),
  },
  { description: 'The response to a ListLabelLocksRequest.' },
)

export const GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema = t.Object(
  {
    labelPermissions: t.Optional(
      t.Array(GoogleAppsDriveLabelsV2betaLabelPermissionSchema, {
        description: 'Label permissions.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The token of the next page in the response.' }),
    ),
  },
  { description: 'Response for listing the permissions on a Label.' },
)

export const GoogleAppsDriveLabelsV2betaListLabelsResponseSchema = t.Object(
  {
    labels: t.Optional(t.Array(GoogleAppsDriveLabelsV2betaLabelSchema, { description: 'Labels.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'The token of the next page in the response.' }),
    ),
  },
  { description: 'Response for listing Labels.' },
)

export const GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    writeControl: t.Optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
  },
  { description: 'Request to publish a label.' },
)

export const GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema = t.Object(
  {
    copyMode: t.Optional(
      t.UnionEnum(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE'], {
        description:
          'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
        default: undefined,
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      }),
    ),
    useAdminAccess: t.Optional(
      t.Boolean({
        description:
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      }),
    ),
    view: t.Optional(
      t.UnionEnum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'], {
        description:
          'When specified, only certain fields belonging to the indicated view will be returned.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Request to update the `CopyMode` of the given Label. Changes to this policy are not revisioned, do not require publishing, and take effect immediately. \\',
  },
)

export const GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema = t.Object(
  {
    canAccessLabelManager: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the user is allowed access to the label manager.',
        readOnly: true,
      }),
    ),
    canAdministrateLabels: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the user is an administrator for the shared labels feature.',
        readOnly: true,
      }),
    ),
    canCreateAdminLabels: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the user is allowed to create new admin labels.',
        readOnly: true,
      }),
    ),
    canCreateSharedLabels: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the user is allowed to create new shared labels.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Resource name for the user capabilities.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The capabilities of a user.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
