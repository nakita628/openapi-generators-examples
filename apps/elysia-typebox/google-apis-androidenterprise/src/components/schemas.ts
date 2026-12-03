import { t } from 'elysia'

export const AdministratorSchema = t.Object(
  { email: t.Optional(t.String({ description: "The admin's email address." })) },
  {
    description:
      'This represents an enterprise admin who can manage the enterprise in the managed Google Play store.',
  },
)

export const AdministratorWebTokenSchema = t.Object(
  {
    token: t.Optional(
      t.String({
        description: 'An opaque token to be passed to the Play front-end to generate an iframe.',
      }),
    ),
  },
  { description: 'A token authorizing an admin to access an iframe.' },
)

export const AdministratorWebTokenSpecManagedConfigurationsSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({
      description: 'Whether the Managed Configuration page is displayed. Default is true.',
    }),
  ),
})

export const AdministratorWebTokenSpecPlaySearchSchema = t.Object({
  approveApps: t.Optional(
    t.Boolean({ description: 'Allow access to the iframe in approve mode. Default is false.' }),
  ),
  enabled: t.Optional(
    t.Boolean({
      description: 'Whether the managed Play Search apps page is displayed. Default is true.',
    }),
  ),
})

export const AdministratorWebTokenSpecPrivateAppsSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({ description: 'Whether the Private Apps page is displayed. Default is true.' }),
  ),
})

export const AdministratorWebTokenSpecStoreBuilderSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({ description: 'Whether the Organize apps page is displayed. Default is true.' }),
  ),
})

export const AdministratorWebTokenSpecWebAppsSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({ description: 'Whether the Web Apps page is displayed. Default is true.' }),
  ),
})

export const AdministratorWebTokenSpecZeroTouchSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({
      description:
        'Whether zero-touch embedded UI is usable with this token. If enabled, the admin can link zero-touch customers to this enterprise.',
    }),
  ),
})

export const AdministratorWebTokenSpecSchema = t.Object(
  {
    managedConfigurations: t.Optional(AdministratorWebTokenSpecManagedConfigurationsSchema),
    parent: t.Optional(
      t.String({
        description:
          'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
      }),
    ),
    permission: t.Optional(
      t.Array(t.UnionEnum(['unknown', 'approveApps', 'manageMcm'], { default: undefined }), {
        description: 'Deprecated. Use PlaySearch.approveApps.',
      }),
    ),
    playSearch: t.Optional(AdministratorWebTokenSpecPlaySearchSchema),
    privateApps: t.Optional(AdministratorWebTokenSpecPrivateAppsSchema),
    storeBuilder: t.Optional(AdministratorWebTokenSpecStoreBuilderSchema),
    webApps: t.Optional(AdministratorWebTokenSpecWebAppsSchema),
    zeroTouch: t.Optional(AdministratorWebTokenSpecZeroTouchSchema),
  },
  {
    description:
      'Specification for a token used to generate iframes. The token specifies what data the admin is allowed to modify and the URI the iframe is allowed to communiate with.',
  },
)

export const AppRestrictionsSchemaRestrictionRestrictionValueSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        ['bool', 'string', 'integer', 'choice', 'multiselect', 'hidden', 'bundle', 'bundleArray'],
        { description: 'The type of the value being provided.', default: undefined },
      ),
    ),
    valueBool: t.Optional(
      t.Boolean({ description: 'The boolean value - this will only be present if type is bool.' }),
    ),
    valueInteger: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The integer value - this will only be present if type is integer.',
      }),
    ),
    valueMultiselect: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of string values - this will only be present if type is multiselect.',
      }),
    ),
    valueString: t.Optional(
      t.String({
        description: 'The string value - this will be present for types string, choice and hidden.',
      }),
    ),
  },
  { description: 'A typed value for the restriction.' },
)

export const AppRestrictionsSchemaRestrictionSchema = t.Recursive((Self) =>
  t.Object(
    {
      defaultValue: t.Optional(AppRestrictionsSchemaRestrictionRestrictionValueSchema),
      description: t.Optional(
        t.String({
          description:
            'A longer description of the restriction, giving more detail of what it affects.',
        }),
      ),
      entry: t.Optional(
        t.Array(t.String(), {
          description:
            "For choice or multiselect restrictions, the list of possible entries' human-readable names.",
        }),
      ),
      entryValue: t.Optional(
        t.Array(t.String(), {
          description:
            "For choice or multiselect restrictions, the list of possible entries' machine-readable values. These values should be used in the configuration, either as a single string value for a choice restriction or in a stringArray for a multiselect restriction.",
        }),
      ),
      key: t.Optional(
        t.String({
          description:
            'The unique key that the product uses to identify the restriction, e.g. "com.google.android.gm.fieldname".',
        }),
      ),
      nestedRestriction: t.Optional(
        t.Array(Self, {
          description:
            'For bundle or bundleArray restrictions, the list of nested restrictions. A bundle restriction is always nested within a bundleArray restriction, and a bundleArray restriction is at most two levels deep.',
        }),
      ),
      restrictionType: t.Optional(
        t.UnionEnum(
          ['bool', 'string', 'integer', 'choice', 'multiselect', 'hidden', 'bundle', 'bundleArray'],
          { description: 'The type of the restriction.', default: undefined },
        ),
      ),
      title: t.Optional(t.String({ description: 'The name of the restriction.' })),
    },
    {
      description:
        'A restriction in the App Restriction Schema represents a piece of configuration that may be pre-applied.',
    },
  ),
)

export const AppRestrictionsSchemaSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'Deprecated.' })),
    restrictions: t.Optional(
      t.Array(AppRestrictionsSchemaRestrictionSchema, {
        description: 'The set of restrictions that make up this schema.',
      }),
    ),
  },
  {
    description:
      'Represents the list of app restrictions available to be pre-configured for the product.',
  },
)

export const AppRestrictionsSchemaChangeEventSchema = t.Object(
  {
    productId: t.Optional(
      t.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the app restriction schema changed. This field will always be present.',
      }),
    ),
  },
  {
    description:
      'An event generated when a new app version is uploaded to Google Play and its app restrictions schema changed. To fetch the app restrictions schema for an app, use Products.getAppRestrictionsSchema on the EMM API.',
  },
)

export const KeyedAppStateSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        description:
          'Additional field intended for machine-readable data. For example, a number or JSON object. To prevent XSS, we recommend removing any HTML from the data before displaying it.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          "Key indicating what the app is providing a state for. The content of the key is set by the app's developer. To prevent XSS, we recommend removing any HTML from the key before displaying it. This field will always be present.",
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Free-form, human-readable message describing the app state. For example, an error message. To prevent XSS, we recommend removing any HTML from the message before displaying it.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['severityUnknown', 'severityInfo', 'severityError'], {
        description: 'Severity of the app state. This field will always be present.',
        default: undefined,
      }),
    ),
    stateTimestampMillis: t.Optional(
      t.String({
        description:
          'Timestamp of when the app set the state in milliseconds since epoch. This field will always be present.',
      }),
    ),
  },
  {
    description:
      'Represents a keyed app state containing a key, timestamp, severity level, optional description, and optional data.',
  },
)

export const AppStateSchema = t.Object(
  {
    keyedAppState: t.Optional(
      t.Array(KeyedAppStateSchema, {
        description: 'List of keyed app states. This field will always be present.',
      }),
    ),
    packageName: t.Optional(
      t.String({ description: 'The package name of the app. This field will always be present.' }),
    ),
  },
  { description: 'List of states set by the app.' },
)

export const AppUpdateEventSchema = t.Object(
  {
    productId: t.Optional(
      t.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") that was updated. This field will always be present.',
      }),
    ),
  },
  {
    description:
      'An event generated when a new version of an app is uploaded to Google Play. Notifications are sent for new public versions only: alpha, beta, or canary versions do not generate this event. To fetch up-to-date version history for an app, use Products.Get on the EMM API.',
  },
)

export const AppVersionSchema = t.Object(
  {
    isProduction: t.Optional(
      t.Boolean({ description: 'True if this version is a production APK.' }),
    ),
    track: t.Optional(
      t.UnionEnum(['appTrackUnspecified', 'production', 'beta', 'alpha'], {
        description: 'Deprecated, use trackId instead.',
        default: undefined,
      }),
    ),
    trackId: t.Optional(
      t.Array(t.String(), {
        description:
          "Track ids that the app version is published in. Replaces the track field (deprecated), but doesn't include the production track (see isProduction instead).",
      }),
    ),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Unique increasing identifier for the app version.',
      }),
    ),
    versionString: t.Optional(
      t.String({
        description:
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
      }),
    ),
  },
  { description: 'This represents a single version of the app.' },
)

export const ApprovalUrlInfoSchema = t.Object(
  {
    approvalUrl: t.Optional(
      t.String({
        description:
          "A URL that displays a product's permissions and that can also be used to approve the product with the Products.approve call.",
      }),
    ),
  },
  { description: 'Information on an approval URL.' },
)

export const AuthenticationTokenSchema = t.Object(
  {
    token: t.Optional(
      t.String({
        description:
          'The authentication token to be passed to the device policy client on the device where it can be used to provision the account for which this token was generated.',
      }),
    ),
  },
  {
    description:
      "An AuthenticationToken is used by the EMM's device policy client on a device to provision the given EMM-managed user on that device.",
  },
)

export const AutoInstallConstraintSchema = t.Object(
  {
    chargingStateConstraint: t.Optional(
      t.UnionEnum(
        ['chargingStateConstraintUnspecified', 'chargingNotRequired', 'chargingRequired'],
        { description: 'Charging state constraint.', default: undefined },
      ),
    ),
    deviceIdleStateConstraint: t.Optional(
      t.UnionEnum(
        ['deviceIdleStateConstraintUnspecified', 'deviceIdleNotRequired', 'deviceIdleRequired'],
        { description: 'Device idle state constraint.', default: undefined },
      ),
    ),
    networkTypeConstraint: t.Optional(
      t.UnionEnum(['networkTypeConstraintUnspecified', 'anyNetwork', 'unmeteredNetwork'], {
        description: 'Network type constraint.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The auto-install constraint. Defines a set of restrictions for installation. At least one of the fields must be set.',
  },
)

export const AutoInstallPolicySchema = t.Object({
  autoInstallConstraint: t.Optional(
    t.Array(AutoInstallConstraintSchema, {
      description:
        'The constraints for auto-installing the app. You can specify a maximum of one constraint.',
    }),
  ),
  autoInstallMode: t.Optional(
    t.UnionEnum(
      ['autoInstallModeUnspecified', 'doNotAutoInstall', 'autoInstallOnce', 'forceAutoInstall'],
      {
        description: 'The auto-install mode. If unset defaults to "doNotAutoInstall".',
        default: undefined,
      },
    ),
  ),
  autoInstallPriority: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The priority of the install, as an unsigned integer. A lower number means higher priority.',
    }),
  ),
  minimumVersionCode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The minimum version of the app. If a lower version of the app is installed, then the app will be auto-updated according to the auto-install constraints, instead of waiting for the regular auto-update. You can set a minimum version code for at most 20 apps per device.',
    }),
  ),
})

export const VariableSetSchema = t.Object(
  {
    placeholder: t.Optional(t.String({ description: 'The placeholder string; defined by EMM.' })),
    userValue: t.Optional(
      t.String({ description: 'The value of the placeholder, specific to the user.' }),
    ),
  },
  {
    description:
      "A variable set is a key-value pair of EMM-provided placeholders and its corresponding value, which is attributed to a user. For example, $FIRSTNAME could be a placeholder, and its value could be Alice. Placeholders should start with a '$' sign and should be alphanumeric only.",
  },
)

export const ConfigurationVariablesSchema = t.Object(
  {
    mcmId: t.Optional(t.String({ description: 'The ID of the managed configurations settings.' })),
    variableSet: t.Optional(
      t.Array(VariableSetSchema, {
        description: 'The variable set that is attributed to the user.',
      }),
    ),
  },
  {
    description:
      'A configuration variables resource contains the managed configuration settings ID to be applied to a single user, as well as the variable set that is attributed to the user. The variable set will be used to replace placeholders in the managed configuration settings.',
  },
)

export const CreateEnrollmentTokenResponseSchema = t.Object(
  { enrollmentToken: t.Optional(t.String({ description: 'Enrollment token.' })) },
  { description: 'Response message for create enrollment token.' },
)

export const MaintenanceWindowSchema = t.Object(
  {
    durationMs: t.Optional(
      t.String({
        description:
          'Duration of the maintenance window, in milliseconds. The duration must be between 30 minutes and 24 hours (inclusive).',
      }),
    ),
    startTimeAfterMidnightMs: t.Optional(
      t.String({
        description:
          'Start time of the maintenance window, in milliseconds after midnight on the device. Windows can span midnight.',
      }),
    ),
  },
  {
    description:
      'Maintenance window for managed Google Play Accounts. This allows Play store to update the apps on the foreground in the designated window.',
  },
)

export const EnterpriseAuthenticationAppLinkConfigSchema = t.Object(
  { uri: t.Optional(t.String({ description: 'An authentication url.' })) },
  {
    description:
      'An authentication URL configuration for the authenticator app of an identity provider.',
  },
)

export const ManagedPropertySchema = t.Recursive((Self) =>
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The unique key that identifies the property.' })),
      valueBool: t.Optional(
        t.Boolean({
          description:
            'The boolean value - this will only be present if type of the property is bool.',
        }),
      ),
      valueBundle: t.Optional(
        t.Object(
          {
            managedProperty: t.Optional(
              t.Array(Self, { description: 'The list of managed properties.' }),
            ),
          },
          { description: 'A bundle of managed properties.' },
        ),
      ),
      valueBundleArray: t.Optional(
        t.Array(
          t.Object(
            {
              managedProperty: t.Optional(
                t.Array(Self, { description: 'The list of managed properties.' }),
              ),
            },
            { description: 'A bundle of managed properties.' },
          ),
          {
            description:
              'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
          },
        ),
      ),
      valueInteger: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The integer value - this will only be present if type of the property is integer.',
        }),
      ),
      valueString: t.Optional(
        t.String({
          description:
            'The string value - this will only be present if type of the property is string, choice or hidden.',
        }),
      ),
      valueStringArray: t.Optional(
        t.Array(t.String(), {
          description:
            'The list of string values - this will only be present if type of the property is multiselect.',
        }),
      ),
    },
    {
      description:
        "A managed property of a managed configuration. The property must match one of the properties in the app restrictions schema of the product. Exactly one of the value fields must be populated, and it must match the property's type in the app restrictions schema.",
    },
  ),
)

export const ManagedPropertyBundleSchema = t.Object(
  {
    managedProperty: t.Optional(
      t.Array(ManagedPropertySchema, { description: 'The list of managed properties.' }),
    ),
  },
  { description: 'A bundle of managed properties.' },
)

export const ManagedConfigurationSchema = t.Object(
  {
    configurationVariables: t.Optional(ConfigurationVariablesSchema),
    kind: t.Optional(t.String({ description: 'Deprecated.' })),
    managedProperty: t.Optional(
      t.Array(ManagedPropertySchema, {
        description: 'The set of managed properties for this configuration.',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
      }),
    ),
  },
  {
    description:
      "A managed configuration resource contains the set of managed properties defined by the app developer in the app's managed configurations schema, as well as any configuration variables defined for the user.",
  },
)

export const ProductPolicySchema = t.Object(
  {
    autoInstallPolicy: t.Optional(AutoInstallPolicySchema),
    autoUpdateMode: t.Optional(
      t.UnionEnum(
        [
          'autoUpdateModeUnspecified',
          'autoUpdateDefault',
          'autoUpdatePostponed',
          'autoUpdateHighPriority',
        ],
        { description: 'The auto-update mode for the product.', default: undefined },
      ),
    ),
    enterpriseAuthenticationAppLinkConfigs: t.Optional(
      t.Array(EnterpriseAuthenticationAppLinkConfigSchema, {
        description:
          "An authentication URL configuration for the authenticator app of an identity provider. This helps to launch the identity provider's authenticator app during the authentication happening in a private app using Android WebView. Authenticator app should already be the [default handler](https://developer.android.com/training/app-links/verify-site-associations) for the authentication url on the device.",
      }),
    ),
    managedConfiguration: t.Optional(ManagedConfigurationSchema),
    productId: t.Optional(
      t.String({ description: 'The ID of the product. For example, "app:com.google.android.gm".' }),
    ),
    trackIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Grants the device visibility to the specified product release track(s), identified by trackIds. The list of release tracks of a product can be obtained by calling Products.Get.',
      }),
    ),
    tracks: t.Optional(
      t.Array(
        t.UnionEnum(['appTrackUnspecified', 'production', 'beta', 'alpha'], { default: undefined }),
        { description: 'Deprecated. Use trackIds instead.' },
      ),
    ),
  },
  { description: 'The policy for a product.' },
)

export const PolicySchema = t.Object(
  {
    autoUpdatePolicy: t.Optional(
      t.UnionEnum(
        ['autoUpdatePolicyUnspecified', 'choiceToTheUser', 'never', 'wifiOnly', 'always'],
        {
          description:
            'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency. When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect. "choiceToTheUser" allows the device\'s user to configure the app update policy. "always" enables auto updates. "never" disables auto updates. "wifiOnly" enables auto updates only when the device is connected to wifi.',
          default: undefined,
        },
      ),
    ),
    deviceReportPolicy: t.Optional(
      t.UnionEnum(
        ['deviceReportPolicyUnspecified', 'deviceReportDisabled', 'deviceReportEnabled'],
        {
          description:
            'Whether the device reports app states to the EMM. The default value is "deviceReportDisabled".',
          default: undefined,
        },
      ),
    ),
    maintenanceWindow: t.Optional(MaintenanceWindowSchema),
    productAvailabilityPolicy: t.Optional(
      t.UnionEnum(['productAvailabilityPolicyUnspecified', 'whitelist', 'all'], {
        description:
          'The availability granted to the device for the specified products. "all" gives the device access to all products, regardless of approval status. "all" does not enable automatic visibility of "alpha" or "beta" tracks. "whitelist" grants the device access the products specified in productPolicy[]. Only products that are approved or products that were previously approved (products with revoked approval) by the enterprise can be whitelisted. If no value is provided, the availability set at the user level is applied by default.',
        default: undefined,
      }),
    ),
    productPolicy: t.Optional(
      t.Array(ProductPolicySchema, {
        description:
          'The list of product policies. The productAvailabilityPolicy needs to be set to WHITELIST or ALL for the product policies to be applied.',
      }),
    ),
  },
  { description: 'The device policy for a given managed device.' },
)

export const DeviceReportSchema = t.Object(
  {
    appState: t.Optional(
      t.Array(AppStateSchema, {
        description:
          "List of app states set by managed apps on the device. App states are defined by the app's developers. This field will always be present.",
      }),
    ),
    lastUpdatedTimestampMillis: t.Optional(
      t.String({
        description:
          'The timestamp of the last report update in milliseconds since epoch. This field will always be present.',
      }),
    ),
  },
  {
    description: 'Device report updated with the latest app states for managed apps on the device.',
  },
)

export const DeviceSchema = t.Object(
  {
    androidId: t.Optional(
      t.String({
        description:
          'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
      }),
    ),
    device: t.Optional(
      t.String({
        description:
          'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
      }),
    ),
    latestBuildFingerprint: t.Optional(
      t.String({ description: 'The build fingerprint of the device if known.' }),
    ),
    maker: t.Optional(
      t.String({
        description:
          'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
      }),
    ),
    managementType: t.Optional(
      t.UnionEnum(['managedDevice', 'managedProfile', 'containerApp', 'unmanagedProfile'], {
        description:
          'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
        default: undefined,
      }),
    ),
    model: t.Optional(
      t.String({
        description: 'The model name of the device. This comes from android.os.Build.MODEL.',
      }),
    ),
    policy: t.Optional(PolicySchema),
    product: t.Optional(
      t.String({
        description: 'The product name of the device. This comes from android.os.Build.PRODUCT.',
      }),
    ),
    report: t.Optional(DeviceReportSchema),
    retailBrand: t.Optional(
      t.String({
        description:
          'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
      }),
    ),
    sdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'API compatibility version.',
      }),
    ),
  },
  {
    description:
      'A Devices resource represents a mobile device managed by the EMM and belonging to a specific enterprise user.',
  },
)

export const DeviceReportUpdateEventSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({ description: 'The Android ID of the device. This field will always be present.' }),
    ),
    report: t.Optional(DeviceReportSchema),
    userId: t.Optional(
      t.String({ description: 'The ID of the user. This field will always be present.' }),
    ),
  },
  { description: 'An event generated when an updated device report is available.' },
)

export const DeviceStateSchema = t.Object(
  {
    accountState: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "The state of a user's device, as accessed by the getState and setState methods on device resources.",
  },
)

export const DevicesListResponseSchema = t.Object({
  device: t.Optional(t.Array(DeviceSchema, { description: 'A managed device.' })),
})

export const GoogleAuthenticationSettingsSchema = t.Object(
  {
    dedicatedDevicesAllowed: t.Optional(
      t.UnionEnum(['dedicatedDevicesAllowedUnspecified', 'disallowed', 'allowed'], {
        description: 'Whether dedicated devices are allowed.',
        default: undefined,
      }),
    ),
    googleAuthenticationRequired: t.Optional(
      t.UnionEnum(['googleAuthenticationRequiredUnspecified', 'notRequired', 'required'], {
        description: 'Whether Google authentication is required.',
        default: undefined,
      }),
    ),
  },
  { description: 'Contains settings for Google-provided user authentication.' },
)

export const EnterpriseSchema = t.Object(
  {
    administrator: t.Optional(
      t.Array(AdministratorSchema, {
        description:
          'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
      }),
    ),
    googleAuthenticationSettings: t.ReadonlyOptional(GoogleAuthenticationSettingsSchema),
    id: t.Optional(t.String({ description: 'The unique ID for the enterprise.' })),
    name: t.Optional(
      t.String({ description: 'The name of the enterprise, for example, "Example, Inc".' }),
    ),
    primaryDomain: t.Optional(
      t.String({ description: 'The enterprise\'s primary domain, such as "example.com".' }),
    ),
  },
  {
    description:
      'An Enterprises resource represents the binding between an EMM and a specific organization. That binding can be instantiated in one of two different ways using this API as follows: - For Google managed domain customers, the process involves using Enterprises.enroll and Enterprises.setAccount (in conjunction with artifacts obtained from the Admin console and the Google API Console) and submitted to the EMM through a more-or-less manual process. - For managed Google Play Accounts customers, the process involves using Enterprises.generateSignupUrl and Enterprises.completeSignup in conjunction with the managed Google Play sign-up UI (Google-provided mechanism) to create the binding without manual steps. As an EMM, you can support either or both approaches in your EMM console. See Create an Enterprise for details.',
  },
)

export const EnterpriseAccountSchema = t.Object(
  {
    accountEmail: t.Optional(
      t.String({ description: 'The email address of the service account.' }),
    ),
  },
  {
    description:
      'A service account that can be used to authenticate as the enterprise to API calls that require such authentication.',
  },
)

export const EnterprisesListResponseSchema = t.Object({
  enterprise: t.Optional(t.Array(EnterpriseSchema, { description: 'An enterprise.' })),
})

export const EnterprisesSendTestPushNotificationResponseSchema = t.Object({
  messageId: t.Optional(
    t.String({ description: 'The message ID of the test push notification that was sent.' }),
  ),
  topicName: t.Optional(
    t.String({
      description:
        "The name of the Cloud Pub/Sub topic to which notifications for this enterprise's enrolled account will be sent.",
    }),
  ),
})

export const EntitlementSchema = t.Object(
  {
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
      }),
    ),
    reason: t.Optional(
      t.UnionEnum(['free', 'groupLicense', 'userPurchase'], {
        description:
          'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "The presence of an Entitlements resource indicates that a user has the right to use a particular app. Entitlements are user specific, not device specific. This allows a user with an entitlement to an app to install the app on all their devices. It's also possible for a user to hold an entitlement to an app without installing the app on any device. The API can be used to create an entitlement. As an option, you can also use the API to trigger the installation of an app on all a user's managed devices at the same time the entitlement is created. If the app is free, creating the entitlement also creates a group license for that app. For paid apps, creating the entitlement consumes one license, and that license remains consumed until the entitlement is removed. If the enterprise hasn't purchased enough licenses, then no entitlement is created and the installation fails. An entitlement is also not created for an app if the app requires permissions that the enterprise hasn't accepted. If an entitlement is deleted, the app may be uninstalled from a user's device. As a best practice, uninstall the app by calling Installs.delete() before deleting the entitlement. Entitlements for apps that a user pays for on an unmanaged profile have \"userPurchase\" as the entitlement reason. These entitlements cannot be removed via the API.",
  },
)

export const EntitlementsListResponseSchema = t.Object({
  entitlement: t.Optional(
    t.Array(EntitlementSchema, {
      description:
        'An entitlement of a user to a product (e.g. an app). For example, a free app that they have installed, or a paid app that they have been allocated a license to.',
    }),
  ),
})

export const GroupLicenseSchema = t.Object(
  {
    acquisitionKind: t.Optional(
      t.UnionEnum(['free', 'bulkPurchase'], {
        description:
          'How this group license was acquired. "bulkPurchase" means that this Grouplicenses resource was created because the enterprise purchased licenses for this product; otherwise, the value is "free" (for free products).',
        default: undefined,
      }),
    ),
    approval: t.Optional(
      t.UnionEnum(['approved', 'unapproved'], {
        description:
          'Whether the product to which this group license relates is currently approved by the enterprise. Products are approved when a group license is first created, but this approval may be revoked by an enterprise admin via Google Play. Unapproved products will not be visible to end users in collections, and new entitlements to them should not normally be created.',
        default: undefined,
      }),
    ),
    numProvisioned: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of provisioned licenses for this product. Returned by read operations, but ignored in write operations.',
      }),
    ),
    numPurchased: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of purchased licenses (possibly in multiple purchases). If this field is omitted, then there is no limit on the number of licenses that can be provisioned (for example, if the acquisition kind is "free").',
      }),
    ),
    permissions: t.Optional(
      t.UnionEnum(['currentApproved', 'needsReapproval', 'allCurrentAndFutureApproved'], {
        description:
          'The permission approval status of the product. This field is only set if the product is approved. Possible states are: - "currentApproved", the current set of permissions is approved, but additional permissions will require the administrator to reapprove the product (If the product was approved without specifying the approved permissions setting, then this is the default behavior.), - "needsReapproval", the product has unapproved permissions. No additional product licenses can be assigned until the product is reapproved, - "allCurrentAndFutureApproved", the current permissions are approved and any future permission updates will be automatically approved without administrator review. ',
        default: undefined,
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product that the license is for. For example, "app:com.google.android.gm".',
      }),
    ),
  },
  {
    description:
      'Group license objects allow you to keep track of licenses (called entitlements) for both free and paid apps. For a free app, a group license is created when an enterprise admin first approves the product in Google Play or when the first entitlement for the product is created for a user via the API. For a paid app, a group license object is only created when an enterprise admin purchases the product in Google Play for the first time. Use the API to query group licenses. A Grouplicenses resource includes the total number of licenses purchased (paid apps only) and the total number of licenses currently in use. In other words, the total number of Entitlements that exist for the product. Only one group license object is created per product and group license objects are never deleted. If a product is unapproved, its group license remains. This allows enterprise admins to keep track of any remaining entitlements for the product.',
  },
)

export const UserSchema = t.Object(
  {
    accountIdentifier: t.Optional(
      t.String({
        description:
          'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
      }),
    ),
    accountType: t.Optional(
      t.UnionEnum(['deviceAccount', 'userAccount'], {
        description:
          'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
        default: undefined,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID for the user.' })),
    managementType: t.Optional(
      t.UnionEnum(['googleManaged', 'emmManaged'], {
        description:
          'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
        default: undefined,
      }),
    ),
    primaryEmail: t.Optional(
      t.String({
        description:
          'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
      }),
    ),
  },
  {
    description:
      'A Users resource represents an account associated with an enterprise. The account may be specific to a device or to an individual user (who can then use the account across multiple devices). The account may provide access to managed Google Play only, or to other Google services, depending on the identity model: - The Google managed domain identity model requires synchronization to Google account sources (via primaryEmail). - The managed Google Play Accounts identity model provides a dynamic means for enterprises to create user or device accounts as needed. These accounts provide access to managed Google Play. ',
  },
)

export const GroupLicenseUsersListResponseSchema = t.Object({
  user: t.Optional(t.Array(UserSchema, { description: 'A user of an enterprise.' })),
})

export const GroupLicensesListResponseSchema = t.Object({
  groupLicense: t.Optional(
    t.Array(GroupLicenseSchema, {
      description: 'A group license for a product approved for use in the enterprise.',
    }),
  ),
})

export const InstallSchema = t.Object(
  {
    installState: t.Optional(
      t.UnionEnum(['installed', 'installPending'], {
        description:
          'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
        default: undefined,
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
      }),
    ),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
      }),
    ),
  },
  {
    description:
      'The existence of an Installs resource indicates that an app is installed on a particular device (or that an install is pending). The API can be used to create an install resource using the update method. This triggers the actual install of the app on the device. If the user does not already have an entitlement for the app, then an attempt is made to create one. If this fails (for example, because the app is not free and there is no available license), then the creation of the install fails. The API can also be used to update an installed app. If the update method is used on an existing install, then the app will be updated to the latest available version. Note that it is not possible to force the installation of a specific version of an app: the version code is read-only. If a user installs an app themselves (as permitted by the enterprise), then again an install resource and possibly an entitlement resource are automatically created. The API can also be used to delete an install resource, which triggers the removal of the app from the device. Note that deleting an install does not automatically remove the corresponding entitlement, even if there are no remaining installs. The install resource will also be deleted if the user uninstalls the app themselves.',
  },
)

export const InstallFailureEventSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({ description: 'The Android ID of the device. This field will always be present.' }),
    ),
    failureDetails: t.Optional(
      t.String({ description: 'Additional details on the failure if applicable.' }),
    ),
    failureReason: t.Optional(
      t.UnionEnum(['unknown', 'timeout'], {
        description: 'The reason for the installation failure. This field will always be present.',
        default: undefined,
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the install failure event occured. This field will always be present.',
      }),
    ),
    userId: t.Optional(
      t.String({ description: 'The ID of the user. This field will always be present.' }),
    ),
  },
  { description: 'An event generated when an app installation failed on a device' },
)

export const InstallsListResponseSchema = t.Object({
  install: t.Optional(
    t.Array(InstallSchema, {
      description:
        'An installation of an app for a user on a specific device. The existence of an install implies that the user must have an entitlement to the app.',
    }),
  ),
})

export const LocalizedTextSchema = t.Object(
  {
    locale: t.Optional(
      t.String({ description: 'The BCP47 tag for a locale. (e.g. "en-US", "de").' }),
    ),
    text: t.Optional(t.String({ description: 'The text localized in the associated locale.' })),
  },
  { description: 'A localized string with its locale.' },
)

export const ManagedConfigurationsForDeviceListResponseSchema = t.Object({
  managedConfigurationForDevice: t.Optional(
    t.Array(ManagedConfigurationSchema, {
      description: 'A managed configuration for an app on a specific device.',
    }),
  ),
})

export const ManagedConfigurationsForUserListResponseSchema = t.Object({
  managedConfigurationForUser: t.Optional(
    t.Array(ManagedConfigurationSchema, {
      description: 'A managed configuration for an app for a specific user.',
    }),
  ),
})

export const ManagedConfigurationsSettingsSchema = t.Object(
  {
    lastUpdatedTimestampMillis: t.Optional(
      t.String({
        description:
          'The last updated time of the managed configuration settings in milliseconds since 1970-01-01T00:00:00Z.',
      }),
    ),
    mcmId: t.Optional(t.String({ description: 'The ID of the managed configurations settings.' })),
    name: t.Optional(t.String({ description: 'The name of the managed configurations settings.' })),
  },
  {
    description:
      "A managed configurations settings resource contains the set of managed properties that have been configured for an Android app to be applied to a set of users. The app's developer would have defined configurable properties in the managed configurations schema.",
  },
)

export const ManagedConfigurationsSettingsListResponseSchema = t.Object({
  managedConfigurationsSettings: t.Optional(
    t.Array(ManagedConfigurationsSettingsSchema, {
      description:
        'A managed configurations settings for an app that may be assigned to a group of users in an enterprise.',
    }),
  ),
})

export const NewDeviceEventSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({ description: 'The Android ID of the device. This field will always be present.' }),
    ),
    dpcPackageName: t.Optional(t.String({ description: 'Policy app on the device.' })),
    managementType: t.Optional(
      t.UnionEnum(['managedDevice', 'managedProfile'], {
        description:
          'Identifies the extent to which the device is controlled by an Android EMM in various deployment configurations. Possible values include: - "managedDevice", a device where the DPC is set as device owner, - "managedProfile", a device where the DPC is set as profile owner. ',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.String({ description: 'The ID of the user. This field will always be present.' }),
    ),
  },
  { description: 'An event generated when a new device is ready to be managed.' },
)

export const NewPermissionsEventSchema = t.Object(
  {
    approvedPermissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions that the enterprise admin has already approved for this application. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which new permissions were added. This field will always be present.',
      }),
    ),
    requestedPermissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions that the app is currently requesting. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
      }),
    ),
  },
  { description: 'An event generated when new permissions are added to an app.' },
)

export const ProductApprovalEventSchema = t.Object(
  {
    approved: t.Optional(
      t.UnionEnum(['unknown', 'approved', 'unapproved'], {
        description:
          'Whether the product was approved or unapproved. This field will always be present.',
        default: undefined,
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the approval status has changed. This field will always be present.',
      }),
    ),
  },
  { description: "An event generated when a product's approval status is changed." },
)

export const ProductAvailabilityChangeEventSchema = t.Object(
  {
    availabilityStatus: t.Optional(
      t.UnionEnum(['unknown', 'available', 'removed', 'unpublished'], {
        description: 'The new state of the product. This field will always be present.',
        default: undefined,
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the product availability changed. This field will always be present.',
      }),
    ),
  },
  { description: "An event generated whenever a product's availability changes." },
)

export const NotificationSchema = t.Object(
  {
    appRestrictionsSchemaChangeEvent: t.Optional(AppRestrictionsSchemaChangeEventSchema),
    appUpdateEvent: t.Optional(AppUpdateEventSchema),
    deviceReportUpdateEvent: t.Optional(DeviceReportUpdateEventSchema),
    enterpriseId: t.Optional(
      t.String({
        description:
          'The ID of the enterprise for which the notification is sent. This will always be present.',
      }),
    ),
    installFailureEvent: t.Optional(InstallFailureEventSchema),
    newDeviceEvent: t.Optional(NewDeviceEventSchema),
    newPermissionsEvent: t.Optional(NewPermissionsEventSchema),
    notificationType: t.Optional(
      t.UnionEnum(
        [
          'unknown',
          'testNotification',
          'productApproval',
          'installFailure',
          'appUpdate',
          'newPermissions',
          'appRestricionsSchemaChange',
          'productAvailabilityChange',
          'newDevice',
          'deviceReportUpdate',
        ],
        { description: 'Type of the notification.', default: undefined },
      ),
    ),
    productApprovalEvent: t.Optional(ProductApprovalEventSchema),
    productAvailabilityChangeEvent: t.Optional(ProductAvailabilityChangeEventSchema),
    timestampMillis: t.Optional(
      t.String({
        description:
          'The time when the notification was published in milliseconds since 1970-01-01T00:00:00Z. This will always be present.',
      }),
    ),
  },
  { description: 'A notification of one event relating to an enterprise.' },
)

export const NotificationSetSchema = t.Object(
  {
    notification: t.Optional(
      t.Array(NotificationSchema, {
        description: 'The notifications received, or empty if no notifications are present.',
      }),
    ),
    notificationSetId: t.Optional(
      t.String({
        description:
          'The notification set ID, required to mark the notification as received with the Enterprises.AcknowledgeNotification API. This will be omitted if no notifications are present.',
      }),
    ),
  },
  {
    description:
      'A resource returned by the PullNotificationSet API, which contains a collection of notifications for enterprises associated with the service account authenticated for the request.',
  },
)

export const PageInfoSchema = t.Object(
  {
    resultPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first result returned in the current page.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total number of results available on the backend ! The total number of results in the result set.',
      }),
    ),
  },
  {
    description:
      'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  },
)

export const PermissionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'A longer description of the Permissions resource, giving more details of what it affects.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the permission.' })),
    permissionId: t.Optional(
      t.String({ description: 'An opaque string uniquely identifying the permission.' }),
    ),
  },
  {
    description:
      'A Permissions resource represents some extra capability, to be granted to an Android app, which requires explicit consent. An enterprise admin must consent to these permissions on behalf of their users before an entitlement for the app can be created. The permissions collection is read-only. The information provided for each permission (localized name and description) is intended to be used in the MDM user interface when obtaining consent from the enterprise.',
  },
)

export const TrackInfoSchema = t.Object(
  {
    trackAlias: t.Optional(
      t.String({
        description:
          'A modifiable name for a track. This is the visible name in the play developer console.',
      }),
    ),
    trackId: t.Optional(
      t.String({
        description:
          'Unmodifiable, unique track identifier. This identifier is the releaseTrackId in the url of the play developer console page that displays the track information.',
      }),
    ),
  },
  { description: 'Id to name association of a track.' },
)

export const ProductPermissionSchema = t.Object(
  {
    permissionId: t.Optional(
      t.String({ description: 'An opaque string uniquely identifying the permission.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['required', 'accepted'], {
        description: 'Whether the permission has been accepted or not.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A product permissions resource represents the set of permissions required by a specific app and whether or not they have been accepted by an enterprise admin. The API can be used to read the set of permissions, and also to update the set to indicate that permissions have been accepted.',
  },
)

export const ProductSigningCertificateSchema = t.Object({
  certificateHashSha1: t.Optional(
    t.String({
      description:
        'The base64 urlsafe encoded SHA1 hash of the certificate. (This field is deprecated in favor of SHA2-256. It should not be used and may be removed at any time.)',
    }),
  ),
  certificateHashSha256: t.Optional(
    t.String({ description: 'The base64 urlsafe encoded SHA2-256 hash of the certificate.' }),
  ),
})

export const ProductSchema = t.Object(
  {
    appRestrictionsSchema: t.Optional(AppRestrictionsSchemaSchema),
    appTracks: t.Optional(
      t.Array(TrackInfoSchema, { description: 'The tracks visible to the enterprise.' }),
    ),
    appVersion: t.Optional(
      t.Array(AppVersionSchema, {
        description: 'App versions currently available for this product.',
      }),
    ),
    authorName: t.Optional(
      t.String({
        description: 'The name of the author of the product (for example, the app developer).',
      }),
    ),
    availableCountries: t.Optional(
      t.Array(t.String(), { description: 'The countries which this app is available in.' }),
    ),
    availableTracks: t.Optional(
      t.Array(
        t.UnionEnum(['appTrackUnspecified', 'production', 'beta', 'alpha'], { default: undefined }),
        { description: 'Deprecated, use appTracks instead.' },
      ),
    ),
    category: t.Optional(t.String({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' })),
    contentRating: t.Optional(
      t.UnionEnum(['ratingUnknown', 'all', 'preTeen', 'teen', 'mature'], {
        description: 'The content rating for this app.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The localized promotional description, if available.' }),
    ),
    detailsUrl: t.Optional(
      t.String({
        description: 'A link to the (consumer) Google Play details page for the product.',
      }),
    ),
    distributionChannel: t.Optional(
      t.UnionEnum(['publicGoogleHosted', 'privateGoogleHosted', 'privateSelfHosted'], {
        description:
          'How and to whom the package is made available. The value publicGoogleHosted means that the package is available through the Play store and not restricted to a specific enterprise. The value privateGoogleHosted means that the package is a private app (restricted to an enterprise) but hosted by Google. The value privateSelfHosted means that the package is a private app (restricted to an enterprise) and is privately hosted.',
        default: undefined,
      }),
    ),
    features: t.Optional(
      t.Array(t.UnionEnum(['featureUnknown', 'vpnApp'], { default: undefined }), {
        description: 'Noteworthy features (if any) of this product.',
      }),
    ),
    iconUrl: t.Optional(
      t.String({
        description:
          'A link to an image that can be used as an icon for the product. This image is suitable for use at up to 512px x 512px.',
      }),
    ),
    lastUpdatedTimestampMillis: t.Optional(
      t.String({
        description:
          'The approximate time (within 7 days) the app was last published, expressed in milliseconds since epoch.',
      }),
    ),
    minAndroidSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum Android SDK necessary to run the app.',
      }),
    ),
    permissions: t.Optional(
      t.Array(ProductPermissionSchema, {
        description: 'A list of permissions required by the app.',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'A string of the form *app:<package name>*. For example, app:com.google.android.gm represents the Gmail app.',
      }),
    ),
    productPricing: t.Optional(
      t.UnionEnum(['unknown', 'free', 'freeWithInAppPurchase', 'paid'], {
        description:
          'Whether this product is free, free with in-app purchases, or paid. If the pricing is unknown, this means the product is not generally available anymore (even though it might still be available to people who own it).',
        default: undefined,
      }),
    ),
    recentChanges: t.Optional(
      t.String({ description: 'A description of the recent changes made to the app.' }),
    ),
    requiresContainerApp: t.Optional(t.Boolean({ description: 'Deprecated.' })),
    screenshotUrls: t.Optional(
      t.Array(t.String(), { description: 'A list of screenshot links representing the app.' }),
    ),
    signingCertificate: t.Optional(ProductSigningCertificateSchema),
    smallIconUrl: t.Optional(
      t.String({
        description:
          'A link to a smaller image that can be used as an icon for the product. This image is suitable for use at up to 128px x 128px.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The name of the product.' })),
    workDetailsUrl: t.Optional(
      t.String({
        description:
          'A link to the managed Google Play details page for the product, for use by an Enterprise admin.',
      }),
    ),
  },
  {
    description:
      'A Products resource represents an app in the Google Play store that is available to at least some users in the enterprise. (Some apps are restricted to a single enterprise, and no information about them is made available outside that enterprise.) The information provided for each product (localized name, icon, link to the full Google Play details page) is intended to allow a basic representation of the product within an EMM user interface.',
  },
)

export const ProductPermissionsSchema = t.Object(
  {
    permission: t.Optional(
      t.Array(ProductPermissionSchema, { description: 'The permissions required by the app.' }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the app that the permissions relate to, e.g. "app:com.google.android.gm".',
      }),
    ),
  },
  {
    description:
      'Information about the permissions required by a specific app and whether they have been accepted by the enterprise.',
  },
)

export const ProductVisibilitySchema = t.Object(
  {
    productId: t.Optional(
      t.String({
        description:
          'The product ID to make visible to the user. Required for each item in the productVisibility list.',
      }),
    ),
    trackIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Grants the user visibility to the specified product track(s), identified by trackIds.',
      }),
    ),
    tracks: t.Optional(
      t.Array(
        t.UnionEnum(['appTrackUnspecified', 'production', 'beta', 'alpha'], { default: undefined }),
        { description: 'Deprecated. Use trackIds instead.' },
      ),
    ),
  },
  { description: 'A product to be made visible to a user.' },
)

export const ProductSetSchema = t.Object(
  {
    productId: t.Optional(
      t.Array(t.String(), {
        description: 'The list of product IDs making up the set of products.',
      }),
    ),
    productSetBehavior: t.Optional(
      t.UnionEnum(['unknown', 'whitelist', 'includeAll', 'allApproved'], {
        description:
          'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
        default: undefined,
      }),
    ),
    productVisibility: t.Optional(
      t.Array(ProductVisibilitySchema, {
        description:
          "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
      }),
    ),
  },
  { description: 'A set of products.' },
)

export const ProductsApproveRequestSchema = t.Object({
  approvalUrlInfo: t.Optional(ApprovalUrlInfoSchema),
  approvedPermissions: t.Optional(
    t.UnionEnum(['currentPermissionsOnly', 'allPermissions'], {
      description:
        'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
      default: undefined,
    }),
  ),
})

export const ProductsGenerateApprovalUrlResponseSchema = t.Object({
  url: t.Optional(
    t.String({
      description:
        'A URL that can be rendered in an iframe to display the permissions (if any) of a product. This URL can be used to approve the product only once and only within 24 hours of being generated, using the Products.approve call. If the product is currently unapproved and has no permissions, this URL will point to an empty page. If the product is currently approved, a URL will only be generated if that product has added permissions since it was last approved, and the URL will only display those new permissions that have not yet been accepted.',
    }),
  ),
})

export const TokenPaginationSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
      }),
    ),
    previousPageToken: t.Optional(t.String()),
  },
  {
    description:
      'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  },
)

export const ProductsListResponseSchema = t.Object({
  pageInfo: t.Optional(PageInfoSchema),
  product: t.Optional(
    t.Array(ProductSchema, {
      description:
        'Information about a product (e.g. an app) in the Google Play store, for display to an enterprise admin.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
})

export const ServiceAccountKeySchema = t.Object(
  {
    data: t.Optional(
      t.String({
        description:
          'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
      }),
    ),
    publicData: t.Optional(
      t.String({
        description:
          'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['googleCredentials', 'pkcs12'], {
        description: 'The file format of the generated key data.',
        default: undefined,
      }),
    ),
  },
  { description: 'Credentials that can be used to authenticate as a service account.' },
)

export const ServiceAccountSchema = t.Object(
  {
    key: t.Optional(ServiceAccountKeySchema),
    name: t.Optional(
      t.String({
        description:
          'The account name of the service account, in the form of an email address. Assigned by the server.',
      }),
    ),
  },
  {
    description:
      'A service account identity, including the name and credentials that can be used to authenticate as the service account.',
  },
)

export const ServiceAccountKeysListResponseSchema = t.Object({
  serviceAccountKey: t.Optional(
    t.Array(ServiceAccountKeySchema, { description: 'The service account credentials.' }),
  ),
})

export const SignupInfoSchema = t.Object(
  {
    completionToken: t.Optional(
      t.String({
        description:
          'An opaque token that will be required, along with the Enterprise Token, for obtaining the enterprise resource from CompleteSignup.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Deprecated.' })),
    url: t.Optional(
      t.String({
        description:
          'A URL under which the Admin can sign up for an enterprise. The page pointed to cannot be rendered in an iframe.',
      }),
    ),
  },
  {
    description:
      'A resource returned by the GenerateSignupUrl API, which contains the Signup URL and Completion Token.',
  },
)

export const StoreClusterSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
      }),
    ),
    name: t.Optional(
      t.Array(LocalizedTextSchema, {
        description:
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
      }),
    ),
    orderInPage: t.Optional(
      t.String({
        description:
          "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
      }),
    ),
    productId: t.Optional(
      t.Array(t.String(), {
        description:
          'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
      }),
    ),
  },
  {
    description:
      'Definition of a managed Google Play store cluster, a list of products displayed as part of a store page.',
  },
)

export const StoreLayoutSchema = t.Object(
  {
    homepageId: t.Optional(
      t.String({
        description:
          'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
      }),
    ),
    storeLayoutType: t.Optional(
      t.UnionEnum(['unknown', 'basic', 'custom'], {
        description:
          'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'General setting for the managed Google Play store layout, currently only specifying the page to display the first time the store is opened.',
  },
)

export const StoreLayoutClustersListResponseSchema = t.Object({
  cluster: t.Optional(
    t.Array(StoreClusterSchema, { description: 'A store cluster of an enterprise.' }),
  ),
})

export const StorePageSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'Unique ID of this page. Assigned by the server. Immutable once assigned.',
      }),
    ),
    link: t.Optional(
      t.Array(t.String(), {
        description:
          "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
      }),
    ),
    name: t.Optional(
      t.Array(LocalizedTextSchema, {
        description:
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
      }),
    ),
  },
  {
    description:
      'Definition of a managed Google Play store page, made of a localized name and links to other pages. A page also contains clusters defined as a subcollection.',
  },
)

export const StoreLayoutPagesListResponseSchema = t.Object({
  page: t.Optional(t.Array(StorePageSchema, { description: 'A store page of an enterprise.' })),
})

export const UsersListResponseSchema = t.Object({
  user: t.Optional(t.Array(UserSchema, { description: 'A user of an enterprise.' })),
})

export const WebAppIconSchema = t.Object(
  {
    imageData: t.Optional(
      t.String({
        description:
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
      }),
    ),
  },
  { description: 'Icon for a web app.' },
)

export const WebAppSchema = t.Object(
  {
    displayMode: t.Optional(
      t.UnionEnum(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen'], {
        description:
          'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
        default: undefined,
      }),
    ),
    icons: t.Optional(
      t.Array(WebAppIconSchema, {
        description:
          'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
      }),
    ),
    isPublished: t.Optional(
      t.Boolean({
        description: 'A flag whether the app has been published to the Play store yet.',
      }),
    ),
    startUrl: t.Optional(
      t.String({
        description:
          'The start URL, i.e. the URL that should load when the user opens the application.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
      }),
    ),
    versionCode: t.Optional(
      t.String({
        description:
          'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
      }),
    ),
    webAppId: t.Optional(
      t.String({
        description:
          'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
      }),
    ),
  },
  {
    description:
      "A WebApps resource represents a web app created for an enterprise. Web apps are published to managed Google Play and can be distributed like other Android apps. On a user's device, a web app opens its specified URL.",
  },
)

export const WebAppsListResponseSchema = t.Object({
  webApp: t.Optional(t.Array(WebAppSchema, { description: 'The manifest describing a web app.' })),
})
